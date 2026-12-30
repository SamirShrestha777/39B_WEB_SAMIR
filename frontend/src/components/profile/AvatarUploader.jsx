import { useEffect, useState } from "react";
import { profileApi } from "../../api/profile.js";
import { useAuth } from "../../hooks/useAuth.js";
import Avatar from "../ui/Avatar.jsx";
import Button from "../ui/Button.jsx";
import ImageUploadField from "../ui/ImageUploadField.jsx";

const MAX_FILE_SIZE = 2 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function AvatarManager() {
  const { user, refreshUser } = useAuth();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!file) {
      setPreview("");
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function chooseFile(selected) {
    setError("");
    setMessage("");
    if (!selected) {
      setFile(null);
      return;
    }
    if (!ACCEPTED_TYPES.includes(selected.type)) {
      setFile(null);
      setError("Choose a JPEG, PNG or WebP image.");
      return;
    }
    if (selected.size > MAX_FILE_SIZE) {
      setFile(null);
      setError("Profile pictures must be 2 MB or smaller.");
      return;
    }
    setFile(selected);
  }

  async function saveAvatar() {
    if (!file) {
      setError("Choose an image first.");
      return;
    }
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await profileApi.uploadAvatar(file);
      await refreshUser();
      setFile(null);
      setMessage("Your profile picture has been updated.");
    } catch (requestError) {
      setError(requestError.message || "Could not update your profile picture.");
    } finally {
      setBusy(false);
    }
  }

  async function removeAvatar() {
    if (!window.confirm("Remove your current profile picture?")) return;
    setBusy(true);
    setError("");
    setMessage("");
    try {
      await profileApi.deleteAvatar();
      await refreshUser();
      setFile(null);
      setMessage("Your profile picture has been removed.");
    } catch (requestError) {
      setError(requestError.message || "Could not remove your profile picture.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="avatar-manager" aria-labelledby="avatar-manager-title">
      <div className="avatar-manager__current">
        <Avatar avatarPath={user?.avatar_path} src={preview || undefined} name={user?.full_name} size={88} />
        <div>
          <span className="eyebrow">Profile image</span>
          <h3 id="avatar-manager-title">Your public profile picture</h3>
          <p>JPEG, PNG or WebP · up to 2 MB. It appears beside your reports and comments.</p>
        </div>
      </div>
      <ImageUploadField
        id="profile-avatar-upload"
        label="Change profile picture"
        value={file}
        onChange={chooseFile}
        aspectRatio={1}
        cropShape="circle"
        outputWidth={512}
        outputHeight={512}
        maxSize={MAX_FILE_SIZE}
        disabled={busy}
        preview={false}
        buttonText="Choose a picture"
        cropTitle="Crop your profile picture"
        helperText="JPEG, PNG or WebP · up to 2 MB. Drag to position and zoom to crop."
      />
      {error && <p className="avatar-manager__message avatar-manager__message--error" role="alert">{error}</p>}
      {message && <p className="avatar-manager__message" role="status">{message}</p>}
      <div className="avatar-manager__actions">
        <Button type="button" onClick={saveAvatar} disabled={!file || busy}>{busy ? "Saving…" : "Save picture"}</Button>
        {user?.avatar_path && <Button type="button" variant="danger" onClick={removeAvatar} disabled={busy}>Remove picture</Button>}
      </div>
    </section>
  );
}
