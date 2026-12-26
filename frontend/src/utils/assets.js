import { API_BASE_URL } from "../api/client.js";

export function uploadedAssetUrl(relativePath) {
  if (!relativePath) return "";
  if (/^https?:\/\//i.test(relativePath)) return relativePath;
  const cleanPath = String(relativePath)
    .replace(/^\/+/, "")
    .replace(/^uploads\//, "");
  return `${API_BASE_URL}/uploads/${cleanPath.split("/").map(encodeURIComponent).join("/")}`;
}
