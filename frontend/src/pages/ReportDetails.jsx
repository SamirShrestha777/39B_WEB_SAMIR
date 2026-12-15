import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Card from "../components/ui/Card.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import ReportMap from "../components/reports/ReportMap.jsx";
import Button from "../components/ui/Button.jsx";
import { ErrorNotice, LoadingState } from "../components/ui/Feedback.jsx";
import reportController from "../controllers/reportController.js";
import { formatDate, formatCategory } from "../utils/formatters.js";

export default function ReportDetails() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    reportController.get(id).then((data) => { if (active) setReport(data); })
      .catch((requestError) => { if (active) setError(requestError.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [id]);

  return (
    <main className="dashboard-main detail-page">
        <Link to="/dashboard" className="back-link">← Back to issue map</Link>
        {loading ? <LoadingState label="Loading report…" /> : error ? <ErrorNotice>{error}</ErrorNotice> : report && <>
          <div className="detail-heading"><div><span className="eyebrow">{formatCategory(report.category)}</span><h1>{report.title}</h1><p>Reported by {report.reporter_name || "a community member"} · {formatDate(report.created_at)}</p></div><StatusBadge status={report.status} /></div>
          <div className="detail-grid">
            <Card><span className="eyebrow">Issue details</span><p className="detail-description">{report.description || "No description was provided."}</p><div className="detail-meta"><div><span>Ward</span><strong>{report.ward_no ? `Ward ${report.ward_no}` : "Not specified"}</strong></div><div><span>Coordinates</span><strong>{Number(report.latitude).toFixed(5)}, {Number(report.longitude).toFixed(5)}</strong></div><div><span>Report status</span><strong>{report.status}</strong></div></div></Card>
            <Card className="detail-map-card"><span className="eyebrow">Reported location</span><ReportMap reports={[report]} center={[Number(report.latitude), Number(report.longitude)]} zoom={16} /></Card>
          </div>
          <div className="roadmap-note"><strong>What happens next?</strong><span>In the current Sprint 1 build, ward admins can update the report status. Work orders, repair evidence and resident verification are planned for later sprints.</span></div>
        </>}
        <div className="detail-bottom"><Link to="/report/new"><Button>＋ Report another issue</Button></Link></div>
    </main>
  );
}
