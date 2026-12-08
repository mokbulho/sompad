import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const assets = new Map([
  ['/', ['index.html', 'text/html']],
  ['/styles.css', ['styles.css', 'text/css']],
  ['/app.mjs', ['app.mjs', 'text/javascript']],
  ['/dashboard.mjs', ['dashboard.mjs', 'text/javascript']],
  ['/explorer.mjs', ['explorer.mjs', 'text/javascript']],
  ['/explorer-ui.mjs', ['explorer-ui.mjs', 'text/javascript']],
]);
const port = Number(process.argv[2] ?? 4173);

createServer(async (request, response) => {
  const asset = assets.get(request.url?.split('?')[0]);
  if (!asset) {
    response.writeHead(404).end();
    return;
  }
  const [file, contentType] = asset;
  try {
    const body = await readFile(new URL(file, import.meta.url));
    response.writeHead(200, { 'Content-Type': `${contentType}; charset=utf-8`, 'Cache-Control': 'no-store' });
    response.end(body);
  } catch (error) {
    console.error(error);
    response.writeHead(500).end();
  }
}).listen(port, '127.0.0.1', () => console.log(`Sompad preview http://127.0.0.1:${port}/`));
