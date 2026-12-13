import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import { LoadingState } from "../components/ui/Feedback.jsx";

export default function GuestRoute({ children }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <main className="page-wrap"><LoadingState label="Checking your session…" /></main>;
  }

  if (user) {
    return <Navigate to={user.role === "ward_admin" ? "/admin" : "/dashboard"} replace />;
  }

  return children;
}
