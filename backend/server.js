import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import pool from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import { verifyToken } from './middleware/auth.js';
import { errorHandler } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

// TODO(Phase 2): move these into controllers/routes with full CRUD + deadline rule.
app.get('/api/services', async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM services');
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

app.post('/api/bookings', verifyToken, async (req, res, next) => {
  const { service_id, booking_date, booking_time } = req.body;
  if (!service_id || !booking_date || !booking_time) {
    return res.status(400).json({ message: 'service_id, booking_date, and booking_time are required' });
  }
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
    next(err);
  }
});

app.use((req, res) => {
  res.status(404).json({ message: 'Not found' });
});

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
