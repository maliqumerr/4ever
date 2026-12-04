import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { setupApiMiddlewares } from './server/travelStoriesPlugin.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 5173;
const DIST_DIR = path.join(__dirname, 'dist');

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

const middlewareStack = [];
const fakeMiddlewares = {
  use: (fn) => middlewareStack.push(fn),
};

setupApiMiddlewares(fakeMiddlewares, __dirname);

const server = http.createServer((req, res) => {
  // Execute middleware chain
  let index = 0;
  function next() {
    if (index < middlewareStack.length) {
      const fn = middlewareStack[index++];
      fn(req, res, next);
    } else {
      handleStatic(req, res);
    }
  }
  next();
});

function handleStatic(req, res) {
  const urlPath = req.url.split('?')[0];
  let safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
  if (safePath === '/' || safePath === '\\') safePath = '/index.html';

  let filePath = path.join(DIST_DIR, safePath);

  // If file doesn't exist in dist, check in public
  if (!fs.existsSync(filePath)) {
    filePath = path.join(__dirname, 'public', safePath);
  }

  // SPA fallback: if file still doesn't exist, serve dist/index.html
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html');
  }

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    res.setHeader('Content-Type', contentType);
    fs.createReadStream(filePath).pipe(res);
  } else {
    res.statusCode = 404;
    res.end('Not Found');
  }
}

server.listen(PORT, () => {
  console.log(`4Ever Miles server running on http://localhost:${PORT}`);
});
