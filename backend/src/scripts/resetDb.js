import pool from "../config/db.js";

try {
    // Drop dependent tables before their parent tables so foreign keys do not block reset.
    await pool.query("DROP TABLE IF EXISTS report_comments");
    await pool.query("DROP TABLE IF EXISTS ward_announcements");
    await pool.query("DROP TABLE IF EXISTS reports");
    await pool.query("DROP TABLE IF EXISTS users");
    console.log("Sprint 5 tables dropped. Restart the server to recreate the schema.");
} finally {
    await pool.end();
}
