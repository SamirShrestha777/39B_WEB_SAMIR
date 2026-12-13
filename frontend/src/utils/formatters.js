import { categoryLabel } from "../utils/reportHelpers.js";

export function formatDate(value) {
  if (!value) return "Date unavailable";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Date unavailable";
  return new Intl.DateTimeFormat("en-NP", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kathmandu",
  }).format(date);
}

export function formatCategory(value) {
  return categoryLabel(value);
}

export function formatDistance(km) {
  if (km === undefined || km === null || Number.isNaN(Number(km))) return "";
  const distance = Number(km);
  return distance < 1 ? `${Math.round(distance * 1000)} m away` : `${distance.toFixed(1)} km away`;
}
