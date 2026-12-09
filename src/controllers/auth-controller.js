import bcrypt from 'bcrypt';
import { insertUser, findByEmail, findByToken, saveToken } from '../models/user-model.js';
import { sendJson, readBody } from '../utils/http.js';

export async function register(req, res) {
  const data = JSON.parse(await readBody(req));
  if (!data.name || !data.email || !data.password) {
    return sendJson(res, 400, { error: 'Invalid data' });
  }
  if (await findByEmail(data.email)) {
    return sendJson(res, 409, { error: 'Email already registered' });
  }
  const hash = await bcrypt.hash(data.password, 10); // embaralha a senha
  await insertUser(data.name, data.email, hash);
  sendJson(res, 201, { message: 'User created' });
}

export async function login(req, res) {
  const data = JSON.parse(await readBody(req));
  if (!data.email || !data.password) {
    return sendJson(res, 400, { error: 'Invalid data' });
  }
  const user = await findByEmail(data.email);
  if (!user || !(await bcrypt.compare(data.password, user.password_hash))) {
    return sendJson(res, 401, { error: 'Wrong email or password' });
  }
  const token = crypto.randomUUID(); // código que prova que você logou
  await saveToken(user.id, token);
  sendJson(res, 200, { token: token });
}

// descobre quem é o dono do token
async function getUser(req) {
  const header = req.headers.authorization;
  if (!header) return null;
  return findByToken(header.replace('Bearer ', ''));
}

export async function logout(req, res) {
  const user = await getUser(req);
  if (!user) {
    return sendJson(res, 401, { error: 'Login required' });
  }
  await saveToken(user.id, null); // apaga o token
  sendJson(res, 200, { message: 'Logged out' });
}

export async function isAdmin(req, res) {
  const user = await getUser(req);
  if (!user) {
    sendJson(res, 401, { error: 'Login required' });
    return false;
  }
  if (user.role !== 'admin') {
    sendJson(res, 403, { error: 'Forbidden' });
    return false;
  }
  return true;
}