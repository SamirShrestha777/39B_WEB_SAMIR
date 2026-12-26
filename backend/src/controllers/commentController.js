import { AppError } from "../utils/AppError.js";
import { findReportById } from "../models/reportModel.js";
import {
  createComment,
  deleteComment,
  findCommentById,
  listCommentsByReport,
  updateComment,
} from "../models/commentModel.js";

function parseId(value, label) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) throw new AppError(`Invalid ${label}`, 400);
  return id;
}

function cleanBody(value) {
  if (typeof value !== "string") throw new AppError("Comment text is required", 400);
  const body = value.trim();
  if (!body) throw new AppError("Comment cannot be empty", 400);
  if (body.length > 1000) throw new AppError("Comment must be at most 1000 characters", 400);
  return body;
}

async function accessibleReport(reportId, user) {
  const report = await findReportById(reportId);
  if (!report || (report.moderation_status === "hidden" &&
    (!user || (user.user_id !== report.user_id && user.role !== "ward_admin")))) {
    throw new AppError("Report not found", 404);
  }
  return report;
}

export async function getForReport(req, res) {
  const reportId = parseId(req.params.reportId, "report id");
  await accessibleReport(reportId, req.user);
  res.json({ comments: await listCommentsByReport(reportId) });
}

export async function addForReport(req, res) {
  const reportId = parseId(req.params.reportId, "report id");
  await accessibleReport(reportId, req.user);
  const comment = await createComment(reportId, req.user.user_id, cleanBody(req.body?.body));
  res.status(201).json({ message: "Comment added", comment });
}

export async function edit(req, res) {
  const commentId = parseId(req.params.commentId, "comment id");
  const comment = await findCommentById(commentId);
  if (!comment) throw new AppError("Comment not found", 404);
  if (comment.user_id !== req.user.user_id) throw new AppError("You can only edit your own comments", 403);
  const updated = await updateComment(commentId, cleanBody(req.body?.body));
  res.json({ message: "Comment updated", comment: updated });
}

export async function remove(req, res) {
  const commentId = parseId(req.params.commentId, "comment id");
  const comment = await findCommentById(commentId);
  if (!comment) throw new AppError("Comment not found", 404);
  if (comment.user_id !== req.user.user_id && req.user.role !== "ward_admin") {
    throw new AppError("You can only delete your own comments", 403);
  }
  await deleteComment(commentId);
  res.json({ message: "Comment deleted" });
}
