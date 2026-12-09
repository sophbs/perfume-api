import db from '../config/db.js';

export async function findAllBrands() {
  const [rows] = await db.execute('SELECT id, name, country FROM brands');
  return rows;
}

export async function findBrandById(id) {
  const [rows] = await db.execute('SELECT id, name, country FROM brands WHERE id = ?', [id]);
  return rows[0];
}

export async function insertBrand(data) {
  const [result] = await db.execute(
    'INSERT INTO brands (name, country) VALUES (?, ?)',
    [data.name, data.country]
  );
  return result.insertId;
}

export async function updateBrand(id, data) {
  await db.execute(
    'UPDATE brands SET name = ?, country = ? WHERE id = ?',
    [data.name, data.country, id]
  );
}

export async function removeBrand(id) {
  const [result] = await db.execute('DELETE FROM brands WHERE id = ?', [id]);
  return result.affectedRows > 0;
}