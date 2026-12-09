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
    console.log(error);
    sendJson(res, 500, { error: 'Internal server error' });
  }
});

server.listen(3000, () => console.log('Server running on port 3000'));