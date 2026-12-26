import { apiRequest } from "./client.js";

export const authApi = {
  async register(details) {
    const formData = new FormData();
    formData.append("full_name", details.full_name);
    formData.append("email", details.email);
    formData.append("password", details.password);
    formData.append("ward_no", details.ward_no ?? "");
    if (details.avatar) formData.append("avatar", details.avatar);
    return apiRequest("/api/auth/register", {
      method: "POST",
      body: formData,
    });
  },
  async login(credentials) {
    return apiRequest("/api/auth/login", {
      method: "POST",
      body: JSON.stringify(credentials),
    });
  },
  async logout() {
    return apiRequest("/api/auth/logout", { method: "POST" });
  },
  async me() {
    return apiRequest("/api/auth/me");
  },
  async updateMe(details) {
    return apiRequest("/api/auth/me", {
      method: "PUT",
      body: JSON.stringify(details),
    });
  },
};
