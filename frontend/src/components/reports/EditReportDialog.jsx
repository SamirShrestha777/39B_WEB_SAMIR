import { useState } from "react";
import Button from "../ui/Button.jsx";
import FormField from "../ui/FormField.jsx";
import { ErrorNotice } from "../ui/Feedback.jsx";
import reportController from "../../controllers/reportController.js";
import { REPORT_CATEGORIES } from "../../utils/reportHelpers.js";
import ImageUploadField from "../ui/ImageUploadField.jsx";

export default function EditReportDialog({ report, onClose, onSaved }) {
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
          <ImageUploadField
            id="edit-report-photo"
            label="Replace issue photograph (optional)"
            value={values.photo || null}
            onChange={(photo) => setValues((current) => ({ ...current, photo }))}
            aspectRatio={4 / 3}
            outputWidth={1600}
            outputHeight={1200}
            maxSize={5 * 1024 * 1024}
            buttonText="Replace issue photograph"
            cropTitle="Crop report photograph"
            helperText="JPEG, PNG or WebP · up to 5 MB. Crop the evidence image before saving."
          />
          <div className="coordinate-box"><span>Saved map location</span><strong>{Number(values.latitude).toFixed(5)}, {Number(values.longitude).toFixed(5)}</strong><small>Location editing is not included in this quick edit form.</small></div>
          <div className="form-actions"><Button variant="outline" onClick={onClose}>Cancel</Button><Button type="submit" disabled={busy}>{busy ? "Saving…" : "Save changes"}</Button></div>
        </form>
      </div>
    </div>
  );
}

