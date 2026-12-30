import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import FormField from "../components/ui/Input.jsx";
import Button from "../components/ui/Button.jsx";
import { ErrorNotice } from "../components/ui/Feedback.jsx";
import GoogleButton from "../components/auth/GoogleButton.jsx";
import AuthPageLayout from "../components/auth/AuthCard.jsx";

export default function Login() {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const user = await login(values);
      // Always open the correct role-specific dashboard after a successful login.
      navigate(user.role === "ward_admin" ? "/admin" : "/dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleGoogle(credential) {
    setError("");
    try {
      const user = await loginWithGoogle(credential);
      navigate(user.role === "ward_admin" ? "/admin" : "/dashboard", { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  return (
    <AuthPageLayout
      eyebrow="Welcome back"
      heading="Your neighbourhood updates, all in one place."
      description="Sign in to report a civic issue, explore nearby reports or manage ward updates."
      noteIcon="⌖"
      noteTitle="Local by design"
      noteDescription="Built for Kathmandu Valley communities."
    >
      <span className="eyebrow">Your Hamro Sahar account</span>
      <h2>Log in</h2>
      <p className="muted">Use the email and password linked to your account.</p>
      <ErrorNotice>{error}</ErrorNotice>
      <form onSubmit={handleSubmit} className="form-stack">
        <FormField label="Email address" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} required />
        <FormField label="Password" type="password" autoComplete="current-password" placeholder="Enter your password" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} required maxLength={72} />
        <div className="auth-forgot-row"><Link to="/forgot-password">Forgot password?</Link></div>
        <Button type="submit" size="lg" disabled={busy}>{busy ? "Signing in…" : "Sign in"} <span>→</span></Button>
      </form>
      <GoogleButton onCredential={handleGoogle} />
      <p className="auth-switch">New to Hamro Sahar? <Link to="/register">Create an account</Link></p>
      <p className="auth-hint">Demo accounts are documented in the project README when the backend seed script is used.</p>
    </AuthPageLayout>
  );
}
