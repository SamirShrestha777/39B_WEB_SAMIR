import { apiRequest } from "./client.js";

function toFormData(values) {
  const formData = new FormData();
  for (const [key, value] of Object.entries(values)) {
    if (key === "image") {
      if (value) formData.append("image", value);
    } else if (value !== undefined && value !== null) {
      formData.append(key, String(value));
    } else {
      formData.append(key, "");
    }
  }
  return formData;
}

export const announcementsApi = {
  list() { return apiRequest("/api/announcements"); },
  listForAdmin() { return apiRequest("/api/announcements/manage"); },
  create(values) { return apiRequest("/api/announcements", { method: "POST", body: toFormData(values) }); },
  update(id, values) { return apiRequest(`/api/announcements/${encodeURIComponent(id)}`, { method: "PUT", body: toFormData(values) }); },
  remove(id) { return apiRequest(`/api/announcements/${encodeURIComponent(id)}`, { method: "DELETE" }); },
};
