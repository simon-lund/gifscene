// Opens a scene in Chrome and hands back its frames.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const runtimeDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'runtime');
const TYPES = {
  '.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.json': 'application/json',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf', '.otf': 'font/otf',
};

// Serves the runtime at /__runtime/ and the scene's own folder at /scene/, nothing else.
function serve(sceneDir) {
  const mounts = [['/__runtime/', runtimeDir], ['/scene/', sceneDir]];
  const server = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    const mount = mounts.find(([prefix]) => url.startsWith(prefix));
    const file = mount && path.join(mount[1], url.slice(mount[0].length));
    if (!file || !file.startsWith(mount[1] + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { 'content-type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  return new Promise((ok) => server.listen(0, '127.0.0.1', () => ok(server)));
}

async function launch() {
  const tries = [];
  if (process.env.GIFSCENE_CHROME) tries.push({ executablePath: process.env.GIFSCENE_CHROME });
  tries.push({ channel: 'chrome' }, {});
  for (const opts of tries) {
    try { return await chromium.launch(opts); } catch { /* try the next browser */ }
  }
  throw new Error('No Chrome found. Install Google Chrome, run `npx playwright-core install chromium`, or set GIFSCENE_CHROME to a Chrome binary.');
}

/**
 * Loads a scene file and returns its meta, a frame(t) -> PNG buffer, a sheet() and close().
 * Throws with the page's own error when the scene, a font or an asset fails to load.
 */
export async function openScene(sceneFile, { scale = 2 } = {}) {
  const abs = path.resolve(sceneFile);
  if (!fs.existsSync(abs)) throw new Error('scene not found: ' + sceneFile);
  const server = await serve(path.dirname(abs));
  const browser = await launch();
  const close = async () => { await browser.close(); server.close(); };
  try {
    const page = await browser.newPage();
    const logs = [];
    page.on('console', (m) => logs.push(m.text()));
    page.on('pageerror', (e) => logs.push(e.message));
    const { port } = server.address();
    await page.goto(`http://127.0.0.1:${port}/__runtime/index.html?scene=/scene/${encodeURIComponent(path.basename(abs))}&scale=${scale}`);
    await page.waitForFunction(() => window.__ready || window.__error, null, { timeout: 90000 });
    const error = await page.evaluate(() => window.__error);
    if (error) throw new Error([error, ...logs.filter((l) => !error.includes(l))].join('\n'));
    const meta = await page.evaluate(() => window.__meta);
    const png = (dataUrl) => Buffer.from(dataUrl.slice(dataUrl.indexOf(',') + 1), 'base64');
    return {
      meta,
      logs,
      frame: async (t) => png(await page.evaluate((t) => window.__frame(t), t)),
      sheet: async (items, cols, cell) => png(await page.evaluate(([i, c, s]) => window.__sheet(i, c, s), [items, cols, cell])),
      close,
    };
  } catch (e) {
    await close();
    throw e;
  }
}
