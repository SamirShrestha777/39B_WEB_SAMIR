import pool from "../config/db.js";
try {
    // reports first, it depends on users
    await pool.query("DROP TABLE IF EXISTS reports");
    await pool.query("DROP TABLE IF EXISTS users");
    console.log("reports and users tables dropped. Restart the server to create them again.");
} finally {
    await pool.end();
}
