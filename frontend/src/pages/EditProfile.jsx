import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import FormField from "../components/ui/FormField.jsx";
import { ErrorNotice } from "../components/ui/Feedback.jsx";
import { useAuth } from "../hooks/useAuth.js";

export default function EditProfile() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({
    full_name: user?.full_name || "",
    email: user?.email || "",
    ward_no: user?.ward_no ? String(user.ward_no) : "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function updateField(key, value) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      await updateProfile(values);
      navigate("/profile", { replace: true, state: { updated: true } });
    } catch (requestError) {
      setError(requestError.message || "Could not update your profile.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="dashboard-main edit-profile-page">
      <Link className="back-link" to="/profile">← Back to profile</Link>
      <div className="dashboard-heading">
        <div><span className="eyebrow">Account settings</span><h1>Edit profile</h1><p>Update your name, email address and ward information.</p></div>
      </div>
      <Card className="edit-profile-card">
        <ErrorNotice>{error}</ErrorNotice>
        <form className="form-stack" onSubmit={handleSubmit}>
          <FormField label="Full name" autoComplete="name" value={values.full_name} onChange={(event) => updateField("full_name", event.target.value)} minLength={2} maxLength={100} required />
          <FormField label="Email address" type="email" autoComplete="email" value={values.email} onChange={(event) => updateField("email", event.target.value)} maxLength={255} required />
          <FormField label="Ward number (optional)" type="number" min="1" max="35" value={values.ward_no} onChange={(event) => updateField("ward_no", event.target.value)} hint="Enter a whole number between 1 and 35, or leave it blank." />
          <div className="profile-readonly"><span>Role</span><strong>{user?.role === "ward_admin" ? "Ward Administrator" : "Citizen"}</strong><small>Your role is assigned by the system and cannot be changed here.</small></div>
          <div className="form-actions">
            <Link to="/profile"><Button variant="outline">Cancel</Button></Link>
            <Button type="submit" disabled={busy}>{busy ? "Saving changes…" : "Save changes"}</Button>
          </div>
        </form>
      </Card>
    </main>
  );
}
