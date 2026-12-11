import { createContext, useContext, useEffect, useMemo, useState } from "react";
import authController from "../controllers/authController.js";

const AuthContext = createContext(null);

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
    async register(details) {
      return authController.register(details);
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

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
