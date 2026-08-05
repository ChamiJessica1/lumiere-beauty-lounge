import mysql from 'mysql2/promise';

const trim = (value) => (typeof value === 'string' ? value.trim() : value);

const pool = mysql.createPool({
  host: trim(process.env.DB_HOST) || 'localhost',
  port: trim(process.env.DB_PORT) || 3306,
  user: trim(process.env.DB_USER),
  password: trim(process.env.DB_PASSWORD),
  database: trim(process.env.DB_NAME),
  waitForConnections: true,
  connectionLimit: 10,
  dateStrings: true,
});

export default pool;
