// A birthday card: the red circle someone drew around a date on the wall
// calendar is a balloon.
//
// One hero runs through it: a red pen line. It circles a date and leaves the
// paper with a flick. The line becomes the balloon's edge and the flick its
// string. The balloon leads: its lift-off warms the light; when its string
// lets go of the paper the page swings; a balloon swells out of each date it
// passes, and they follow it; when they have gathered, the words are written.
// At the end it is the first to leave.
//
// The anchors and the windows are in T. When each date's balloon comes, and
// when a string lets go, is found from the red balloon's path in setup().

// ---- the sender's words: change these two and the card is yours
const SIGN_OFF = 'from all of us'; // written last, into the Notes box
const NOTE = ['(cake for', 'breakfast)']; // in the box of the day after, there from the first frame

// ---- the page, and whose day it is
// The followers are the dates the red balloon passes on its way up. Move the
// birthday and you choose them again, along its new way.
const MONTH = { name: 'June', days: 30, firstColumn: 1 }; // weeks start on Monday; the 1st is a Tuesday
const BIRTHDAY = 22;
const FOLLOWERS = [
  // `hold` is where the balloon comes to rest; `via` bends its way there (from its date, towards its place)
  { day: 15, colour: 'yellow', r: 33, hold: [396, 92], via: [[-6, -90], [-110, 80]] },
  { day: 9, colour: 'teal', r: 30, hold: [540, 82], via: [[0, -64], [-130, 120]] },
  { day: 3, colour: 'yellow', r: 28, hold: [533, 190], via: [[24, -34], [-110, 24]] },
];

// ---- the timeline, in seconds. Six anchors carry it.
const PEN = 0.5; // the pen touches the paper
const TURN = PEN + 0.75; // the circle is closed, and takes its breath at once
const LIFT = TURN + 0.52; // the balloon starts up, still swelling
const HOLD = LIFT + 1.5; // it has settled, upper right
const CARD = HOLD + 2.9; // the last word is written
const EXIT = CARD + 0.8; // the card has stood; the red balloon leaves
const T = {
  pen: [PEN, TURN], flick: 0.09, // the last moment of the stroke is the flick off the paper
  breath: [TURN, TURN + 0.3], // the circle tightens and blushes
  swell: [TURN + 0.3, TURN + 0.9], // and swells past its size and back
  rise: [LIFT, HOLD],
  warm: [LIFT + 0.05, LIFT + 1.0], // the light of the whole picture
  // A date's balloon swells as the red one passes, and strains at its string
  // (`tether`, counted from its swelling). When the red one has passed the
  // last of them they let go, the nearest first, `gap` apart; the climb takes
  // `climb` seconds and a second more for every `pace` pixels of the way.
  follower: { swell: 0.42, tether: [0.14, 0.5], wait: 0.3, gap: 0.09, climb: 0.6, pace: 560 },
  // The words start just after the last follower has settled (4.07 s with
  // these FOLLOWERS). Choose other dates and you set this again.
  happy: [HOLD + 0.85, HOLD + 1.3], birthday: [HOLD + 1.32, HOLD + 1.97],
  sign: [CARD - 0.6, CARD],
  dip: 0.16, leave: 0.72, after: 0.07, // the way out: a dip, then up; each one a moment after the one before
  cool: [EXIT + 0.3, EXIT + 0.95],
  end: EXIT + 1.6, // the page as it was, for as long as the loop needs
};

export default {
  size: [600, 600],
  fps: 25,
  duration: T.end,
  fonts: {
    google: ['Arimo:wght@400;700', 'Mynerve'],
    check: ['bold 36px Arimo', '15px Arimo', '66px Mynerve'],
  },
  beats: [
    { at: 0, name: 'first frame' },
    { at: PEN + 0.45, name: 'the pen circles the date' },
    { at: TURN + 0.28, name: 'the breath' },
    { at: TURN + 0.56, name: 'the swell' },
    { at: LIFT + 0.4, name: 'lift-off, the light turns' },
    { at: LIFT + 0.9, name: 'the dates hold their balloons' },
    { at: HOLD + 0.1, name: 'they let go and follow' },
    { at: HOLD + 1.6, name: 'the words' },
    { at: CARD - 0.3, name: 'the signature' },
    { at: CARD + 0.4, name: 'the card' },
    { at: EXIT + 0.55, name: 'the way out' },
    { at: T.end - 0.04, name: 'last frame' },
  ],
  // The two moments the whole picture changes its light. Their frames get
  // palettes of their own, with all 256 colours: the balloons are in them.
  gif: { maxMB: 4, fades: [T.warm, T.cool], fadeColors: 256 },
  setup,
  draw,
};

// ---- the page, in scene pixels
const PAGE = { x: 80, y: 192, w: 440, h: 386 };
const NAIL = { x: 300, y: 207 }, HOLE = 7.5; // the page hangs by a punched hole
const GRID = { x: 92, y: 282, cw: 416 / 7, rh: 56, rows: 5 };
const TITLE = { x: 44, y: 150, size: 66, lead: 60, slope: -0.045 };
// the box of a day, and the middle of its printed number
const box = (day) => { const i = MONTH.firstColumn + day - 1; return { x: GRID.x + (i % 7) * GRID.cw, y: GRID.y + Math.floor(i / 7) * GRID.rh }; };
const middle = (day) => { const b = box(day); return [b.x + (day > 9 ? 15.5 : 11.5), b.y + 13.5]; };
// the boxes after the last day are one box for notes
const NOTES = (() => { const i = MONTH.firstColumn + MONTH.days; return { x: GRID.x + (i % 7) * GRID.cw, y: GRID.y + 4 * GRID.rh, w: (7 - (i % 7)) * GRID.cw, h: GRID.rh }; })();

// ---- colours: [in plain light, in warm light]
const C = {
  wall: ['#e3e2dd', '#f7dcb0'], paper: ['#fbfaf6', '#fff6e1'], ink: ['#2b2b2b', '#3b2b1e'],
  soft: ['#8d8c88', '#a08c74'], line: ['#cdccc6', '#e0cfb0'], weekend: ['#f1f0eb', '#f9ecd0'],
  pen: '#d4352c', note: '#3d4a73',
};
const BALLOON = {
  red: { light: '#ff9580', base: '#dc392e', deep: '#96181b', through: '#ff7a5c' },
  yellow: { light: '#fff0b0', base: '#f5b72b', deep: '#bf7a0c', through: '#ffd95e' },
  teal: { light: '#a6ebe0', base: '#1f9c9b', deep: '#0d5a66', through: '#58d0c4' },
};
const RED = { r: 41, hold: [468, 124], string: 92 }; // the red balloon, and its place
const RING = { rx: 21, ry: 16.5, turn: -0.14 }; // the pen circle
const KNOT = 0.13; // the knot's height, as a share of the balloon's radius
const PEN_WIDTH = 2.3;
const BLUSH = 0.34; // how red the paper inside the circle gets before it swells
const TIGHT = 0.07, SINK = 1.5; // the breath: how much the circle tightens, how far it sinks

const TAU = Math.PI * 2;
const add = (p, q) => [p[0] + q[0], p[1] + q[1]];
const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const bez = ([a, b, c, d], u) => { const v = 1 - u; return [0, 1].map((i) => v * v * v * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u * u * u * d[i]); };
const lengthOf = (path) => { let n = 0; for (let i = 1; i <= 40; i++) n += dist(bez(path, i / 40), bez(path, (i - 1) / 40)); return n; };
const firstTime = (from, to, test) => { for (let t = from; t < to; t += 0.004) if (test(t)) return t; return to; };

// ---- one outline, two shapes
// The pen's way round the date, as an angle: it starts just left of the bottom,
// runs up the right side and all the way round, and crosses its own start.
// The balloon's edge is drawn at the same angles, so the one can become the other.
const N = 96;
const angle = (i) => (100 - (382 * i) / N) * (Math.PI / 180);
// The circle a hand draws: a little oval, a little uneven, wider at the end than at the start.
function ringPoint(i) {
  const a = angle(i), u = i / N;
  const r = 1 + 0.055 * Math.sin(TAU * u + 1.1) + 0.03 * Math.sin(2 * TAU * u + 2.5) + 0.09 * (u - 0.5);
  const x = RING.rx * r * Math.cos(a), y = RING.ry * r * Math.sin(a);
  return [x * Math.cos(RING.turn) - y * Math.sin(RING.turn), x * Math.sin(RING.turn) + y * Math.cos(RING.turn)];
}
// A balloon of radius 1: wider above, drawn in to the knot below.
function balloonPoint(i) {
  const a = angle(i), s = Math.sin(a);
  return [0.9 * Math.cos(a) * (1 - 0.15 * s), 1.07 * s + 0.04 * Math.pow(Math.max(0, s), 8)];
}
const OUTLINE = [...Array(N + 1)].map((_, i) => ({ ring: ringPoint(i), balloon: balloonPoint(i) }));
const BALLOON_SHAPE = OUTLINE.map((o) => o.balloon);
// the flick: off the end of the circle, to the lower right
const TAIL = [[0, 0], [8, 0.5], [13, 4], [17, 10.5]].map((p) => add(OUTLINE[N].ring, p));

// ---- the balloons: where each one is at time t
// A balloon swells where it is held, growing upward; climbs its arc, quick off
// the paper and slower and slower, a little past its place and back; floats;
// and at the end dips and leaves over the top.
function centreOf(k, b, t) {
  const { prog, smooth, spring } = k;
  const g = spring(prog(t, b.t0, b.t0 + b.swell), 0.75, 3.8);
  const p = prog(t, b.go, b.go + b.dur);
  const e = 1 - Math.pow(1 - Math.pow(p, 1.6), 3.4) + 0.028 * Math.sin(Math.PI * prog(p, 0.62, 1));
  const [x, y] = bez(b.path, e);
  // a follower first strains upward at its string, as far as its date lets it
  const held = b.tether ? b.tether * (1 - spring(prog(t, b.t0 + T.follower.tether[0], b.t0 + T.follower.tether[1]), 0.7, 3.6)) : 0;
  // floating: a slow bob, each balloon in its own time
  const f = t - b.arrive, float = smooth(prog(f, -0.3, 0.5));
  // leaving: a dip first, then up and out on a slant
  const q = t - b.out, dip = smooth(prog(q, 0, T.dip)), up = Math.pow(prog(q, T.dip, T.dip + T.leave), 2.2);
  return {
    x: x + float * 3 * Math.sin(1.7 * f + b.phase) + up * b.slant + nudge(k, b, t, 0),
    y: y + b.grows * (1 - g) + held + float * 4 * Math.sin(2.6 * f + 2 * b.phase) + 7 * dip * (1 - up) - up * (b.hold[1] + 330) + nudge(k, b, t, 1),
    g,
  };
}
// What arrives beside a balloon gives it a push, and it swings back.
const nudge = (k, b, t, axis) => (b.nudges || []).reduce((sum, n) => sum + n.push[axis] * k.wobble(t - n.at, 1.3, 3.2), 0);
function velocityOf(k, b, t) {
  const a = centreOf(k, b, t - 0.02), c = centreOf(k, b, t + 0.02);
  return { x: (c.x - a.x) / 0.04, y: (c.y - a.y) / 0.04 };
}
// Its pose: size, lean, stretch, and where the knot is. It leans the way it
// goes, is longer while it is quick, and gives a little when it arrives.
function poseOf(k, b, t) {
  const c = centreOf(k, b, t), v = velocityOf(k, b, t - 0.06);
  const s = k.lerp(b.from, 1, c.g);
  const lean = k.clamp(v.x / 1300, -0.26, 0.26) + 0.07 * k.wobble(t - b.arrive, 1.2, 2.4) * b.side + 0.03 * Math.sin(1.7 * (t - b.arrive) + b.phase + 1);
  const stretch = 1 + Math.min(0.08, Math.hypot(v.x, v.y) / 7000) - 0.05 * k.wobble(t - b.arrive + 0.12, 1.5, 3.4);
  const foot = b.r * s * (1.1 + KNOT) * stretch;
  return { ...c, s, lean, stretch, knot: [c.x - foot * Math.sin(lean), c.y + foot * Math.cos(lean)] };
}
// The string. Until it is taut, the paper holds its end. Then it lets go: every
// piece of it hangs down, trails behind the way the balloon went a moment
// before, swings out when the balloon stops, and is never quite straight.
function stringOf(k, b, t, pin) {
  const M = 12, piece = b.string / M, lag = 0.03;
  const [kx, ky] = poseOf(k, b, t).knot;
  const free = [[kx, ky]];
  for (let i = 1; i <= M; i++) {
    const ti = t - i * lag, v = velocityOf(k, b, ti), u = i / M;
    const swing = 200 * k.wobble(ti - b.rel, 1.5, 2.6) * b.whip + 150 * k.wobble(ti - b.arrive, 1.1, 2.0) * b.side + 16 * Math.sin(2.1 * ti + b.phase);
    const dx = -0.9 * v.x + swing * u + 70 * Math.sin(3.4 * u + b.phase) * u, dy = 300 - 0.9 * v.y, d = Math.hypot(dx, dy);
    free.push([free[i - 1][0] + (piece * dx) / d, free[i - 1][1] + (piece * dy) / d]);
  }
  const loose = k.smooth(k.prog(t, b.rel, b.rel + 0.16));
  if (loose >= 1) return free;
  // held: a line from the knot to the paper, slack at first, then straight
  const far = Math.hypot(pin[0] - kx, pin[1] - ky), slack = b.slack * (1 - k.prog(far, 20, b.string));
  const nx = -(pin[1] - ky) / (far || 1), ny = (pin[0] - kx) / (far || 1);
  return free.map((p, i) => {
    const u = i / M, bow = 4 * u * (1 - u) * slack;
    const h = [k.lerp(kx, pin[0], u) - nx * bow, k.lerp(ky, pin[1], u) - ny * bow];
    return [k.lerp(h[0], p[0], loose), k.lerp(h[1], p[1], loose)];
  });
}

// The page swings on its nail when a string lets go of it, and hangs still again.
function swingOf(k, S, t) {
  if (t < S.hero.rel || t > S.still) return 0;
  let a = 0;
  for (const b of S.balloons) a += b.tug * k.wobble(t - b.rel, 1.45, 2.7);
  return a * (1 - k.smooth(k.prog(t, S.still - 0.5, S.still)));
}
// a point of the page, swung with it
const onPage = ([x, y], a) => { const dx = x - NAIL.x, dy = y - NAIL.y; return [NAIL.x + dx * Math.cos(a) - dy * Math.sin(a), NAIL.y + dx * Math.sin(a) + dy * Math.cos(a)]; };

// How warm the light is: 0 is the office wall, 1 is the party.
const lightAt = (k, t) => k.smooth(k.prog(t, ...T.warm)) * (1 - k.smooth(k.prog(t, ...T.cool)));
// The breath before the swell: the circle tightens a little and sinks.
const breathOf = (k, t) => { const b = k.smooth(k.prog(t, ...T.breath)); return { b, tight: 1 - TIGHT * b, sink: SINK * b }; };

// Runs once: the wall and the page in both lights, and each balloon's way and times.
function setup(k) {
  const S = {};
  S.wall = [0, 1].map((w) => { const { canvas, ctx: g } = k.layer(); g.fillStyle = C.wall[w]; g.fillRect(0, 0, k.W, k.H); return canvas; });
  S.page = [0, 1].map((w) => buildPage(k, w));
  S.shadow = buildPageShadow(k);

  // ---- the red balloon: from the circle round the date to its place upper right
  const c0 = middle(BIRTHDAY), grows = 26;
  const start = add(c0, [0, -grows]);
  const hero = S.hero = {
    colour: BALLOON.red, r: RED.r, hold: RED.hold, string: RED.string,
    from: 0.52, grows, // it starts at the circle's size, and grows upward by this much
    path: [start, add(start, [-8, -90]), [330, 232], RED.hold], // straight up first, then carried to the right
    t0: T.swell[0], swell: T.swell[1] - T.swell[0], go: T.rise[0], dur: T.rise[1] - T.rise[0], out: EXIT,
    pin: add(c0, [TAIL[3][0] * (1 - TIGHT), TAIL[3][1] * (1 - TIGHT) + SINK]), // the paper holds the end of the flick
    slack: 7, whip: 1, side: 1, tug: 0.013, phase: 0.4, slant: 46,
  };
  hero.arrive = hero.go + hero.dur * 0.8;
  hero.rel = firstTime(T.swell[0], HOLD, (t) => dist(poseOf(k, hero, t).knot, hero.pin) >= hero.string);

  // ---- the followers: a date's balloon swells when the red balloon is closest to it
  S.followers = FOLLOWERS.map((f, i) => {
    const pin = middle(f.day), grows = f.r * (1.1 + KNOT), tether = 30;
    const start = add(pin, [0, -grows - tether]);
    let near = T.rise[0], best = Infinity;
    for (let t = T.rise[0]; t < HOLD; t += 0.004) { const c = centreOf(k, hero, t), d = dist([c.x, c.y], pin); if (d < best) { best = d; near = t; } }
    const right = f.hold[0] > hero.hold[0];
    return {
      day: f.day, colour: BALLOON[f.colour], r: f.r, hold: f.hold, string: 70 + 6 * i,
      from: 0, grows, tether, pin, // it grows out of its date, and its date holds the string
      path: [start, add(start, f.via[0]), add(f.hold, f.via[1]), f.hold],
      t0: near + 0.06, swell: T.follower.swell,
      slack: 0, whip: i % 2 ? -0.7 : 0.7, side: right ? 1 : -1, tug: i % 2 ? -0.004 : 0.004, phase: 1.7 + 2.1 * i, slant: right ? 30 : -18,
    };
  });
  // They let go once the red balloon has passed the last of them: the nearest to it first, the others behind it, in line.
  const line = [...S.followers].sort((a, b) => b.t0 - a.t0);
  line.forEach((b, i) => {
    b.go = line[0].t0 + T.follower.wait + i * T.follower.gap;
    b.dur = T.follower.climb + lengthOf(b.path) / T.follower.pace;
    b.arrive = b.go + b.dur * 0.8;
    b.out = EXIT + (i + 1) * T.after;
    b.rel = firstTime(b.go, b.go + b.dur, (t) => dist(poseOf(k, b, t).knot, b.pin) >= b.string);
  });
  // each one that arrives gives the red balloon a push
  hero.nudges = S.followers.map((b) => { const d = dist(hero.hold, b.hold); return { at: b.arrive - 0.12, push: [(3.2 * (hero.hold[0] - b.hold[0])) / d, (3.2 * (hero.hold[1] - b.hold[1])) / d] }; });

  S.balloons = [...S.followers, hero]; // the red one is drawn last, in front
  S.still = Math.max(...S.balloons.map((b) => b.rel)) + 1.0; // from here on the page hangs still, so it costs the GIF nothing
  return S;
}

// The page of the calendar, printed once in plain light (w = 0) and once in warm light (w = 1).
function buildPage(k, w) {
  const { canvas, ctx: g } = k.layer();
  const { x, y, w: pw, h: ph } = PAGE;
  g.fillStyle = C.paper[w];
  g.beginPath(); g.roundRect(x, y, pw, ph, 1.5); g.fill();
  // paper, lit from the upper left: a shade darker towards the lower right, and turning away from the wall at the bottom
  g.save(); g.clip();
  let gr = g.createLinearGradient(x, y, x + pw, y + ph);
  gr.addColorStop(0, 'rgba(90,70,40,0)'); gr.addColorStop(1, 'rgba(90,70,40,0.045)');
  g.fillStyle = gr; g.fillRect(x, y, pw, ph);
  gr = g.createLinearGradient(0, y + ph - 22, 0, y + ph);
  gr.addColorStop(0, 'rgba(90,70,40,0)'); gr.addColorStop(1, 'rgba(90,70,40,0.07)');
  g.fillStyle = gr; g.fillRect(x, y + ph - 22, pw, 22);
  g.fillStyle = 'rgba(255,255,255,0.7)'; g.fillRect(x, y, pw, 1);
  g.restore();

  // the month, and the weekdays
  g.fillStyle = C.ink[w]; g.textAlign = 'left'; g.textBaseline = 'alphabetic';
  g.font = 'bold 36px Arimo'; g.fillText(MONTH.name, GRID.x - 2, y + 60);
  g.font = 'bold 7.5px Arimo'; g.letterSpacing = '1.1px';
  ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].forEach((d, c) => { g.fillStyle = c > 4 ? C.soft[w] : C.ink[w]; g.fillText(d, GRID.x + c * GRID.cw + 7, GRID.y - 7); });
  g.letterSpacing = '0px';

  // the weekend columns are tinted, down to where the month ends
  const cells = MONTH.firstColumn + MONTH.days;
  g.fillStyle = C.weekend[w];
  for (let r = 0; r < GRID.rows; r++) for (const c of [5, 6]) if (r * 7 + c < cells) g.fillRect(GRID.x + c * GRID.cw, GRID.y + r * GRID.rh, GRID.cw, GRID.rh);
  // the grid, with no lines inside the Notes box
  g.strokeStyle = C.line[w]; g.lineWidth = 1;
  g.beginPath();
  for (let r = 0; r <= GRID.rows; r++) { const ly = Math.round(GRID.y + r * GRID.rh) + 0.5; g.moveTo(GRID.x, ly); g.lineTo(GRID.x + 7 * GRID.cw, ly); }
  for (let c = 0; c <= 7; c++) {
    const lx = Math.round(GRID.x + c * GRID.cw) + 0.5;
    const rows = c > 0 && c < 7 && c > cells % 7 ? GRID.rows - 1 : GRID.rows;
    g.moveTo(lx, GRID.y); g.lineTo(lx, GRID.y + rows * GRID.rh);
  }
  g.stroke();
  // a heavier rule under the weekdays, as printed calendars have it
  g.strokeStyle = C.ink[w]; g.lineWidth = 1.2;
  g.beginPath(); g.moveTo(GRID.x, GRID.y); g.lineTo(GRID.x + 7 * GRID.cw, GRID.y); g.stroke();
  // the Notes box: its label, and a dotted line to write on
  g.fillStyle = C.soft[w]; g.font = 'bold 6.5px Arimo'; g.letterSpacing = '1px';
  g.fillText('NOTES', NOTES.x + 7, NOTES.y + 13);
  g.letterSpacing = '0px';
  g.strokeStyle = C.line[w]; g.lineWidth = 1; g.setLineDash([1, 3]);
  g.beginPath(); g.moveTo(NOTES.x + 10, NOTES.y + 43.5); g.lineTo(NOTES.x + NOTES.w - 10, NOTES.y + 43.5); g.stroke();
  g.setLineDash([]);

  // the dates
  g.font = '15px Arimo';
  for (let d = 1; d <= MONTH.days; d++) {
    const b = box(d), c = (MONTH.firstColumn + d - 1) % 7;
    g.fillStyle = c > 4 ? C.soft[w] : C.ink[w];
    g.fillText(String(d), b.x + 7, b.y + 19);
  }

  // someone's note in the box of the day after, in ballpoint
  const n = box(BIRTHDAY + 1);
  g.save(); g.translate(n.x + GRID.cw / 2 - 1.5, n.y + 36); g.rotate(-0.06);
  g.font = '12.5px Mynerve'; g.textAlign = 'center'; g.fillStyle = C.note;
  NOTE.forEach((line, i) => g.fillText(line, i * 1.5, i * 11.5));
  g.restore();
  return canvas;
}

// The page's shadow on the wall: close and sharp where it hangs on the nail, wider below, where the paper stands off.
function buildPageShadow(k) {
  const { canvas, ctx: g } = k.layer();
  const { x, y, w, h } = PAGE, s = k.scale;
  g.fillStyle = '#000';
  const cast = (alpha, blur, dx, dy, top) => {
    g.shadowColor = `rgba(40,30,20,${alpha})`; g.shadowBlur = blur * s; g.shadowOffsetX = dx * s; g.shadowOffsetY = dy * s;
    g.fillRect(x + 2, y + top, w - 4, h - top - 1);
  };
  cast(0.3, 3, 0.5, 1.5, 2);
  cast(0.18, 14, 3, 7, 8);
  for (let i = 1; i <= 6; i++) cast(0.035, 22, 3 + i, 7 + 1.6 * i, (h * i) / 8);
  return canvas;
}

// ---- drawing: wall, words, page, circle, shadows, balloons
function draw(k, t, S) {
  const { ctx: g, W, H, prog, smooth, lerp } = k;
  const L = lightAt(k, t);
  const swing = swingOf(k, S, t);
  const gone = (b) => t < b.t0 || t > b.out + T.dip + T.leave; // not there yet, or out over the top

  // the wall: one light, over the whole of it at once
  g.drawImage(S.wall[0], 0, 0, W, H);
  if (L > 0) { g.globalAlpha = L; g.drawImage(S.wall[1], 0, 0, W, H); g.globalAlpha = 1; }

  // the words on the wall, in the hand that drew the circle; they belong to the warm light and go with it
  const words = 1 - smooth(prog(t, ...T.cool));
  if (t > T.happy[0] && words > 0) {
    const font = `${TITLE.size}px Mynerve`, pen = (u) => 1 - Math.pow(1 - u, 1.5);
    g.save(); g.globalAlpha = words;
    g.translate(TITLE.x, TITLE.y); g.rotate(TITLE.slope); g.translate(-TITLE.x, -TITLE.y);
    k.writeOn('Happy', TITLE.x + 4, TITLE.y - TITLE.lead, pen(prog(t, ...T.happy)), { font, fill: C.pen, align: 'left', soft: 34 });
    k.writeOn('Birthday', TITLE.x, TITLE.y, pen(prog(t, ...T.birthday)), { font, fill: C.pen, align: 'left', soft: 34 });
    g.restore();
  }

  // the page, hanging on its nail
  g.save();
  if (swing) { g.translate(NAIL.x, NAIL.y); g.rotate(swing); g.translate(-NAIL.x, -NAIL.y); }
  g.drawImage(S.shadow, 0, 0, W, H);
  g.drawImage(S.page[0], 0, 0, W, H);
  if (L > 0) { g.globalAlpha = L; g.drawImage(S.page[1], 0, 0, W, H); g.globalAlpha = 1; }
  // the hole it hangs by: the wall shows through, and the paper's edge throws a little shadow into it
  g.fillStyle = k.mix(C.wall[0], C.wall[1], L);
  g.beginPath(); g.arc(NAIL.x, NAIL.y + 3.5, HOLE, 0, TAU); g.fill();
  g.strokeStyle = 'rgba(60,45,30,0.32)'; g.lineWidth = 1.6;
  g.beginPath(); g.arc(NAIL.x, NAIL.y + 3.5, HOLE - 0.8, Math.PI * 0.9, Math.PI * 1.8); g.stroke();
  // the sign-off, written into the Notes box last
  if (t > T.sign[0] && words > 0) {
    const sx = NOTES.x + NOTES.w / 2 + 6, sy = NOTES.y + 41;
    g.save(); g.globalAlpha = words;
    g.translate(sx, sy); g.rotate(-0.035); g.translate(-sx, -sy);
    k.writeOn(SIGN_OFF, sx, sy, prog(t, ...T.sign), { font: '27px Mynerve', fill: C.pen, soft: 22 });
    g.restore();
  }
  g.restore();
  drawNail(g);

  // the pen circle, as long as it is ink on the paper
  drawCircle(k, t, S);

  // the shadows the balloons throw on wall and paper: further off, the further they have come
  for (const b of S.balloons) {
    if (gone(b)) continue;
    const p = poseOf(k, b, t), off = smooth(prog(t, b.t0, b.go + 0.5)), r = b.r * p.s;
    if (r < 2) continue;
    const there = b === S.hero ? smooth(prog(t, T.swell[0] + 0.14, T.swell[0] + 0.34)) : 1; // the circle is flat on the paper and throws none
    g.save(); g.translate(p.x + (4 + 9 * off) * p.s, p.y + (7 + 14 * off) * p.s); g.rotate(p.lean); g.scale(0.9, 1.07);
    const gr = g.createRadialGradient(0, 0, r * 0.45, 0, 0, r * (1.04 + 0.14 * off));
    gr.addColorStop(0, `rgba(70,45,25,${lerp(0.38, 0.2, off) * there})`); gr.addColorStop(1, 'rgba(70,45,25,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r * 1.2, 0, TAU); g.fill();
    g.restore();
  }

  // the balloons, each with its string; the red one last
  for (const b of S.followers) {
    if (gone(b)) continue;
    const p = poseOf(k, b, t);
    drawString(g, stringOf(k, b, t, onPage(b.pin, swing)), b.colour.deep, 1.25, Math.min(1, p.s * 3));
    drawBalloon(k, g, b.colour, p.x, p.y, b.r * p.s, p.lean, p.stretch, BALLOON_SHAPE, 1, 1);
  }
  if (t >= T.swell[0] && !gone(S.hero)) drawHero(k, t, S, swing);
}

function drawNail(g) {
  g.fillStyle = 'rgba(50,35,20,0.3)';
  g.beginPath(); g.arc(NAIL.x + 1.4, NAIL.y + 2, 3.6, 0, TAU); g.fill();
  const gr = g.createRadialGradient(NAIL.x - 1.1, NAIL.y - 1.3, 0.3, NAIL.x, NAIL.y, 3.8);
  gr.addColorStop(0, '#fafafa'); gr.addColorStop(0.5, '#b9b9b6'); gr.addColorStop(1, '#6f6e68');
  g.fillStyle = gr; g.beginPath(); g.arc(NAIL.x, NAIL.y, 3.6, 0, TAU); g.fill();
}

// The stroke as the pen draws it: along its path, the flick thinner than the circle.
function drawCircle(k, t, S) {
  const { ctx: g, prog, smooth, lerp } = k;
  if (t < T.pen[0] || t >= T.swell[0]) return;
  const c = middle(BIRTHDAY), { b: blush, tight, sink } = breathOf(k, t);
  const round = prog(t, T.pen[0], T.pen[1] - T.flick), flick = prog(t, T.pen[1] - T.flick, T.pen[1]);
  // a hand is quick all the way round; it only eases into the close
  const upTo = N * lerp(round, smooth(round), 0.45);
  const at = (p) => [c[0] + p[0] * tight, c[1] + p[1] * tight + sink];
  // the breath: the paper inside the circle blushes with the balloon's colour
  if (blush > 0) {
    const r = S.hero.r * S.hero.from;
    drawBalloon(k, g, S.hero.colour, c[0], c[1], r, 0, 1, OUTLINE.map((o) => [(o.ring[0] * tight) / r, (o.ring[1] * tight + sink) / r]), BLUSH * blush, 0);
  }
  g.save();
  g.globalCompositeOperation = 'multiply'; // ink on paper: the grid shows through it
  g.strokeStyle = C.pen; g.lineCap = 'round'; g.lineJoin = 'round'; g.lineWidth = PEN_WIDTH;
  g.beginPath();
  for (let i = 0; i <= Math.floor(upTo); i++) { const [x, y] = at(OUTLINE[i].ring); i ? g.lineTo(x, y) : g.moveTo(x, y); }
  if (upTo < N) { const i = Math.floor(upTo), f = upTo - i, a = OUTLINE[i].ring, b = OUTLINE[i + 1].ring; g.lineTo(...at([lerp(a[0], b[0], f), lerp(a[1], b[1], f)])); }
  g.stroke();
  if (flick > 0) {
    const steps = 14;
    for (let j = 0; j < steps * flick; j++) {
      const a = at(bez(TAIL, j / steps)), b = at(bez(TAIL, Math.min(flick, (j + 1) / steps)));
      g.lineWidth = lerp(PEN_WIDTH, 1.2, j / steps);
      g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke();
    }
  }
  g.restore();
}

// The turn: the stroke is the balloon's edge, and the fill grows inside it.
function drawHero(k, t, S, swing) {
  const { ctx: g, prog, smooth, lerp } = k;
  const b = S.hero, p = poseOf(k, b, t), r = b.r * p.s;
  const m = smooth(prog(t, T.swell[0], T.swell[0] + 0.3)); // from the hand's circle to a balloon's shape
  const c = middle(BIRTHDAY), { tight, sink } = breathOf(k, t);
  // the outline, point by point, from where the pen left it
  const pts = OUTLINE.map((o) => [lerp((c[0] + o.ring[0] * tight - p.x) / r, o.balloon[0], m), lerp((c[1] + o.ring[1] * tight + sink - p.y) / r, o.balloon[1], m)]);
  // the string: it starts as the flick, held by the paper where the pen left it
  const str = stringOf(k, b, t, onPage(b.pin, swing));
  if (m < 1) str.forEach((q, i) => { const f = bez(TAIL, i / (str.length - 1)); q[0] = lerp(c[0] + f[0] * tight, q[0], m); q[1] = lerp(c[1] + f[1] * tight + sink, q[1], m); });
  drawString(g, str, C.pen, lerp(1.9, 1.5, m));
  const fill = lerp(BLUSH, 1, smooth(prog(t, T.swell[0], T.swell[0] + 0.16)));
  const edge = 1 - smooth(prog(t, T.swell[0] + 0.14, T.swell[0] + 0.5)); // the pen's line stays on the edge until the balloon is one
  drawBalloon(k, g, b.colour, p.x, p.y, r, p.lean, p.stretch, pts, fill, m, edge);
}

function drawString(g, pts, colour, width, alpha = 1) {
  if (alpha <= 0) return;
  g.save(); g.globalAlpha = alpha; g.strokeStyle = colour; g.lineWidth = width; g.lineCap = 'round'; g.lineJoin = 'round';
  g.beginPath(); g.moveTo(...pts[0]);
  for (let i = 1; i < pts.length - 1; i++) g.quadraticCurveTo(...pts[i], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2);
  g.lineTo(...pts[pts.length - 1]);
  g.stroke(); g.restore();
}

// A balloon with volume: light from the upper left, deeper to the lower right,
// a glow where the light comes through, a highlight, and a knot.
// `pts` is its outline around (0, 0) for a radius of 1; `knot` is how much of
// the knot is there (0 to 1); `edge` is how much of the pen's line is still on it.
function drawBalloon(k, g, col, x, y, r, lean, stretch, pts, alpha, knot, edge = 0) {
  if (r < 0.5) return;
  const outline = () => { g.beginPath(); pts.forEach(([px, py], i) => (i ? g.lineTo(px * r, py * r) : g.moveTo(px * r, py * r))); };
  g.save();
  g.translate(x, y); g.rotate(lean); g.scale(1 / Math.sqrt(stretch), stretch);
  g.globalAlpha = alpha;
  if (knot > 0) {
    const ky = 1.1 * r, kh = KNOT * r * knot, kw = 0.1 * r * knot;
    g.fillStyle = col.deep;
    g.beginPath(); g.moveTo(-kw * 0.5, ky - 1); g.lineTo(kw * 0.5, ky - 1); g.lineTo(kw, ky + kh); g.quadraticCurveTo(0, ky + kh * 0.6, -kw, ky + kh); g.closePath(); g.fill();
  }
  outline(); g.closePath();
  let gr = g.createRadialGradient(-0.34 * r, -0.42 * r, 0.06 * r, -0.08 * r, -0.05 * r, 1.25 * r);
  gr.addColorStop(0, col.light); gr.addColorStop(0.42, col.base); gr.addColorStop(1, col.deep);
  g.fillStyle = gr; g.fill();
  g.save(); g.clip();
  // light coming through the skin on the far side
  gr = g.createRadialGradient(0.42 * r, 0.6 * r, 0, 0.42 * r, 0.6 * r, 0.7 * r);
  gr.addColorStop(0, k.rgba(col.through, 0.5)); gr.addColorStop(1, k.rgba(col.through, 0));
  g.fillStyle = gr; g.fillRect(-1.2 * r, -1.2 * r, 2.4 * r, 2.6 * r);
  // the highlight: a soft window, and a small spark beside it
  g.translate(-0.36 * r, -0.5 * r); g.rotate(-0.62); g.scale(1, 0.52);
  gr = g.createRadialGradient(0, 0, 0, 0, 0, 0.3 * r);
  gr.addColorStop(0, 'rgba(255,255,255,0.85)'); gr.addColorStop(0.55, 'rgba(255,255,255,0.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 0.3 * r, 0, TAU); g.fill();
  g.restore();
  g.fillStyle = 'rgba(255,255,255,0.55)';
  g.beginPath(); g.arc(-0.6 * r, -0.12 * r, 0.045 * r, 0, TAU); g.fill();
  if (edge > 0) { g.globalAlpha = edge; g.strokeStyle = C.pen; g.lineWidth = PEN_WIDTH; g.lineJoin = 'round'; g.lineCap = 'round'; outline(); g.stroke(); }
  g.restore();
}
