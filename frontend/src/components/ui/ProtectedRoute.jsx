import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { LoadingState } from "./Feedback.jsx";

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) return <main className="page-wrap"><LoadingState label="Checking your session…" /></main>;
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  if (requiredRole && user.role !== requiredRole) return <Navigate to="/dashboard" replace />;
  return children;
}
