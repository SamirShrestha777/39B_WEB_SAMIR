import { Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import Forbidden from "../pages/Forbidden.jsx";

/**
 * Role guard used inside ProtectedRoute. It follows the 39B classroom pattern
 * and keeps role-specific page access separate from authentication checks.
 */
export default function RoleRoute({ roles = [] }) {
  const { user } = useAuth();
  if (!user || !roles.includes(user.role)) return <Forbidden />;
  return <Outlet />;
}
