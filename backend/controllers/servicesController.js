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

export async function createService(req, res, next) {
  const { id, name, category, description, duration, price, image } = req.body;
  try {
    await pool.query(
      'INSERT INTO services (id, name, category, description, duration, price, image) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [id, name, category, description, duration, price, image || null]
    );
    const [rows] = await pool.query('SELECT * FROM services WHERE id = ?', [id]);
    res.status(201).json(rows[0]);
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'A service with this id already exists' });
    }
    next(err);
  }
}

export async function updateService(req, res, next) {
  const { id } = req.params;
  const { name, category, description, duration, price, image } = req.body;
  try {
    const [existing] = await pool.query('SELECT id FROM services WHERE id = ?', [id]);
    if (!existing.length) {
      return res.status(404).json({ message: 'Service not found' });
    }
    await pool.query(
      'UPDATE services SET name = ?, category = ?, description = ?, duration = ?, price = ?, image = ? WHERE id = ?',
      [name, category, description, duration, price, image || null, id]
    );
    const [rows] = await pool.query('SELECT * FROM services WHERE id = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
}

export async function deleteService(req, res, next) {
  const { id } = req.params;
  try {
    const [existing] = await pool.query('SELECT id FROM services WHERE id = ?', [id]);
    if (!existing.length) {
      return res.status(404).json({ message: 'Service not found' });
    }
    await pool.query('DELETE FROM services WHERE id = ?', [id]);
    res.json({ message: 'Service deleted' });
  } catch (err) {
    if (err.code === 'ER_ROW_IS_REFERENCED_2' || err.code === 'ER_ROW_IS_REFERENCED') {
      return res.status(400).json({ message: 'Cannot delete a service that has existing bookings' });
    }
    next(err);
  }
}
