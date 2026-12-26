import { useEffect, useState } from "react";
import announcementController from "../controllers/announcementController.js";
import AnnouncementCard from "../components/announcements/AnnouncementCard.jsx";
import { ErrorNotice, LoadingState } from "../components/ui/Feedback.jsx";

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    announcementController.list()
      .then((result) => { if (active) setAnnouncements(result.announcements || []); })
      .catch((requestError) => { if (active) setError(requestError.message || "Could not load announcements."); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  return (
    <main className="dashboard-main announcements-page">
      <div className="dashboard-heading"><div><span className="eyebrow">Ward updates</span><h1>Community announcements</h1><p>Important updates and notices shared by Ward Administrators.</p></div></div>
      <ErrorNotice>{error}</ErrorNotice>
      {loading ? <LoadingState label="Loading announcements…" /> : announcements.length ? (
        <div className="announcements-grid">{announcements.map((item) => <AnnouncementCard key={item.announcement_id} announcement={item} />)}</div>
      ) : <div className="announcements-empty"><span className="eyebrow">No notices yet</span><h2>Nothing new from your ward</h2><p>Published announcements will appear here when the Ward Administration shares an update.</p></div>}
    </main>
  );
}
