import { AppError } from "../utils/AppError.js";
import { removeUpload } from "../utils/files.js";
import {
  createAnnouncement,
  deleteAnnouncement,
  findAnnouncementById,
  listAllAnnouncements,
  listPublishedAnnouncements,
  updateAnnouncement,
} from "../models/announcementModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) throw new AppError("Invalid announcement id", 400);
  return id;
}

function cleanAnnouncement(body) {
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  const description = typeof body?.body === "string" ? body.body.trim() : "";
  const wardValue = body?.ward_no;
  const wardNo = wardValue === undefined || wardValue === null || wardValue === "" ? null : Number(wardValue);
  const status = body?.status || "published";
  if (title.length < 3 || title.length > 120) throw new AppError("Title must be between 3 and 120 characters", 400);
  if (!description || description.length > 3000) throw new AppError("Announcement details are required and must be at most 3000 characters", 400);
  if (wardNo !== null && (!Number.isInteger(wardNo) || wardNo < 1 || wardNo > 35)) {
    throw new AppError("Ward number must be a whole number between 1 and 35", 400);
  }
  if (!["draft", "published"].includes(status)) throw new AppError("Status must be draft or published", 400);
  return { title, body: description, ward_no: wardNo, status };
}

export async function getPublished(req, res) {
  res.json({ announcements: await listPublishedAnnouncements() });
}

export async function getAllForAdmin(req, res) {
  res.json({ announcements: await listAllAnnouncements() });
}

export async function create(req, res) {
  const imagePath = req.file ? `announcements/${req.file.filename}` : null;
  let announcement;
  try {
    announcement = await createAnnouncement({
      ...cleanAnnouncement(req.body),
      created_by: req.user.user_id,
      image_path: imagePath,
    });
  } catch (error) {
    if (imagePath) await removeUpload(imagePath).catch(() => {});
    throw error;
  }
  res.status(201).json({ message: "Announcement created", announcement });
}

export async function update(req, res) {
  const id = parseId(req.params.id);
  const imagePath = req.file ? `announcements/${req.file.filename}` : null;
  let existing;
  let announcement;
  try {
    existing = await findAnnouncementById(id);
    if (!existing) throw new AppError("Announcement not found", 404);
    announcement = await updateAnnouncement(id, {
      ...cleanAnnouncement(req.body),
      image_path: imagePath,
    });
  } catch (error) {
    if (imagePath) await removeUpload(imagePath).catch(() => {});
    throw error;
  }

  if (imagePath && existing.image_path) {
    await removeUpload(existing.image_path).catch((cleanupError) => console.warn("Could not remove previous announcement image:", cleanupError.message));
  }
  res.json({ message: "Announcement updated", announcement });
}

export async function remove(req, res) {
  const id = parseId(req.params.id);
  const existing = await findAnnouncementById(id);
  if (!existing) throw new AppError("Announcement not found", 404);
  await deleteAnnouncement(id);
  if (existing.image_path) await removeUpload(existing.image_path).catch(() => {});
  res.json({ message: "Announcement deleted" });
}
