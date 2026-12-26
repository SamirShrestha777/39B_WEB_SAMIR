import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { checkFileSignature } from "./checkFileSignature.js";

test("accepts an image whose bytes match its PNG extension", async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "hamro-sahar-upload-"));
  const filePath = path.join(directory, "valid.png");
  await fs.writeFile(filePath, Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0x00, 0x00, 0x00, 0x00]));
  let advanced = false;
  await checkFileSignature({ file: { filename: "valid.png", path: filePath } }, {}, () => { advanced = true; });
  assert.equal(advanced, true);
  await fs.rm(directory, { recursive: true, force: true });
});

test("rejects an image with a mismatched file signature and removes it", async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "hamro-sahar-upload-"));
  const filePath = path.join(directory, "fake.jpg");
  await fs.writeFile(filePath, Buffer.from("not really a jpeg"));
  await assert.rejects(
    checkFileSignature({ file: { filename: "fake.jpg", path: filePath } }, {}, () => {}),
    (error) => error.status === 400 && /does not match/i.test(error.message),
  );
  await assert.rejects(fs.stat(filePath), (error) => error.code === "ENOENT");
  await fs.rm(directory, { recursive: true, force: true });
});
