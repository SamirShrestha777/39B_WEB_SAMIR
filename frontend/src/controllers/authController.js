import { authService } from "../services/authService.js";
import { validateLogin, validateRegistration } from "../models/authModel.js";

const authController = {
  async login(credentials) {
    const validation = validateLogin(credentials);
    if (validation) throw new Error(validation);
    const result = await authService.login({
      email: credentials.email.trim().toLowerCase(),
      password: credentials.password,
    });
    return result.user;
  },
  async register(details) {
    const validation = validateRegistration(details);
    if (validation) throw new Error(validation);
    return authService.register({
      full_name: details.full_name.trim(),
      email: details.email.trim().toLowerCase(),
      password: details.password,
      ward_no: details.ward_no ? Number(details.ward_no) : null,
    });
  },
  async logout() {
    return authService.logout();
  },
  async getCurrentUser() {
    const result = await authService.me();
    return result.user || null;
  },
};

export default authController;
