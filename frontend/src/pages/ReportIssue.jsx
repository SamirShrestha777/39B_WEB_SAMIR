import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/ui/Button.jsx";
import FormField from "../components/ui/FormField.jsx";
import Card from "../components/ui/Card.jsx";
import { MapPicker } from "../components/reports/ReportMap.jsx";
import { ErrorNotice } from "../components/ui/Feedback.jsx";
import reportController from "../controllers/reportController.js";
import { REPORT_CATEGORIES, DEFAULT_MAP_CENTER } from "../utils/reportHelpers.js";
import { getCurrentPosition } from "../utils/geolocation.js";

export default function ReportIssue() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    category: "pothole", title: "", description: "",
    latitude: DEFAULT_MAP_CENTER[0], longitude: DEFAULT_MAP_CENTER[1], ward_no: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [locating, setLocating] = useState(false);

  function update(key, value) { setValues((current) => ({ ...current, [key]: value })); }

  async function useLocation() {
    setLocating(true);
    setError("");
    try {
      const position = await getCurrentPosition();
      setValues((current) => ({ ...current, latitude: position.latitude, longitude: position.longitude }));
    } catch (locationError) {
      setError(locationError.message);
    } finally {
      setLocating(false);
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (values.title.trim().length < 3) { setError("Add a title with at least 3 characters."); return; }
    setBusy(true);
    try {
      const result = await reportController.create(values);
      navigate(`/reports/${result.report?.report_id || result.report_id}`, { replace: true, state: { created: true } });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="form-page">
        <div className="form-page-heading"><Link to="/dashboard" className="back-link">← Back to issue map</Link><span className="eyebrow">Help your neighbourhood</span><h1>Report a local issue</h1><p>Share what you noticed and mark the exact location so others can understand the problem.</p></div>
        <form className="report-form-layout" onSubmit={handleSubmit}>
          <Card className="report-form-card">
            <div className="form-section-title"><span>01</span><div><h2>Issue details</h2><p>Describe the problem clearly.</p></div></div>
            <ErrorNotice>{error}</ErrorNotice>
            <FormField label="Issue category" as="select" value={values.category} onChange={(e) => update("category", e.target.value)}>
              {REPORT_CATEGORIES.map((category) => <option key={category.value} value={category.value}>{category.label}</option>)}
            </FormField>
            <FormField label="Report title" placeholder="e.g. Deep pothole near Baneshwor Chowk" value={values.title} onChange={(e) => update("title", e.target.value)} maxLength={120} required />
            <FormField label="Description" as="textarea" rows={5} placeholder="What happened? Add a useful landmark or detail." value={values.description} onChange={(e) => update("description", e.target.value)} maxLength={1000} />
            <div className="form-grid-two">
              <FormField label="Ward number (optional)" type="number" min="1" max="35" placeholder="1–35" value={values.ward_no} onChange={(e) => update("ward_no", e.target.value)} />
              <div className="coordinate-box"><span>Selected coordinates</span><strong>{Number(values.latitude).toFixed(5)}, {Number(values.longitude).toFixed(5)}</strong><small>Click on the map to move the pin.</small></div>
            </div>
            <div className="sprint-note"><strong>Photo attachments are not enabled in this version.</strong><span>The current API saves the category, description and map coordinates. Image upload needs a dedicated storage endpoint before files can be submitted.</span></div>
            <div className="form-actions"><Button variant="outline" onClick={() => navigate(-1)}>Cancel</Button><Button type="submit" size="lg" disabled={busy}>{busy ? "Submitting…" : "Submit report"} <span>→</span></Button></div>
          </Card>
          <Card className="location-card">
            <div className="form-section-title"><span>02</span><div><h2>Pin the location</h2><p>Place the marker where the issue is happening.</p></div></div>
            <Button variant="outline" onClick={useLocation} disabled={locating}>{locating ? "Finding location…" : "⌖ Use my current location"}</Button>
            <MapPicker value={{ latitude: values.latitude, longitude: values.longitude }} onChange={(point) => setValues((current) => ({ ...current, ...point }))} />
            <p className="map-help">Map data © OpenStreetMap contributors. You can drag the map and click to set the report location.</p>
          </Card>
        </form>
    </main>
  );
}
