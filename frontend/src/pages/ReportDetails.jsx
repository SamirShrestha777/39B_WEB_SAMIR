import { useEffect, useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import Card from "../components/ui/Card.jsx";
import StatusBadge from "../components/ui/StatusBadge.jsx";
import ReportMap from "../components/reports/ReportMap.jsx";
import Button from "../components/ui/Button.jsx";
import { ErrorNotice, SkeletonList, SuccessPopup } from "../components/ui/Feedback.jsx";
import reportController from "../api/reports.js";
import { formatDate, formatCategory } from "../utils/formatters.js";
import Avatar from "../components/ui/Avatar.jsx";
import ReportComments from "../components/reports/ReportComments.jsx";
import { uploadedAssetUrl } from "../utils/assets.js";

export default function ReportDetails() {
  const location = useLocation();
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
        {location.state?.created && <SuccessPopup>Report submitted successfully</SuccessPopup>}
        {loading ? <SkeletonList label="Loading report…" /> : error ? <ErrorNotice>{error}</ErrorNotice> : report && <>
          <div className="detail-heading"><div><span className="eyebrow">{formatCategory(report.category)}</span><h1>{report.title}</h1><div className="detail-reporter"><Avatar avatarPath={report.reporter_avatar_path} name={report.reporter_name} size={42} /><span><strong>{report.reporter_name || "A community member"}</strong><small>Reported {formatDate(report.created_at)}</small></span></div></div><StatusBadge status={report.status} /></div>
          <div className="detail-grid">
            <Card><span className="eyebrow">Issue details</span><p className="detail-description">{report.description || "No description was provided."}</p>{report.photo_url && <img className="detail-report-photo" src={uploadedAssetUrl(report.photo_url)} alt={`Submitted evidence for ${report.title}`} />}<div className="detail-meta"><div><span>Ward</span><strong>{report.ward_no ? `Ward ${report.ward_no}` : "Not specified"}</strong></div><div><span>Coordinates</span><strong>{Number(report.latitude).toFixed(5)}, {Number(report.longitude).toFixed(5)}</strong></div><div><span>Report status</span><strong>{report.status}</strong></div></div></Card>
            <Card className="detail-map-card"><span className="eyebrow">Reported location</span><ReportMap reports={[report]} center={[Number(report.latitude), Number(report.longitude)]} zoom={16} /></Card>
          </div>
          <ReportComments reportId={report.report_id} />
          <div className="roadmap-note"><strong>What happens next?</strong><span>Ward Administrators can update the report status. Residents can use the discussion area to share updates, and report photographs help document the issue.</span></div>
        </>}
        <div className="detail-bottom"><Link to="/report/new"><Button>＋ Report another issue</Button></Link></div>
    </main>
  );
}
