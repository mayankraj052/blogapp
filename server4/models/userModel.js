import pool from "../database/db.js";
import bcrypt from "bcrypt";

export const User = {
  // Find user by username or email
  async findByIdentifier(identifier) {
    const { rows } = await pool.query(
      "SELECT * FROM users WHERE username = $1 OR email = $1",
      [identifier]
    );
    return rows[0];
  },

  // Find user by email
  async findByEmail(email) {
    const { rows } = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );
    return rows[0];
  },

  // Create new user
  async create({ name, username, email, password, is_verified = false }) {
    const hashedPassword = await bcrypt.hash(password, 10);
    const { rows } = await pool.query(
      `INSERT INTO users (name, username, email, password, is_verified)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, username, email`,
      [name, username, email, hashedPassword, is_verified]
    );
    return rows[0];
  },

  // Verify password
  async verifyPassword(user, password) {
    return bcrypt.compare(password, user.password);
  },

  // Update OTP
  async updateOtp(email, otp) {
    await pool.query(
      `UPDATE users SET otp=$1 WHERE email=$2`,
      [otp, email]
    );
  },

  // Set user as verified
  async setVerified(email) {
    await pool.query(
      `UPDATE users SET is_verified=true, otp=NULL WHERE email=$1`,
      [email]
    );
  }
};
