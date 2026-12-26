import { useEffect, useState } from "react";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { EmptyState, ErrorNotice, LoadingState } from "../components/ui/Feedback.jsx";
import reportController from "../controllers/reportController.js";
import EditReportDialog from "../components/reports/EditReportDialog.jsx";
import { reportIsEditable } from "../utils/reportHelpers.js";
import { formatDate } from "../utils/formatters.js";
import { useAuth } from "../hooks/useAuth.js";
import Avatar from "../components/profile/Avatar.jsx";


export default function MyReports() {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(null);

  async function load() {
    setLoading(true); setError("");
    try { setReports(await reportController.mine()); }
    catch (requestError) { setError(requestError.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, []);

  async function remove(report) {
    if (!window.confirm(`Withdraw "${report.title}"? This cannot be undone.`)) return;
    try { await reportController.remove(report.report_id); await load(); }
    catch (requestError) { setError(requestError.message); }
  }

  return (
    <main className="dashboard-main">
        <div className="dashboard-heading"><div><span className="eyebrow">Your activity</span><h1>My reports</h1><p>See the issues you have submitted and their latest status.</p></div></div>
        <ErrorNotice>{error}</ErrorNotice>
        {loading ? <LoadingState label="Loading your reports…" /> : reports.length ? (
          <div className="my-report-grid">
            {reports.map((report) => (
              <Card className="my-report-card" key={report.report_id}>
                <div className="report-card__top"><span className="eyebrow">{report.category.replaceAll("_", " ")}</span><StatusBadge status={report.status} /></div>
                <div className="my-report-author"><Avatar avatarPath={user?.avatar_path} name={user?.full_name} size={34} /><span><strong>{user?.full_name || "You"}</strong><small>Your submitted report</small></span></div>
                <h2>{report.title}</h2><p>{report.description || "No description provided."}</p>
                <div className="report-card__meta"><span>{report.ward_no ? `Ward ${report.ward_no}` : "Ward not specified"}</span><span>{formatDate(report.created_at)}</span></div>
                <div className="my-report-actions">
                  {reportIsEditable(report, user) && <Button size="sm" variant="outline" onClick={() => setEditing(report)}>Edit</Button>}
                  {(reportIsEditable(report, user) || user?.role === "ward_admin") && <Button size="sm" variant="danger" onClick={() => remove(report)}>Withdraw</Button>}
                </div>
              </Card>
            ))}
          </div>
        ) : <EmptyState title="You have not reported anything yet" message="When you submit a civic issue, it will appear here." />}
        {editing && <EditReportDialog report={editing} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />}
    </main>
  );
}
