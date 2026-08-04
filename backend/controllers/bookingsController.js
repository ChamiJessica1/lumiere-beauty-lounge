import pool from '../config/db.js';

const DEADLINE_MS = 24 * 60 * 60 * 1000;

// booking_date is 'YYYY-MM-DD' (dateStrings: true on the pool), booking_time is
// a free-form string like '10:00 AM' or '14:00'. Parse it into a real Date so
// the 24-hour cutoff can be computed against the actual appointment moment.
function combineDateTime(dateStr, timeStr) {
  const datePart = String(dateStr).slice(0, 10);
  const match = String(timeStr).trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return new Date(`${datePart}T00:00:00`);
  let [, h, m, ampm] = match;
  h = parseInt(h, 10);
  if (ampm) {
    ampm = ampm.toUpperCase();
    if (ampm === 'PM' && h !== 12) h += 12;
    if (ampm === 'AM' && h === 12) h = 0;
  }
  return new Date(`${datePart}T${String(h).padStart(2, '0')}:${m}:00`);
}

function isPastDeadline(booking_date, booking_time) {
  const apptTime = combineDateTime(booking_date, booking_time);
  return apptTime.getTime() - Date.now() < DEADLINE_MS;
}

async function findOwnedBooking(id, userId) {
  const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ?', [id]);
  const booking = rows[0];
  if (!booking) return { booking: null, status: 404, message: 'Booking not found' };
  if (booking.user_id !== userId) {
    return { booking: null, status: 403, message: 'You do not have access to this booking' };
  }
  return { booking, status: 200, message: null };
}

export async function createBooking(req, res, next) {
  const { service_id, booking_date, booking_time } = req.body;
  try {
    const [result] = await pool.query(
      "INSERT INTO bookings (user_id, service_id, booking_date, booking_time, status) VALUES (?, ?, ?, ?, 'pending')",
      [req.user.id, service_id, booking_date, booking_time]
    );
    res.status(201).json({
      id: result.insertId,
      user_id: req.user.id,
      service_id,
      booking_date,
      booking_time,
      status: 'pending',
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'That time slot is already booked' });
    }
    next(err);
  }
}

export async function getMyBookings(req, res, next) {
  try {
    const [rows] = await pool.query(
      `SELECT b.id, b.booking_date, b.booking_time, b.status, b.created_at,
              s.id AS service_id, s.name AS service_name, s.price, s.duration,
              s.category, s.image
       FROM bookings b
       JOIN services s ON s.id = b.service_id
       WHERE b.user_id = ?
       ORDER BY b.booking_date ASC, b.booking_time ASC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

export async function updateBooking(req, res, next) {
  const { id } = req.params;
  try {
    const { booking, status, message } = await findOwnedBooking(id, req.user.id);
    if (!booking) {
      return res.status(status).json({ message });
    }

    if (isPastDeadline(booking.booking_date, booking.booking_time)) {
      return res.status(400).json({
        message: 'Appointments can only be modified or cancelled at least 24 hours in advance.',
      });
    }

    const { booking_date, booking_time, status: newStatus } = req.body;

    if (newStatus === 'cancelled') {
      await pool.query('UPDATE bookings SET status = ? WHERE id = ?', ['cancelled', id]);
      const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ?', [id]);
      return res.json(rows[0]);
    }

    if (booking_date && booking_time) {
      try {
        await pool.query(
          "UPDATE bookings SET booking_date = ?, booking_time = ?, status = 'pending' WHERE id = ?",
          [booking_date, booking_time, id]
        );
      } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(400).json({ message: 'That time slot is already booked' });
        }
        throw err;
      }
      const [rows] = await pool.query('SELECT * FROM bookings WHERE id = ?', [id]);
      return res.json(rows[0]);
    }

    res.status(400).json({
      message: 'Provide booking_date and booking_time to reschedule, or status "cancelled" to cancel',
    });
  } catch (err) {
    next(err);
  }
}

export async function deleteBooking(req, res, next) {
  const { id } = req.params;
  try {
    const { booking, status, message } = await findOwnedBooking(id, req.user.id);
    if (!booking) {
      return res.status(status).json({ message });
    }
    await pool.query('DELETE FROM bookings WHERE id = ?', [id]);
    res.json({ message: 'Booking deleted' });
  } catch (err) {
    next(err);
  }
}
