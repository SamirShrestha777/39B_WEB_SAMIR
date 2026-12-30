import pool from "../config/db.js";

export async function createPasswordResetsTable() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS password_resets (
            user_id INTEGER PRIMARY KEY REFERENCES users(user_id) ON DELETE CASCADE,
            token_hash TEXT NOT NULL,
            expires_at TIMESTAMPTZ NOT NULL,
            created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
    `);
}

// One row per user. Returns false if a link was already sent in the last minute.
export async function saveResetToken(userId, tokenHash) {
    const result = await pool.query(
        `INSERT INTO password_resets (user_id, token_hash, expires_at)
         VALUES ($1, $2, NOW() + INTERVAL '15 minutes')
         ON CONFLICT (user_id) DO UPDATE
         SET token_hash = EXCLUDED.token_hash, expires_at = EXCLUDED.expires_at, created_at = NOW()
         WHERE password_resets.created_at < NOW() - INTERVAL '1 minute'`,
        [userId, tokenHash],
    );
    return result.rowCount === 1;
}

// Uses up the token and changes the password in one statement.
export async function resetPasswordWithToken(tokenHash, passwordHash) {
    const result = await pool.query(
        `WITH used AS (
             DELETE FROM password_resets
             WHERE token_hash = $1 AND expires_at > NOW()
             RETURNING user_id
         )
         UPDATE users SET password_hash = $2
         FROM used WHERE users.user_id = used.user_id`,
        [tokenHash, passwordHash],
    );
    return result.rowCount === 1;
}
