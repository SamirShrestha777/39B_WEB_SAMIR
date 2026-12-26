import Card from "./Card.jsx";
import { formatDate } from "../../utils/formatters.js";
import Avatar from "../profile/Avatar.jsx";

function roleLabel(role) {
    if (role === "ward_admin") return "Ward Admin";
    if (role === "citizen") return "Citizen";
    return role || "Not available";
}

export default function AccountSummary({ user }) {
    if (!user) return null;

    return (
        <Card className="account-summary-card">
            <div className="account-summary-heading">
                <div className="account-summary-identity">
                    <Avatar avatarPath={user.avatar_path} name={user.full_name} size={58} />
                    <div>
                        <span className="eyebrow">Your account</span>
                        <h2>Account overview</h2>
                    </div>
                </div>
                <span className="role-pill">{roleLabel(user.role)}</span>
            </div>
            <div className="account-summary-grid">
                <div><span>Name</span><strong>{user.full_name || "Not available"}</strong></div>
                <div><span>Email</span><strong>{user.email || "Not available"}</strong></div>
                <div><span>Role</span><strong>{roleLabel(user.role)}</strong></div>
                <div><span>Account created</span><strong>{formatDate(user.created_at)}</strong></div>
                {user.ward_no && <div><span>Ward</span><strong>Ward {user.ward_no}</strong></div>}
            </div>
        </Card>
    );
}
