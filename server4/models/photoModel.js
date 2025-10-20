import pool from "../database/db.js";

export const Photo = {
  // Insert new photo
  async create({ user_id, title, description, url, filename }) {
    const { rows } = await pool.query(
      `INSERT INTO photos (user_id, title, description, url, filename)
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [user_id, title, description, url, filename]
    );
    return rows[0];
  },

  // Get all photos with pagination
  async getAll({ page = 1, limit = 6 }) {
    const offset = (page - 1) * limit;
    const countResult = await pool.query("SELECT COUNT(*) FROM photos");
    const totalPhotos = parseInt(countResult.rows[0].count);
    const totalPages = Math.ceil(totalPhotos / limit);

    const { rows } = await pool.query(`
      SELECT photos.*, users.name AS author_name, users.username AS author_username
      FROM photos
      JOIN users ON photos.user_id = users.id
      ORDER BY photos.created_at DESC
      LIMIT $1 OFFSET $2
    `, [limit, offset]);

    return { photos: rows, totalPages };
  },

  // Get photo by ID
  async findById(id) {
    const { rows } = await pool.query(`
      SELECT photos.*, users.name AS author_name, users.username AS author_username
      FROM photos
      JOIN users ON photos.user_id = users.id
      WHERE photos.id = $1
    `, [id]);
    return rows[0];
  },

  // Delete photo by ID
  async delete(id) {
    await pool.query("DELETE FROM photos WHERE id=$1", [id]);
  },

  // Update photo
  async update({ id, title, description, url, filename }) {
  // First get existing photo
  const existing = await this.findById(id);
  if (!existing) throw new Error("Photo not found");

  const updatedTitle = title || existing.title;
  const updatedDescription = description || existing.description;
  const updatedUrl = url || existing.url;
  const updatedFilename = filename || existing.filename;

  const { rows } = await pool.query(`
    UPDATE photos 
    SET title=$1, description=$2, url=$3, filename=$4
    WHERE id=$5
    RETURNING *
  `, [updatedTitle, updatedDescription, updatedUrl, updatedFilename, id]);

  return rows[0];
}

};
