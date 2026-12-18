// New Year: a public wall clock, three seconds before midnight, is a launch pad.
//
// One hero runs through it: the red tip of the second hand, a small drop
// with a pointed nose. It
// ticks to twelve, crouches on its hand, leaves it as a rocket and bursts.
// Every later time is counted from where it is: the night comes while it
// rises, its burst shakes the hour marks loose, they go up in clock order, the
// twelfth writes the greeting, and its burst frees the one mark that was late.
// At the end the tip falls out of the sky onto its hand again: the evening
// returns while it falls, and its landing sets the clock back.
//
// The background never moves. Evening, dusk and night are three whole
// pictures, and the film crosses from one to the next over the full frame.

// ---- the words. Change them here.
const TITLE = 'Happy New Year';
const SIGN_OFF = "here's to a good one";
const TITLE_FONT = '84px "Corinthia"';
const SIGN_FONT = '30px "Homemade Apple"';
const TITLE_Y = 104, SIGN_Y = 560; // baselines
const SOFT = 20; // width of the soft edge the title is written behind

// ---- geometry, in scene pixels (600 x 600)
const CX = 300, CY = 398; // the clock's centre
const RIM = 116, FACE = 107; // the rim's outer radius, the face's radius
const MARK = { r0: 74, r1: 99, w0: 2.8, w1: 10.5 }; // an hour mark: a slim wedge from r0 to r1, w0 wide at its inner end, w1 at the rim
const MINUTE = { r0: 92.5, r1: 99, w: 1.7 };
const TIP = { at: 60, len: 29, w: 13 }; // the red tip: where its middle sits on the hand, how long, how wide
const WALL = 258; // top of the wall
const LATE = 8, PEN = 12; // the mark that is late; the mark that writes

const C = {
  ink: '#17181c', red: '#d6232c',
  gold: '#ffcf6b', blue: '#8cc2ff', silver: '#f4efe2', ember: '#ff5d4a', // the four firework colours
  words: '#fff2d2', sign: '#f3dba8',
};
// Where each mark's rocket bursts, and in which colour. Left of the clock the
// bursts stay low: the title starts up there a moment later.
const SHOW = {
  1: [372, 66, C.gold], 2: [468, 128, C.blue], 3: [540, 76, C.ember], 4: [416, 212, C.silver],
  5: [534, 196, C.gold], 6: [300, 148, C.blue], 7: [236, 204, C.ember],
  9: [64, 176, C.gold], 10: [158, 232, C.silver], 11: [140, 140, C.blue],
  [LATE]: [120, 236, C.ember],
};

// ---- timeline (seconds, all on the 0.04 s grid of 25 frames a second).
// Each anchor is counted from the one before it.
const BEAT = 0.6; // one tick a beat
const MIDNIGHT = 0.4 + 2 * BEAT; // the third tick lands on twelve
const LAUNCH = MIDNIGHT + BEAT; // on the next beat the tip leaves the hand
const BURST = LAUNCH + 0.68; // it bursts at the top of its path
const GO = BURST + 0.28; // the first hour mark lets go
const STEP = 0.12; // then one mark every three frames
const LAST = GO + 11 * STEP; // mark twelve, last in clock order
const WRITE = LAST + 0.96; // it reaches the top left and starts to write
const FULLSTOP = WRITE + 1.16; // it has written, flicked off the line and bursts
const LATE_GO = FULLSTOP + 0.16; // which shakes the late mark loose
const CARD = LATE_GO + 1.28; // the sign-off is written: the card is complete
const DAWN = CARD + 0.72; // the card has stood; the tip comes back down
const LAND = DAWN + 0.28; // it lands on its hand, and that sets the clock back
const T = {
  ticks: [MIDNIGHT - 2 * BEAT, MIDNIGHT - BEAT, MIDNIGHT], tick: 0.28,
  minuteJump: [MIDNIGHT + 0.04, MIDNIGHT + 0.44],
  crouch: [LAUNCH - 0.32, LAUNCH - 0.04],
  rise: [LAUNCH - 0.04, BURST],
  night: [LAUNCH + 0.08, BURST - 0.04], // the light changes while the hero rises, and is night one frame before it bursts
  lateTry: GO + (LATE - 1) * STEP, lateAgain: LAST + 0.32, // the late mark's two attempts: in its turn, and when it is alone
  penFly: [LAST, WRITE],
  write: [WRITE, FULLSTOP - 0.16], wordGap: 0.08,
  flick: [FULLSTOP - 0.16, FULLSTOP],
  lateFly: 0.4,
  sign: [LATE_GO + 0.64, CARD], // it waits until the late mark's burst is nearly spent
  twinkle: [CARD, DAWN], // while the card stands, a few stars breathe
  wordsOut: [DAWN, DAWN + 0.28],
  fall: [DAWN, LAND],
  evening: [DAWN + 0.08, LAND + 0.28], // the light returns while the hero falls, as it went while it rose
  secondBack: [LAND, LAND + 0.4], minuteBack: [LAND + 0.04, LAND + 0.4], // the landing knocks the hands back
  marksBack: LAND, markBackStep: 0.03, markBack: 0.2, // and the marks are back, in clock order
};

export default {
  size: [600, 600],
  fps: 25,
  duration: LAND + 0.84,
  fonts: {
    google: ['Corinthia', 'Homemade Apple'],
    check: [TITLE_FONT, SIGN_FONT],
  },
  beats: [
    { at: 0, name: 'first frame' },
    { at: MIDNIGHT - 0.3, name: 'one second to go' },
    { at: LAUNCH - 0.02, name: 'three hands meet, the tip crouched' },
    { at: LAUNCH + 0.36, name: 'the rise, between the lights' },
    { at: BURST + 0.12, name: 'the first burst' },
    { at: GO + 0.6, name: 'the marks let go' },
    { at: GO + 1.32, name: 'the sky is full' },
    { at: WRITE + 0.5, name: 'the title being written' },
    { at: LATE_GO + 0.24, name: 'the late mark goes' },
    { at: CARD - 0.3, name: 'the sign-off' },
    { at: CARD + 0.4, name: 'the card' },
    { at: LAND + 0.08, name: 'the tip has landed, the evening returns' },
  ],
  // the two moments the whole picture changes its light: the frames in between get palettes of their own
  gif: { maxMB: 4, fadeColors: 256, fades: [[T.night[0] + 0.02, T.night[1] - 0.02], [T.evening[0] + 0.02, T.evening[1] - 0.02]] },
  setup,
  draw,
};

// ---- small helpers
const TAU = Math.PI * 2, DEG = Math.PI / 180;
const dial = (deg, r) => ({ x: CX + r * Math.sin(deg * DEG), y: CY - r * Math.cos(deg * DEG) });
const quad = (a, c, b, u) => ({ x: (1 - u) * (1 - u) * a.x + 2 * (1 - u) * u * c.x + u * u * b.x, y: (1 - u) * (1 - u) * a.y + 2 * (1 - u) * u * c.y + u * u * b.y });
const cubic = (a, c, d, b, u) => {
  const v = 1 - u;
  return { x: v * v * v * a.x + 3 * v * v * u * c.x + 3 * v * u * u * d.x + u * u * u * b.x, y: v * v * v * a.y + 3 * v * v * u * c.y + 3 * v * u * u * d.y + u * u * u * b.y };
};
function circle(g, x, y, r) { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, TAU); }
// the answer to a hit, and nothing at all once it has died away
const hit = (k, dt, freq, decay, until = 1.6) => (dt <= 0 || dt > until ? 0 : k.wobble(dt, freq, decay));
// an angle, the short way round
const short = (a) => a - TAU * Math.round(a / TAU);
// how the pen moves up and down while it forms letters
const wiggle = (x) => 7 * Math.sin(x / 8.5) + 3 * Math.sin(x / 3.7 + 1);
const PEN_LIFT = 15; // the spark rides this far above the baseline

// How far the light has gone: 0 is evening, 1 is dusk, 2 is night. The night
// comes while the hero rises and goes when the card has stood. On the way the
// film passes through dusk, a whole picture of its own, so the middle of the
// change is the blue hour and never a grey mix of day and night.
const lightAt = (k, t) => 2 * k.smooth(k.prog(t, ...T.night)) * (1 - k.smooth(k.prog(t, ...T.evening)));

// ---- the hero's way up: a slight curve, fast off the hand, slow at the top.
// It leaves from where it crouched, and the frame at LAUNCH is already in the air.
const CROUCH = 9; // how far the tip slides down its hand before it goes
const HERO = { a: dial(0, TIP.at - CROUCH), c: { x: 292, y: 214 }, b: { x: 322, y: 120 } };
const heroAt = (k, t) => quad(HERO.a, HERO.c, HERO.b, 1 - Math.pow(1 - k.prog(t, ...T.rise), 2));

// ---- and its way back down, at the end: in from the upper right, then plumb onto its hand
const DROP = { a: { x: 392, y: -16 }, c: { x: 308, y: 150 }, b: dial(0, TIP.at) };
const dropAt = (k, t) => { const p = k.prog(t, ...T.fall); return quad(DROP.a, DROP.c, DROP.b, p * p); };

function setup(k) {
  const S = {};
  S.bg = [0, 1, 2].map((light) => backdrop(k, light));
  S.clock = [0, 1, 2].map((light) => clockBody(k, light));
  S.pen = penPlan(k);
  S.bursts = [];

  // the hero's burst: a gold shell around a red heart, the biggest of the night
  const r = k.rng(12);
  S.bursts.push(makeBurst(r, { at: BURST, ...HERO.b, reach: 104, life: 1.3, ring: 34, core: 18, colour: C.gold, coreColour: C.ember, glow: 0.42, glowR: 210, glowTime: 0.44, rim: 1 }));

  // the twelve hour marks
  S.marks = [];
  for (let h = 1; h <= 12; h++) {
    const home = dial(h * 30, (MARK.r0 + MARK.r1) / 2);
    const m = { h, deg: h * 30, home, back: T.marksBack + (h - 1) * T.markBackStep };
    if (h === PEN) {
      // a lob over the dying bursts, round the top left and down into the first letter
      const b = S.pen.start;
      m.go = LAST; m.fly = T.penFly[1] - T.penFly[0]; m.colour = C.gold;
      m.at = (u) => cubic(home, { x: 250, y: -60 }, { x: b.x - 105, y: b.y - 110 }, b, u);
      m.ease = (p) => p;
    } else {
      const [x, y, colour] = SHOW[h];
      const dx = x - home.x, dy = y - home.y, len = Math.hypot(dx, dy);
      // the path bulges away from the clock's axis: out first, then up
      const side = home.x < CX - 1 || h === 6 ? -1 : 1;
      const nx = (Math.abs(dy) / len) * side, ny = (-dx / len) * Math.sign(dy) * side;
      const c = { x: (home.x + x) / 2 + nx * 0.2 * len, y: (home.y + y) / 2 + ny * 0.2 * len };
      m.go = h === LATE ? LATE_GO : GO + (h - 1) * STEP;
      m.fly = h === LATE ? T.lateFly : Math.round((0.36 + len / 1300) * 25) / 25;
      m.colour = colour;
      m.at = (u) => quad(home, c, { x, y }, u);
      m.ease = (p) => 1 - (1 - p) * (1 - p);
      S.bursts.push(makeBurst(r, h === LATE
        ? { at: m.go + m.fly, x, y, reach: 26, life: 0.66, ring: 11, core: 0, colour, glow: 0.2, glowR: 40, glowTime: 0.24, rim: 0.3 }
        : { at: m.go + m.fly, x, y, reach: 46 + 10 * r(), life: 1.12, ring: 18, core: 8, colour, glow: 0.3, glowR: 78, glowTime: 0.28, rim: 0.6 }));
    }
    m.turn = short(heading(m, 0).angle - m.deg * DEG); // how far it has to swing round to face its path
    S.marks.push(m);
  }
  // the pen's own burst, off the end of the line
  S.bursts.push(makeBurst(r, { at: FULLSTOP, ...S.pen.stop, reach: 30, life: 0.72, ring: 14, core: 0, colour: C.gold, glow: 0.26, glowR: 56, glowTime: 0.26, rim: 0.4 }));

  // sparks the hero sheds on its way up
  S.shed = [];
  for (let i = 0; i < 12; i++) {
    const at = T.rise[0] + 0.06 + ((BURST - T.rise[0] - 0.16) * (i + r())) / 12, p = heroAt(k, at);
    S.shed.push({ at, x: p.x + (r() - 0.5) * 6, y: p.y + (r() - 0.5) * 6, vx: (r() - 0.5) * 34, vy: 8 + r() * 30, life: 0.28 + r() * 0.25, rad: 0.8 + r() * 0.9 });
  }
  // gold dust the pen sheds where it passes: each grain is born when the pen is there
  S.dust = [];
  for (let i = 0; i < 22; i++) {
    const x = S.pen.left + (S.pen.width * (i + r())) / 22;
    let at = T.write[1];
    for (let t = T.write[0]; t < T.write[1]; t += 0.004) if (S.pen.x(k, t) >= x) { at = t; break; }
    S.dust.push({ at, x, y: TITLE_Y - PEN_LIFT + wiggle(x) + (r() - 0.5) * 8, vx: (r() - 0.5) * 26, vy: 6 + r() * 22, life: 0.3 + r() * 0.3, rad: 0.7 + r() * 0.8 });
  }
  // a few stars that twinkle while the card stands
  S.twinkle = [[58, 36], [214, 22], [342, 48], [470, 30], [552, 142], [30, 120]].map(([x, y]) => ({ x, y, f: 1.3 + r() * 0.9 }));
  return S;
}

// Which way a mark is heading at p of its flight (clockwise from twelve), and how fast.
function heading(m, p) {
  const d = 0.012 / m.fly, p0 = Math.max(0, p - d), p1 = Math.min(1, p + d);
  const a = m.at(m.ease(p0)), b = m.at(m.ease(p1));
  return { angle: Math.atan2(b.x - a.x, a.y - b.y), speed: Math.hypot(b.x - a.x, b.y - a.y) / ((p1 - p0) * m.fly) };
}

// One burst: a ring of sparks that leave evenly, and a few slower ones inside.
function makeBurst(r, o) {
  const sparks = [];
  const add = (a, reach, life, w, colour) => sparks.push({ ca: Math.cos(a), sa: Math.sin(a), reach, life, w, colour, ph: r() * TAU, crackle: r() < 0.5 });
  for (let i = 0; i < o.ring; i++) add((TAU * (i + 0.7 * r())) / o.ring, o.reach * (0.84 + 0.22 * r()), o.life * (0.78 + 0.22 * r()), 1.5 + 0.6 * r(), o.colour);
  for (let i = 0; i < o.core; i++) add(TAU * r(), o.reach * (0.3 + 0.38 * r()), o.life * (0.6 + 0.25 * r()), 1.2 + 0.5 * r(), o.coreColour || o.colour);
  return { ...o, sparks };
}

// Where the pen is while it writes. The title is written word by word: each
// word in one go, the pen lifting between them.
function penPlan(k) {
  const g = k.layer().ctx;
  g.font = TITLE_FONT;
  const width = g.measureText(TITLE).width, left = CX - width / 2;
  const spans = [];
  let line = '';
  for (const word of TITLE.split(' ')) {
    const a = g.measureText(line).width;
    line += word;
    spans.push([a, g.measureText(line).width]);
    line += ' ';
  }
  // X is where the pen aims; the ink is solid 0.4 SOFT behind it and nothing shows 0.6 SOFT ahead
  const first = left - 8 - 0.6 * SOFT, last = left + width + 8 + 0.4 * SOFT;
  const [t0, t1] = T.write;
  const inked = spans.reduce((sum, [a, b]) => sum + (b - a), 0);
  const writing = t1 - t0 - T.wordGap * (spans.length - 1);
  const words = [];
  let at = t0, from = first;
  spans.forEach(([a, b], i) => {
    const to = i === spans.length - 1 ? last : left + b + 0.4 * SOFT;
    const d = (writing * (b - a)) / inked;
    words.push({ t0: at, t1: at + d, from, to });
    at += d + T.wordGap; from = to;
  });
  const x = (k, t) => {
    let X = first;
    for (const w of words) {
      if (t < w.t0) break;
      const p = k.prog(t, w.t0, w.t1);
      X = k.lerp(w.from, w.to, k.lerp(p, k.smooth(p), 0.6));
    }
    return X;
  };
  // how much of the line k.writeOn shows when the pen aims at X
  const p = (k, t) => k.clamp((x(k, t) + 0.6 * SOFT - (left - 8)) / (width + 16 + SOFT));
  // the pen lifts in the gap between two words
  const hop = (k, t) => { let h = 0; words.forEach((w, i) => { if (i) h += 11 * Math.sin(Math.PI * k.prog(t, w.t0 - T.wordGap, w.t0 + 0.04)); }); return h; };
  const yAt = (px) => TITLE_Y - PEN_LIFT + wiggle(px);
  const start = { x: left, y: yAt(left) }, end = { x: left + width, y: yAt(left + width) };
  const stop = { x: end.x + 20, y: end.y - 46 }; // where it bursts
  return { left, width, x, p, hop, yAt, start, end, stop };
}

// ---- the three lights: evening, dusk, night. Each is a whole picture: sky,
// wall and what the clock does to the wall (a shadow by day, a halo by night).
const LIGHT = [
  {
    sky: [[0, '#56689c'], [0.42, '#a98aa6'], [0.78, '#eab092'], [1, '#f9d19c']],
    cloud: ['rgba(110,92,140,0.30)', 'rgba(255,226,190,0.55)'], stars: 0,
    wall: ['#efd9b8', '#dfc29c'], side: ['rgba(255,244,220,0.16)', 'rgba(110,66,40,0.13)'],
    joint: 'rgba(118,78,46,0.34)', jointLit: 'rgba(255,250,236,0.55)',
    cap: ['#fdf0d8', '#ead2ac', '#d9bd94'], capUnder: 'rgba(86,52,28,0.55)', capShade: 'rgba(96,58,30,0.36)',
    speck: ['rgba(255,247,228,0.5)', 'rgba(120,80,45,0.15)'], patch: 'rgba(150,100,60,0.06)',
    shadow: 'rgba(92,52,26,0.42)', halo: 0,
    rim: [[0, '#ffffff'], [0.3, '#c6cbd1'], [0.62, '#80868f'], [1, '#474c55']],
    bevel: [[0, '#5d626b'], [1, '#dde0e4']],
    face: [[0, '#fffefa'], [0.7, '#f8f4ea'], [1, '#e9e3d5']], faceLight: [16, 22],
    inner: ['rgba(46,34,22,0.5)', 8, 2.5, 3.5],
    edge: 'rgba(30,24,18,0.5)', shine: 'rgba(255,255,255,0.95)',
  },
  {
    sky: [[0, '#222a5a'], [0.45, '#474783'], [0.82, '#85679a'], [1, '#b78399']],
    cloud: ['rgba(40,40,90,0.22)', 'rgba(214,150,170,0.32)'], stars: 0.25,
    wall: ['#8d84a6', '#736b90'], side: ['rgba(220,205,235,0.08)', 'rgba(30,22,60,0.12)'],
    joint: 'rgba(40,30,70,0.36)', jointLit: 'rgba(214,200,235,0.22)',
    cap: ['#b0a4c2', '#9086aa', '#7c7398'], capUnder: 'rgba(30,22,60,0.55)', capShade: 'rgba(30,22,60,0.36)',
    speck: ['rgba(225,215,240,0.2)', 'rgba(40,30,70,0.16)'], patch: 'rgba(40,30,70,0.06)',
    shadow: 'rgba(40,28,70,0.26)', halo: 0.45,
    rim: [[0, '#eef0f8'], [0.3, '#a9adc2'], [0.62, '#6a6f88'], [1, '#383c52']],
    bevel: [[0, '#5a5870'], [1, '#d4cdd2']],
    face: [[0, '#fffcf2'], [0.7, '#f9f1de'], [1, '#e8dcc0']], faceLight: [8, 11],
    inner: ['rgba(60,44,40,0.45)', 7, 1.2, 1.8],
    edge: 'rgba(16,12,30,0.55)', shine: 'rgba(240,240,255,0.85)',
  },
  {
    sky: [[0, '#060b22'], [0.55, '#0f1a42'], [1, '#1c2a5f']],
    cloud: ['rgba(10,14,40,0)', 'rgba(40,54,110,0.30)'], stars: 1,
    wall: ['#1f2748', '#141930'], side: ['rgba(140,150,210,0.03)', 'rgba(0,0,10,0.12)'],
    joint: 'rgba(0,0,8,0.42)', jointLit: 'rgba(130,145,205,0.12)',
    cap: ['#343e6e', '#262e55', '#1c2344'], capUnder: 'rgba(0,0,10,0.6)', capShade: 'rgba(0,0,12,0.45)',
    speck: ['rgba(150,165,220,0.09)', 'rgba(0,0,10,0.2)'], patch: 'rgba(0,0,0,0.08)',
    shadow: null, halo: 1,
    rim: [[0, '#aab3cc'], [0.35, '#5b627c'], [0.7, '#2f3449'], [1, '#161929']],
    bevel: [[0, '#6d5f41'], [1, '#d2ba80']],
    face: [[0, '#fff9e6'], [0.65, '#fbedc6'], [1, '#ecd398']], faceLight: [0, 0],
    inner: ['rgba(90,60,10,0.45)', 6, 0, 0],
    edge: 'rgba(0,0,8,0.6)', shine: 'rgba(214,224,255,0.75)',
  },
];
const stops = (gr, list) => { for (const [at, colour] of list) gr.addColorStop(at, colour); return gr; };

function backdrop(k, light) {
  const { W, H, layer, rng, scale } = k;
  const L = LIGHT[light];
  const { canvas, ctx: g } = layer();
  // the sky: a gradient that runs straight down, so every row is one colour
  g.fillStyle = stops(g.createLinearGradient(0, 0, 0, WALL), L.sky);
  g.fillRect(0, 0, W, WALL + 2);
  // three thin streaks of cloud, lit from below in the evening
  g.save(); g.filter = `blur(${7 * scale}px)`;
  for (const [x, y, rx, ry] of [[128, 176, 124, 6], [436, 150, 150, 5], [300, 216, 190, 5]]) {
    g.fillStyle = L.cloud[0]; g.beginPath(); g.ellipse(x + 10, y - 6, rx, ry, 0, 0, TAU); g.fill();
    g.fillStyle = L.cloud[1]; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, TAU); g.fill();
  }
  g.restore();
  if (L.stars > 0) {
    const r = rng(3);
    g.fillStyle = '#ffffff';
    for (let i = 0; i < 46; i++) {
      const x = r() * W, y = 6 + r() * (WALL - 46), rad = 0.45 + r() * 0.7;
      g.globalAlpha = L.stars * (0.3 + 0.55 * r()) * (1 - 0.6 * (y / WALL));
      circle(g, x, y, rad); g.fill();
    }
    g.globalAlpha = 1;
  }

  // the wall: dressed stone in large blocks, lit from the left
  const top = WALL + 10;
  g.fillStyle = stops(g.createLinearGradient(0, WALL, 0, H), [[0, L.wall[0]], [1, L.wall[1]]]);
  g.fillRect(0, WALL, W, H - WALL);
  g.fillStyle = stops(g.createLinearGradient(0, 0, W, 0), [[0, L.side[0]], [0.45, 'rgba(0,0,0,0)'], [1, L.side[1]]]);
  g.fillRect(0, WALL, W, H - WALL);
  const r = rng(21);
  g.save(); g.beginPath(); g.rect(0, top, W, H - top); g.clip();
  g.filter = `blur(${22 * scale}px)`; g.fillStyle = L.patch;
  for (let i = 0; i < 7; i++) { g.beginPath(); g.ellipse(r() * W, WALL + 30 + r() * (H - WALL - 30), 70 + r() * 90, 26 + r() * 40, r() * 0.6 - 0.3, 0, TAU); g.fill(); }
  g.filter = 'none';
  for (let i = 0; i < 1300; i++) {
    const x = r() * W, y = WALL + r() * (H - WALL), s = 0.7 + r() * 1.1;
    g.fillStyle = L.speck[i % 2]; g.fillRect(x, y, s, s);
  }
  // the joints: a fine dark line, and below it the edge of the next block catching the light
  const COURSE = 46, BLOCK = 132;
  for (let row = 0, y = top + 4; y < H; row++, y += COURSE) {
    if (row) { g.fillStyle = L.joint; g.fillRect(0, y, W, 1.3); g.fillStyle = L.jointLit; g.fillRect(0, y + 1.3, W, 1); }
    for (let x = (row % 2 ? 0.5 : 0) * BLOCK - 22; x < W; x += BLOCK) {
      g.fillStyle = L.joint; g.fillRect(x, y + 1.3, 1.3, COURSE - 1.3);
      g.fillStyle = L.jointLit; g.fillRect(x + 1.3, y + 2.3, 1, COURSE - 2.3);
    }
  }
  g.restore();
  // what the clock does to the wall: by day its shadow, down and to the right of the low sun; by night the halo of its lit face
  if (L.shadow) { g.save(); g.filter = `blur(${9 * scale}px)`; g.fillStyle = L.shadow; circle(g, CX + 11, CY + 15, RIM + 1); g.fill(); g.restore(); }
  if (L.halo > 0) {
    g.fillStyle = stops(g.createRadialGradient(CX, CY, RIM - 8, CX, CY, RIM + 100), [[0, `rgba(255,206,140,${0.3 * L.halo})`], [0.4, `rgba(255,196,130,${0.11 * L.halo})`], [1, 'rgba(255,196,130,0)']]);
    g.fillRect(0, WALL, W, H - WALL);
  }
  // the coping: stone slabs that stand out over the wall. A lit top, a front, a dark underside, and their shade on the wall.
  g.fillStyle = stops(g.createLinearGradient(0, top, 0, top + 16), [[0, L.capShade], [1, 'rgba(0,0,0,0)']]);
  g.fillRect(0, top, W, 16);
  g.fillStyle = stops(g.createLinearGradient(0, WALL - 4, 0, top), [[0, L.cap[1]], [1, L.cap[2]]]);
  g.fillRect(0, WALL - 4, W, 14);
  g.fillStyle = L.cap[0]; g.fillRect(0, WALL - 8, W, 4);
  g.fillStyle = L.capUnder; g.fillRect(0, top - 1.5, W, 1.5);
  for (let x = 84; x < W; x += 172) { g.fillStyle = L.joint; g.fillRect(x, WALL - 8, 1.3, 16.5); g.fillStyle = L.jointLit; g.fillRect(x + 1.3, WALL - 8, 1, 16.5); }
  return canvas;
}

// The clock without what moves: rim, bevel, face and the fine minute marks.
function clockBody(k, light) {
  const { layer, scale } = k;
  const L = LIGHT[light];
  const { canvas, ctx: g } = layer();
  // the steel rim, lit from the upper left
  g.fillStyle = stops(g.createLinearGradient(CX - RIM * 0.72, CY - RIM * 0.72, CX + RIM * 0.72, CY + RIM * 0.72), L.rim);
  circle(g, CX, CY, RIM); g.fill();
  g.strokeStyle = L.edge; g.lineWidth = 1; circle(g, CX, CY, RIM - 0.5); g.stroke();
  // its inner bevel faces the other way
  g.fillStyle = stops(g.createLinearGradient(CX - FACE * 0.72, CY - FACE * 0.72, CX + FACE * 0.72, CY + FACE * 0.72), L.bevel);
  circle(g, CX, CY, FACE + 3.5); g.fill();
  // the face: by day the light falls on it from the upper left, by night it is lit from inside
  g.fillStyle = stops(g.createRadialGradient(CX - L.faceLight[0], CY - L.faceLight[1], 8, CX, CY, FACE), L.face);
  circle(g, CX, CY, FACE); g.fill();
  // the rim's shadow on the recessed face
  g.save(); circle(g, CX, CY, FACE); g.clip();
  g.shadowColor = L.inner[0]; g.shadowBlur = L.inner[1] * scale; g.shadowOffsetX = L.inner[2] * scale; g.shadowOffsetY = L.inner[3] * scale;
  g.strokeStyle = '#000'; g.lineWidth = 8; circle(g, CX, CY, FACE + 4); g.stroke();
  g.restore();
  // a highlight on the rim, and the dark side opposite
  g.lineCap = 'round';
  g.strokeStyle = L.shine; g.lineWidth = 2; g.beginPath(); g.arc(CX, CY, RIM - 4, 200 * DEG, 252 * DEG); g.stroke();
  g.strokeStyle = 'rgba(0,0,0,0.22)'; g.lineWidth = 2.5; g.beginPath(); g.arc(CX, CY, RIM - 3, 20 * DEG, 72 * DEG); g.stroke();
  // sixty fine minute marks. Twelve of them lie under the hour marks and show once those have gone.
  g.fillStyle = C.ink;
  for (let i = 0; i < 60; i++) {
    g.save(); g.translate(CX, CY); g.rotate(i * 6 * DEG);
    g.fillRect(-MINUTE.w / 2, -MINUTE.r1, MINUTE.w, MINUTE.r1 - MINUTE.r0);
    g.restore();
  }
  return canvas;
}

// ---- the hands. Where each points at time t, in degrees clockwise from twelve.
function handAngles(k, t) {
  const { prog, spring } = k;
  // 23:59:57, then three ticks: a second hand goes a little too far and comes back
  let s = 57 * 6;
  for (const at of T.ticks) s += 6 * spring(prog(t, at, at + T.tick), 1.5, 5);
  // the minute hand jumps as the second hand arrives, and bounces
  const jump = spring(prog(t, ...T.minuteJump), 1.3, 4) - spring(prog(t, ...T.minuteBack), 1.1, 5);
  let m = 354 + 6 * jump, h = 359.5 + 0.5 * jump;
  // the tip's leaving shakes them: the thin hand most, the heavy one last and least
  s += 5 * hit(k, t - LAUNCH, 5, 6);
  m += 1.3 * hit(k, t - LAUNCH - 0.04, 4, 6);
  h += 0.5 * hit(k, t - LAUNCH - 0.08, 3.5, 6);
  // at the end the tip lands on the second hand and knocks it back to where the film begins
  s -= 18 * spring(prog(t, ...T.secondBack), 0.9, 5);
  return { s, m, h };
}

// The red tip, drawn about its middle with its nose up: a slim drop, pointed in front, round behind.
function tipPath(g) {
  const L = TIP.len, w = TIP.w / 2;
  g.beginPath();
  g.moveTo(0, -0.56 * L);
  g.bezierCurveTo(0.42 * w, -0.32 * L, w, -0.1 * L, w, 0.1 * L);
  g.bezierCurveTo(w, 0.29 * L, 0.52 * w, 0.44 * L, 0, 0.44 * L);
  g.bezierCurveTo(-0.52 * w, 0.44 * L, -w, 0.29 * L, -w, 0.1 * L);
  g.bezierCurveTo(-w, -0.1 * L, -0.42 * w, -0.32 * L, 0, -0.56 * L);
  g.closePath();
}
function redTip(g) {
  const L = TIP.len, w = TIP.w / 2;
  const gr = g.createLinearGradient(-w, 0, w, 0);
  gr.addColorStop(0, '#ef5a52'); gr.addColorStop(0.5, C.red); gr.addColorStop(1, '#a3121c');
  tipPath(g); g.fillStyle = gr; g.fill();
  // a line of light along the side that faces the lamp
  g.save(); g.globalAlpha = 0.55; g.strokeStyle = '#ffc2b6'; g.lineWidth = 1.1; g.lineCap = 'round';
  g.beginPath(); g.moveTo(-0.3 * w, -0.24 * L); g.quadraticCurveTo(-0.62 * w, -0.02 * L, -0.5 * w, 0.2 * L); g.stroke();
  g.restore();
}
// A black hand: it swells a little beyond the hub and tapers from there to a point; a short tail behind the hub.
function handPath(g, tail, tailW, w, len) {
  const belly = -0.2 * len;
  g.beginPath();
  g.moveTo(-tailW / 2, tail); g.lineTo(tailW / 2, tail); g.lineTo(w / 2, belly);
  g.lineTo(0.6, -len); g.lineTo(-0.6, -len); g.lineTo(-w / 2, belly);
  g.closePath();
}

function drawHands(k, t, n) {
  const g = k.ctx, a = handAngles(k, t);
  // before the launch the tip slides down its hand and squashes; then it is away; when it
  // lands again it is flat for a moment, springs up and is still
  const away = t >= LAUNCH && t < LAND, since = t - LAND;
  const crouch = t < LAUNCH ? k.smooth(k.prog(t, ...T.crouch)) : 0;
  const thud = since >= 0 && since < 0.48 ? Math.exp(-9 * since) * Math.cos(TAU * 4.5 * since) * (1 - k.prog(since, 0.3, 0.48)) : 0;
  // in the evening the hands stand a little above the face and throw a shadow on it
  const passes = n < 1 ? [[2.5, 4, `rgba(52,34,18,${(0.2 * (1 - n)).toFixed(3)})`], [0, 0, null]] : [[0, 0, null]];
  for (const [dx, dy, shadow] of passes) {
    for (const [deg, tail, tailW, w, len] of [[a.h, 15, 6.5, 15, 64], [a.m, 19, 5, 11, 97]]) {
      g.save(); g.translate(CX + dx, CY + dy); g.rotate(deg * DEG);
      handPath(g, tail, tailW, w, len);
      g.fillStyle = shadow || C.ink; g.fill(); g.restore();
    }
    if (!shadow) { g.fillStyle = C.ink; circle(g, CX, CY, 7.5); g.fill(); }
    g.save(); g.translate(CX + dx, CY + dy); g.rotate(a.s * DEG);
    g.fillStyle = shadow || C.red;
    g.fillRect(-1, -TIP.at, 2, TIP.at + 24);
    if (!away) {
      g.translate(0, -(TIP.at - CROUCH * crouch - 3 * thud));
      g.scale(1 + 0.3 * crouch + 0.3 * thud, 1 - 0.27 * crouch - 0.27 * thud);
      if (shadow) { tipPath(g); g.fill(); } else redTip(g);
    }
    g.restore();
    if (!shadow) { g.fillStyle = C.red; circle(g, CX, CY, 3.4); g.fill(); }
  }
}

// ---- the hour marks. Each is a slim wedge on the face until its turn; then it
// crouches, heats up and flies, wide end first, its narrow end the rocket's stick. Returns null while it is away.
function markPose(k, m, t) {
  const { prog, smooth, spring } = k;
  const rest = { x: m.home.x, y: m.home.y, rot: m.deg * DEG, len: 1, wid: 1, heat: 0, flying: false };
  if (t >= m.back) { const s = spring(prog(t, m.back, m.back + T.markBack), 0.7, 5); return { ...rest, len: s, wid: s }; }
  if (t >= m.go + m.fly) return null;
  // Before it goes it swings round to aim, wide end first, the short way round; it is in line as it leaves.
  const aimed = smooth(prog(t, m.go - 0.12, m.go + 0.04)), hot = smooth(prog(t, m.go - 0.04, m.go + 0.06));
  if (t >= m.go) {
    const p = prog(t, m.go, m.go + m.fly), at = m.at(m.ease(p)), way = heading(m, p);
    const st = 1 + 0.4 * Math.min(1, way.speed / 900);
    return { x: at.x, y: at.y, rot: rest.rot + short(way.angle - rest.rot) * aimed, len: st, wid: 1 / Math.sqrt(st), heat: hot, flying: true };
  }
  // on the face. The first burst rattles every mark.
  const far = Math.hypot(m.home.x - HERO.b.x, m.home.y - HERO.b.y);
  let rot = 0.2 * hit(k, t - BURST - 0.02 - far * 0.0004, 6, 6) + m.turn * aimed, out = 0, heat = hot;
  // the crouch before it goes: down towards the centre, shorter and wider
  let c = smooth(prog(t, m.go - 0.12, m.go));
  if (m.h === LATE) {
    // Its turn comes and it does what the others do: it crouches, aims, glows, hops, and does not
    // get away. It tries once more when it is alone on the face. Then the pen's burst shakes it loose.
    for (const [at, size] of [[T.lateTry, 1], [T.lateAgain, 0.7]]) {
      const hop = Math.sin(Math.PI * prog(t, at, at + 0.16));
      rot += m.turn * size * smooth(prog(t, at - 0.12, at)) * (1 - smooth(prog(t, at + 0.1, at + 0.26)));
      c += size * smooth(prog(t, at - 0.12, at)) * (1 - prog(t, at, at + 0.06));
      out += 5 * size * hop;
      heat += 0.75 * size * Math.sin(Math.PI * prog(t, at - 0.04, at + 0.28));
      rot += 0.36 * size * hit(k, t - at - 0.1, 4.5, 5);
    }
    rot += 0.3 * hit(k, t - FULLSTOP - 0.02, 7, 9);
  }
  const r = (MARK.r0 + MARK.r1) / 2 + out - 4 * c;
  return { ...dial(m.deg, r), rot: m.deg * DEG + rot, len: 1 - 0.2 * c, wid: 1 + 0.2 * c, heat, flying: false };
}

function drawMark(k, m, pose) {
  const g = k.ctx, len = (MARK.r1 - MARK.r0) * pose.len;
  if (len <= 0.2) return;
  if (pose.heat > 0) {
    // a rocket glows at night: the wedge is the hot thing in a soft light of its own colour
    g.save(); g.globalCompositeOperation = 'lighter';
    const gr = g.createRadialGradient(pose.x, pose.y, 0, pose.x, pose.y, 15);
    gr.addColorStop(0, k.rgba(m.colour, 0.5 * pose.heat)); gr.addColorStop(1, k.rgba(m.colour, 0));
    g.fillStyle = gr; circle(g, pose.x, pose.y, 15); g.fill(); g.restore();
  }
  g.save(); g.translate(pose.x, pose.y); g.rotate(pose.rot);
  g.fillStyle = pose.heat > 0 ? k.mixHex(C.ink, k.mixHex(m.colour, '#ffffff', 0.35), pose.heat) : C.ink;
  const a = (MARK.w1 * pose.wid) / 2, b = (MARK.w0 * pose.wid) / 2; // half as wide at the rim end, at the inner end
  g.beginPath(); g.moveTo(-a, -len / 2); g.lineTo(a, -len / 2); g.lineTo(b, len / 2); g.lineTo(-b, len / 2); g.closePath();
  g.fill();
  g.restore();
}

// The thin line a rocket leaves: the last `len` seconds of its path, bright at the head.
function trail(k, at, t, from, to, len, width, colour, strength = 1) {
  const g = k.ctx, head = Math.min(t, to), tail = Math.max(from, t - len);
  if (head <= tail) return;
  const N = 12;
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.strokeStyle = colour;
  let a = at(head);
  for (let i = 1; i <= N; i++) {
    const ti = head - ((head - tail) * i) / N, b = at(ti);
    const f = k.clamp((t - ti) / len);
    g.globalAlpha = strength * Math.pow(1 - f, 1.6);
    g.lineWidth = k.lerp(width, 0.4, f);
    g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke();
    a = b;
  }
  g.restore();
}

// ---- fireworks. A spark leaves fast, the air slows it, it falls a little
// and dies: its place is a closed form of its age, nothing is carried over.
const DRAG = 6.5, FALL = 34;
const sparkAt = (b, s, age) => { const d = s.reach * (1 - Math.exp(-DRAG * age)); return { x: b.x + s.ca * d, y: b.y + s.sa * d + FALL * age * age }; };

function drawBurst(k, b, t) {
  const g = k.ctx, age = t - b.at;
  if (age < 0 || age > b.life) return;
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round';
  // the flash at its heart
  if (age < 0.12) {
    const f = 1 - age / 0.12, R = b.reach * 0.3 * (1.4 - 0.4 * f);
    const gr = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, R);
    gr.addColorStop(0, `rgba(255,252,240,${0.9 * f})`); gr.addColorStop(1, 'rgba(255,252,240,0)');
    g.fillStyle = gr; circle(g, b.x, b.y, R); g.fill();
  }
  for (const s of b.sparks) {
    if (age > s.life) continue;
    const fade = 1 - k.smooth(k.prog(age, s.life * 0.35, s.life));
    const crackle = s.crackle && age > s.life * 0.6 ? 0.5 + 0.5 * Math.sin(age * 52 + s.ph) : 1;
    const alpha = fade * crackle;
    if (alpha < 0.03) continue;
    // the eye keeps a spark's way for a moment: a streak that fades towards where it came from,
    // short while the spark is fast and new, longer as it hangs and falls
    const head = sparkAt(b, s, age), tail = sparkAt(b, s, Math.max(0, age - k.lerp(0.06, 0.34, k.prog(age, 0, 0.5))));
    const colour = k.mixHex(s.colour, '#ffffff', 0.75 * (1 - k.prog(age, 0, 0.18))); // white-hot at first
    const gr = g.createLinearGradient(tail.x, tail.y, head.x, head.y);
    gr.addColorStop(0, k.rgba(colour, 0)); gr.addColorStop(1, k.rgba(colour, 1));
    g.strokeStyle = gr; g.globalAlpha = alpha; g.lineWidth = s.w * (0.6 + 0.4 * fade);
    g.beginPath(); g.moveTo(tail.x, tail.y); g.lineTo(head.x, head.y); g.stroke();
    g.fillStyle = k.mixHex(s.colour, '#ffffff', 0.6);
    circle(g, head.x, head.y, s.w * 0.7); g.fill();
  }
  g.restore();
}

// For a moment a burst lights the sky around it ...
function drawGlow(k, b, t) {
  const g = k.ctx, age = t - b.at;
  if (age < 0 || age >= b.glowTime) return;
  const f = (1 - age / b.glowTime) ** 2;
  g.save(); g.globalCompositeOperation = 'lighter';
  const gr = g.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.glowR);
  gr.addColorStop(0, k.rgba(b.colour, b.glow * f)); gr.addColorStop(0.5, k.rgba(b.colour, b.glow * f * 0.3)); gr.addColorStop(1, k.rgba(b.colour, 0));
  g.fillStyle = gr; circle(g, b.x, b.y, b.glowR); g.fill();
  // ... and the edge of the coping below it
  const edge = g.createLinearGradient(b.x - 120, 0, b.x + 120, 0);
  edge.addColorStop(0, k.rgba(b.colour, 0)); edge.addColorStop(0.5, k.rgba(b.colour, 0.55 * b.rim * f)); edge.addColorStop(1, k.rgba(b.colour, 0));
  g.fillStyle = edge; g.fillRect(b.x - 120, WALL - 8, 240, 3);
  g.restore();
}

// ... and the side of the clock's rim that faces it.
function drawRimLight(k, b, t) {
  const g = k.ctx, age = t - b.at;
  if (age < 0 || age >= 0.44) return;
  const f = (1 - age / 0.44) ** 2 * b.rim, to = Math.atan2(b.y - CY, b.x - CX);
  g.save(); g.globalCompositeOperation = 'lighter'; g.lineCap = 'round'; g.strokeStyle = b.colour;
  for (const [span, alpha, w] of [[1.05, 0.22, 6], [0.75, 0.3, 4], [0.42, 0.45, 2.4]]) {
    g.globalAlpha = f * alpha; g.lineWidth = w;
    g.beginPath(); g.arc(CX, CY, RIM - 4, to - span, to + span); g.stroke();
  }
  g.restore();
}

// a four-pointed glint
function glint(g, x, y, r, alpha, colour = '#fff8dc') {
  if (alpha <= 0 || r <= 0) return;
  g.save(); g.globalAlpha = alpha; g.fillStyle = colour;
  g.beginPath();
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4, rr = i % 2 ? r * 0.24 : r; g.lineTo(x + rr * Math.cos(a), y + rr * Math.sin(a)); }
  g.closePath(); g.fill(); g.restore();
}

// The spark that writes: a small light with a glint in it.
function drawSpark(k, x, y, size, alpha) {
  const g = k.ctx;
  if (alpha <= 0) return;
  g.save(); g.globalCompositeOperation = 'lighter';
  const gr = g.createRadialGradient(x, y, 0, x, y, size * 2.1);
  gr.addColorStop(0, `rgba(255,222,150,${0.7 * alpha})`); gr.addColorStop(1, 'rgba(255,222,150,0)');
  g.fillStyle = gr; circle(g, x, y, size * 2.1); g.fill(); g.restore();
  glint(g, x, y, size, alpha);
}

function drawGrains(k, grains, t, colour) {
  const g = k.ctx;
  g.save(); g.globalCompositeOperation = 'lighter'; g.fillStyle = colour;
  for (const d of grains) {
    const age = t - d.at;
    if (age <= 0 || age >= d.life) continue;
    g.globalAlpha = 0.9 * (1 - age / d.life);
    circle(g, d.x + d.vx * age, d.y + d.vy * age + 70 * age * age, d.rad); g.fill();
  }
  g.restore();
}

// ---- the hero in the air: the red tip, nose first, long along its path, with its trail
function drawHero(k, S, t, n) {
  const g = k.ctx;
  if (t < LAUNCH || t > BURST + 0.34) return;
  const at = (u) => heroAt(k, u);
  trail(k, at, t, T.rise[0], BURST, 0.3, 3, '#ffe2a6', 0.9);
  drawGrains(k, S.shed, t, '#ffd98c');
  if (t >= BURST) return;
  const p = at(t), was = at(t - 0.012);
  const vx = p.x - was.x, vy = p.y - was.y, speed = Math.hypot(vx, vy) / 0.012;
  const st = 1 + 0.5 * Math.min(1, speed / 700);
  // it glows as the night comes
  if (n > 0) {
    g.save(); g.globalCompositeOperation = 'lighter';
    const gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, 26);
    gr.addColorStop(0, `rgba(255,120,90,${0.5 * n})`); gr.addColorStop(1, 'rgba(255,120,90,0)');
    g.fillStyle = gr; circle(g, p.x, p.y, 26); g.fill(); g.restore();
  }
  g.save(); g.translate(p.x, p.y); g.rotate(Math.atan2(vx, -vy)); g.scale(1 / Math.sqrt(st), st);
  redTip(g); g.restore();
}

// ---- and on its way back down: no fire now. It falls the way it went up, nose
// to the sky, so it lands on its hand the way it sat there.
function drawDrop(k, t, n) {
  const g = k.ctx;
  if (t < T.fall[0] || t >= LAND) return;
  const p = dropAt(k, t), was = dropAt(k, t - 0.012);
  const vx = p.x - was.x, vy = p.y - was.y, speed = Math.hypot(vx, vy) / 0.012;
  const st = 1 + 0.5 * Math.min(1, speed / 900);
  trail(k, (time) => dropAt(k, time), t, T.fall[0], LAND, 0.1, 2.6, '#ff7a66', 0.5 * n);
  g.save(); g.globalCompositeOperation = 'lighter';
  const gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, 24);
  gr.addColorStop(0, `rgba(255,120,90,${0.45 * n})`); gr.addColorStop(1, 'rgba(255,120,90,0)');
  g.fillStyle = gr; circle(g, p.x, p.y, 24); g.fill(); g.restore();
  g.save(); g.translate(p.x, p.y); g.rotate(Math.atan2(-vx, vy)); g.scale(1 / Math.sqrt(st), st);
  redTip(g); g.restore();
}

// ---- the words
function drawWords(k, S, t) {
  const g = k.ctx, pen = S.pen;
  const shown = 1 - k.smooth(k.prog(t, ...T.wordsOut));
  if (shown <= 0 || t < T.write[0]) return;
  g.globalAlpha = shown;
  const at = k.writeOn(TITLE, CX, TITLE_Y, pen.p(k, t), {
    font: TITLE_FONT, fill: C.words, soft: SOFT,
    style: (c) => { c.shadowColor = 'rgba(255,190,100,0.6)'; c.shadowBlur = 9 * k.scale; },
  });
  if (t >= T.sign[0]) {
    const p = k.prog(t, ...T.sign);
    k.writeOn(SIGN_OFF, CX, SIGN_Y, k.lerp(p, k.smooth(p), 0.5), { font: SIGN_FONT, fill: C.sign, soft: 20 });
  }
  g.globalAlpha = 1;
  drawGrains(k, S.dust, t, '#ffdc96');
  // the spark at the pen k.writeOn hands back; then its flick off the end of the line
  if (t < T.write[1]) drawSpark(k, at.x, at.y - PEN_LIFT + wiggle(at.x) - pen.hop(k, t), 9, 1);
  else if (t < FULLSTOP) {
    const u = k.prog(t, ...T.flick), flick = (v) => quad(pen.end, { x: pen.end.x + 34, y: pen.end.y - 2 }, pen.stop, v * v);
    trail(k, (time) => flick(k.prog(time, ...T.flick)), t, T.flick[0], FULLSTOP, 0.14, 2.4, '#ffdc96');
    const p = flick(u);
    drawSpark(k, p.x, p.y, 9, 1);
  }
}

// Three pictures of the same thing in three lights, and how far the light has gone (0 to 2).
function cross(k, pictures, light) {
  const { ctx: g, W, H } = k;
  const i = Math.min(1, Math.floor(light)), f = light - i;
  g.drawImage(pictures[i], 0, 0, W, H);
  if (f > 0) { g.globalAlpha = f; g.drawImage(pictures[i + 1], 0, 0, W, H); g.globalAlpha = 1; }
}

function draw(k, t, S) {
  const { ctx: g, W, H } = k;
  t += 1e-6; // a frame shows the film an instant after its time: what happens on a frame's time has happened in it
  const light = lightAt(k, t), n = k.clamp(light - 1);

  // the light: evening, dusk, night, each crossed over the one before, the whole frame at once
  cross(k, S.bg, light);
  // six of the stars are a little larger. They hold still through the fireworks and breathe once
  // or twice while the card stands: the one thing that lives in a held picture.
  if (n > 0) {
    const stands = k.smooth(k.prog(t, T.twinkle[0], T.twinkle[0] + 0.12)) * (1 - k.smooth(k.prog(t, T.twinkle[1] - 0.12, T.twinkle[1])));
    for (const s of S.twinkle) glint(g, s.x, s.y, 3.4, n * (0.3 + 0.55 * stands * (0.5 - 0.5 * Math.cos(TAU * s.f * (t - T.twinkle[0])))), '#ffffff');
  }
  for (const b of S.bursts) drawGlow(k, b, t);

  // the clock. The launch pushes it down a hair, and it comes back; so does the landing.
  g.save();
  g.translate(0, 2.4 * hit(k, t - LAUNCH, 4.5, 7) + 2.2 * hit(k, t - LAND, 4.5, 8, 0.48));
  cross(k, S.clock, light);
  for (const b of S.bursts) drawRimLight(k, b, t);
  const flying = [];
  for (const m of S.marks) {
    const pose = markPose(k, m, t);
    if (!pose) continue;
    if (pose.flying) flying.push([m, pose]); else drawMark(k, m, pose);
  }
  drawHands(k, t, k.clamp(light));
  g.restore();

  // what is in the air: the marks that have let go, the hero, and every burst
  for (const [m, pose] of flying) {
    const at = (time) => m.at(m.ease(k.prog(time, m.go, m.go + m.fly)));
    trail(k, at, t, m.go, m.go + m.fly, m.h === PEN ? 0.26 : 0.18, 2.4, m.colour, 0.85 * pose.heat);
    drawMark(k, m, pose);
    // the twelfth turns into the spark that writes as it comes down
    if (m.h === PEN) drawSpark(k, pose.x, pose.y, 9, k.smooth(k.prog(t, m.go + m.fly * 0.45, m.go + m.fly)));
  }
  for (const m of S.marks) {
    // the small flash where a mark has just let go, and its trail dying after the burst
    const age = t - m.go;
    if (age >= 0 && age < 0.1) {
      g.save(); g.globalCompositeOperation = 'lighter';
      const gr = g.createRadialGradient(m.home.x, m.home.y, 0, m.home.x, m.home.y, 13);
      gr.addColorStop(0, k.rgba(m.colour, 0.55 * (1 - age / 0.1))); gr.addColorStop(1, k.rgba(m.colour, 0));
      g.fillStyle = gr; circle(g, m.home.x, m.home.y, 13); g.fill(); g.restore();
    }
    if (m.h !== PEN && t >= m.go + m.fly && t < m.go + m.fly + 0.18) trail(k, (time) => m.at(m.ease(k.prog(time, m.go, m.go + m.fly))), t, m.go, m.go + m.fly, 0.18, 2.4, m.colour, 0.85);
  }
  drawHero(k, S, t, light / 2);
  for (const b of S.bursts) drawBurst(k, b, t);

  drawWords(k, S, t);
  drawDrop(k, t, light / 2);
}
