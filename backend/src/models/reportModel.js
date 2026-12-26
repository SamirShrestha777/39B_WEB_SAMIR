import pool from "../config/db.js";

export async function createReportsTable() {
    await pool.query(`
CREATE TABLE IF NOT EXISTS reports (
report_id SERIAL PRIMARY KEY,
user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
order_id INTEGER,
category VARCHAR(30) NOT NULL
CHECK (category IN ('pothole', 'sinkhole', 'street_light', 'garbage', 'water_leak', 'other')),
title VARCHAR(120) NOT NULL,
description TEXT NOT NULL DEFAULT '',
latitude DOUBLE PRECISION NOT NULL CHECK (latitude BETWEEN -90 AND 90),
longitude DOUBLE PRECISION NOT NULL CHECK (longitude BETWEEN -180 AND 180),
ward_no INTEGER CHECK (ward_no BETWEEN 1 AND 35),
photo_url TEXT,
status VARCHAR(20) NOT NULL DEFAULT 'Pending'
CHECK (status IN ('Pending', 'In Progress', 'Resolved')),
moderation_status VARCHAR(20) NOT NULL DEFAULT 'visible'
CHECK (moderation_status IN ('visible', 'hidden')),
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
    // Upgrade databases created before Sprint 5 without deleting existing report data.
    await pool.query("ALTER TABLE reports ADD COLUMN IF NOT EXISTS photo_url TEXT");
    // order_id is reserved for a future work-order relationship; photo_url stores Sprint 5 report evidence paths.
    await pool.query(
        "CREATE INDEX IF NOT EXISTS idx_reports_location ON reports (latitude, longitude)",
    );
    await pool.query(
        "CREATE INDEX IF NOT EXISTS idx_reports_status ON reports (status)",
    );
}

const SELECT_REPORT = `
SELECT r.report_id, r.user_id, u.full_name AS reporter_name, r.order_id,
r.category, r.title, r.description, r.latitude, r.longitude, r.ward_no,
r.photo_url, r.status, r.moderation_status, r.created_at,
u.avatar_path AS reporter_avatar_path
FROM reports r
JOIN users u ON u.user_id = r.user_id`;

// Builds " AND r.category = $n ..." for the optional filters. Mutates params.
function filterSql(filters, params) {
    let sql = "";
    for (const key of ["category", "status", "ward_no"]) {
        if (filters[key] !== undefined) {
            params.push(filters[key]);
            sql += ` AND r.${key} = $${params.length}`;
        }
    }
    return sql;
}

export async function createReport(userId, data) {
    const result = await pool.query(
        `INSERT INTO reports (user_id, category, title, description, latitude, longitude, ward_no, photo_url)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
RETURNING report_id`,
        [
            userId,
            data.category,
            data.title,
            data.description,
            data.latitude,
            data.longitude,
            data.ward_no,
            data.photo_url ?? null,
        ],
    );
    return findReportById(result.rows[0].report_id);
}

export async function findReportById(id) {
    const result = await pool.query(`${SELECT_REPORT} WHERE r.report_id = $1`, [
        id,
    ]);
    return result.rows[0];
}

// Hidden (moderated) reports only show up when includeHidden is true (ward admin)
export async function listReports(filters, { limit, offset }, includeHidden = false) {
    const params = [];
    let where = "WHERE 1 = 1";
    if (!includeHidden) {
        where += " AND r.moderation_status = 'visible'";
    }
    where += filterSql(filters, params);
    params.push(limit, offset);
    const result = await pool.query(
        `${SELECT_REPORT} ${where}
ORDER BY r.created_at DESC
LIMIT $${params.length - 1} OFFSET $${params.length}`,
        params,
    );
    return result.rows;
}

export async function listReportsByUser(userId) {
    const result = await pool.query(
        `${SELECT_REPORT} WHERE r.user_id = $1 ORDER BY r.created_at DESC`,
        [userId],
    );
    return result.rows;
}

// Map feature: reports within radiusKm of a point, closest first.
// Bounding box uses the indexes first, then the haversine formula does the exact distance.
export async function listNearbyReports(lat, lng, radiusKm, filters, limit) {
    const dLat = radiusKm / 111.32;
    const dLng = radiusKm / (111.32 * Math.cos((lat * Math.PI) / 180));
    const params = [lat, lng, lat - dLat, lat + dLat, lng - dLng, lng + dLng];
    const extra = filterSql(filters, params);
    params.push(radiusKm, limit);
    const result = await pool.query(
        `SELECT * FROM (
SELECT r.report_id, r.user_id, u.full_name AS reporter_name, r.order_id,
r.category, r.title, r.description, r.latitude, r.longitude, r.ward_no,
r.photo_url, r.status, r.moderation_status, r.created_at,
u.avatar_path AS reporter_avatar_path,
6371 * acos(LEAST(1, GREATEST(-1,
cos(radians($1)) * cos(radians(r.latitude)) * cos(radians(r.longitude) - radians($2))
+ sin(radians($1)) * sin(radians(r.latitude))
))) AS distance_km
FROM reports r
JOIN users u ON u.user_id = r.user_id
WHERE r.moderation_status = 'visible'
AND r.latitude BETWEEN $3 AND $4
AND r.longitude BETWEEN $5 AND $6${extra}
) nearby
WHERE distance_km <= $${params.length - 1}
ORDER BY distance_km ASC
LIMIT $${params.length}`,
        params,
    );
    return result.rows;
}

export async function updateReport(id, data) {
    await pool.query(
        `UPDATE reports
SET category = $1, title = $2, description = $3,
latitude = $4, longitude = $5, ward_no = $6,
photo_url = COALESCE($7, photo_url)
WHERE report_id = $8`,
        [
            data.category,
            data.title,
            data.description,
            data.latitude,
            data.longitude,
            data.ward_no,
            data.photo_url ?? null,
            id,
        ],
    );
    return findReportById(id);
}

export async function updateReportStatus(id, status) {
    await pool.query("UPDATE reports SET status = $1 WHERE report_id = $2", [
        status,
        id,
    ]);
    return findReportById(id);
}

export async function deleteReport(id) {
    await pool.query("DELETE FROM reports WHERE report_id = $1", [id]);
}
