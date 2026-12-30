import { useMemo } from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button.jsx";
import AccountSummary from "../components/ui/AccountSummary.jsx";
import FormField from "../components/ui/Input.jsx";
import ReportCard from "../components/reports/ReportCard.jsx";
import ReportMap, { MapPicker } from "../components/reports/ReportMap.jsx";
import { EmptyState, ErrorNotice, LoadingState } from "../components/ui/Feedback.jsx";
import { REPORT_CATEGORIES, REPORT_STATUSES } from "../utils/reportHelpers.js";
import { useAuth } from "../hooks/useAuth.js";
import { RADIUS_KM, useNearbyReports } from "../hooks/useNearbyReports.js";

export default function Dashboard() {
  const { user } = useAuth();
  const { reports, filters, center, loading, error, locationMessage, userLocation, locating, picking, setPicking, searching, needsLocation, showAround, handleNearby, applyFilter, resetFilters } = useNearbyReports(user);
  const stats = useMemo(() => ({
    total: reports.length,
    pending: reports.filter((item) => item.status === "Pending").length,
    progress: reports.filter((item) => item.status === "In Progress").length,
    resolved: reports.filter((item) => item.status === "Resolved").length,
  }), [reports]);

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
          <Button variant="ghost" onClick={resetFilters}>Reset</Button>
        </div>
        {locationMessage && <p className="inline-message">{locationMessage}</p>}
        <ErrorNotice>{error}</ErrorNotice>
        {needsLocation && (
          <div className="location-prompt">
            <h3>Turn on location to see issues near you</h3>
            <div className="location-prompt__actions">
              <Button type="button" onClick={handleNearby}>Try again</Button>
              <Button type="button" variant="outline" onClick={() => setPicking((open) => !open)}>Pick on map</Button>
              <Button type="button" variant="outline" onClick={() => document.querySelectorAll(".filter-bar select")[2]?.focus()}>Browse by ward</Button>
            </div>
            {picking && (
              <MapPicker
                value={{ latitude: center[0], longitude: center[1] }}
                onChange={(point) => showAround(point, `Showing issues within ${RADIUS_KM} km of your chosen point.`)}
              />
            )}
          </div>
        )}
        <div className="explore-layout">
          <section className="map-panel">
            <div className="panel-heading"><div><strong>Issue locations</strong><span>{reports.length} reports shown</span></div><span className="map-legend"><i className="legend-dot legend-dot--pending" /> Pending <i className="legend-dot legend-dot--progress" /> In progress <i className="legend-dot legend-dot--resolved" /> Resolved</span></div>
            <ReportMap reports={reports} center={center} userLocation={userLocation} />
          </section>
          <aside className="report-list-panel">
            <div className="panel-heading"><div><strong>Recent reports</strong><span>{searching ? "Search results from all areas" : `Within ${RADIUS_KM} km, plus your own reports`}</span></div></div>
            {loading ? <LoadingState skeleton label="Loading reports…" /> : reports.length ? <div className="report-list">{reports.slice(0, 8).map((report) => <ReportCard report={report} compact key={report.report_id} />)}</div> : <EmptyState title="No reports found" message="Try changing the filters or be the first to report an issue in this area." action={<Link to="/report/new" className="text-link">Create a report →</Link>} />}
          </aside>
        </div>
        <div className="roadmap-note"><strong>Next development steps</strong><span>Potential future improvements include community voting, duplicate-report warnings, work-order assignment and formal repair verification.</span></div>
    </main>
  );
}
