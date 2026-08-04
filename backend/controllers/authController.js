import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js';

function signToken(user) {
  return jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
}

export async function signup(req, res, next) {
  const { name, email, password } = req.body;
  try {
    const hashed = await bcrypt.hash(password, 10);
    const [result] = await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, 'user')",
      [name, email, hashed]
    );
    const user = { id: result.insertId, name, email, role: 'user' };
    res.status(201).json({ token: signToken(user), user });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({ message: 'Email already registered' });
    }
    next(err);
  }
}

export async function login(req, res, next) {
  const { email, password } = req.body;
  try {
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
    const record = rows[0];
    if (!record || !(await bcrypt.compare(password, record.password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }
    const user = { id: record.id, name: record.name, email: record.email, role: record.role };
    res.json({ token: signToken(user), user });
  } catch (err) {
    next(err);
  }
}
