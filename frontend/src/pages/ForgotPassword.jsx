import { useState } from "react";
import { Link } from "react-router-dom";
import FormField from "../components/ui/Input.jsx";
import { Lottie } from "lottie-react";
import Button from "../components/ui/Button.jsx";
import { ErrorPopup } from "../components/ui/Feedback.jsx";
import { validateForgotPassword } from "../utils/validators.js";
import { authApi } from "../api/auth.js";

// The form is kept in the same page file, while validation stays in utils.
function ForgotPasswordForm({ email, error, onEmailChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="form-stack" noValidate>
      <FormField
        label="Email address"
        type="email"
        name="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={email}
        onChange={onEmailChange}
        error={error}
        required
      />
      <Button type="submit" size="lg">
        Reset password <span aria-hidden="true">→</span>
      </Button>
    </form>
  );
}

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleEmailChange(event) {
    setEmail(event.target.value);
    if (error) setError("");
  }

  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(0);

  async function handleSubmit(event) {
    event.preventDefault();

    const validationError = validateForgotPassword({ email });
    setError(validationError);

    if (validationError) return;

    if (sending) return;
    setSending(true);
    try {
      await authApi.forgotPassword(email.trim());
      setSubmitted(true);
    } catch (requestError) {
      setError(requestError.message);
      setFailed((count) => count + 1);
    } finally {
      setSending(false);
    }
  }

  function handleTryAnotherEmail() {
    setSubmitted(false);
    setEmail("");
    setError("");
  }

  return (
    <main className="auth-page">
      {failed > 0 && <ErrorPopup key={failed}>Email could not be sent</ErrorPopup>}
      <section className="auth-aside">
        <span className="eyebrow eyebrow--light">Account support</span>
        <h1>Let’s get you back to your neighbourhood.</h1>
        <p>Enter the email address associated with your Hamro Sahar account. We will email you a reset link.</p>
        <div className="auth-aside__note">
          <span aria-hidden="true">✉</span>
          <div>
            <strong>Your account, your community</strong>
            <small>The reset link expires after 15 minutes.</small>
          </div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-form-wrap">
          <span className="eyebrow">Hamro Sahar account</span>
          <h2>Forgot password?</h2>
          <p className="muted">Enter your registered email address to continue.</p>

          {submitted ? (
            <>
              <div className="mail-sent" role="status">
                <Lottie src="/mail-sent.json" className="lottie-mail" autoplay loop aria-hidden="true" />
                <p>If that email is registered, a reset link has been sent. Check your inbox and spam folder.</p>
              </div>
              <p className="auth-reset-email">Email entered: <strong>{email.trim()}</strong></p>
              <Button type="button" variant="outline" className="auth-full-button" onClick={handleTryAnotherEmail}>
                Try another email
              </Button>
            </>
          ) : (
            <>
              <ForgotPasswordForm
                email={email}
                error={error}
                onEmailChange={handleEmailChange}
                onSubmit={handleSubmit}
              />
            </>
          )}

          <p className="auth-switch">
            Remembered your password? <Link to="/login">Back to login</Link>
          </p>
        </div>
      </section>
    </main>
  );
}
