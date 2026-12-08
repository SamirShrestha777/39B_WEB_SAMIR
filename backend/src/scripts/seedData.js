import bcrypt from "bcryptjs";
import pool from "../config/db.js";
import { initDb } from "../config/initDb.js";
import { seedUsers, seedReports } from "../data/seedReports.js";

try {
    await initDb();

    const ids = {};
    for (const u of seedUsers) {
        const hash = await bcrypt.hash(u.password, 10);
        const result = await pool.query(
            `INSERT INTO users (full_name, email, password_hash, role, ward_no)
VALUES ($1, $2, $3, $4, $5)
ON CONFLICT (email) DO UPDATE SET email = EXCLUDED.email
RETURNING user_id`,
            [u.full_name, u.email, hash, u.role, u.ward_no],
        );
        ids[u.email] = result.rows[0].user_id;
    }
    console.log("Users ready:", Object.keys(ids).join(", "));

    const { rows } = await pool.query("SELECT COUNT(*)::int AS n FROM reports");
    if (rows[0].n === 0) {
        for (const r of seedReports) {
            await pool.query(
                `INSERT INTO reports (user_id, category, title, description, latitude, longitude, ward_no)
VALUES ($1, $2, $3, $4, $5, $6, $7)`,
                [ids[r.by], r.category, r.title, r.description, r.latitude, r.longitude, r.ward_no],
            );
        }
        console.log(`Inserted ${seedReports.length} sample reports`);
    } else {
        console.log("Reports table already has data, skipped sample reports");
    }
} finally {
    await pool.end();
}
