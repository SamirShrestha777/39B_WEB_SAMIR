import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { Readable } from "node:stream";
import { uploadAvatar } from "./upload.js";
import { UPLOAD_ROOT } from "../config/paths.js";

function makeMultipartRequest(form, url = "http://localhost/api/profile/avatar") {
  const webRequest = new Request(url, { method: "PUT", body: form });
  const request = Readable.fromWeb(webRequest.body);
  request.headers = Object.fromEntries(webRequest.headers.entries());
  request.headers.host = "localhost";
  request.originalUrl = new URL(url).pathname;
  request.method = "PUT";
  return request;
}

function runMiddleware(middleware, req) {
  return new Promise((resolve) => {
    middleware(req, {}, (error) => resolve(error || null));
  });
}

test("multipart avatar upload saves an image to the local uploads directory", async () => {
  const form = new FormData();
  const imageBytes = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x00]);
  form.append("avatar", new Blob([imageBytes], { type: "image/png" }), "profile.png");
  form.append("full_name", "Test Citizen");

  const req = makeMultipartRequest(form);
  const error = await runMiddleware(uploadAvatar, req);

  assert.equal(error, null);
  assert.equal(req.body.full_name, "Test Citizen");
  assert.equal(req.file.mimetype, "image/png");
  assert.match(req.file.filename, /^[0-9a-f-]+\.png$/i);
  const saved = await fs.readFile(req.file.path);
  assert.deepEqual(saved, imageBytes);
  // Remove only this test's uniquely named image. Never delete the whole
  // avatars directory, which may contain real local development uploads.
  await fs.unlink(req.file.path);
  await fs.rmdir(path.join(UPLOAD_ROOT, "avatars")).catch((cleanupError) => {
    if (cleanupError.code !== "ENOENT" && cleanupError.code !== "ENOTEMPTY") throw cleanupError;
  });
});

test("avatar uploader rejects a file sent under the wrong field name", async () => {
  const form = new FormData();
  form.append("photo", new Blob([Buffer.from("image")], { type: "image/png" }), "photo.png");
  const req = makeMultipartRequest(form);
  const error = await runMiddleware(uploadAvatar, req);
  assert.equal(error?.status, 400);
  assert.match(error.message, /only one avatar image/i);
});
