import fs from "node:fs/promises";
import path from "node:path";

// On Vercel the disk is temporary, so images go to Vercel Blob.
// Without a Blob store (local development) they stay in backend/uploads.
export const usesBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);

export async function storeImage(localPath, key) {
  if (!usesBlob()) return key;
  const { put } = await import("@vercel/blob");
  const blob = await put(key, await fs.readFile(localPath), {
    access: "public",
    contentType: { ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" }[path.extname(key)],
  });
  await fs.unlink(localPath).catch(() => {});
  return blob.url;
}
