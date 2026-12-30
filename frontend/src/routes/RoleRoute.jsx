import { Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import Forbidden from "../pages/Forbidden.jsx";

// Used inside ProtectedRoute to limit a page to certain roles.
export default function RoleRoute({ roles = [] }) {
  const { user } = useAuth();
  if (!user || !roles.includes(user.role)) return <Forbidden />;
  return <Outlet />;
}
