import fs from "node:fs/promises";
import path from "node:path";
import { AppError } from "../utils/AppError.js";
import { storeImage } from "../utils/storage.js";

const ascii = (buffer, start, end) => buffer.toString("ascii", start, end);
const SIGNATURES = {
  ".jpg": (buffer) => buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff,
  ".png": (buffer) => buffer[0] === 0x89 && ascii(buffer, 1, 4) === "PNG",
  ".webp": (buffer) => ascii(buffer, 0, 4) === "RIFF" && ascii(buffer, 8, 12) === "WEBP",
};

export async function checkFileSignature(req, res, next) {
  if (!req.file) return next();

  const extension = path.extname(req.file.filename).toLowerCase();
  const buffer = Buffer.alloc(12);
  const handle = await fs.open(req.file.path, "r");
  try {
    await handle.read(buffer, 0, buffer.length, 0);
  } finally {
    await handle.close();
  }

  if (!SIGNATURES[extension]?.(buffer)) {
    await fs.unlink(req.file.path).catch(() => {});
    throw new AppError("The image content does not match its file type", 400);
  }
  const folder = path.basename(path.dirname(req.file.path));
  req.file.storedPath = await storeImage(req.file.path, `${folder}/${req.file.filename}`);
  next();
}
