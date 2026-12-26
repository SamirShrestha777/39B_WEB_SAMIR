import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));

// Keep uploaded files inside the backend project so they persist locally
// between server restarts and are not mixed with source files.
export const UPLOAD_ROOT = path.resolve(currentDirectory, "../../uploads");
