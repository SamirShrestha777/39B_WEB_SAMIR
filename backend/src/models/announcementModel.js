import pool from "../config/db.js";

export async function createAnnouncementsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS ward_announcements (
      announcement_id SERIAL PRIMARY KEY,
      created_by INTEGER NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
      title VARCHAR(120) NOT NULL,
      body TEXT NOT NULL,
      ward_no INTEGER CHECK (ward_no BETWEEN 1 AND 35),
      image_path TEXT,
      status VARCHAR(20) NOT NULL DEFAULT 'published'
        CHECK (status IN ('draft', 'published')),
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query("CREATE INDEX IF NOT EXISTS idx_announcements_status_date ON ward_announcements (status, created_at DESC)");
}

const SELECT_ANNOUNCEMENT = `
  SELECT a.announcement_id, a.created_by, a.title, a.body, a.ward_no,
         a.image_path, a.status, a.created_at, a.updated_at,
         u.full_name AS author_name, u.avatar_path AS author_avatar_path
  FROM ward_announcements a
  JOIN users u ON u.user_id = a.created_by`;

export async function listPublishedAnnouncements() {
  const result = await pool.query(
    `${SELECT_ANNOUNCEMENT} WHERE a.status = 'published' ORDER BY a.created_at DESC`,
  );
  return result.rows;
}

export async function listAllAnnouncements() {
  const result = await pool.query(`${SELECT_ANNOUNCEMENT} ORDER BY a.created_at DESC`);
  return result.rows;
}

export async function findAnnouncementById(id) {
  const result = await pool.query(`${SELECT_ANNOUNCEMENT} WHERE a.announcement_id = $1`, [id]);
  return result.rows[0] || null;
}

export async function createAnnouncement(data) {
  const result = await pool.query(
    `INSERT INTO ward_announcements (created_by, title, body, ward_no, image_path, status)
     VALUES ($1, $2, $3, $4, $5, $6) RETURNING announcement_id`,
    [data.created_by, data.title, data.body, data.ward_no, data.image_path, data.status],
  );
  return findAnnouncementById(result.rows[0].announcement_id);
}

export async function updateAnnouncement(id, data) {
  await pool.query(
    `UPDATE ward_announcements
     SET title = $1, body = $2, ward_no = $3,
         image_path = COALESCE($4, image_path), status = $5, updated_at = NOW()
     WHERE announcement_id = $6`,
    [data.title, data.body, data.ward_no, data.image_path ?? null, data.status, id],
  );
  return findAnnouncementById(id);
}

export async function deleteAnnouncement(id) {
  await pool.query("DELETE FROM ward_announcements WHERE announcement_id = $1", [id]);
}
