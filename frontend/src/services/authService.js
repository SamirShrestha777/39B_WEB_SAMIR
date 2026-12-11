import { apiRequest } from "./apiClient.js";

export const authService = {
  async register(details) {
    return apiRequest("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(details),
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
};
