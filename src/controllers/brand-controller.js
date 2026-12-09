import { findAllBrands, findBrandById, insertBrand, updateBrand, removeBrand } from '../models/brand-model.js';
import { sendJson, readBody } from '../utils/http.js';

export async function listBrands(res) {
  const brands = await findAllBrands();
  sendJson(res, 200, brands);
}

export async function getBrand(res, id) {
  const brand = await findBrandById(id);
  if (!brand) {
    return sendJson(res, 404, { error: 'Brand not found' });
  }
  sendJson(res, 200, brand);
}

export async function createBrand(req, res) {
  const data = JSON.parse(await readBody(req));
  if (!data.name || !data.country) {
    return sendJson(res, 400, { error: 'Invalid data' });
  }
  const id = await insertBrand(data);
  const brand = await findBrandById(id);
  sendJson(res, 201, brand);
}

export async function editBrand(req, res, id) {
  const found = await findBrandById(id);
  if (!found) {
    return sendJson(res, 404, { error: 'Brand not found' });
  }
  const data = JSON.parse(await readBody(req));
  if (!data.name || !data.country) {
    return sendJson(res, 400, { error: 'Invalid data' });
  }
  await updateBrand(id, data);
  const brand = await findBrandById(id);
  sendJson(res, 200, brand);
}

export async function deleteBrand(res, id) {
  const removed = await removeBrand(id);
  if (!removed) {
    return sendJson(res, 404, { error: 'Brand not found' });
  }
  sendJson(res, 200, { message: 'Brand deleted' });
}