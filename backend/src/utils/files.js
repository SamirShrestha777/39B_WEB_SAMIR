import fs from "node:fs/promises";
import path from "node:path";
import { UPLOAD_ROOT } from "../config/paths.js";

export function uploadPath(relativePath) {
  const resolved = path.resolve(UPLOAD_ROOT, relativePath || "");
  if (resolved !== UPLOAD_ROOT && !resolved.startsWith(`${UPLOAD_ROOT}${path.sep}`)) {
    throw new Error("Invalid upload path");
  }
  return resolved;
}

export async function removeUpload(relativePath) {
  if (!relativePath) return;
  const fullPath = uploadPath(relativePath);
  await fs.unlink(fullPath).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
}
