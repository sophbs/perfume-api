import { findAll, findById, insert, update, remove } from '../models/perfume-model.js';
import { sendJson, readBody } from '../utils/http.js';

export async function listPerfumes(res, url) {
  const brand = url.searchParams.get('brand');
  const perfumes = await findAll(brand);
  sendJson(res, 200, perfumes);
}

export async function getPerfume(res, id) {
  const perfume = await findById(id);
  if (!perfume) {
    return sendJson(res, 404, { error: 'Perfume not found' });
  }
  sendJson(res, 200, perfume);
}

function isValid(data) {
  if (!data.name) return false;
  if (typeof data.releaseYear !== 'number') return false;
  if (typeof data.brandId !== 'number') return false;
  return true;
}

export async function createPerfume(req, res) {
  const data = JSON.parse(await readBody(req)); // texto vira objeto
  if (!isValid(data)) {
    return sendJson(res, 400, { error: 'Invalid data' });
  }
  const id = await insert(data);
  const perfume = await findById(id);
  sendJson(res, 201, perfume);
}

export async function editPerfume(req, res, id) {
  const found = await findById(id);
  if (!found) {
    return sendJson(res, 404, { error: 'Perfume not found' });
  }
  const data = JSON.parse(await readBody(req));
  if (!isValid(data)) {
    return sendJson(res, 400, { error: 'Invalid data' });
  }
  await update(id, data);
  const perfume = await findById(id);
  sendJson(res, 200, perfume);
}

export async function deletePerfume(res, id) {
  const removed = await remove(id);
  if (!removed) {
    return sendJson(res, 404, { error: 'Perfume not found' });
  }
  sendJson(res, 200, { message: 'Perfume deleted' });
}