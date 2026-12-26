import { useEffect, useMemo, useState } from "react";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import FormField from "../components/ui/FormField.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { ErrorNotice, LoadingState } from "../components/ui/Feedback.jsx";
import reportController from "../controllers/reportController.js";
import { REPORT_STATUSES, REPORT_CATEGORIES } from "../utils/reportHelpers.js";
import { formatDate } from "../utils/formatters.js";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth.js";
import AccountSummary from "../components/ui/AccountSummary.jsx";
import Avatar from "../components/profile/Avatar.jsx";

export default function AdminDashboard() {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [filterStatus, setFilterStatus] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(null);

  async function load() {
    setLoading(true); setError("");
    try {
      const filters = {};
      if (filterStatus) filters.status = filterStatus;
      if (filterCategory) filters.category = filterCategory;
      setReports(await reportController.list(filters));
    } catch (requestError) { setError(requestError.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { load(); }, [filterStatus, filterCategory]);

  const counts = useMemo(() => ({
    all: reports.length,
    pending: reports.filter((r) => r.status === "Pending").length,
    active: reports.filter((r) => r.status === "In Progress").length,
    resolved: reports.filter((r) => r.status === "Resolved").length,
  }), [reports]);

  async function deleteReport(report) {
    if (!window.confirm(`Permanently delete "${report.title}"? This action cannot be undone.`)) return;
    setError("");
    try {
      await reportController.remove(report.report_id);
      setReports((current) => current.filter((item) => item.report_id !== report.report_id));
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function updateStatus(report, status) {
    setUpdating(report.report_id); setError("");
    try {
      const result = await reportController.updateStatus(report.report_id, status);
      setReports((current) => current.map((item) => item.report_id === report.report_id ? result.report : item));
    } catch (requestError) { setError(requestError.message); }
    finally { setUpdating(null); }
  }

  return (
    <main className="dashboard-main">
        <div className="dashboard-heading"><div><span className="eyebrow">Ward administration</span><h1>Issue management</h1><p>Review public reports and keep their current status up to date.</p></div><div className="admin-dashboard-heading-actions"><Link to="/admin/announcements"><Button variant="outline">Manage announcements</Button></Link><span className="role-pill">Ward admin</span></div></div>
        <AccountSummary user={user} />
        <div className="stat-grid stat-grid--four">
          <div className="stat-card"><span>Reports shown</span><strong>{counts.all}</strong><small>Current filter</small></div>
          <div className="stat-card"><span>Pending</span><strong>{counts.pending}</strong><small>Awaiting action</small></div>
          <div className="stat-card"><span>In progress</span><strong>{counts.active}</strong><small>Being addressed</small></div>
          <div className="stat-card"><span>Resolved</span><strong>{counts.resolved}</strong><small>Marked complete</small></div>
        </div>
        <div className="dashboard-toolbar"><div><h2>Report queue</h2><p>Update status using the controls on each report.</p></div></div>
        <div className="filter-bar filter-bar--admin">
          <FormField label="Category" as="select" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}><option value="">All categories</option>{REPORT_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}</FormField>
          <FormField label="Status" as="select" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}><option value="">All statuses</option>{REPORT_STATUSES.map((s) => <option key={s}>{s}</option>)}</FormField>
          <Button variant="outline" onClick={load}>Refresh</Button>
        </div>
        <ErrorNotice>{error}</ErrorNotice>
        {loading ? <LoadingState label="Loading ward reports…" /> : reports.length ? (
          <div className="admin-report-list">
            {reports.map((report) => (
              <Card className="admin-report-row" key={report.report_id}>
                <div className="admin-report-main"><span className="eyebrow">{report.category.replaceAll("_", " ")} · {report.ward_no ? `Ward ${report.ward_no}` : "Ward unknown"}</span><Link to={`/reports/${report.report_id}`}><h3>{report.title}</h3></Link><p>{report.description || "No description provided."}</p><div className="reporter-chip"><Avatar avatarPath={report.reporter_avatar_path} name={report.reporter_name} size={32} /><small><strong>{report.reporter_name || "Resident"}</strong><span>Submitted {formatDate(report.created_at)}</span></small></div></div>
                <div className="admin-report-controls"><StatusBadge status={report.status} /><FormField label="Update status" as="select" value={report.status} disabled={updating === report.report_id} onChange={(e) => updateStatus(report, e.target.value)}>{REPORT_STATUSES.map((s) => <option key={s}>{s}</option>)}</FormField><Button size="sm" variant="danger" onClick={() => deleteReport(report)}>Delete report</Button></div>
              </Card>
            ))}
          </div>
        ) : <Card><p className="muted">No reports match these filters.</p></Card>}
        <div className="roadmap-note"><strong>Admin features still to be developed</strong><span>Potential future improvements include work-order assignment, crew and deadline tracking, formal repair verification, advanced moderation, analytics and CSV export.</span></div>
    </main>
  );
}
