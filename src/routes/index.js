import { listPerfumes, getPerfume, createPerfume, editPerfume, deletePerfume } from '../controllers/perfume-controller.js';
import { listBrands, getBrand, createBrand, editBrand, deleteBrand } from '../controllers/brand-controller.js';
import { register, login, logout, isAdmin } from '../controllers/auth-controller.js';
import { sendJson } from '../utils/http.js';

export async function routes(req, res) {
  const url = new URL(req.url, 'http://localhost');
  const path = url.pathname;
  const parts = path.split('/');
  const id = parts[2];

  // rotas de usuário
  if (path === '/register' || path === '/login' || path === '/logout') {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return sendJson(res, 405, { error: 'Method not allowed' });
    }
    if (path === '/register') return register(req, res);
    if (path === '/login') return login(req, res);
    return logout(req, res);
  }

  // rotas de marcas
  if (parts[1] === 'brands' && parts.length <= 3) {
    if (id) {
      if (req.method === 'GET') return getBrand(res, id);
      if (req.method === 'PUT') {
        if (await isAdmin(req, res)) await editBrand(req, res, id);
        return;
      }
      if (req.method === 'DELETE') {
        if (await isAdmin(req, res)) await deleteBrand(res, id);
        return;
      }
      res.setHeader('Allow', 'GET, PUT, DELETE');
    } else {
      if (req.method === 'GET') return listBrands(res);
      if (req.method === 'POST') {
        if (await isAdmin(req, res)) await createBrand(req, res);
        return;
      }
      res.setHeader('Allow', 'GET, POST');
    }
    return sendJson(res, 405, { error: 'Method not allowed' });
  }

  if (parts[1] !== 'perfumes' || parts.length > 3) {
    return sendJson(res, 404, { error: 'Route not found' });
  }

  // rotas de perfumes
  if (id) {
    if (req.method === 'GET') return getPerfume(res, id);
    if (req.method === 'PUT') {
      if (await isAdmin(req, res)) await editPerfume(req, res, id);
      return;
    }
    if (req.method === 'DELETE') {
      if (await isAdmin(req, res)) await deletePerfume(res, id);
      return;
    }
    res.setHeader('Allow', 'GET, PUT, DELETE');
  } else {
    if (req.method === 'GET') return listPerfumes(res, url);
    if (req.method === 'POST') {
      if (await isAdmin(req, res)) await createPerfume(req, res);
      return;
    }
    res.setHeader('Allow', 'GET, POST');
  }

  sendJson(res, 405, { error: 'Method not allowed' });
}