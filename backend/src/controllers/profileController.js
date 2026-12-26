import { AppError } from "../utils/AppError.js";
import { setUserAvatar } from "../models/userModel.js";
import { removeUpload } from "../utils/files.js";

export async function updateAvatar(req, res) {
  if (!req.file) throw new AppError("Choose a profile picture to upload", 400);

  const newPath = `avatars/${req.file.filename}`;
  const oldPath = req.user.avatar_path;
  let user;
  try {
    user = await setUserAvatar(req.user.user_id, newPath);
    if (!user) throw new AppError("User account was not found", 404);
  } catch (error) {
    // Only remove the new file when the database update failed. Once the
    // database points at it, a cleanup problem with the old file must not
    // delete the newly active avatar.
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
