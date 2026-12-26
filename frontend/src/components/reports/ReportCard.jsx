import { Link } from "react-router-dom";
import StatusBadge from "../ui/StatusBadge.jsx";
import { formatCategory, formatDate, formatDistance } from "../../utils/formatters.js";
import Avatar from "../profile/Avatar.jsx";
import { uploadedAssetUrl } from "../../utils/assets.js";

export default function ReportCard({ report, compact = false }) {
  return (
    <article className={`report-card ${compact ? "report-card--compact" : ""}`}>
      <div className="report-card__top">
        <span className="eyebrow">{formatCategory(report.category)}</span>
        <StatusBadge status={report.status} />
      </div>
      <div className="report-card__reporter">
        <Avatar avatarPath={report.reporter_avatar_path} name={report.reporter_name} size={30} />
        <span><strong>{report.reporter_name || "Community member"}</strong><small>Reported this issue</small></span>
      </div>
      <Link className="report-card__title" to={`/reports/${report.report_id}`}>{report.title}</Link>
      {report.photo_url && <Link to={`/reports/${report.report_id}`} className="report-card__photo-link"><img className="report-card__photo" src={uploadedAssetUrl(report.photo_url)} alt={`Evidence for ${report.title}`} loading="lazy" /></Link>}
      {report.description && <p className="report-card__description">{report.description}</p>}
      <div className="report-card__meta">
        <span>{report.ward_no ? `Ward ${report.ward_no}` : "Ward not specified"}</span>
        <span>{formatDate(report.created_at)}</span>
        {report.distance_km != null && <span>{formatDistance(report.distance_km)}</span>}
      </div>
    </article>
  );
}
