import { AppError } from "../utils/AppError.js";
import { setUserAvatar } from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";

export async function updateAvatar(req, res) {
  if (!req.file) throw new AppError("Choose a profile picture to upload", 400);

  const newPath = req.file.storedPath;
  const oldPath = req.user.avatar_path;
  let user;
  try {
    user = await setUserAvatar(req.user.user_id, newPath);
    if (!user) throw new AppError("User account was not found", 404);
  } catch (error) {
    // Delete the new photo only if saving it failed. If it's already saved,
    // an error while removing the old one must not delete it.
    await removeUpload(newPath).catch(() => {});
    throw error;
  }

  if (oldPath && oldPath !== newPath) {
    await removeUpload(oldPath).catch((error) => console.warn("Could not remove previous avatar:", error.message));
  }
  res.json({ message: "Profile picture updated successfully", user });
}

export async function deleteAvatar(req, res) {
  const oldPath = req.user.avatar_path;
  const user = await setUserAvatar(req.user.user_id, null);
  if (!user) throw new AppError("User account was not found", 404);
  await removeUpload(oldPath).catch((error) => console.warn("Could not remove previous avatar:", error.message));
  res.json({ message: "Profile picture removed successfully", user });
}
