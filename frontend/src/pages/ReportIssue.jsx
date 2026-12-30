import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Lottie } from "lottie-react";
import Button from "../components/ui/Button.jsx";
import FormField from "../components/ui/Input.jsx";
import Card from "../components/ui/Card.jsx";
import { MapPicker } from "../components/reports/ReportMap.jsx";
import { ErrorNotice } from "../components/ui/Feedback.jsx";
import reportController from "../api/reports.js";
import { REPORT_CATEGORIES, DEFAULT_MAP_CENTER } from "../utils/reportHelpers.js";
import { getCurrentPosition } from "../utils/geolocation.js";
import ImageUploadField from "../components/ui/ImageUploadField.jsx";

export default function ReportIssue() {
  const navigate = useNavigate();
  const [values, setValues] = useState({
    category: "pothole", title: "", description: "",
    latitude: DEFAULT_MAP_CENTER[0], longitude: DEFAULT_MAP_CENTER[1], ward_no: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locationMessage, setLocationMessage] = useState("");
  const [locationError, setLocationError] = useState("");
  const [locationAccuracy, setLocationAccuracy] = useState(null);
  const [locationSource, setLocationSource] = useState("manual");

  function update(key, value) { setValues((current) => ({ ...current, [key]: value })); }

  async function useLocation() {
    if (locating) return;
    setLocating(true);
    setLocationError("");
    setLocationMessage("Checking browser permission and detecting your location…");
    try {
      const position = await getCurrentPosition();
      setValues((current) => ({ ...current, latitude: position.latitude, longitude: position.longitude }));
      setLocationAccuracy(position.accuracy);
      setLocationSource("current");
      setLocationMessage(position.accuracy
        ? `Location found (about ${position.accuracy} m accuracy). Check the pin before submitting.`
        : "Location found. Check the pin before submitting.");
    } catch (locationError) {
      setLocationMessage("");
      setLocationError(locationError.message || "Could not detect your location.");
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
            <ImageUploadField
              id="report-photo"
              label="Attach issue photograph (optional)"
              value={values.photo}
              onChange={(photo) => update("photo", photo)}
              aspectRatio={4 / 3}
              outputWidth={1600}
              outputHeight={1200}
              maxSize={4 * 1024 * 1024}
              buttonText="Add issue photograph"
              cropTitle="Crop report photograph"
              helperText="JPEG, PNG or WebP · up to 4 MB. Crop the important part of the issue before attaching it."
            />
            <div className="form-actions"><Button variant="outline" onClick={() => navigate(-1)}>Cancel</Button><Button type="submit" size="lg" disabled={busy}>{busy ? "Submitting…" : "Submit report"} <span>→</span></Button></div>
          </Card>
          <Card className="location-card">
            <div className="form-section-title"><span>02</span><div><h2>Pin the location</h2><p>Place the marker where the issue is happening.</p></div></div>
            <Button type="button" variant="outline" onClick={useLocation} disabled={locating}>{locating ? <><Lottie as="span" src="/location.json" className="location-anim" autoplay loop aria-hidden="true" />Finding location…</> : "⌖ Use my current location"}</Button>
            {locationMessage && <p className="location-feedback location-feedback--success" role="status">{locationMessage}</p>}
            {locationError && <div className="location-feedback location-feedback--error" role="alert"><span>{locationError}</span><small>You can still click the map to choose the location manually.</small></div>}
            <MapPicker
              value={{ latitude: values.latitude, longitude: values.longitude }}
              isCurrentLocation={locationSource === "current"}
              locationAccuracy={locationAccuracy}
              onChange={(point) => { setValues((current) => ({ ...current, ...point })); setLocationSource("manual"); setLocationMessage("Map pin position selected manually."); setLocationError(""); }}
            />
            <p className="map-help">Map data © OpenStreetMap contributors. You can drag the map and click to set the report location.</p>
          </Card>
        </form>
    </main>
  );
}
