import http from 'node:http';
import { routes } from './routes/index.js';
import { sendJson } from './utils/http.js';

const server = http.createServer(async (req, res) => {
  try {
    await routes(req, res);
  } catch (error) {
    if (error.name === 'SyntaxError') {
      return sendJson(res, 400, { error: 'Invalid JSON' });
    }
    if (error.code === 'ER_NO_REFERENCED_ROW_2') {
      return sendJson(res, 400, { error: 'Brand not found' });
    }
    // nome de marca repetido
    if (error.code === 'ER_DUP_ENTRY') {
      return sendJson(res, 409, { error: 'Already registered' });
    }
    // não deixa apagar marca que tem perfume
    if (error.code === 'ER_ROW_IS_REFERENCED_2') {
      return sendJson(res, 409, { error: 'Brand has perfumes' });
    }
    console.log(error);
    sendJson(res, 500, { error: 'Internal server error' });
  }
});

server.listen(3000, () => console.log('Server running on port 3000'));