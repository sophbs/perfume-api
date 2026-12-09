export function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}
export async function readBody(req) {
  req.setEncoding('utf8');
  let body = '';
  for await (const chunk of req) {
    body = body + chunk;
  }
  return body;
}