import db from '../config/db.js';

const select = `
  SELECT perfumes.id, perfumes.name, perfumes.release_year AS releaseYear,
         perfumes.brand_id AS brandId, brands.name AS brand
  FROM perfumes
  JOIN brands ON brands.id = perfumes.brand_id`;

export async function findAll(brandId) {
  if (brandId) {
    const [rows] = await db.execute(select + ' WHERE perfumes.brand_id = ?', [brandId]);
    return rows;
  }

  const [rows] = await db.execute(select);
  return rows;
}

export async function findById(id) {
  const [rows] = await db.execute(select + ' WHERE perfumes.id = ?', [id]);
  return rows[0];
}

export async function insert(data) {
  const [result] = await db.execute(
    'INSERT INTO perfumes (name, release_year, brand_id) VALUES (?, ?, ?)',
    [data.name, data.releaseYear, data.brandId]
  );
  return result.insertId;
}

export async function update(id, data) {
  await db.execute(
    'UPDATE perfumes SET name = ?, release_year = ?, brand_id = ? WHERE id = ?',
    [data.name, data.releaseYear, data.brandId, id]
  );
}

export async function remove(id) {
  const [result] = await db.execute('DELETE FROM perfumes WHERE id = ?', [id]);
  return result.affectedRows > 0;
}