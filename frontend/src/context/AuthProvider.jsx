import { useEffect, useMemo, useState } from "react";
import authController, { authApi } from "../api/auth.js";
import { AuthContext } from "./AuthContext.js";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    authController.getCurrentUser()
      .then((currentUser) => {
        if (active) setUser(currentUser);
      })
      .catch(() => {
        if (active) setUser(null);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => { active = false; };
  }, []);

  const value = useMemo(() => ({
    user,
    isLoading,
    isAuthenticated: Boolean(user),
    async login(credentials) {
      const nextUser = await authController.login(credentials);
      setUser(nextUser);
      return nextUser;
    },
    async loginWithGoogle(credential) {
      const { user: nextUser, is_new: isNew } = await authApi.google(credential);
      if (isNew) sessionStorage.setItem("accountCreated", "1");
      setUser(nextUser);
      return nextUser;
    },
    async register(details) {
      return authController.register(details);
    },
    async updateProfile(details) {
      const updatedUser = await authController.updateProfile(details);
      setUser(updatedUser);
      return updatedUser;
    },
    async logout() {
      await authController.logout();
      setUser(null);
    },
    refreshUser: async () => {
      const nextUser = await authController.getCurrentUser();
      setUser(nextUser);
      return nextUser;
    },
  }), [user, isLoading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}