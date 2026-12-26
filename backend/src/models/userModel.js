import pool from "../config/db.js";
export async function createUsersTable() {
    await pool.query(`
CREATE TABLE IF NOT EXISTS users (
user_id SERIAL PRIMARY KEY,
full_name VARCHAR(100) NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
password_hash TEXT NOT NULL,
role VARCHAR(20) NOT NULL DEFAULT 'citizen'
CHECK (role IN ('citizen', 'ward_admin')),
ward_no INTEGER CHECK (ward_no BETWEEN 1 AND 35),
avatar_path TEXT,
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
    // Add the column to databases created before Sprint 5 without resetting user data.
    await pool.query("ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_path TEXT");
}

const PUBLIC_COLUMNS = "user_id, full_name, email, role, ward_no, avatar_path, created_at";
export async function findByEmail(email) {
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
        email,
    ]);
    return result.rows[0];
}
export async function findById(id) {
    const result = await pool.query(
        `SELECT ${PUBLIC_COLUMNS} FROM users WHERE user_id = $1`,
        [id],
    );
    return result.rows[0];
}
// New accounts are always citizens. Ward admins are created by the seed script / database.
export async function createUser(fullName, email, passwordHash, wardNo = null, avatarPath = null) {
    const result = await pool.query(
        `INSERT INTO users (full_name, email, password_hash, ward_no, avatar_path)
VALUES ($1, $2, $3, $4, $5)
RETURNING ${PUBLIC_COLUMNS}`,
        [fullName, email, passwordHash, wardNo, avatarPath],
    );
    return result.rows[0];
}


export async function updateUserProfile(userId, { full_name, email, ward_no }) {
    const result = await pool.query(
        `UPDATE users
         SET full_name = $1, email = $2, ward_no = $3
         WHERE user_id = $4
         RETURNING ${PUBLIC_COLUMNS}`,
        [full_name, email, ward_no, userId],
    );
    return result.rows[0];
}


export async function setUserAvatar(userId, avatarPath) {
    const result = await pool.query(
        `UPDATE users SET avatar_path = $1 WHERE user_id = $2 RETURNING ${PUBLIC_COLUMNS}`,
        [avatarPath, userId],
    );
    return result.rows[0];
}
