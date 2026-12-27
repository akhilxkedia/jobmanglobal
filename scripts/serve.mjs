// Local preview server that mirrors the production clean-URL rules (public/.htaccess):
//   /company -> dist/company.html, /company.html -> 301 /company, /index.html -> 301 /
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const root = new URL('../dist/', import.meta.url).pathname;
const port = Number(process.env.PORT || 8000);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8',
  '.json': 'application/json', '.woff2': 'font/woff2',
};
const isFile = (p) => stat(p).then((s) => s.isFile(), () => false);

createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const path = decodeURIComponent(url.pathname);
  const redirect = (to) => { res.writeHead(301, { Location: to + url.search }); res.end(); };

  if (/^\/index(\.html)?$/.test(path)) return redirect('/');
  if (path.endsWith('.html')) return redirect(path.slice(0, -5));
  if (path.length > 1 && path.endsWith('/')) return redirect(path.slice(0, -1));

  const file = normalize(join(root, path === '/' ? 'index.html' : path));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  let target = (await isFile(file)) ? file : (await isFile(file + '.html')) ? file + '.html' : null;
  if (!target) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }

  // Versioned assets keep the query in their filename (e.g. footer.css?v=1.css).
  const ext = extname(target.replace(/\?.*$/, '')) || extname(target);
  res.writeHead(200, { 'Content-Type': types[ext] || 'application/octet-stream' });
  res.end(await readFile(target));
}).listen(port, '127.0.0.1', () => console.log(`Serving dist/ at http://127.0.0.1:${port}`));
