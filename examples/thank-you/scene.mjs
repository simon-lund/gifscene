// Thank you: a cup of coffee is set down, and its steam writes the words.
//
// One hero runs through it: the steam. The cup's landing starts it. For a
// second it is steam and nothing else: three strands that climb, curl and thin
// out. Then the strands lean together into one thread, and the tip of that
// thread is a pen. Where the tip has been, the words stand; when it has
// finished the first line, the light of the whole picture turns from cool to
// warm. At the end the words leave the way steam leaves, the light cools, the
// cup is lifted away, and the desk is as it was.

// ---- the words. Change these two lines and render.
const LINE_1 = 'Thank you';
const LINE_2 = 'for everything';

// One script for both lines: both are written by the same steam. TARGET.md
// says which faces it was chosen from, and why.
const SCRIPT = 'WindSong';

// ---- geometry, in scene pixels (600 x 600)
const TAU = Math.PI * 2;
const CX = 300; // the cup's axis
const DESK = 402; // where the desk meets the wall
const SAUCER_Y = 486; // the saucer's top, where the cup's foot stands
const FLAT = 0.235; // how flat a circle on the desk looks from here
const BIG = 1.1; // the cup and the saucer are drawn in their own measure and shown this much larger
const SAUCER_R = 128;
const CUP_H = 98, RIM_RX = 68, RIM_RY = 16;
const MOUTH_Y = SAUCER_Y - (CUP_H - 4) * BIG; // the coffee's surface: where the steam leaves
const DROP = 560; // how far above its place the cup starts, out of the picture
const STAIN = { x: 142, y: 560, rx: 46 }; // the ring an earlier cup left

// ---- every colour twice: in the cool early light, and in the warm light after the words
const C = {
  wall: ['#3a475a', '#8e5633'],
  wallShade: ['#27313f', '#63361f'],
  deskFar: ['#6c655f', '#c98a4c'],
  deskNear: ['#4c4645', '#995d2c'],
  grain: ['#2b282d', '#5c3314'],
  grainLight: ['#8d8a87', '#e0a565'],
  china: ['#e7eef5', '#fff6e3'], // porcelain in the light
  chinaMid: ['#b7c3d1', '#f3d9b2'],
  chinaShade: ['#6f7f96', '#bd8753'],
  chinaCast: ['#5f6f88', '#a8703c'], // a shadow lying on porcelain
  chinaBounce: ['#93a1b6', '#dba86e'], // light the saucer and the desk send back
  inside: ['#9aa8ba', '#dcae7c'],
  coffee: ['#1d1513', '#3a1c0c'],
  coffeeLit: ['#3d2d28', '#75421c'],
  crema: ['#806a5b', '#c98f49'],
  steam: ['#e4ecf5', '#fff2d6'], // the lightest thing in the picture, and the colour of the words
  shadow: ['#182029', '#391b0f'],
  stain: ['#2c2421', '#592d11'],
  shine: ['#f8fbff', '#fffbf1'],
};

// ---- timeline (seconds). Six anchors carry it; everything else hangs on them.
const LAND = 1.0; // the cup touches the saucer
const WRITE = LAND + 1.9; // the steam's tip sets down on the first letter
const FIRST = 1.6, SECOND = 0.8; // how long each line takes to write
const NEXT = WRITE + FIRST + 0.5; // the tip sets down on the second line
const CARD = NEXT + SECOND; // the last word is written: the card is complete
const LEAVE = CARD + 0.8; // the card has stood; the words begin to leave
const LIFT = LEAVE + 1.56; // the cup leaves the saucer
const END = LIFT + 1.12;
const T = {
  shadow: [LAND - 0.62, LAND], // the cup's shadow gathers on the saucer before the cup is seen
  fall: [LAND - 0.44, LAND],
  puff: [LAND + 0.02, LAND + 0.64], // the landing knocks a first breath of steam out of the cup
  rise: [LAND + 0.08, LAND + 1.15], // the strands climb out of it
  dip: [WRITE - 0.56, WRITE - 0.22], // they sink a little before they go
  gather: [WRITE - 0.36, WRITE + 0.05], // and lean together to the first letter
  line1: [WRITE, WRITE + FIRST],
  breath: [0.13, 0.04], // the pause between two words: a breath in the first line, next to none in the second
  warm: [WRITE + FIRST - 0.2, WRITE + FIRST + 0.5], // the last letter of the first line turns the light
  hop: [WRITE + FIRST + 0.06, NEXT], // the tip leaves the first line and comes down on the second
  line2: [NEXT, CARD],
  release: [CARD + 0.05, CARD + 0.6], // the thread lets go: steam again, and less of it
  sink: [LEAVE - 0.24, LEAVE], // the words settle a little before they rise
  leave1: [LEAVE, LEAVE + 0.95], // the first line drifts up and thins out
  leave2: [LEAVE + 0.2, LEAVE + 1.1], // the second follows
  cool: [LEAVE + 0.6, LEAVE + 1.3], // with the words gone the warmth goes
  steamOut: [LEAVE + 0.55, LIFT - 0.3],
  press: [LIFT - 0.2, LIFT], // the cup is pressed down a little before it is lifted
  lift: [LIFT, LIFT + 0.5],
  shadowOut: [LIFT, LIFT + 0.4], // its shadow leaves the saucer
  loop: [END - 0.4, END - 0.08], // whatever is still ringing has come to rest: the first picture again
};

export default {
  size: [600, 600],
  fps: 25,
  duration: END,
  fonts: {
    google: [SCRIPT],
    check: [`90px "${SCRIPT}"`],
  },
  beats: [
    { at: 0, name: 'first frame' },
    { at: LAND - 0.12, name: 'the cup comes down' },
    { at: LAND + 0.08, name: 'the landing' },
    { at: LAND + 1.3, name: 'steam' },
    { at: WRITE - 0.04, name: 'the strands gather' },
    { at: WRITE + 0.85, name: 'the first line' },
    { at: T.warm[0] + 0.36, name: 'the light turns' },
    { at: NEXT + 0.45, name: 'the second line' },
    { at: CARD + 0.5, name: 'the card' },
    { at: LEAVE + 0.55, name: 'the words leave' },
    { at: LIFT + 0.24, name: 'the cup is lifted' },
    { at: END - 0.04, name: 'last frame' },
  ],
  // the two moments the whole picture changes its light: these frames get palettes of their own
  gif: { maxMB: 4, fades: [[T.warm[0], T.warm[1] + 0.02], [T.cool[0], T.cool[1] + 0.02]] },
  setup,
  draw,
};

// ---- small helpers
const tone = (k, name, w) => k.mixHex(C[name][0], C[name][1], w);
function ell(g, x, y, rx, ry, a0 = 0, a1 = TAU, ccw = false) {
  g.beginPath();
  g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, a0, a1, ccw);
}

// How warm the light is: 0 in the early morning, 1 after the words.
const warmth = (k, t) => k.smooth(k.prog(t, ...T.warm)) * (1 - k.smooth(k.prog(t, ...T.cool)));
// Between the two the light is rose for a moment, as a morning is: 0 at either end, 1 half way.
const ROSE = '#c98791';
const rose = (w) => Math.pow(Math.sin(Math.PI * w), 1.5);

function setup(k) {
  const { layer, W, H } = k;
  const S = {};

  // ---- the room, once in each light. The light changes by crossing one into the other.
  S.room = [0, 1].map((w) => {
    const { canvas, ctx: g } = layer();
    paintRoom(k, g, w);
    return canvas;
  });

  // ---- the two lines: sizes and places come from the words themselves
  S.lines = layoutLines(k);
  S.words = [layer(), layer()];
  S.wisps = layer();
  S.vapour = layer();

  // ---- steam is never evenly dense, and neither are words made of it
  {
    const { canvas, ctx: g } = layer();
    const r = k.rng(21);
    g.fillStyle = 'rgba(255,255,255,0.7)';
    g.fillRect(0, 0, W, H);
    g.filter = `blur(${5 * k.scale}px)`;
    for (let i = 0; i < 320; i++) {
      g.fillStyle = `rgba(255,255,255,${0.25 + 0.3 * r()})`;
      ell(g, r() * W, r() * 400, 7 + 12 * r(), 5 + 7 * r());
      g.fill();
    }
    S.density = canvas;
  }

  // ---- three strands. Each has its own place on the coffee, height, sway and pace.
  {
    const r = k.rng(8);
    S.strands = [-23, 3, 25].map((x, i) => ({
      x,
      h: [176, 214, 158][i],
      a: [17, 22, 15][i] * (0.9 + 0.2 * r()), // how far it sways
      f: 1.25 + 0.35 * r(), // curls along its length
      v: 0.5 + 0.16 * r(), // how fast the curls climb
      ph: r() * TAU,
      w: [3.1, 3.6, 2.8][i], // how thick it is at the cup
      keep: [0.22, 0.7, 0.16][i], // how much of it is left once the words are written
    }));
    // the breath the landing knocks out
    S.puffs = [...Array(12)].map(() => ({
      x: (r() - 0.5) * 70, vx: (r() - 0.5) * 16, up: 34 + 40 * r(), r: 8 + 6 * r(), d: 0.06 * r(), life: (T.puff[1] - T.puff[0]) * (0.68 + 0.32 * r()),
    }));
    // each part of a line leaves at its own moment: one slow wave along the line
    const ph = [r() * TAU, r() * TAU];
    S.lag = (x, i) => 0.5 + 0.3 * Math.sin(x / 47 + ph[0] + 2 * i) + 0.2 * Math.sin(x / 19 + ph[1] + i);
  }

  // ---- the first picture, kept whole: the film ends on it
  {
    const { canvas, ctx: g } = layer();
    paint(k, g, 0, S);
    S.opening = canvas;
  }
  return S;
}

// Sizes the two lines to the picture and reads, column by column, how high
// their ink sits: that is the height the steam's tip writes at.
function layoutLines(k) {
  const { ctx: g } = k.layer();
  const fit = (text, width, max) => {
    g.font = `100px "${SCRIPT}"`;
    return Math.min(max, (100 * width) / g.measureText(text).width);
  };
  const size1 = fit(LINE_1, 330, 112);
  const size2 = Math.min(size1 * 0.62, fit(LINE_2, 300, 80));
  const y1 = 178;
  return [
    lineOf(k, LINE_1, size1, CX, y1, 34, 0),
    // smaller, so a little heavier, to read on a phone; and clear of the first line's descenders
    lineOf(k, LINE_2, size2, CX + 6, y1 + size1 * 0.74, 24, 0.5),
  ];
}

function lineOf(k, text, size, cx, y, soft, heavier) {
  const { canvas, ctx: g } = k.layer();
  const font = `${size.toFixed(1)}px "${SCRIPT}"`;
  g.font = font; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; g.fillStyle = '#fff';
  const w = g.measureText(text).width, left = cx - w / 2;
  const line = { text, font, size, cx, y, w, left, soft, heavier };
  // writeOn's p when the pen stands at x (the kit: the pen follows the soft edge by 0.6 of its width)
  line.pAt = (x) => k.clamp((x - left + 0.6 * soft + 8) / (w + 16 + soft));
  // the words: each is written in one run, with a breath in the middle of the space before the next
  const words = text.split(' ');
  let x = left;
  line.runs = words.map((word, i) => {
    const from = i === 0 ? 0 : line.pAt(x - g.measureText(' ').width / 2);
    x += g.measureText(word).width;
    const to = i === words.length - 1 ? 1 : line.pAt(x + g.measureText(' ').width / 2);
    x += g.measureText(' ').width;
    return { from, to, share: g.measureText(word).width };
  });
  const total = line.runs.reduce((s, r) => s + r.share, 0) || 1;
  line.runs.forEach((r) => (r.share /= total));
  // where the ink is, column by column
  g.fillText(text, left, y);
  const sc = k.scale, x0 = Math.floor(left), n = Math.ceil(w) + 1;
  const top = Math.max(0, Math.floor(y - size * 1.1)), rows = Math.min(k.H - top, Math.ceil(size * 1.6));
  const px = g.getImageData(x0 * sc, top * sc, n * sc, rows * sc).data;
  const mid = [];
  for (let i = 0; i < n; i++) {
    let sum = 0, mass = 0;
    for (let c = i * sc; c < (i + 1) * sc; c++) {
      for (let row = 0; row < rows * sc; row++) {
        const a = px[(row * n * sc + c) * 4 + 3];
        sum += a * row; mass += a;
      }
    }
    mid.push(mass > 40 ? top + sum / mass / sc : NaN);
  }
  // across a gap the pen travels straight; then the whole path is smoothed, as a hand's is
  const rest = y - size * 0.2;
  const known = (i, step) => { for (let j = i; j >= 0 && j < n; j += step) if (!Number.isNaN(mid[j])) return j; return -1; };
  const filled = mid.map((m, i) => {
    if (!Number.isNaN(m)) return m;
    const a = known(i, -1), b = known(i, 1);
    if (a < 0 && b < 0) return rest;
    if (a < 0) return mid[b];
    if (b < 0) return mid[a];
    return k.lerp(mid[a], mid[b], (i - a) / (b - a));
  });
  const R = 4;
  const path = filled.map((_, i) => {
    let s = 0, c = 0;
    for (let j = Math.max(0, i - R); j <= Math.min(n - 1, i + R); j++) { s += filled[j]; c++; }
    return s / c;
  });
  line.inkY = (xx) => {
    const f = k.clamp(xx - x0, 0, n - 1), i = Math.floor(f);
    return k.lerp(path[i], path[Math.min(n - 1, i + 1)], f - i);
  };
  canvas.width = canvas.height = 1; // only the numbers are kept
  return line;
}

// How much of a line is written at time t. Each word is one quick run that
// starts and stops softly; between two words the pen rests for a breath.
function written(k, line, t, [t0, t1], breath) {
  const gaps = line.runs.length - 1;
  const run = t1 - t0 - breath * gaps;
  let a = t0, p = 0;
  for (const r of line.runs) {
    const dur = run * r.share;
    if (t >= a) {
      const u = dur > 0 ? k.prog(t, a, a + dur) : 1;
      p = k.lerp(r.from, r.to, 0.4 * u + 0.6 * k.smooth(u));
    }
    a += dur + breath;
  }
  return p;
}

// ---- the room: wall, desk, the saucer's shadow and the old coffee ring, in the light w
function paintRoom(k, g, w) {
  const { W, H, rgba } = k;
  // The wall is one flat colour: the steam and the words are pale and soft, and
  // they need calm ground behind them (and so does a GIF).
  g.fillStyle = tone(k, 'wall', w);
  g.fillRect(0, 0, W, DESK);
  let gr = g.createLinearGradient(0, DESK - 20, 0, DESK);
  gr.addColorStop(0, rgba(tone(k, 'wallShade', w), 0));
  gr.addColorStop(1, rgba(tone(k, 'wallShade', w), 0.5));
  g.fillStyle = gr;
  g.fillRect(0, DESK - 20, W, 20);

  // the desk: lighter where the light skims it at the back, darker towards us
  gr = g.createLinearGradient(0, DESK, 0, H);
  gr.addColorStop(0, tone(k, 'deskFar', w));
  gr.addColorStop(1, tone(k, 'deskNear', w));
  g.fillStyle = gr;
  g.fillRect(0, DESK, W, H - DESK);

  // a quiet grain: long lines that run with the desk, closer together at the back
  const r = k.rng(4);
  g.save();
  g.beginPath(); g.rect(0, DESK, W, H - DESK); g.clip();
  for (let i = 0; i < 64; i++) {
    const u = r(), y = DESK + 2 + (H - DESK) * Math.pow(u, 1.5);
    const light = r() < 0.3;
    g.strokeStyle = rgba(tone(k, light ? 'grainLight' : 'grain', w), light ? 0.05 + 0.05 * r() : 0.06 + 0.1 * r());
    g.lineWidth = 0.6 + 1.5 * u * r();
    const amp = 0.6 + 1.8 * u * r(), f = 0.004 + 0.008 * r(), ph = r() * TAU, tilt = (r() - 0.5) * 3 * u;
    const x0 = r() < 0.3 ? r() * W * 0.6 : -10, x1 = r() < 0.3 ? W * (0.5 + 0.5 * r()) : W + 10;
    g.beginPath();
    for (let x = x0; x <= x1; x += 12) {
      const yy = y + amp * Math.sin(x * f + ph) + (tilt * (x - W / 2)) / W;
      if (x === x0) g.moveTo(x, yy); else g.lineTo(x, yy);
    }
    g.stroke();
  }
  // two joints between the boards
  for (const [y, a] of [[DESK + 31, 0.2], [DESK + 118, 0.26]]) {
    g.strokeStyle = rgba(tone(k, 'grain', w), a); g.lineWidth = 1.1;
    g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
    g.strokeStyle = rgba(tone(k, 'grainLight', w), a * 0.5); g.lineWidth = 0.8;
    g.beginPath(); g.moveTo(0, y + 1.2); g.lineTo(W, y + 1.2); g.stroke();
  }
  g.restore();
  // the back edge catches a little light
  g.strokeStyle = rgba(tone(k, 'grainLight', w), 0.3); g.lineWidth = 1;
  g.beginPath(); g.moveTo(0, DESK + 0.6); g.lineTo(W, DESK + 0.6); g.stroke();

  // the saucer's shadow: soft and to the right, and close and dark right under it
  g.save();
  g.filter = `blur(${9 * k.scale}px)`;
  g.fillStyle = rgba(tone(k, 'shadow', w), 0.42);
  ell(g, CX + 24, SAUCER_Y + 14, SAUCER_R * BIG + 6, SAUCER_R * BIG * FLAT);
  g.fill();
  g.filter = `blur(${2.5 * k.scale}px)`;
  g.fillStyle = rgba(tone(k, 'shadow', w), 0.5);
  ell(g, CX + 3, SAUCER_Y + 9, SAUCER_R * BIG - 3, SAUCER_R * BIG * FLAT - 1);
  g.fill();
  g.restore();

  paintStain(k, g, w);
}

// The ring an earlier cup left on the desk. Only its near half is still
// there, and two drops above it: a shy smile, for whoever looks twice.
function paintStain(k, g, w) {
  const { rgba } = k;
  const { x, y, rx } = STAIN, ry = rx * FLAT;
  const col = tone(k, 'stain', w);
  const r = k.rng(9);
  g.save();
  g.lineCap = 'round';
  g.strokeStyle = rgba(col, 0.13); g.lineWidth = 1.5;
  ell(g, x, y, rx, ry); g.stroke();
  g.strokeStyle = rgba(col, 0.1); g.lineWidth = 1;
  ell(g, x + 1, y, rx - 2.5, ry - 1.2, 1.05 * Math.PI, 1.6 * Math.PI); g.stroke();
  for (let i = 0; i < 4; i++) {
    g.strokeStyle = rgba(col, 0.15 + 0.08 * r());
    g.lineWidth = 1 + 1.6 * r();
    ell(g, x + (r() - 0.5), y + (r() - 0.5) * 0.6, rx - i * 0.5, ry - i * 0.3, (0.15 + 0.05 * r()) * Math.PI, (0.83 - 0.05 * r()) * Math.PI);
    g.stroke();
  }
  g.fillStyle = rgba(col, 0.4);
  ell(g, x - 15, y - 3.1, 3.3, 1.4); g.fill();
  ell(g, x + 12, y - 3.9, 2.6, 1.15); g.fill();
  g.restore();
}

// ---- the saucer, drawn around its own middle (0, 0)
function drawSaucer(k, g, w) {
  const { rgba } = k;
  const R = SAUCER_R, ry = R * FLAT;
  const china = tone(k, 'china', w), mid = tone(k, 'chinaMid', w), shade = tone(k, 'chinaShade', w), shine = tone(k, 'shine', w);
  // its edge: the thickness of the porcelain, in shadow
  let gr = g.createLinearGradient(-R, 0, R, 0);
  gr.addColorStop(0, mid); gr.addColorStop(0.5, shade); gr.addColorStop(1, tone(k, 'chinaBounce', w));
  g.fillStyle = gr;
  ell(g, 0, 4.6, R, ry); g.fill();
  // its top, lit from the left
  gr = g.createLinearGradient(-R, 0, R, 0);
  gr.addColorStop(0, mid); gr.addColorStop(0.2, china); gr.addColorStop(0.55, china); gr.addColorStop(1, mid);
  g.fillStyle = gr;
  ell(g, 0, 0, R, ry); g.fill();
  g.save();
  ell(g, 0, 0, R, ry); g.clip();
  // it is a shallow bowl: the far slope faces us and is light, the near slope turns away
  gr = g.createLinearGradient(0, -ry, 0, ry);
  gr.addColorStop(0, rgba(shine, 0.5)); gr.addColorStop(0.45, rgba(shine, 0)); gr.addColorStop(0.6, rgba(shade, 0)); gr.addColorStop(1, rgba(shade, 0.34));
  g.fillStyle = gr;
  g.fillRect(-R, -ry, 2 * R, 2 * ry);
  // where the slope meets the flat middle
  gr = g.createLinearGradient(0, -ry * 0.62, 0, ry * 0.72);
  gr.addColorStop(0, rgba(shade, 0.3)); gr.addColorStop(0.5, rgba(shade, 0.05)); gr.addColorStop(1, rgba(shine, 0.7));
  g.strokeStyle = gr; g.lineWidth = 1.6;
  ell(g, 0, 1.2, R * 0.66, ry * 0.66); g.stroke();
  // the ring the cup stands in
  gr = g.createLinearGradient(0, -ry * 0.36, 0, ry * 0.46);
  gr.addColorStop(0, rgba(shade, 0.42)); gr.addColorStop(0.55, rgba(shade, 0.08)); gr.addColorStop(1, rgba(shine, 0.8));
  g.strokeStyle = gr; g.lineWidth = 1.5;
  ell(g, 0, 1.6, 44, 44 * FLAT + 0.6); g.stroke();
  g.restore();
  // light on the near rim, strongest at the left
  gr = g.createLinearGradient(-R, 0, R, 0);
  gr.addColorStop(0, rgba(shine, 0.2)); gr.addColorStop(0.25, rgba(shine, 0.95)); gr.addColorStop(0.7, rgba(shine, 0.35)); gr.addColorStop(1, rgba(shine, 0.05));
  g.strokeStyle = gr; g.lineWidth = 1.5; g.lineCap = 'round';
  ell(g, 0, 0, R - 0.8, ry - 0.8, 0.04 * Math.PI, 0.96 * Math.PI); g.stroke();
}

// ---- the cup, drawn around the middle of its foot (0, 0). `tilt` is how the
// coffee lies in it: level when 0.
function drawCup(k, g, w, tilt) {
  const { rgba } = k;
  const china = tone(k, 'china', w), mid = tone(k, 'chinaMid', w), shade = tone(k, 'chinaShade', w);
  const bounce = tone(k, 'chinaBounce', w), shine = tone(k, 'shine', w);
  const top = -CUP_H;

  // the handle, behind the body: a ring of porcelain with a light and a dark side
  const handle = () => {
    g.beginPath();
    g.moveTo(RIM_RX - 12, top + 20);
    g.bezierCurveTo(RIM_RX + 32, top + 4, RIM_RX + 54, top + 40, RIM_RX + 30, top + 60);
    g.bezierCurveTo(RIM_RX + 18, top + 70, RIM_RX + 4, top + 72, RIM_RX - 20, top + 70);
  };
  g.save();
  g.lineCap = 'round'; g.lineJoin = 'round';
  let gr = g.createLinearGradient(RIM_RX - 10, top, RIM_RX + 46, top + 70);
  gr.addColorStop(0, mid); gr.addColorStop(0.6, shade); gr.addColorStop(1, bounce);
  g.strokeStyle = gr; g.lineWidth = 12;
  handle(); g.stroke();
  g.translate(-1.6, -2.2);
  gr = g.createLinearGradient(RIM_RX, top, RIM_RX + 46, top + 70);
  gr.addColorStop(0, rgba(china, 0.95)); gr.addColorStop(0.55, rgba(china, 0.5)); gr.addColorStop(1, rgba(china, 0));
  g.strokeStyle = gr; g.lineWidth = 4.2;
  handle(); g.stroke();
  g.restore();

  // the body: a bowl on a small foot
  const body = new Path2D();
  body.moveTo(-RIM_RX, top);
  body.bezierCurveTo(-RIM_RX - 1, top + 54, -RIM_RX + 16, -15, -37, -9);
  body.lineTo(-34, -3);
  body.ellipse(0, -3, 34, 8, 0, Math.PI, 0, true);
  body.lineTo(37, -9);
  body.bezierCurveTo(RIM_RX - 16, -15, RIM_RX + 1, top + 54, RIM_RX, top);
  body.ellipse(0, top, RIM_RX, RIM_RY, 0, 0, Math.PI, false);
  body.closePath();
  // round from left to right: edge, light, the long middle, the shadow, and light sent back at the far edge
  gr = g.createLinearGradient(-RIM_RX, 0, RIM_RX, 0);
  gr.addColorStop(0, mid); gr.addColorStop(0.1, china); gr.addColorStop(0.3, china); gr.addColorStop(0.6, mid);
  gr.addColorStop(0.86, shade); gr.addColorStop(1, bounce);
  g.fillStyle = gr;
  g.fill(body);
  g.save();
  g.clip(body);
  // round from top to bottom: it turns under, and the saucer lights it from below
  gr = g.createLinearGradient(0, top, 0, 5);
  gr.addColorStop(0.45, rgba(shade, 0)); gr.addColorStop(0.8, rgba(shade, 0.36)); gr.addColorStop(0.9, rgba(shade, 0.3)); gr.addColorStop(1, rgba(bounce, 0.2));
  g.fillStyle = gr;
  g.fillRect(-RIM_RX - 2, top, 2 * RIM_RX + 4, CUP_H + 8);
  // the shadow the rim throws on the body, just under it
  g.strokeStyle = rgba(shade, 0.22); g.lineWidth = 5;
  ell(g, 0, top + 3.5, RIM_RX, RIM_RY, 0.05 * Math.PI, 0.95 * Math.PI); g.stroke();
  // the window, mirrored in the glaze: a long soft light and a short hard one
  g.filter = `blur(${2.2 * k.scale}px)`;
  g.fillStyle = rgba(shine, 0.75);
  g.beginPath();
  g.moveTo(-48, top + 24);
  g.bezierCurveTo(-50, top + 44, -44, top + 60, -36, top + 70);
  g.bezierCurveTo(-41, top + 56, -42, top + 40, -40, top + 24);
  g.closePath(); g.fill();
  g.filter = 'none';
  g.fillStyle = rgba(shine, 0.9);
  ell(g, -43, top + 30, 2.2, 5); g.fill();
  // the foot stands in its own shadow
  gr = g.createLinearGradient(0, -16, 0, 5);
  gr.addColorStop(0, rgba(shade, 0)); gr.addColorStop(0.45, rgba(shade, 0.4)); gr.addColorStop(1, rgba(shade, 0.12));
  g.fillStyle = gr;
  g.fillRect(-42, -16, 84, 22);
  g.restore();

  // the rim: porcelain with a thickness
  gr = g.createLinearGradient(-RIM_RX, 0, RIM_RX, 0);
  gr.addColorStop(0, china); gr.addColorStop(0.5, shine); gr.addColorStop(1, mid);
  g.fillStyle = gr;
  ell(g, 0, top, RIM_RX, RIM_RY); g.fill();
  // inside: the left wall is in shadow, the right wall is lit
  const irx = RIM_RX - 4.2, iry = RIM_RY - 2.6, iy = top + 0.9;
  gr = g.createLinearGradient(-irx, 0, irx, 0);
  gr.addColorStop(0, tone(k, 'chinaShade', w)); gr.addColorStop(0.45, tone(k, 'inside', w)); gr.addColorStop(1, china);
  g.fillStyle = gr;
  ell(g, 0, iy, irx, iry); g.fill();

  // the coffee: a dark surface, a rim of crema, and the window in it
  g.save();
  ell(g, 0, iy, irx, iry); g.clip();
  g.translate(0, top + 5.2);
  g.rotate(tilt);
  const crx = irx - 1.6, cry = iry - 1.4;
  gr = g.createRadialGradient(-10, -1, 2, 0, 0, crx);
  gr.addColorStop(0, tone(k, 'coffeeLit', w)); gr.addColorStop(0.7, tone(k, 'coffee', w)); gr.addColorStop(1, tone(k, 'coffee', w));
  g.fillStyle = gr;
  ell(g, 0, 0, crx + 6, cry + 1.2); g.fill();
  g.strokeStyle = rgba(tone(k, 'crema', w), 0.85); g.lineWidth = 2.2;
  ell(g, 0, 0.4, crx - 0.4, cry - 0.6); g.stroke();
  g.fillStyle = rgba(tone(k, 'steam', w), 0.3);
  ell(g, -20 + 260 * tilt, -3.2, 21, 3.1); g.fill();
  g.fillStyle = rgba(tone(k, 'steam', w), 0.5);
  ell(g, -27 + 260 * tilt, -3.8, 8, 1.4); g.fill();
  g.restore();

  // light on the rim: bright on the near left, a thin line along the far edge
  g.lineCap = 'round';
  gr = g.createLinearGradient(-RIM_RX, 0, RIM_RX, 0);
  gr.addColorStop(0, rgba(shine, 0.5)); gr.addColorStop(0.3, rgba(shine, 1)); gr.addColorStop(0.75, rgba(shine, 0.3)); gr.addColorStop(1, rgba(shine, 0));
  g.strokeStyle = gr; g.lineWidth = 1.7;
  ell(g, 0, top, RIM_RX - 1.1, RIM_RY - 0.9, 0.08 * Math.PI, 0.97 * Math.PI); g.stroke();
  g.strokeStyle = rgba(shine, 0.5); g.lineWidth = 1;
  ell(g, 0, top, RIM_RX - 0.8, RIM_RY - 0.7, 1.1 * Math.PI, 1.9 * Math.PI); g.stroke();
}

// ---- where the cup is: how far it is above its place, where on its arc, how
// it leans, and how squashed or stretched it is. null when it is out of the picture.
function cupPose(k, t) {
  const { prog, smooth, wobble } = k;
  if (t < T.fall[0] || t >= T.lift[1]) return null;
  if (t < LAND) {
    // down, faster and faster, on a short arc from the right, leaning into it, a little longer along its way
    const p = prog(t, ...T.fall), fall = Math.pow(p, 1.45);
    return { up: DROP * (1 - fall), dx: 58 * Math.pow(1 - p, 2), lean: 0.2 * Math.pow(1 - p, 1.4), squash: -0.09 * p, air: true };
  }
  if (t < LIFT) {
    // it lands with weight: flat for a moment, then back, and it rocks with the saucer;
    // before it is lifted it is pressed down a little
    const press = smooth(prog(t, ...T.press));
    return { up: 0, dx: 0, lean: 0, squash: 0.15 * wobble(t - LAND, 3.4, 8) + 0.05 * press, air: false };
  }
  // up, slow at first, back along the arc it came on
  const p = prog(t, ...T.lift), rise = Math.pow(p, 2.1);
  return { up: DROP * rise, dx: 58 * Math.pow(p, 2), lean: 0.16 * Math.pow(p, 1.3), squash: 0.05 * (1 - smooth(Math.min(1, p * 5))) - 0.09 * smooth(Math.min(1, p * 2.5)), air: true };
}

// What the saucer does: it rattles when the cup lands, sinks when the cup is
// pressed, and jumps a little when the cup lets go of it.
function saucerPose(k, t) {
  const { prog, smooth, wobble } = k;
  const press = t < LIFT ? smooth(prog(t, ...T.press)) : 0;
  return {
    turn: 0.024 * wobble(t - LAND, 5, 5.2) + 0.012 * wobble(t - LIFT, 5, 7),
    dy: 2.4 * Math.max(0, wobble(t - LAND, 3.4, 8)) + 1.2 * press - 1.6 * wobble(t - LIFT, 4, 8),
  };
}

// ---- the steam's tip: where the pen is. `pens` is what writeOn gave back for the two lines.
function tipAt(k, t, S, pens) {
  const [l1, l2] = S.lines;
  const on = (line, pen) => { const x = Math.min(pen.x + 0.45 * line.soft, line.left + line.w + 4); return { x, y: line.inkY(x) }; };
  if (t <= T.hop[0]) return on(l1, pens[0]);
  if (t >= T.hop[1]) return on(l2, pens[1]);
  // from the end of the first line down to the start of the second: one swing, below the straight way
  const a = on(l1, pens[0]), b = on(l2, pens[1]);
  const u = k.ease.inOut(k.prog(t, ...T.hop));
  const cx = (a.x + b.x) / 2 + 30, cy = Math.max(a.y, b.y) + 34;
  return { x: (1 - u) ** 2 * a.x + 2 * (1 - u) * u * cx + u * u * b.x, y: (1 - u) ** 2 * a.y + 2 * (1 - u) * u * cy + u * u * b.y };
}

// ---- the steam. Each strand has two shapes, and `gather` crosses from one
// to the other: 0 while it goes its own way up, 1 when all three run as one
// thread to the tip.
function drawSteam(k, g, t, S, w, tip) {
  const { prog, smooth, spring, clamp, lerp } = k;
  if (t <= T.puff[0] || t >= T.steamOut[1]) return;
  const { ctx: c, canvas } = S.vapour;
  c.clear();
  c.fillStyle = tone(k, 'steam', w);
  const grow = prog(t, ...T.rise);
  const dip = Math.sin(Math.PI * smooth(prog(t, ...T.dip))); // a breath in before the reach
  const gather = spring(prog(t, ...T.gather)) * (1 - smooth(prog(t, ...T.release)));
  const letGo = smooth(prog(t, ...T.release));
  const out = 1 - smooth(prog(t, ...T.steamOut));

  // the breath the landing knocks out of the cup: low, wide and soft, gone in half a second
  c.filter = `blur(${5 * k.scale}px)`;
  for (const p of S.puffs) {
    const age = t - T.puff[0] - p.d;
    if (age <= 0 || age >= p.life) continue;
    const u = age / p.life, e = 1 - Math.pow(1 - u, 2.4);
    c.globalAlpha = 0.085 * Math.sin(Math.PI * Math.pow(u, 0.55));
    const rad = p.r * (0.6 + 1.2 * e);
    c.beginPath();
    c.ellipse(CX + p.x + p.vx * age, MOUTH_Y - 3 - p.up * e, rad * 1.5, rad * 0.75, 0, 0, TAU);
    c.fill();
  }
  c.filter = 'none';

  const N = 110;
  let ex = 0, ey = 0; // where the three strands end, on average: the tip
  for (const st of S.strands) {
    const amount = out * lerp(1, st.keep, letGo);
    const h = st.h * (1 - 0.2 * dip) * lerp(1, 0.54, letGo);
    const rx0 = CX + st.x, ry0 = MOUTH_Y;
    const kx = rx0 + (tip.x - rx0) * 0.1, ky = lerp(ry0, tip.y, 0.74);
    const G = clamp(gather);
    for (let j = 0; j <= N; j++) {
      const s = j / N;
      const ph = TAU * (st.f * s - st.v * t) + st.ph;
      // on its own: up, swaying wider the higher it is, with a smaller curl on the curl
      const sway = st.a * (1 - 0.35 * dip);
      const fx = rx0 - st.x * 0.4 * s + sway * (0.12 * Math.sqrt(s) + 0.88 * Math.pow(s, 1.25)) * Math.sin(ph) + 0.42 * sway * s * s * Math.sin(2.3 * ph + 1.3);
      const fy = ry0 - h * s;
      // as a thread: out of the cup, then over to the tip, the three wound round each other
      const braid = st.a * 0.5 * Math.sin(Math.PI * s) * Math.sin(ph);
      const tx = (1 - s) ** 2 * rx0 + 2 * (1 - s) * s * kx + s * s * tip.x + braid;
      const ty = (1 - s) ** 2 * ry0 + 2 * (1 - s) * s * ky + s * s * tip.y + 0.25 * braid;
      const x = lerp(fx, tx, gather), y = lerp(fy, ty, gather);
      if (j === N) { ex += x / S.strands.length; ey += y / S.strands.length; }
      const foot = smooth(s / 0.16), front = smooth((grow - s) / 0.14);
      const alone = foot * (1 - smooth((s - 0.3) / 0.7)); // it thins out towards the top
      const thread = foot * (0.5 + 0.5 * s); // it is densest at the tip
      c.globalAlpha = 0.17 * amount * front * lerp(alone, thread, G);
      if (c.globalAlpha < 0.002) continue;
      c.beginPath();
      c.arc(x, y, st.w * lerp(1 + 1.9 * s, 1 - 0.25 * s, G), 0, TAU);
      c.fill();
    }
  }
  // the tip itself: once the strands have met, a small dense head, which is the pen
  const head = smooth((clamp(gather) - 0.7) / 0.3) * (1 - letGo);
  if (head > 0) {
    c.globalAlpha = 0.8 * head;
    c.beginPath(); c.arc(ex, ey, 3.4, 0, TAU); c.fill();
  }
  c.globalAlpha = 1;
  // soft twice over: the strand, and the haze around it
  g.save();
  g.filter = `blur(${7 * k.scale}px)`; g.globalAlpha = 0.5;
  g.drawImage(canvas, 0, 0, k.W, k.H);
  g.filter = `blur(${2 * k.scale}px)`; g.globalAlpha = 1;
  g.drawImage(canvas, 0, 0, k.W, k.H);
  g.restore();
}

// ---- one line of words: written on behind the tip; later it leaves in wisps
function drawLine(k, g, t, S, i, w, p, leave) {
  const { W, H, clamp, smooth, prog } = k;
  const line = S.lines[i], L = S.words[i];
  const sink = 2.4 * smooth(prog(t, ...T.sink));
  L.ctx.clear();
  const colour = tone(k, 'steam', w);
  const pen = k.writeOn(line.text, line.cx, line.y, p, {
    font: line.font, fill: colour, soft: line.soft, on: L.ctx,
    style: (c) => {
      c.shadowColor = k.rgba(colour, 0.55); c.shadowBlur = 3.5 * k.scale;
      // a hairline round the strokes of the small line: the same letters, a little heavier
      if (line.heavier) { c.strokeStyle = colour; c.lineWidth = line.heavier; c.lineJoin = 'round'; c.strokeText(line.text, line.cx, line.y); }
    },
  });
  if (p <= 0 || leave >= 1) return pen;
  // steam is denser here and thinner there, and the denser places drift slowly upward
  L.ctx.save();
  L.ctx.globalCompositeOperation = 'destination-in';
  L.ctx.drawImage(S.density, 0, -7 * Math.max(0, t - WRITE), W, H);
  L.ctx.restore();
  if (leave <= 0) {
    g.drawImage(L.canvas, 0, sink, W, H);
    if (p < 1) {
      // just behind the tip the line is still vapour: soft and bright, before it settles into a stroke
      const { ctx: c, canvas } = S.wisps;
      c.clear();
      c.drawImage(L.canvas, 0, 0, W, H);
      c.save();
      c.globalCompositeOperation = 'destination-in';
      const fresh = c.createLinearGradient(pen.x - 70, 0, pen.x - 8, 0);
      fresh.addColorStop(0, 'rgba(0,0,0,0)'); fresh.addColorStop(1, 'rgba(0,0,0,1)');
      c.fillStyle = fresh; c.fillRect(0, 0, W, H);
      c.restore();
      g.save();
      g.filter = `blur(${2.6 * k.scale}px)`;
      g.drawImage(canvas, 0, 0, W, H);
      g.restore();
    }
    return pen;
  }
  // leaving: the line rises in wisps, each part at its own moment, slow at
  // first, spreading and thinning as it goes
  const { ctx: c, canvas } = S.wisps;
  c.clear();
  const sc = k.scale, strip = 3;
  for (let x = Math.floor(line.left - 24); x < line.left + line.w + 24; x += strip) {
    const u = clamp(leave * 1.35 - 0.35 * S.lag(x, i));
    if (u >= 1) continue;
    const up = (62 + 22 * S.lag(x + 90, i)) * Math.pow(u, 1.25);
    const dx = 8 * u * Math.sin(x / 41 + 4 * leave + i);
    // it grows taller as it rises, the way a wisp pulls out, and thinner all the while
    const tall = 1 + 0.5 * u;
    c.globalAlpha = Math.pow(1 - u, 1.3);
    c.drawImage(L.canvas, x * sc, 0, strip * sc, H * sc, x + dx, line.y - up + sink * (1 - u) - line.y * tall, strip + 0.5, H * tall);
  }
  c.globalAlpha = 1;
  g.save();
  g.filter = `blur(${(0.3 + 3.4 * Math.pow(leave, 1.3)) * sc}px)`;
  g.drawImage(canvas, 0, 0, W, H);
  g.restore();
  return pen;
}

function draw(k, t, S) {
  const { ctx: g, W, H } = k;
  paint(k, g, t, S);
  const back = k.smooth(k.prog(t, ...T.loop));
  if (back > 0) { g.globalAlpha = back; g.drawImage(S.opening, 0, 0, W, H); g.globalAlpha = 1; }
}

// The whole picture at time t, on g.
function paint(k, g, t, S) {
  const { W, H, prog, smooth, wobble, rgba } = k;
  const w = warmth(k, t);

  // the room in its light: two whole pictures, one crossed into the other
  g.drawImage(S.room[0], 0, 0, W, H);
  if (w > 0) { g.globalAlpha = w; g.drawImage(S.room[1], 0, 0, W, H); g.globalAlpha = 1; }

  const cup = cupPose(k, t), saucer = saucerPose(k, t);

  // the saucer, and on it the shadow of the cup: wide and faint while the cup
  // is high, small and dark when it stands
  g.save();
  g.translate(CX, SAUCER_Y + saucer.dy);
  g.rotate(saucer.turn);
  g.scale(BIG, BIG);
  drawSaucer(k, g, w);
  // it comes quickly at first, so that it is seen before the cup is
  const near = t < LAND ? 1 - Math.pow(1 - prog(t, ...T.shadow), 2.2) : 1 - smooth(prog(t, ...T.shadowOut));
  if (near > 0) {
    const high = cup ? Math.min(1, cup.up / DROP) : 1;
    g.save();
    ell(g, 0, 0, SAUCER_R, SAUCER_R * FLAT); g.clip();
    g.filter = `blur(${(2.5 + 9 * high) * k.scale}px)`;
    g.fillStyle = rgba(tone(k, 'chinaCast', w), near * (0.85 - 0.5 * high));
    ell(g, 16 + 26 * high + (cup ? cup.dx * 0.5 : 0), 3, 50 + 34 * high, (50 + 34 * high) * FLAT + 1);
    g.fill();
    g.restore();
  }
  g.restore();

  // the cup
  if (cup) {
    g.save();
    g.translate(CX, SAUCER_Y + saucer.dy);
    if (!cup.air) g.rotate(saucer.turn);
    g.translate(cup.dx, -cup.up);
    g.rotate(cup.lean);
    g.scale(BIG * (1 + 0.75 * cup.squash), BIG * (1 - cup.squash));
    // the coffee stays level while the cup leans, and swings when the cup stops
    const slosh = -cup.lean + 0.11 * wobble(t - LAND, 2.3, 3.1);
    drawCup(k, g, w, slosh);
    g.restore();
  }

  // the words, written behind the steam's tip
  const [l1, l2] = S.lines;
  const pens = [
    drawLine(k, g, t, S, 0, w, written(k, l1, t, T.line1, T.breath[0]), prog(t, ...T.leave1)),
    drawLine(k, g, t, S, 1, w, written(k, l2, t, T.line2, T.breath[1]), prog(t, ...T.leave2)),
  ];

  // the steam, on top of everything: it is nearest to us
  drawSteam(k, g, t, S, w, tipAt(k, t, S, pens));

  // half way between cool and warm, the light is rose: one colour laid over
  // the whole picture at once, which leaves every light and dark where it is
  const blush = rose(w);
  if (blush > 0.004) {
    g.save();
    g.globalCompositeOperation = 'color';
    g.fillStyle = rgba(ROSE, 0.28 * blush);
    g.fillRect(0, 0, W, H);
    g.restore();
  }
}
