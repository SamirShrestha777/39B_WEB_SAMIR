import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button.jsx";
import AccountSummary from "../components/ui/AccountSummary.jsx";
import FormField from "../components/ui/FormField.jsx";
import ReportCard from "../components/reports/ReportCard.jsx";
import ReportMap from "../components/reports/ReportMap.jsx";
import { EmptyState, ErrorNotice, LoadingState } from "../components/ui/Feedback.jsx";
import reportController from "../controllers/reportController.js";
import { DEFAULT_MAP_CENTER, REPORT_CATEGORIES, REPORT_STATUSES } from "../utils/reportHelpers.js";
import { getCurrentPosition } from "../utils/geolocation.js";
import { useAuth } from "../hooks/useAuth.js";

export default function Dashboard() {
  const { user } = useAuth();
  const [reports, setReports] = useState([]);
  const [filters, setFilters] = useState({ category: "", status: "", ward_no: "" });
  const [center, setCenter] = useState(DEFAULT_MAP_CENTER);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [locationMessage, setLocationMessage] = useState("");
  const [userLocation, setUserLocation] = useState(null);
  const [locating, setLocating] = useState(false);

  const stats = useMemo(() => ({
    total: reports.length,
    pending: reports.filter((item) => item.status === "Pending").length,
    progress: reports.filter((item) => item.status === "In Progress").length,
    resolved: reports.filter((item) => item.status === "Resolved").length,
  }), [reports]);

  async function loadReports(nextFilters = filters) {
    setLoading(true);
    setError("");
    try {
      const data = await reportController.list(nextFilters);
      setReports(Array.isArray(data) ? data : []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { loadReports({}); }, []);

  async function handleNearby() {
    if (locating) return;
    setLocating(true);
    setLocationMessage("Checking browser permission and detecting your location…");
    try {
      const position = await getCurrentPosition();
      setCenter([position.latitude, position.longitude]);
      setUserLocation(position);
      setLoading(true);
      const result = await reportController.nearby({
        lat: position.latitude,
        lng: position.longitude,
        radius_km: 20,
        ...filters,
      });
      setReports(result.reports || []);
      const accuracyNote = position.accuracy ? ` Location accuracy is approximately ${position.accuracy} m.` : "";
      setLocationMessage(`Showing reports within ${result.radius_km} km of your location.${accuracyNote}`);
      setError("");
    } catch (requestError) {
      setLocationMessage(requestError.message || "Could not detect your location.");
    } finally {
      setLoading(false);
      setLocating(false);
    }
  }

  function applyFilter(key, value) {
    const next = { ...filters, [key]: value };
    setFilters(next);
    loadReports(next);
  }

  return (
    <main className="dashboard-main">
        <div className="dashboard-heading">
          <div><span className="eyebrow">Community issue map</span><h1>Good to see you, {user?.full_name?.split(" ")[0] || "neighbour"}.</h1><p>Explore civic issues reported around Kathmandu Valley.</p></div>
          <Link to="/report/new"><Button size="lg">＋ Report an issue</Button></Link>
        </div>

        <AccountSummary user={user} />

        <div className="stat-grid stat-grid--four">
          <div className="stat-card"><span>Visible reports</span><strong>{stats.total}</strong><small>In the current list</small></div>
          <div className="stat-card"><span>Pending</span><strong>{stats.pending}</strong><small>Waiting for attention</small></div>
          <div className="stat-card"><span>In progress</span><strong>{stats.progress}</strong><small>Being addressed</small></div>
          <div className="stat-card"><span>Resolved</span><strong>{stats.resolved}</strong><small>Marked as complete</small></div>
        </div>

        <div className="dashboard-toolbar">
          <div><h2>Explore local reports</h2><p>Use the filters to narrow the report list and map.</p></div>
          <Button type="button" variant="outline" onClick={handleNearby} disabled={locating}>{locating ? "Finding your location…" : "⌖ Use my location"}</Button>
        </div>
        <div className="filter-bar">
          <FormField label="Category" as="select" value={filters.category} onChange={(e) => applyFilter("category", e.target.value)}>
            <option value="">All categories</option>{REPORT_CATEGORIES.map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}
          </FormField>
          <FormField label="Status" as="select" value={filters.status} onChange={(e) => applyFilter("status", e.target.value)}>
            <option value="">All statuses</option>{REPORT_STATUSES.map((item) => <option key={item}>{item}</option>)}
          </FormField>
          <FormField label="Ward" as="select" value={filters.ward_no} onChange={(e) => applyFilter("ward_no", e.target.value)}>
            <option value="">All wards</option>{Array.from({ length: 35 }, (_, index) => index + 1).map((n) => <option key={n} value={n}>Ward {n}</option>)}
          </FormField>
          <Button variant="ghost" onClick={() => { const empty = { category: "", status: "", ward_no: "" }; setFilters(empty); loadReports(empty); }}>Reset</Button>
        </div>
        {locationMessage && <p className="inline-message">{locationMessage}</p>}
        <ErrorNotice>{error}</ErrorNotice>
        <div className="explore-layout">
          <section className="map-panel">
            <div className="panel-heading"><div><strong>Issue locations</strong><span>{reports.length} reports shown</span></div><span className="map-legend"><i className="legend-dot legend-dot--pending" /> Pending <i className="legend-dot legend-dot--progress" /> In progress <i className="legend-dot legend-dot--resolved" /> Resolved</span></div>
            <ReportMap reports={reports} center={center} userLocation={userLocation} />
          </section>
          <aside className="report-list-panel">
            <div className="panel-heading"><div><strong>Recent reports</strong><span>Latest community updates</span></div></div>
            {loading ? <LoadingState label="Loading reports…" /> : reports.length ? <div className="report-list">{reports.slice(0, 8).map((report) => <ReportCard report={report} compact key={report.report_id} />)}</div> : <EmptyState title="No reports found" message="Try changing the filters or be the first to report an issue in this area." action={<Link to="/report/new" className="text-link">Create a report →</Link>} />}
          </aside>
        </div>
        <div className="roadmap-note"><strong>Next development steps</strong><span>Potential future improvements include community voting, duplicate-report warnings, work-order assignment and formal repair verification.</span></div>
    </main>
  );
}
