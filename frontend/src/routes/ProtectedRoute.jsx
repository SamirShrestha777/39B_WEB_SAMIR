import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { LoadingState } from "../components/ui/Feedback.jsx";

function homeFor(user) {
  return user?.role === "ward_admin" ? "/admin" : "/dashboard";
}

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <main className="page-wrap"><LoadingState label="Checking your session…" /></main>;
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={homeFor(user)} replace />;
  }

  return children;
}
