import pool from '../config/db.js';

export async function getAllBookings(req, res, next) {
  try {
    const [rows] = await pool.query(
      `SELECT b.id, b.booking_date, b.booking_time, b.status, b.created_at,
              s.id AS service_id, s.name AS service_name, s.price, s.duration,
              u.id AS user_id, u.name AS user_name, u.email AS user_email
       FROM bookings b
       JOIN services s ON s.id = b.service_id
       JOIN users u ON u.id = b.user_id
       ORDER BY b.booking_date DESC, b.booking_time DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
}
