import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import FormField from "../components/ui/FormField.jsx";
import Button from "../components/ui/Button.jsx";
import { ErrorNotice } from "../components/ui/Feedback.jsx";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const user = await login(values);
      const destination = location.state?.from || (user.role === "ward_admin" ? "/admin" : "/dashboard");
      navigate(destination, { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-aside">
        <span className="eyebrow eyebrow--light">Welcome back</span>
        <h1>Your neighbourhood updates, all in one place.</h1>
        <p>Sign in to report a civic issue, explore nearby reports or manage ward updates.</p>
        <div className="auth-aside__note"><span>⌖</span><div><strong>Local by design</strong><small>Built for Kathmandu Valley communities.</small></div></div>
      </div>
      <div className="auth-panel">
        <div className="auth-form-wrap">
          <span className="eyebrow">Your Hamro Sahar account</span>
          <h2>Log in</h2>
          <p className="muted">Use the email and password linked to your account.</p>
          <ErrorNotice>{error}</ErrorNotice>
          <form onSubmit={handleSubmit} className="form-stack">
            <FormField label="Email address" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} required />
            <FormField label="Password" type="password" autoComplete="current-password" placeholder="Enter your password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} required />
            <div className="auth-forgot-row">
              <Link to="/forgot-password">Forgot password?</Link>
            </div>
            <Button type="submit" size="lg" disabled={busy}>{busy ? "Signing in…" : "Sign in"} <span>→</span></Button>
          </form>
          <p className="auth-switch">New to Hamro Sahar? <Link to="/register">Create an account</Link></p>
          <p className="auth-hint">Demo accounts are documented in the project README when the backend seed script is used.</p>
        </div>
      </div>
    </main>
  );
}
