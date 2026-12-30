import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button.jsx";
import AccountSummary from "../components/ui/AccountSummary.jsx";
import FormField from "../components/ui/Input.jsx";
import ReportCard from "../components/reports/ReportCard.jsx";
import ReportMap from "../components/reports/ReportMap.jsx";
import { EmptyState, ErrorNotice, SkeletonList, SuccessPopup } from "../components/ui/Feedback.jsx";
import reportController from "../api/reports.js";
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

  const isAdmin = user?.role === "ward_admin";
  const [scope, setScope] = useState(isAdmin ? "all" : "nearby");
  const latest = useRef(0);
  const [welcome] = useState(() => sessionStorage.getItem("accountCreated") === "1");
  useEffect(() => { sessionStorage.removeItem("accountCreated"); }, []);

  // Citizens see reports within 3 km. "All areas" or a ward filter searches further.
  async function loadReports(nextFilters = filters, nextScope = scope) {
    const request = ++latest.current;
    setLoading(true);
    setError("");
    setLocationMessage("");
    try {
      let list;
      if (nextScope === "all" || nextFilters.ward_no) {
        list = await reportController.list(nextFilters);
      } else {
        setLocating(true);
        const position = await getCurrentPosition();
        setCenter([position.latitude, position.longitude]);
        setUserLocation(position);
        const result = await reportController.nearby({ lat: position.latitude, lng: position.longitude, radius_km: 3, ...nextFilters });
        list = [...(result.reports || [])].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        if (request === latest.current) setLocationMessage("Showing reports within 3 km of you.");
      }
      if (request === latest.current) setReports(Array.isArray(list) ? list : []);
    } catch (requestError) {
      if (request !== latest.current) return;
      setReports([]);
      setError(`${requestError.message || "Could not load reports."} Allow location access to see nearby reports, or choose All areas.`);
    } finally {
      if (request === latest.current) { setLoading(false); setLocating(false); }
    }
  }

  useEffect(() => { loadReports(); }, []);

  function applyFilter(key, value) {
    const next = { ...filters, [key]: value };
    setFilters(next);
    loadReports(next);
  }

  return (
    <main className="dashboard-main">
        {welcome && <SuccessPopup>Account created successfully</SuccessPopup>}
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
          <Button type="button" variant="outline" onClick={() => { setScope("nearby"); loadReports({ ...filters, ward_no: "" }, "nearby"); setFilters({ ...filters, ward_no: "" }); }} disabled={locating}>{locating ? "Finding your location…" : "⌖ Use my location"}</Button>
        </div>
        <div className="filter-bar">
          <FormField label="Area" as="select" value={filters.ward_no ? "all" : scope} onChange={(e) => { const next = { ...filters, ward_no: "" }; setFilters(next); setScope(e.target.value); loadReports(next, e.target.value); }}>
            <option value="nearby">Within 3 km</option><option value="all">All areas</option>
          </FormField>
          <FormField label="Category" as="select" value={filters.category} onChange={(e) => applyFilter("category", e.target.value)}>
            <option value="">All categories</option>{REPORT_CATEGORIES.map((item) => <option value={item.value} key={item.value}>{item.label}</option>)}
          </FormField>
          <FormField label="Status" as="select" value={filters.status} onChange={(e) => applyFilter("status", e.target.value)}>
            <option value="">All statuses</option>{REPORT_STATUSES.map((item) => <option key={item}>{item}</option>)}
          </FormField>
          <FormField label="Ward" as="select" value={filters.ward_no} onChange={(e) => applyFilter("ward_no", e.target.value)}>
            <option value="">All wards</option>{Array.from({ length: 35 }, (_, index) => index + 1).map((n) => <option key={n} value={n}>Ward {n}</option>)}
          </FormField>
          <Button variant="ghost" onClick={() => { const empty = { category: "", status: "", ward_no: "" }; const area = isAdmin ? "all" : "nearby"; setFilters(empty); setScope(area); loadReports(empty, area); }}>Reset</Button>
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
            {loading ? <SkeletonList label="Loading reports…" /> : reports.length ? <div className="report-list">{reports.slice(0, 8).map((report) => <ReportCard report={report} compact key={report.report_id} />)}</div> : <EmptyState title="No reports found" message="Try changing the filters or be the first to report an issue in this area." action={<Link to="/report/new" className="text-link">Create a report →</Link>} />}
          </aside>
        </div>
        <div className="roadmap-note"><strong>Next development steps</strong><span>Potential future improvements include community voting, duplicate-report warnings, work-order assignment and formal repair verification.</span></div>
    </main>
  );
}
