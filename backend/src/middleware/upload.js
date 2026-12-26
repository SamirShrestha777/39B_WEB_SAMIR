import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { Readable, Transform } from "node:stream";
import { AppError } from "../utils/AppError.js";
import { UPLOAD_ROOT } from "../config/paths.js";

const IMAGE_TYPES = Object.freeze({
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
});

/**
 * Parse a single image from multipart/form-data and save it to local disk.
 * Uses the Node 20+ Web Request FormData parser, avoiding a third-party
 * multipart dependency while keeping the same middleware boundary taught
 * in the 39B reference structure.
 */
function createImageUploader({ folder, field, maxSize }) {
  const directory = path.join(UPLOAD_ROOT, folder);

  return async function imageUpload(req, res, next) {
    const contentType = req.headers["content-type"] || "";
    if (!contentType.toLowerCase().includes("multipart/form-data")) {
      return next();
    }

    const contentLength = Number(req.headers["content-length"] || 0);
    const maxRequestSize = maxSize + 256 * 1024;
    if (contentLength && contentLength > maxRequestSize) {
      return next(new AppError("The uploaded file is too large", 413));
    }

    let received = 0;
    const limiter = new Transform({
      transform(chunk, encoding, callback) {
        received += chunk.length;
        if (received > maxRequestSize) {
          callback(new AppError("The uploaded file is too large", 413));
          return;
        }
        callback(null, chunk);
      },
    });

    let savedFile = null;
    try {
      req.pipe(limiter);
      const request = new Request(`http://${req.headers.host || "localhost"}${req.originalUrl}`, {
        method: req.method,
        headers: req.headers,
        body: Readable.toWeb(limiter),
        duplex: "half",
      });
      const form = await request.formData();
      const body = {};
      let uploadedFile = null;

      for (const [key, value] of form.entries()) {
        if (typeof value === "string") {
          body[key] = value;
          continue;
        }

        if (key !== field || uploadedFile) {
          throw new AppError(`Only one ${field} image can be uploaded`, 400);
        }
        if (!IMAGE_TYPES[value.type]) {
          throw new AppError("Only JPEG, PNG and WebP images are allowed", 400);
        }
        if (!value.size || value.size > maxSize) {
          throw new AppError(`Image must be smaller than ${Math.round(maxSize / 1024 / 1024)} MB`, 413);
        }

        const extension = IMAGE_TYPES[value.type];
        const filename = `${crypto.randomUUID()}${extension}`;
        await fs.mkdir(directory, { recursive: true });
        const absolutePath = path.join(directory, filename);
        const bytes = Buffer.from(await value.arrayBuffer());
        await fs.writeFile(absolutePath, bytes, { flag: "wx" });

        uploadedFile = {
          fieldname: field,
          originalname: value.name || `upload${extension}`,
          mimetype: value.type,
          filename,
          path: absolutePath,
          size: bytes.length,
        };
        savedFile = uploadedFile;
      }

      req.body = body;
      req.file = uploadedFile;
      next();
    } catch (error) {
      if (savedFile?.path) await fs.unlink(savedFile.path).catch(() => {});
      next(error instanceof AppError ? error : new AppError("Could not process the uploaded form. Please check the image and try again.", 400));
    }
  };
}

export const uploadAvatar = createImageUploader({
  folder: "avatars",
  field: "avatar",
  maxSize: 2 * 1024 * 1024,
});

export const uploadReportPhoto = createImageUploader({
  folder: "reports",
  field: "photo",
  maxSize: 5 * 1024 * 1024,
});

export const uploadAnnouncementImage = createImageUploader({
  folder: "announcements",
  field: "image",
  maxSize: 5 * 1024 * 1024,
});
