import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import FormField from "../components/ui/Input.jsx";
import Button from "../components/ui/Button.jsx";
import { ErrorNotice, SuccessNotice } from "../components/ui/Feedback.jsx";
import { authApi } from "../api/auth.js";

export default function ResetPassword() {
  const [params] = useSearchParams();
  const token = params.get("token") || "";
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    if (password !== confirm) return setError("Passwords do not match.");
    setError("");
    setBusy(true);
    try {
      await authApi.resetPassword(token, password);
      setDone(true);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="form-page">
      <div className="auth-form-wrap">
        <h2>Choose a new password</h2>
        {done ? (
          <SuccessNotice>Password updated. You can now log in.</SuccessNotice>
        ) : !token ? (
          <ErrorNotice>This reset link is incomplete. Request a new one.</ErrorNotice>
        ) : (
          <form className="form-stack" onSubmit={handleSubmit} noValidate>
            <ErrorNotice>{error}</ErrorNotice>
            <FormField label="New password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <FormField label="Confirm password" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
            <Button type="submit" size="lg" disabled={busy}>{busy ? "Saving…" : "Save password"}</Button>
          </form>
        )}
        <p className="auth-switch"><Link to="/login">Go to login</Link> · <Link to="/forgot-password">Request a new link</Link></p>
      </div>
    </main>
  );
}
