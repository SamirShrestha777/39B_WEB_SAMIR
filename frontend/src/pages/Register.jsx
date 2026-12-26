import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import FormField from "../components/ui/FormField.jsx";
import Button from "../components/ui/Button.jsx";
import { ErrorNotice, SuccessNotice } from "../components/ui/Feedback.jsx";
import AuthPageLayout from "../components/auth/AuthPageLayout.jsx";
import ImageUploadField from "../components/ui/ImageUploadField.jsx";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ full_name: "", email: "", password: "", confirm_password: "", ward_no: "", avatar: null });
  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  function handleAvatarChange(file) {
    setValues((current) => ({ ...current, avatar: file }));
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setSuccess("");
    if (!acceptedTerms) {
      setError("Please read and accept the Terms and Conditions to continue.");
      setBusy(false);
      return;
    }
    try {
      await register(values);
      setSuccess("Your citizen account has been created. Please log in to continue.");
      window.setTimeout(() => navigate("/login", { replace: true }), 900);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <AuthPageLayout
      className="auth-page--register"
      eyebrow="Be part of the change"
      heading="Good neighbourhoods begin with people who care."
      description="Create a citizen account to submit reports and keep track of issues you have raised."
      noteIcon="✳"
      noteTitle="One shared community space"
      noteDescription="Report issues. Explore your area. Follow updates."
    >
      <span className="eyebrow">Get started</span>
      <h2>Create your account</h2>
      <p className="muted">New public registrations are created as citizen accounts.</p>
      <ErrorNotice>{error}</ErrorNotice>
      <SuccessNotice>{success}</SuccessNotice>
      <form onSubmit={handleSubmit} className="form-stack">
        <FormField label="Full name" autoComplete="name" placeholder="Your name" value={values.full_name} onChange={(e) => setValues({ ...values, full_name: e.target.value })} required minLength={2} maxLength={100} />
        <FormField label="Email address" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={(e) => setValues({ ...values, email: e.target.value })} required maxLength={255} />
        <FormField label="Password" type="password" autoComplete="new-password" placeholder="At least 8 characters" value={values.password} onChange={(e) => setValues({ ...values, password: e.target.value })} required minLength={8} maxLength={72} />
        <FormField label="Confirm password" type="password" autoComplete="new-password" placeholder="Re-enter your password" value={values.confirm_password} onChange={(e) => setValues({ ...values, confirm_password: e.target.value })} required minLength={8} maxLength={72} />
        <FormField label="Ward number (optional)" type="number" min="1" max="35" placeholder="e.g. 10" value={values.ward_no} onChange={(e) => setValues({ ...values, ward_no: e.target.value })} hint="Enter a number between 1 and 35." />
        <ImageUploadField
          id="register-avatar"
          label="Profile picture"
          value={values.avatar}
          onChange={handleAvatarChange}
          aspectRatio={1}
          cropShape="circle"
          outputWidth={512}
          outputHeight={512}
          maxSize={2 * 1024 * 1024}
          required
          buttonText="Select profile picture"
          cropTitle="Crop your profile picture"
          helperText="Required for Citizen accounts · JPEG, PNG or WebP · maximum 2 MB. You can reposition and zoom before saving."
        />
        <label className="terms-acceptance">
          <input type="checkbox" required checked={acceptedTerms} onChange={(event) => setAcceptedTerms(event.target.checked)} />
          <span>I have read and agree to the <Link to="/terms-and-conditions">Terms and Conditions</Link>.</span>
        </label>
        <Button type="submit" size="lg" disabled={busy}>{busy ? "Creating account…" : "Create citizen account"} <span>→</span></Button>
      </form>
      <p className="auth-switch">Already registered? <Link to="/login">Log in</Link></p>
    </AuthPageLayout>
  );
}
