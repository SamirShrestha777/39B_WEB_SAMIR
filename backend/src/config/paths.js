import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

// Keep uploaded files inside the backend project so they persist locally
// between server restarts and are not mixed with source files.
// Vercel only allows writing to the temporary folder.
export const UPLOAD_ROOT = process.env.VERCEL
  ? path.join(os.tmpdir(), "uploads")
  : path.resolve(currentDirectory, "../../uploads");
