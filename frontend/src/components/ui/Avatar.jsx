import { useEffect, useState } from "react";
import { uploadedAssetUrl } from "../../utils/assets.js";

function getInitials(name = "") {
  return name.trim().split(/\s+/).filter(Boolean).slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase()).join("") || "HS";
}

export default function Avatar({ avatarPath, src, name = "Community member", size = 42, className = "" }) {
  const [imageFailed, setImageFailed] = useState(false);
  const imageUrl = src || uploadedAssetUrl(avatarPath);

  useEffect(() => setImageFailed(false), [imageUrl]);

  const style = { width: size, height: size, minWidth: size, fontSize: Math.max(11, size * 0.32) };
  if (imageUrl && !imageFailed) {
    return (
      <img
        className={`user-avatar ${className}`.trim()}
        src={imageUrl}
        alt={`${name}'s profile picture`}
        width={size}
        height={size}
        style={style}
        loading="lazy"
        onError={() => setImageFailed(true)}
      />
    );
  }

  return (
    <span className={`user-avatar user-avatar--fallback ${className}`.trim()} style={style} aria-label={`${name} profile placeholder`}>
      {getInitials(name)}
    </span>
  );
}
