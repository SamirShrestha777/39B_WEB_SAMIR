import { useEffect, useState } from "react";
import announcementController from "../controllers/announcementController.js";
import AnnouncementCard from "../components/announcements/AnnouncementCard.jsx";
import Card from "../components/ui/Card.jsx";
import Button from "../components/ui/Button.jsx";
import FormField from "../components/ui/FormField.jsx";
import { ErrorNotice } from "../components/ui/Feedback.jsx";
import { uploadedAssetUrl } from "../utils/assets.js";
import ImageUploadField from "../components/ui/ImageUploadField.jsx";

const EMPTY_FORM = { title: "", body: "", ward_no: "", status: "published", image: null };

export default function AdminAnnouncements() {
  const [announcements, setAnnouncements] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [existingImage, setExistingImage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [previewImageUrl, setPreviewImageUrl] = useState("");

  async function load() {
    try {
      const result = await announcementController.listForAdmin();
      setAnnouncements(result.announcements || []);
      setError("");
    } catch (requestError) { setError(requestError.message || "Could not load announcements."); }
  }

  useEffect(() => { load(); }, []);

  useEffect(() => {
    if (!form.image) {
      setPreviewImageUrl("");
      return undefined;
    }
    const objectUrl = URL.createObjectURL(form.image);
    setPreviewImageUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [form.image]);

  function resetForm() { setForm(EMPTY_FORM); setEditingId(null); setExistingImage(""); }

  function editAnnouncement(item) {
    setEditingId(item.announcement_id);
    setForm({ title: item.title, body: item.body, ward_no: item.ward_no ? String(item.ward_no) : "", status: item.status, image: null });
    setExistingImage(item.image_path ? uploadedAssetUrl(item.image_path) : "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError("");
    try {
      const values = { ...form, ward_no: form.ward_no === "" ? null : Number(form.ward_no) };
      if (editingId) await announcementController.update(editingId, values);
      else await announcementController.create(values);
      resetForm();
      await load();
    } catch (requestError) { setError(requestError.message || "Could not save announcement."); }
    finally { setBusy(false); }
  }

  async function remove(item) {
    if (!window.confirm(`Delete the announcement “${item.title}”?`)) return;
    try { await announcementController.remove(item.announcement_id); await load(); }
    catch (requestError) { setError(requestError.message || "Could not delete announcement."); }
  }

  return (
    <main className="dashboard-main admin-announcements-page">
      <div className="dashboard-heading"><div><span className="eyebrow">Ward administration</span><h1>Manage announcements</h1><p>Create and maintain public notices for residents.</p></div></div>
      <ErrorNotice>{error}</ErrorNotice>
      <Card className="announcement-form-card">
        <div className="form-section-title"><span>＋</span><div><h2>{editingId ? "Edit announcement" : "Create announcement"}</h2><p>Published notices appear on the Community Announcements page.</p></div></div>
        <form className="form-stack" onSubmit={submit}>
          <FormField label="Announcement title" value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} minLength={3} maxLength={120} required />
          <FormField label="Announcement details" as="textarea" rows={5} value={form.body} onChange={(event) => setForm({ ...form, body: event.target.value })} maxLength={3000} required />
          <div className="form-grid-two">
            <FormField label="Ward number (optional)" type="number" min="1" max="35" value={form.ward_no} onChange={(event) => setForm({ ...form, ward_no: event.target.value })} />
            <FormField label="Publication status" as="select" value={form.status} onChange={(event) => setForm({ ...form, status: event.target.value })}><option value="published">Published</option><option value="draft">Draft</option></FormField>
          </div>
          <ImageUploadField
            id="announcement-image"
            label="Announcement image (optional)"
            value={form.image}
            onChange={(image) => { setExistingImage(""); setForm((current) => ({ ...current, image })); }}
            aspectRatio={4 / 3}
            outputWidth={1200}
            outputHeight={900}
            allowFitWholeImage
            preview={false}
            maxSize={5 * 1024 * 1024}
            buttonText="Add announcement photo"
            cropTitle="Crop announcement image"
            helperText="JPEG, PNG or WebP · up to 5 MB. Move and zoom the 4:3 preview, or fit the complete notice without cropping."
          />
          {existingImage && !previewImageUrl && <div className="announcement-existing-image"><span className="eyebrow">Current announcement image</span><img className="report-photo-preview" src={existingImage} alt="Current announcement" /></div>}
          <section className="announcement-live-preview" aria-live="polite">
            <div className="announcement-live-preview__heading">
              <span className="eyebrow">Live preview</span>
              <p>This is how the announcement card will appear to residents.</p>
            </div>
            <AnnouncementCard
              announcement={{
                announcement_id: "announcement-preview",
                title: form.title.trim() || "Your announcement title",
                body: form.body.trim() || "Your announcement description will appear here as you type.",
                ward_no: form.ward_no ? Number(form.ward_no) : null,
                status: form.status,
                author_name: "Ward Administration",
                created_at: new Date().toISOString(),
              }}
              imageSrc={previewImageUrl || existingImage || ""}
              showImagePlaceholder
            />
          </section>
          <div className="form-actions"><Button type="button" variant="outline" onClick={resetForm}>Clear</Button><Button type="submit" disabled={busy}>{busy ? "Saving…" : editingId ? "Save announcement" : "Publish announcement"}</Button></div>
        </form>
      </Card>
      <div className="admin-announcements-list-heading"><h2>Existing announcements</h2><span>{announcements.length} total</span></div>
      {announcements.length ? <div className="announcements-grid">{announcements.map((item) => <AnnouncementCard key={item.announcement_id} announcement={item} admin actions={<div className="announcement-actions"><Button size="sm" variant="outline" onClick={() => editAnnouncement(item)}>Edit</Button><Button size="sm" variant="danger" onClick={() => remove(item)}>Delete</Button></div>} />)}</div> : <Card><p className="muted">No announcements have been created yet.</p></Card>}
    </main>
  );
}
