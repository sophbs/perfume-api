import db from '../config/db.js';

export async function insertUser(name, email, passwordHash) {
  const sql = 'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)';
  await db.execute(sql, [name, email, passwordHash]);
}

export async function findByEmail(email) {
  const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
}

export async function findByToken(token) {
  const [rows] = await db.execute('SELECT * FROM users WHERE token = ?', [token]);
  return rows[0];
}

export async function saveToken(id, token) {
  await db.execute('UPDATE users SET token = ? WHERE id = ?', [token, id]);
}