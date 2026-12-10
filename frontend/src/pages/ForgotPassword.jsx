import { useState } from "react";
import { Link } from "react-router-dom";
import FormField from "../components/ui/FormField.jsx";
import Button from "../components/ui/Button.jsx";
import { SuccessNotice } from "../components/ui/Feedback.jsx";
import { validateForgotPassword } from "../utils/validators.js";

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

  function handleSubmit(event) {
    event.preventDefault();

    const validationError = validateForgotPassword({ email });
    setError(validationError);

    if (validationError) return;

    // Frontend-only demonstration: no password-reset email is sent.
    setSubmitted(true);
  }

  function handleTryAnotherEmail() {
    setSubmitted(false);
    setEmail("");
    setError("");
  }

  return (
    <main className="auth-page">
      <section className="auth-aside">
        <span className="eyebrow eyebrow--light">Account support</span>
        <h1>Let’s get you back to your neighbourhood.</h1>
        <p>Enter the email address associated with your Hamro Sahar account. This page currently demonstrates the reset-request interface only.</p>
        <div className="auth-aside__note">
          <span aria-hidden="true">✉</span>
          <div>
            <strong>Your account, your community</strong>
            <small>Password reset email delivery is not connected in this frontend demo.</small>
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
              <SuccessNotice>
                Your email address passed validation. No reset email has been sent because email delivery is not connected yet.
              </SuccessNotice>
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
