import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';

const fault = process.env.ORDERS_FIXTURE_FAULT === '1';
const page = (await readFile(new URL('./index.html', import.meta.url), 'utf8'))
  .replace('data-demo-fault="false"', `data-demo-fault="${fault}"`);

createServer((request, response) => {
  if (request.url === '/') {
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    response.end(page);
    return;
  }

  if (request.url === '/api/orders') {
    response.writeHead(200, { 'content-type': 'application/json' });
    response.end(JSON.stringify({ orders: [{ id: 1042 }] }));
    return;
  }

  response.writeHead(404).end();
}).listen(4177, '127.0.0.1');
