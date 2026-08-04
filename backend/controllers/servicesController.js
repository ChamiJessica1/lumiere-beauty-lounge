import pool from '../config/db.js';

export async function getAllServices(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT * FROM services');
    res.json(rows);
  } catch (err) {
    next(err);
  }
}

export async function getServiceById(req, res, next) {
  try {
    const [rows] = await pool.query('SELECT * FROM services WHERE id = ?', [req.params.id]);
    if (!rows.length) {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
}
