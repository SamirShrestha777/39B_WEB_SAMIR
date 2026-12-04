import pool from "../config/db.js";
try {
    const result = await pool.query(
        `SELECT report_id, user_id, category, title, latitude, longitude, ward_no, status, moderation_status, created_at
FROM reports ORDER BY report_id`,
    );
    console.table(result.rows);
} finally {
    await pool.end();
}
