import { Link, useLocation } from "react-router-dom";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import { SuccessNotice } from "../components/ui/Feedback.jsx";
import { useAuth } from "../hooks/useAuth.js";
import { formatDate } from "../utils/formatters.js";
import Avatar from "../components/profile/Avatar.jsx";
import AvatarManager from "../components/profile/AvatarManager.jsx";

function roleLabel(role) {
  return role === "ward_admin" ? "Ward Administrator" : "Citizen";
}


export default function Profile() {
  const { user } = useAuth();
  const location = useLocation();

  return (
    <main className="dashboard-main profile-page">
      <div className="dashboard-heading">
        <div><span className="eyebrow">Account settings</span><h1>My profile</h1><p>View the personal information connected to your Hamro Sahar account.</p></div>
        <Link to="/profile/edit"><Button>Edit profile</Button></Link>
      </div>

      {location.state?.updated && <SuccessNotice>Your profile has been updated successfully.</SuccessNotice>}
      <Card className="profile-card">
        <div className="profile-identity">
          <Avatar avatarPath={user?.avatar_path} name={user?.full_name} size={76} />
          <div><span className="eyebrow">{roleLabel(user?.role)}</span><h2>{user?.full_name || "Account holder"}</h2><p>{user?.email}</p></div>
        </div>
        <div className="profile-details-grid">
          <div><span>Full name</span><strong>{user?.full_name || "Not provided"}</strong></div>
          <div><span>Email address</span><strong>{user?.email || "Not provided"}</strong></div>
          <div><span>Account role</span><strong>{roleLabel(user?.role)}</strong></div>
          <div><span>Ward number</span><strong>{user?.ward_no ? `Ward ${user.ward_no}` : "Not specified"}</strong></div>
          <div><span>Member since</span><strong>{formatDate(user?.created_at)}</strong></div>
          <div><span>Account ID</span><strong>#{user?.user_id}</strong></div>
        </div>
      </Card>
      <Card className="profile-avatar-settings"><AvatarManager /></Card>
      <p className="profile-security-note">Your account role and account ID are managed by the system and cannot be changed from this page.</p>
    </main>
  );
}
