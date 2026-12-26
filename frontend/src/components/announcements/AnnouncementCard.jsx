import { useEffect, useState } from "react";
import Avatar from "../profile/Avatar.jsx";
import { uploadedAssetUrl } from "../../utils/assets.js";
import { formatDate } from "../../utils/formatters.js";

export default function AnnouncementCard({
  announcement,
  admin = false,
  actions = null,
  imageSrc = "",
  showImagePlaceholder = false,
}) {
  const [imageOpen, setImageOpen] = useState(false);
  const resolvedImage = imageSrc || (announcement.image_path ? uploadedAssetUrl(announcement.image_path) : "");

  useEffect(() => {
    if (!imageOpen) return undefined;
    function handleKeyDown(event) {
      if (event.key === "Escape") setImageOpen(false);
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [imageOpen]);

  return (
    <>
      <article className="announcement-card">
        {resolvedImage ? (
          <button
            type="button"
            className="announcement-card__image-button"
            onClick={() => setImageOpen(true)}
            aria-label={`View full image for ${announcement.title || "announcement"}`}
          >
            <img className="announcement-card__image" src={resolvedImage} alt={`${announcement.title || "Announcement"} image`} loading="lazy" />
            <span className="announcement-card__image-hint">View full image</span>
          </button>
        ) : showImagePlaceholder ? (
          <div className="announcement-card__image-placeholder">
            <span aria-hidden="true">▧</span>
            <small>Announcement image preview</small>
          </div>
        ) : null}
        <div className="announcement-card__body">
          <div className="announcement-card__top">
            <span className="eyebrow">{announcement.ward_no ? `Ward ${announcement.ward_no}` : "Community notice"}</span>
            {admin && <span className={`announcement-status announcement-status--${announcement.status}`}>{announcement.status}</span>}
          </div>
          <h2>{announcement.title}</h2>
          <p>{announcement.body}</p>
          <div className="announcement-card__footer">
            <div className="announcement-author">
              <Avatar avatarPath={announcement.author_avatar_path} name={announcement.author_name} size={30} />
              <span><strong>{announcement.author_name || "Ward Administration"}</strong><small>{formatDate(announcement.created_at)}</small></span>
            </div>
            {actions}
          </div>
        </div>
      </article>

      {imageOpen && resolvedImage && (
        <div className="announcement-lightbox" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setImageOpen(false)}>
          <section className="announcement-lightbox__dialog" role="dialog" aria-modal="true" aria-label={`${announcement.title || "Announcement"} full image`}>
            <button type="button" className="announcement-lightbox__close" onClick={() => setImageOpen(false)} aria-label="Close full image">×</button>
            <img src={resolvedImage} alt={`${announcement.title || "Announcement"} full-size image`} />
            <p>{announcement.title || "Announcement image"}</p>
          </section>
        </div>
      )}
    </>
  );
}
