// GIF encoding and checking with ffmpeg: one palette for the whole film,
// ordered (Bayer) dithering so still areas stay still from frame to frame.
// Frames inside a scene's `gif.fades` windows get a palette of their own.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const DITHER = {
  bayer3: 'bayer:bayer_scale=3',
  bayer4: 'bayer:bayer_scale=4',
  bayer5: 'bayer:bayer_scale=5',
  sierra: 'sierra2_4a',
  none: 'none',
};
export const DITHERS = Object.keys(DITHER);

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', ...opts });
  if (r.error?.code === 'ENOENT') throw new Error(`${cmd} not found: install ffmpeg (it brings ffprobe).`);
  if (r.status !== 0) throw new Error(`${cmd} failed:\n${r.stderr}`);
  return r.stdout;
}

/**
 * Encodes numbered PNGs (00000.png, 00001.png, …) into a looping GIF.
 *
 * `fades` is a list of [from, to] windows in seconds. While the whole picture
 * changes its colours (day to night, a fade to white), the film passes through
 * colours the shared palette has no room for, and skies come out in bands.
 * Every frame inside a window gets its own palette of `fadeColors` colours and
 * no dither, which keeps it smooth and small.
 */
export function encodeGif(framesDir, fps, out, { dither = 'bayer4', loop = 0, fades = [], fadeColors = 128 } = {}) {
  if (!DITHER[dither]) throw new Error(`unknown dither "${dither}", use one of: ${DITHERS.join(', ')}`);
  const input = ['-framerate', String(fps), '-i', `${framesDir}/%05d.png`];
  const n = fs.readdirSync(framesDir).filter((f) => /^\d{5}\.png$/.test(f)).length;
  const runs = fadeRuns(fades, fps, n);
  if (!runs.length) {
    run('ffmpeg', ['-v', 'error', '-y', ...input, '-vf', `split[a][b];[a]palettegen=max_colors=256:stats_mode=full[p];[b][p]paletteuse=dither=${DITHER[dither]}:diff_mode=rectangle`, '-loop', String(loop), out]);
    return;
  }
  if (!(fadeColors >= 16 && fadeColors <= 256)) throw new Error(`gif.fadeColors must be 16 to 256, got ${fadeColors}`);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gifscene-palettes-'));
  try {
    // The film's shared palette, as 256 raw RGBA values.
    const shared = path.join(tmp, 'shared.rgba'), bridge = path.join(tmp, 'bridge.rgba');
    run('ffmpeg', ['-v', 'error', '-y', ...input, '-vf', 'palettegen=max_colors=256:stats_mode=full', '-frames:v', '1', '-f', 'rawvideo', '-pix_fmt', 'rgba', shared]);
    // The frame after a fade is the bridge back to the shared palette. ffmpeg's
    // GIF encoder stores a frame by comparing colour numbers with the frame
    // before it, unless the frame brings a palette of its own; after a fade
    // those numbers mean other colours. So the bridge frame gets the shared
    // palette with one value moved by one step: a palette of its own, so it is
    // stored whole, with every colour number meaning what it means in the
    // shared palette, so the frames after it can be compared with it again.
    const pal = fs.readFileSync(shared);
    pal[2] += pal[2] > 127 ? -1 : 1;
    fs.writeFileSync(bridge, pal);
    const raw = (file) => ['-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', '16x16', '-i', file];
    const inFade = runs.map(([a, b]) => `between(n,${a},${b})`).join('+');
    const after = runs.map(([, b]) => b + 1).filter((i) => i < n && !runs.some(([a, b]) => i >= a && i <= b));
    const isBridge = after.map((i) => `eq(n,${i})`).join('+');
    const use = `paletteuse=dither=${DITHER[dither]}`;
    const graph = [
      `[0]split=${after.length ? 3 : 2}[v0][v1]${after.length ? '[v2]' : ''}`,
      `[v0]select='not(${inFade})${after.length ? `*not(${isBridge})` : ''}'[s0]`, `[s0][1]${use}[o0]`,
      `[v1]select='${inFade}',split[f1][f2]`, `[f1]palettegen=max_colors=${fadeColors}:stats_mode=single[fp]`, `[f2][fp]paletteuse=new=1:dither=none[o1]`,
      ...(after.length ? [`[v2]select='${isBridge}'[s2]`, `[s2][2]${use}[o2]`, '[o0][o1][o2]interleave=nb_inputs=3[out]'] : ['[o0][o1]interleave=nb_inputs=2[out]']),
    ].join(';');
    run('ffmpeg', ['-v', 'error', '-y', ...input, ...raw(shared), ...(after.length ? raw(bridge) : []), '-lavfi', graph, '-map', '[out]', '-loop', String(loop), out]);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

/** [from, to] windows in seconds -> merged [first, last] frame runs. Frame 0 always keeps the shared palette. */
function fadeRuns(fades, fps, n) {
  const marked = new Array(n).fill(false);
  for (const f of fades) {
    if (!Array.isArray(f) || f.length !== 2 || !(f[0] < f[1])) throw new Error(`gif.fades takes [from, to] windows in seconds with from < to, got ${JSON.stringify(f)}`);
    for (let i = 1; i < n; i++) if (i / fps >= f[0] - 1e-9 && i / fps <= f[1] + 1e-9) marked[i] = true;
  }
  const runs = [];
  for (let i = 1; i < n; i++) {
    if (!marked[i]) continue;
    if (runs.length && runs[runs.length - 1][1] === i - 1) runs[runs.length - 1][1] = i;
    else runs.push([i, i]);
  }
  return runs;
}

/**
 * Compares every frame of the GIF with the PNG it was encoded from.
 * Returns the frame that is furthest from its drawing and how close it still
 * is, in dB (PSNR): about 38 and up is a clean frame, 32 to 35 is a banded
 * one, under 28 is a frame the encoder got wrong.
 */
export function compareGif(gif, framesDir, fps) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'gifscene-compare-'));
  try {
    run('ffmpeg', [
      '-v', 'error', '-i', path.resolve(gif), '-framerate', String(fps), '-i', `${path.resolve(framesDir)}/%05d.png`,
      '-lavfi', `[0]fps=${fps},format=rgb24[a];[1]format=rgb24[b];[a][b]psnr=stats_file=psnr.log`, '-f', 'null', '-',
    ], { cwd: tmp });
    const db = fs.readFileSync(path.join(tmp, 'psnr.log'), 'utf8').split('\n').filter(Boolean)
      .map((l) => { const v = /psnr_avg:(\S+)/.exec(l)[1]; return v === 'inf' ? Infinity : +v; });
    const worst = Math.min(...db);
    return { frames: db.length, worst, frame: db.indexOf(worst) };
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

/** Size, frame count, duration and pixel size of a GIF. */
export function probeGif(file) {
  const info = JSON.parse(run('ffprobe', [
    '-v', 'error', '-count_frames', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height,nb_read_frames:format=duration,size', '-of', 'json', file,
  ]));
  const s = info.streams[0];
  return { width: s.width, height: s.height, frames: +s.nb_read_frames, duration: +info.format.duration, bytes: +info.format.size };
}

/** A 4 x 4 sheet of 16 evenly spaced frames, decoded from the GIF itself: what people will see. */
export function gifSheet(file, frames, out) {
  const step = Math.max(1, Math.floor(frames / 16));
  run('ffmpeg', [
    '-v', 'error', '-y', '-i', file,
    '-vf', `select='not(mod(n\\,${step}))',scale=360:-1:flags=lanczos,tile=4x4:padding=6:margin=6:color=0x2b2b2b`,
    '-frames:v', '1', '-update', '1', out,
  ]);
}
