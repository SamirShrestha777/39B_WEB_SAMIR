import { apiRequest } from "./client.js";

export const profileApi = {
  uploadAvatar(file) {
    const formData = new FormData();
    formData.append("avatar", file);
    return apiRequest("/api/profile/avatar", { method: "PUT", body: formData });
  },
  deleteAvatar() {
    return apiRequest("/api/profile/avatar", { method: "DELETE" });
  },
};
