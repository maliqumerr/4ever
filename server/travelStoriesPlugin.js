import fs from 'fs';
import path from 'path';

function getPaths(root = process.cwd()) {
  const publicDataDir = path.join(root, 'public', 'data');
  const srcDataDir = path.join(root, 'src', 'data');
  const publicUploadDir = path.join(root, 'public', 'uploads', 'stories');
  const distUploadDir = path.join(root, 'dist', 'uploads', 'stories');
  const publicStoriesJson = path.join(publicDataDir, 'travel_stories.json');
  const srcStoriesJson = path.join(srcDataDir, 'travel_stories.json');

  return {
    publicDataDir,
    srcDataDir,
    publicUploadDir,
    distUploadDir,
    publicStoriesJson,
    srcStoriesJson,
  };
}

function ensureDirectories(root) {
  const p = getPaths(root);
  if (!fs.existsSync(p.publicDataDir)) fs.mkdirSync(p.publicDataDir, { recursive: true });
  if (!fs.existsSync(p.srcDataDir)) fs.mkdirSync(p.srcDataDir, { recursive: true });
  if (!fs.existsSync(p.publicUploadDir)) fs.mkdirSync(p.publicUploadDir, { recursive: true });
}

function loadStoriesFromFile(root) {
  const p = getPaths(root);
  ensureDirectories(root);

  if (fs.existsSync(p.publicStoriesJson)) {
    try {
      const content = fs.readFileSync(p.publicStoriesJson, 'utf-8');
      return JSON.parse(content || '[]');
    } catch {}
  }

  if (fs.existsSync(p.srcStoriesJson)) {
    try {
      const content = fs.readFileSync(p.srcStoriesJson, 'utf-8');
      return JSON.parse(content || '[]');
    } catch {}
  }

  return [];
}

function saveStoriesToFile(root, stories) {
  const p = getPaths(root);
  ensureDirectories(root);
  const data = JSON.stringify(stories, null, 2);

  try {
    fs.writeFileSync(p.publicStoriesJson, data, 'utf-8');
  } catch (e) {
    console.error('Failed writing to publicStoriesJson:', e);
  }

  try {
    fs.writeFileSync(p.srcStoriesJson, data, 'utf-8');
  } catch (e) {
    console.error('Failed writing to srcStoriesJson:', e);
  }
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      // Safeguard against huge requests (> 50MB)
      if (body.length > 50 * 1024 * 1024) {
        req.destroy();
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (err) {
        resolve({});
      }
    });
    req.on('error', reject);
  });
}

export function setupApiMiddlewares(middlewares, root = process.cwd()) {
  middlewares.use(async (req, res, next) => {
    const url = req.url || '';

    // 1. GET /api/stories
    if (url === '/api/stories' && req.method === 'GET') {
      try {
        const stories = loadStoriesFromFile(root);
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Cache-Control', 'no-cache');
        res.statusCode = 200;
        res.end(JSON.stringify(stories));
        return;
      } catch (err) {
        res.statusCode = 500;
        res.end(JSON.stringify({ error: err.message }));
        return;
      }
    }

    // 2. POST /api/stories (Create or Update story)
    if (url === '/api/stories' && req.method === 'POST') {
      try {
        const body = await readJsonBody(req);
        const item = body.item || body;

        if (!item || !item.tourist_name) {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Missing tourist name or details' }));
          return;
        }

        const cleanItem = {
          id: item.id || `story-${Date.now()}`,
          tourist_name: String(item.tourist_name || '').trim(),
          location: String(item.location || 'Srinagar, Kashmir').trim(),
          travel_date: item.travel_date || new Date().toISOString().slice(0, 10),
          photos: Array.isArray(item.photos) && item.photos.length > 0
            ? item.photos
            : item.photo_url ? [item.photo_url] : [],
          photo_url: (item.photos && item.photos[0]) || item.photo_url || '',
          experience: String(item.experience || '').trim(),
          created_at: item.created_at || new Date().toISOString(),
          updated_at: new Date().toISOString(),
        };

        const existing = loadStoriesFromFile(root);
        const idx = existing.findIndex((x) => x.id === cleanItem.id);
        let updated;
        if (idx >= 0) {
          updated = existing.map((x, i) => (i === idx ? cleanItem : x));
        } else {
          updated = [cleanItem, ...existing];
        }

        saveStoriesToFile(root, updated);

        res.setHeader('Content-Type', 'application/json');
        res.statusCode = 200;
        res.end(JSON.stringify({ success: true, item: cleanItem }));
        return;
      } catch (err) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: err.message }));
        return;
      }
    }

    // 3. DELETE /api/stories/:id or /api/stories?id=...
    if ((url.startsWith('/api/stories/') || url.startsWith('/api/stories?')) && req.method === 'DELETE') {
      try {
        let id = '';
        if (url.startsWith('/api/stories/')) {
          id = url.slice('/api/stories/'.length).split('?')[0];
        } else {
          const params = new URLSearchParams(url.split('?')[1]);
          id = params.get('id');
        }

        if (!id) {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Missing story ID' }));
          return;
        }

        const existing = loadStoriesFromFile(root);
        const updated = existing.filter((x) => x.id !== id);
        saveStoriesToFile(root, updated);

        res.setHeader('Content-Type', 'application/json');
        res.statusCode = 200;
        res.end(JSON.stringify({ success: true, id }));
        return;
      } catch (err) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: err.message }));
        return;
      }
    }

    // 4. POST /api/upload (Upload image file to /public/uploads/stories/)
    if (url === '/api/upload' && req.method === 'POST') {
      try {
        const body = await readJsonBody(req);
        const { dataUrl, filename } = body;

        if (!dataUrl) {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'No image data received' }));
          return;
        }

        // Match base64 data URL
        const matches = dataUrl.match(/^data:([A-Za-z-+/]+);base64,(.+)$/);
        let ext = 'jpg';
        let buffer;

        if (matches && matches.length === 3) {
          const mime = matches[1];
          if (mime.includes('png')) ext = 'png';
          else if (mime.includes('webp')) ext = 'webp';
          else if (mime.includes('jpeg') || mime.includes('jpg')) ext = 'jpg';
          buffer = Buffer.from(matches[2], 'base64');
        } else {
          buffer = Buffer.from(dataUrl, 'base64');
        }

        const safeBaseName = (filename || 'story')
          .replace(/\.[^/.]+$/, '')
          .replace(/[^a-zA-Z0-9_-]/g, '_')
          .slice(0, 30);

        const uniqueName = `${safeBaseName}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
        const p = getPaths(root);
        ensureDirectories(root);

        const targetPath = path.join(p.publicUploadDir, uniqueName);
        fs.writeFileSync(targetPath, buffer);

        // If dist/uploads/stories exists, write there as well
        if (fs.existsSync(path.join(root, 'dist'))) {
          if (!fs.existsSync(p.distUploadDir)) {
            fs.mkdirSync(p.distUploadDir, { recursive: true });
          }
          fs.writeFileSync(path.join(p.distUploadDir, uniqueName), buffer);
        }

        const publicUrl = `/uploads/stories/${uniqueName}`;
        res.setHeader('Content-Type', 'application/json');
        res.statusCode = 200;
        res.end(JSON.stringify({ success: true, url: publicUrl, filename: uniqueName }));
        return;
      } catch (err) {
        console.error('API Upload error:', err);
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: err.message || 'Image upload failed' }));
        return;
      }
    }

    next();
  });
}

export function travelStoriesPlugin() {
  return {
    name: 'vite-plugin-travel-stories-api',
    configureServer(server) {
      setupApiMiddlewares(server.middlewares);
    },
    configurePreviewServer(server) {
      setupApiMiddlewares(server.middlewares);
    },
  };
}
