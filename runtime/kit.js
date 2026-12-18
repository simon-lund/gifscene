// Browser runtime: loads a scene module, its fonts and assets, and exposes
// window.__frame(t) -> PNG data URL of the frame at time t (seconds).
// A scene draws at `scale`x and the frame is downsampled to its real size,
// which gives smoother edges and text than drawing at 1x.

const q = new URLSearchParams(location.search);
const sceneUrl = new URL(q.get('scene'), location.href);
const scale = +(q.get('scale') || 2);

// ---- math and colour helpers handed to every scene
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
/** Progress 0..1 of t through the window [a, b]. */
export const prog = (t, a, b) => clamp((t - a) / (b - a));
export const ease = {
  linear: (t) => t,
  in: (t) => t * t * t,
  out: (t) => 1 - Math.pow(1 - t, 3),
  inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  outBack: (t, s = 1.70158) => (t <= 0 ? 0 : 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2)),
  outBounce: (t) => {
    const n = 7.5625, d = 2.75;
    if (t < 1 / d) return n * t * t;
    if (t < 2 / d) return n * (t -= 1.5 / d) * t + 0.75;
    if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + 0.9375;
    return n * (t -= 2.625 / d) * t + 0.984375;
  },
};
/** Seeded random 0..1 (mulberry32): the same seed draws the same scene every time. */
export function rng(seed) {
  let s = seed | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export function gauss(r) {
  let u = 0, v = 0;
  while (!u) u = r();
  while (!v) v = r();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
/** Mix two #rrggbb colours; returns an rgb() string. */
export function mix(a, b, t) {
  const A = hex(a), B = hex(b);
  return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(t)))).join(',')})`;
}
/** #rrggbb plus alpha -> rgba() string. */
export const rgba = (h, a) => `rgba(${hex(h).join(',')},${a})`;

// Is the first family of a canvas font string really there? The browser's own
// document.fonts.check() says yes for a family it has never heard of, so this
// measures instead: a missing font falls back to the generic family behind it,
// and then the text is exactly as wide as in that generic family, for every one.
function fontAvailable(spec) {
  const m = spec.match(/^(.*?\d+(?:\.\d+)?px(?:\/\S+)?)\s+(.+)$/);
  if (!m) throw new Error('not a canvas font string (e.g. italic 40px "My Font"): ' + spec);
  const [, sizing, families] = m;
  const family = families.split(',')[0].trim();
  const c = document.createElement('canvas').getContext('2d');
  const width = (font) => { c.font = font; return c.measureText('mmmmmmmmmmlliWQ@#1234 fgjy').width; };
  return ['monospace', 'serif', 'sans-serif'].some((generic) => width(`${sizing} ${family}, ${generic}`) !== width(`${sizing} ${generic}`));
}

async function main() {
  const scene = (await import(sceneUrl.href)).default;
  const [W, H] = scene.size;

  // Fonts: Google Fonts families and/or local files next to the scene.
  const fonts = scene.fonts || {};
  if (fonts.google?.length) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?' +
      fonts.google.map((f) => 'family=' + f.replace(/ /g, '+')).join('&') + '&display=block';
    document.head.append(link);
    await new Promise((ok, fail) => { link.onload = ok; link.onerror = () => fail(new Error('Google Fonts did not load: ' + link.href)); });
  }
  for (const f of fonts.files || []) {
    const face = new FontFace(f.family, `url(${new URL(f.src, sceneUrl).href})`, { style: f.style || 'normal', weight: String(f.weight || 400) });
    document.fonts.add(await face.load());
  }
  // Every font the scene names must really be there: a silent fallback to a
  // default font is exactly the failure this check exists to stop.
  for (const spec of fonts.check || []) {
    await document.fonts.load(spec);
    if (!fontAvailable(spec)) throw new Error(`font not available: ${spec}\nName it in fonts.google or fonts.files, or install it on this machine.`);
  }

  const assets = {};
  for (const [name, src] of Object.entries(scene.assets || {})) {
    const img = new Image();
    img.src = new URL(src, sceneUrl).href;
    await img.decode().catch(() => { throw new Error('asset did not load: ' + src); });
    assets[name] = img;
  }

  const big = document.createElement('canvas');
  big.width = W * scale; big.height = H * scale;
  const ctx = big.getContext('2d');
  const out = document.createElement('canvas');
  out.width = W; out.height = H;
  const octx = out.getContext('2d');
  octx.imageSmoothingQuality = 'high';
  document.body.append(out);

  /** An offscreen layer in scene units (same scale as the main canvas). */
  const layer = () => {
    const c = document.createElement('canvas');
    c.width = W * scale; c.height = H * scale;
    const g = c.getContext('2d');
    g.setTransform(scale, 0, 0, scale, 0, 0);
    g.clear = () => { g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height); g.restore(); };
    return { canvas: c, ctx: g };
  };

  const kit = { W, H, scale, ctx, assets, layer, clamp, lerp, prog, ease, rng, gauss, mix, rgba };
  const state = (await scene.setup?.(kit)) ?? {};

  const render = (t) => {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, big.width, big.height);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    scene.draw(kit, t, state);
    octx.clearRect(0, 0, W, H);
    octx.drawImage(big, 0, 0, W, H);
  };
  window.__frame = (t) => { render(t); return out.toDataURL('image/png'); };
  // One picture of several moments, each labelled with its time and name.
  window.__sheet = (items, cols = 4, cell = 360) => {
    const rows = Math.ceil(items.length / cols), label = 26, gap = 6;
    const ch = Math.round((cell * H) / W);
    const sheet = document.createElement('canvas');
    sheet.width = cols * (cell + gap) + gap; sheet.height = rows * (ch + label + gap) + gap;
    const s = sheet.getContext('2d');
    s.fillStyle = '#2b2b2b'; s.fillRect(0, 0, sheet.width, sheet.height);
    s.imageSmoothingQuality = 'high';
    items.forEach(({ at, name }, i) => {
      render(at);
      const x = gap + (i % cols) * (cell + gap), y = gap + Math.floor(i / cols) * (ch + label + gap);
      s.drawImage(out, x, y, cell, ch);
      s.fillStyle = '#e8e8e8'; s.font = '13px system-ui, sans-serif'; s.textBaseline = 'middle';
      s.fillText(`${at.toFixed(2)}s  ${name || ''}`, x + 4, y + ch + label / 2);
    });
    return sheet.toDataURL('image/png');
  };
  window.__meta = { size: scene.size, fps: scene.fps, duration: scene.duration, beats: scene.beats || [], gif: scene.gif || {} };
  window.__ready = true;
}

main().catch((e) => { window.__error = String(e?.message || e); });
