import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import Button from "../components/ui/Button.jsx";

export default function Forbidden() {
  const { user } = useAuth();
  const dashboardPath = user?.role === "ward_admin" ? "/admin" : "/dashboard";

  return (
    <main className="forbidden-page">
      <span className="eyebrow">Access restricted</span>
      <p className="forbidden-page__code">403</p>
      <h1>You do not have permission to view this page.</h1>
      <p>Your account role does not allow access to this area of Hamro Sahar.</p>
      <Link to={dashboardPath}><Button>Return to your dashboard</Button></Link>
    </main>
  );
}
