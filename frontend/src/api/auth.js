import {
  validateLogin,
  validateRegistration,
  validateProfileUpdate,
} from "../utils/authValidators.js";
import { apiRequest } from "./client.js";

export const authApi = {
  google(credential) {
    return apiRequest("/api/auth/google", { method: "POST", body: JSON.stringify({ credential }) });
  },
  forgotPassword(email) {
    return apiRequest("/api/auth/forgot-password", { method: "POST", body: JSON.stringify({ email }) });
  },
  resetPassword(token, password) {
    return apiRequest("/api/auth/reset-password", { method: "POST", body: JSON.stringify({ token, password }) });
  },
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

// Validation and data helpers used by the pages.
const authController = {
  async login(credentials) {
    const validation = validateLogin(credentials);
    if (validation) throw new Error(validation);

    const result = await authApi.login({
      email: credentials.email.trim().toLowerCase(),
      password: credentials.password,
    });
    return result.user;
  },

  async register(details) {
    const validation = validateRegistration(details);
    if (validation) throw new Error(validation);

    return authApi.register({
      full_name: details.full_name.trim(),
      email: details.email.trim().toLowerCase(),
      password: details.password,
      ward_no: details.ward_no === "" || details.ward_no == null
        ? null
        : Number(details.ward_no),
      avatar: details.avatar,
    });
  },

  async updateProfile(details) {
    const validation = validateProfileUpdate(details);
    if (validation) throw new Error(validation);

    const result = await authApi.updateMe({
      full_name: details.full_name.trim(),
      email: details.email.trim().toLowerCase(),
      ward_no: details.ward_no === "" || details.ward_no == null
        ? null
        : Number(details.ward_no),
    });
    return result.user;
  },

  async logout() {
    return authApi.logout();
  },

  async getCurrentUser() {
    const result = await authApi.me();
    return result.user || null;
  },
};

export default authController;
