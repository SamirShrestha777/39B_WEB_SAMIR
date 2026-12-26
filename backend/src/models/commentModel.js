import pool from "../config/db.js";

export async function createCommentsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS report_comments (
      comment_id SERIAL PRIMARY KEY,
      report_id INTEGER NOT NULL REFERENCES reports(report_id) ON DELETE CASCADE,
      user_id INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
      body VARCHAR(1000) NOT NULL CHECK (char_length(trim(body)) BETWEEN 1 AND 1000),
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query("CREATE INDEX IF NOT EXISTS idx_report_comments_report ON report_comments (report_id, created_at)");
}

const COMMENT_SELECT = `
  SELECT c.comment_id, c.report_id, c.user_id, c.body, c.created_at, c.updated_at,
         u.full_name AS commenter_name, u.avatar_path AS commenter_avatar_path, u.role AS commenter_role
  FROM report_comments c
  JOIN users u ON u.user_id = c.user_id`;

export async function listCommentsByReport(reportId) {
  const result = await pool.query(`${COMMENT_SELECT} WHERE c.report_id = $1 ORDER BY c.created_at ASC`, [reportId]);
  return result.rows;
}

export async function findCommentById(commentId) {
  const result = await pool.query(`${COMMENT_SELECT} WHERE c.comment_id = $1`, [commentId]);
  return result.rows[0] || null;
}

export async function createComment(reportId, userId, body) {
  const result = await pool.query(
    `INSERT INTO report_comments (report_id, user_id, body) VALUES ($1, $2, $3) RETURNING comment_id`,
    [reportId, userId, body],
  );
  return findCommentById(result.rows[0].comment_id);
}

export async function updateComment(commentId, body) {
  await pool.query(
    `UPDATE report_comments SET body = $1, updated_at = NOW() WHERE comment_id = $2`,
    [body, commentId],
  );
  return findCommentById(commentId);
}

export async function deleteComment(commentId) {
  await pool.query("DELETE FROM report_comments WHERE comment_id = $1", [commentId]);
}
