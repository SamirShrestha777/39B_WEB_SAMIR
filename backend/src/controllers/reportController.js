import { AppError } from "../utils/AppError.js";
import {
    validateReport,
    validateStatus,
    validateNearby,
    validateFilters,
} from "../utils/validator.js";
import {
    createReport,
    findReportById,
    listReports,
    listReportsByUser,
    listNearbyReports,
    updateReport,
    updateReportStatus,
    deleteReport,
} from "../models/reportModel.js";
import { removeUpload } from "../utils/files.js";

function parseId(value) {
    const id = Number(value);
    if (!Number.isInteger(id) || id < 1) {
        throw new AppError("Invalid report id", 400);
    }
    return id;
}

// Turns the request body into clean values for the database
function cleanReport(body) {
    return {
        category: body.category,
        title: body.title.trim(),
        description: (body.description ?? "").trim(),
        latitude: Number(body.latitude),
        longitude: Number(body.longitude),
        ward_no:
            body.ward_no === undefined || body.ward_no === null || body.ward_no === ""
                ? null
                : Number(body.ward_no),
    };
}

function readFilters(query) {
    const error = validateFilters(query);
    if (error) {
        throw new AppError(error, 400);
    }
    const filters = {};
    if (query.category !== undefined) filters.category = query.category;
    if (query.status !== undefined) filters.status = query.status;
    if (query.ward_no !== undefined) filters.ward_no = Number(query.ward_no);
    return filters;
}

function readPaging(query, defaultLimit, maxLimit) {
    const limit = Math.min(Math.max(Number(query.limit) || defaultLimit, 1), maxLimit);
    const offset = Math.max(Number(query.offset) || 0, 0);
    return { limit, offset };
}

// A hidden report is only visible to its owner and ward admins
function canSee(report, user) {
    if (report.moderation_status === "visible") return true;
    return Boolean(user) && (user.role === "ward_admin" || user.user_id === report.user_id);
}

// CREATE
export async function create(req, res) {
    const photoPath = req.file ? `reports/${req.file.filename}` : null;
    let report;
    try {
        const error = validateReport(req.body);
        if (error) throw new AppError(error, 400);
        report = await createReport(req.user.user_id, {
            ...cleanReport(req.body),
            photo_url: photoPath,
        });
    } catch (error) {
        if (photoPath) await removeUpload(photoPath).catch(() => {});
        throw error;
    }
    res.status(201).json({ message: "Report created", report });
}

// READ (all, with filters)
export async function getAll(req, res) {
    const filters = readFilters(req.query);
    const paging = readPaging(req.query, 50, 100);
    const reports = await listReports(filters, paging);
    res.json(reports);
}

// READ (my reports)
export async function getMine(req, res) {
    const reports = await listReportsByUser(req.user.user_id);
    res.json(reports);
}

// READ (map: reports near a point)
export async function getNearby(req, res) {
    const error = validateNearby(req.query);
    if (error) {
        throw new AppError(error, 400);
    }
    const filters = readFilters(req.query);
    const radiusKm = req.query.radius_km === undefined ? 2 : Number(req.query.radius_km);
    const { limit } = readPaging(req.query, 100, 200);
    const reports = await listNearbyReports(
        Number(req.query.lat),
        Number(req.query.lng),
        radiusKm,
        filters,
        limit,
    );
    res.json({
        center: { lat: Number(req.query.lat), lng: Number(req.query.lng) },
        radius_km: radiusKm,
        count: reports.length,
        reports,
    });
}

// READ (one)
export async function getById(req, res) {
    const report = await findReportById(parseId(req.params.id));
    if (!report || !canSee(report, req.user)) {
        throw new AppError("Report not found", 404);
    }
    res.json(report);
}

// UPDATE (owner only, while still Pending)
export async function update(req, res) {
    const id = parseId(req.params.id);
    const photoPath = req.file ? `reports/${req.file.filename}` : null;
    let report;
    let updated;
    try {
        report = await findReportById(id);
        if (!report) throw new AppError("Report not found", 404);
        if (report.user_id !== req.user.user_id) {
            throw new AppError("You can only edit your own reports", 403);
        }
        if (report.status !== "Pending") {
            throw new AppError("Only Pending reports can be edited", 409);
        }
        const error = validateReport(req.body);
        if (error) throw new AppError(error, 400);
        updated = await updateReport(id, {
            ...cleanReport(req.body),
            photo_url: photoPath,
        });
    } catch (error) {
        if (photoPath) await removeUpload(photoPath).catch(() => {});
        throw error;
    }

    if (photoPath && report.photo_url) {
        await removeUpload(report.photo_url).catch((cleanupError) => console.warn("Could not remove previous report image:", cleanupError.message));
    }
    res.json({ message: "Report updated", report: updated });
}

// UPDATE status (ward admin only)
export async function changeStatus(req, res) {
    const id = parseId(req.params.id);
    const error = validateStatus(req.body);
    if (error) {
        throw new AppError(error, 400);
    }
    const report = await findReportById(id);
    if (!report) {
        throw new AppError("Report not found", 404);
    }
    const updated = await updateReportStatus(id, req.body.status);
    res.json({ message: "Status updated", report: updated });
}

// DELETE (owner while Pending, or any ward admin)
export async function remove(req, res) {
    const id = parseId(req.params.id);
    const report = await findReportById(id);
    if (!report) {
        throw new AppError("Report not found", 404);
    }
    const isAdmin = req.user.role === "ward_admin";
    const isOwner = report.user_id === req.user.user_id;
    if (!isAdmin && !isOwner) {
        throw new AppError("You can only delete your own reports", 403);
    }
    if (!isAdmin && report.status !== "Pending") {
        throw new AppError("Only Pending reports can be withdrawn", 409);
    }
    await deleteReport(id);
    if (report.photo_url) await removeUpload(report.photo_url).catch(() => {});
    res.json({ message: "Report deleted", report });
}
