import pool from '../config/db.js';

const bookingWithDetailsQuery = `
  SELECT b.id, b.booking_date, b.booking_time, b.status, b.created_at,
         s.id AS service_id, s.name AS service_name, s.price, s.duration,
         u.id AS user_id, u.name AS user_name, u.email AS user_email
  FROM bookings b
  JOIN services s ON s.id = b.service_id
  JOIN users u ON u.id = b.user_id
`;

export async function getAllBookings(req, res, next) {
  try {
    const [rows] = await pool.query(
      `${bookingWithDetailsQuery} ORDER BY b.booking_date DESC, b.booking_time DESC`
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

// Admin override: unlike the customer-facing PUT /api/bookings/:id, this is
// not restricted to the owner and does not enforce the 24h deadline rule.
export async function updateBookingStatus(req, res, next) {
  const { id } = req.params;
  const { status } = req.body;
  try {
    const [existing] = await pool.query('SELECT id FROM bookings WHERE id = ?', [id]);
    if (!existing.length) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    await pool.query('UPDATE bookings SET status = ? WHERE id = ?', [status, id]);
    const [rows] = await pool.query(`${bookingWithDetailsQuery} WHERE b.id = ?`, [id]);
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
}
