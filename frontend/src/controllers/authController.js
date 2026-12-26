import { authApi } from "../api/auth.js";
import {
  validateLogin,
  validateRegistration,
  validateProfileUpdate,
} from "../utils/authValidators.js";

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
