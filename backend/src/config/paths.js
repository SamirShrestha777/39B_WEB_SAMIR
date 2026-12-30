import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

// Local uploads live in backend/uploads.
// Vercel can only write to the temp folder.
export const UPLOAD_ROOT = process.env.VERCEL
  ? path.join(os.tmpdir(), "uploads")
  : path.resolve(currentDirectory, "../../uploads");
