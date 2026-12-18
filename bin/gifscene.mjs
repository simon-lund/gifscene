#!/usr/bin/env node
// gifscene: write a scene, get a GIF. See AGENTS.md for the way of working.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openScene } from '../lib/scene.mjs';
import { encodeGif, compareGif, probeGif, gifSheet, DITHERS } from '../lib/encode.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

const HELP = `gifscene: write a scene, get a GIF

  gifscene new <folder>              start a scene: TARGET.md and scene.mjs to fill in
  gifscene stills <scene.mjs>        one PNG per beat, plus a sheet of all of them
  gifscene render <scene.mjs>        every frame, encoded as a GIF, plus a sheet of the GIF
  gifscene check <file.gif>          size, frames, duration, plus a sheet of the GIF

Options
  -o, --out <path>     stills: folder (default <scene folder>/stills)
                       render: GIF file (default <scene folder>/<folder name>.gif)
  --at <t,t,…>         stills: these times in seconds instead of the scene's beats
  --fps <n>            render: override the scene's fps (100 / fps must be whole)
  --scale <n>          drawing scale before downsampling (default 2; 1 is faster)
  --dither <name>      render: ${DITHERS.join(' | ')} (default bayer4)
  --max-mb <n>         render, check: fail when the GIF is larger (default 6)
  --keep-frames        render: keep the PNG frames next to the GIF

Read AGENTS.md first: target, scene, stills, GIF, check.`;

function parse(argv) {
  const flags = {}, rest = [];
  const short = { o: 'out' };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--keep-frames' || a === '--help' || a === '-h') flags[a.replace(/^-+/, '')] = true;
    else if (a.startsWith('--')) flags[a.slice(2)] = argv[++i];
    else if (a.startsWith('-') && short[a.slice(1)]) flags[short[a.slice(1)]] = argv[++i];
    else rest.push(a);
  }
  return { flags, rest };
}

const mb = (bytes) => (bytes / 1048576).toFixed(2) + ' MB';
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const need = (value, what) => { if (!value) throw new Error(`missing ${what}\n\n${HELP}`); return value; };

function report(file, maxMb) {
  const info = probeGif(file);
  const sheet = file.replace(/\.gif$/i, '') + '.sheet.png';
  gifSheet(file, info.frames, sheet);
  console.log(`${file}`);
  console.log(`  ${info.width} x ${info.height}, ${info.frames} frames, ${info.duration.toFixed(1)} s, ${mb(info.bytes)}`);
  console.log(`  sheet of the GIF as people will see it: ${sheet}`);
  if (info.bytes > maxMb * 1048576) {
    throw new Error(`the GIF is ${mb(info.bytes)}, over the ${maxMb} MB limit. Levers, strongest first: fewer moving pixels per frame (snow, grain, full-frame fades), a shorter film, a smaller size, a lower fps, --dither bayer5.`);
  }
}

const commands = {
  async new({ rest }) {
    const dir = path.resolve(need(rest[0], 'folder'));
    if (fs.existsSync(dir)) throw new Error(`${dir} exists already`);
    fs.mkdirSync(dir, { recursive: true });
    for (const f of ['TARGET.md', 'scene.mjs']) fs.copyFileSync(path.join(root, 'templates', f), path.join(dir, f));
    console.log(`${dir}\n  TARGET.md  fill this in first\n  scene.mjs  then build towards it\n\nNext: gifscene stills ${path.join(rest[0], 'scene.mjs')}`);
  },

  async stills({ rest, flags }) {
    const file = need(rest[0], 'scene.mjs');
    const out = path.resolve(flags.out || path.join(path.dirname(file), 'stills'));
    const scene = await openScene(file, { scale: +(flags.scale || 2) });
    try {
      const items = flags.at
        ? flags.at.split(',').map((t) => ({ at: +t, name: '' }))
        : scene.meta.beats.length ? scene.meta.beats : [{ at: 0, name: 'start' }, { at: scene.meta.duration / 2, name: 'middle' }];
      fs.rmSync(out, { recursive: true, force: true });
      fs.mkdirSync(out, { recursive: true });
      for (const [i, b] of items.entries()) {
        const name = `${String(i + 1).padStart(2, '0')}-${b.at.toFixed(2)}s${b.name ? '-' + slug(b.name) : ''}.png`;
        fs.writeFileSync(path.join(out, name), await scene.frame(b.at));
        console.log(path.join(out, name));
      }
      fs.writeFileSync(path.join(out, 'sheet.png'), await scene.sheet(items, Math.min(4, items.length), 360));
      console.log(path.join(out, 'sheet.png'));
      console.log('\nLook at every still at full size, and compare each with TARGET.md.');
    } finally { await scene.close(); }
  },

  async render({ rest, flags }) {
    const file = need(rest[0], 'scene.mjs');
    const dir = path.dirname(path.resolve(file));
    const out = path.resolve(flags.out || path.join(dir, path.basename(dir) + '.gif'));
    const scene = await openScene(file, { scale: +(flags.scale || 2) });
    const frames = flags['keep-frames'] ? out.replace(/\.gif$/i, '') + '.frames' : fs.mkdtempSync(path.join(os.tmpdir(), 'gifscene-'));
    try {
      const { meta } = scene;
      const fps = +(flags.fps || meta.fps);
      if (!Number.isInteger(100 / fps)) throw new Error(`fps ${fps} does not fit a GIF: frame delays are whole hundredths of a second, so use 10, 20, 25 or 50.`);
      const n = Math.round(meta.duration * fps);
      fs.rmSync(frames, { recursive: true, force: true });
      fs.mkdirSync(frames, { recursive: true });
      const t0 = Date.now();
      for (let i = 0; i < n; i++) {
        fs.writeFileSync(path.join(frames, String(i).padStart(5, '0') + '.png'), await scene.frame(i / fps));
        if (process.stdout.isTTY) process.stdout.write(`\r  frame ${i + 1} / ${n}`);
      }
      if (process.stdout.isTTY) process.stdout.write('\n');
      console.log(`  ${n} frames drawn in ${((Date.now() - t0) / 1000).toFixed(1)} s`);
      encodeGif(frames, fps, out, { dither: flags.dither || meta.gif.dither || 'bayer4', fades: meta.gif.fades || [], fadeColors: meta.gif.fadeColors || 128 });
      report(out, +(flags['max-mb'] || meta.gif.maxMB || 6));
      // every frame of the GIF against the frame that was drawn
      const m = compareGif(out, frames, fps);
      const at = `${(m.frame / fps).toFixed(2)} s (frame ${m.frame})`;
      if (m.frames !== n) throw new Error(`the GIF has ${m.frames} frames, ${n} were drawn.`);
      if (m.worst < 28) throw new Error(`the GIF's frame at ${at} does not show what was drawn (${m.worst.toFixed(1)} dB). Look at it: ffmpeg -i ${path.basename(out)} -vf "select='eq(n,${m.frame})'" -frames:v 1 frame.png`);
      if (m.worst < 35) console.log(`  colours band at ${at}: ${m.worst.toFixed(1)} dB from its drawing, a clean frame is 38 and up. If the whole picture changes colour there, name those seconds in the scene's gif.fades.`);
      else console.log(`  all ${n} frames match their drawings (the furthest, at ${at}, by ${m.worst.toFixed(1)} dB)`);
    } finally {
      await scene.close();
      if (!flags['keep-frames']) fs.rmSync(frames, { recursive: true, force: true });
    }
  },

  async check({ rest, flags }) {
    report(path.resolve(need(rest[0], 'file.gif')), +(flags['max-mb'] || 6));
  },
};

const { flags, rest } = parse(process.argv.slice(2));
const command = commands[rest.shift()];
if (!command || flags.help || flags.h) {
  console.log(HELP);
  process.exit(command || flags.help || flags.h ? 0 : 1);
}
try {
  await command({ flags, rest });
} catch (e) {
  console.error('gifscene: ' + e.message);
  process.exit(1);
}
