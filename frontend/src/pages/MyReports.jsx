import { useEffect, useState } from "react";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import FormField from "../components/ui/FormField.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import { EmptyState, ErrorNotice, LoadingState } from "../components/ui/Feedback.jsx";
import reportController from "../controllers/reportController.js";
import { REPORT_CATEGORIES, reportIsEditable } from "../models/reportModel.js";
import { formatDate } from "../utils/formatters.js";
import { useAuth } from "../context/AuthContext.jsx";

function EditReportDialog({ report, onClose, onSaved }) {
  const [values, setValues] = useState({
    category: report.category, title: report.title, description: report.description || "",
    latitude: report.latitude, longitude: report.longitude, ward_no: report.ward_no || "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function save(event) {
    event.preventDefault();
    setBusy(true); setError("");
    try {
      await reportController.update(report.report_id, values);
      onSaved();
    } catch (requestError) { setError(requestError.message); }
    finally { setBusy(false); }
  }
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="edit-report-title">
        <div className="modal-heading"><div><span className="eyebrow">Edit pending report</span><h2 id="edit-report-title">Update report details</h2></div><button className="icon-button" onClick={onClose} aria-label="Close">×</button></div>
        <ErrorNotice>{error}</ErrorNotice>
        <form onSubmit={save} className="form-stack">
          <FormField label="Category" as="select" value={values.category} onChange={(e) => setValues({ ...values, category: e.target.value })}>{REPORT_CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}</FormField>
          <FormField label="Title" value={values.title} onChange={(e) => setValues({ ...values, title: e.target.value })} required maxLength={120} />
          <FormField label="Description" as="textarea" rows={4} value={values.description} onChange={(e) => setValues({ ...values, description: e.target.value })} maxLength={1000} />
          <FormField label="Ward number" type="number" min="1" max="35" value={values.ward_no} onChange={(e) => setValues({ ...values, ward_no: e.target.value })} />
          <div className="coordinate-box"><span>Saved map location</span><strong>{Number(values.latitude).toFixed(5)}, {Number(values.longitude).toFixed(5)}</strong><small>Location editing is not included in this quick edit form.</small></div>
          <div className="form-actions"><Button variant="outline" onClick={onClose}>Cancel</Button><Button type="submit" disabled={busy}>{busy ? "Saving…" : "Save changes"}</Button></div>
        </form>
      </div>
    </div>
  );
}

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
