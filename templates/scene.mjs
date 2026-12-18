// One scene = one GIF. Fill in TARGET.md first, then build towards it here.
// The contract is in AGENTS.md. draw() is a pure function of t: nothing is
// carried from one frame to the next, so any frame can be drawn on its own.

// The whole timeline in one place, in seconds.
const T = {
  beat: [0.5, 1.3], // the dot swells once
  wordIn: [1.4, 2.2],
  wordOut: [4.3, 5.0], // back to the first frame, so the loop has no seam
};

export default {
  size: [480, 480],
  fps: 20, // 100 / fps must be whole: 10, 20, 25 or 50
  duration: 5,
  fonts: {
    // google: ['IM Fell English:ital@0;1'],            Google Fonts families
    // files: [{ family: 'Mine', src: 'mine.woff2' }],  or font files next to this scene
    // check: ['italic 44px "IM Fell English"'],        every font draw() uses; a missing one stops the render
  },
  assets: {
    // logo: 'logo.png',  a picture next to this scene, handed to you as k.assets.logo
  },
  // The moments `gifscene stills` draws for you to look at.
  beats: [
    { at: 0, name: 'first frame' },
    { at: 0.9, name: 'beat' },
    { at: 3.2, name: 'word' },
  ],
  gif: { maxMB: 6 },
  setup,
  draw,
};

// Runs once. Build what never changes as layers and return them.
function setup(k) {
  const { W, H, layer, rng } = k;
  const { canvas, ctx: g } = layer();
  g.fillStyle = '#f4efe6';
  g.fillRect(0, 0, W, H);
  const r = rng(1); // seeded: the same paper grain on every render
  g.fillStyle = 'rgba(60,40,20,0.05)';
  for (let i = 0; i < 400; i++) g.fillRect(r() * W, r() * H, 1.5, 1.5);
  return { paper: canvas };
}

// Runs for every frame. t is the time in seconds.
function draw(k, t, S) {
  const { ctx: g, W, H, prog, ease, lerp } = k;
  g.drawImage(S.paper, 0, 0, W, H);

  // The dot is there from the first frame: a GIF's first frame is never blank.
  const beat = Math.sin(Math.PI * ease.inOut(prog(t, ...T.beat)));
  g.fillStyle = '#b3122e';
  g.beginPath();
  g.arc(W / 2, H / 2 - 40, 46 * (1 + 0.14 * beat), 0, Math.PI * 2);
  g.fill();

  const word = ease.out(prog(t, ...T.wordIn)) * (1 - ease.inOut(prog(t, ...T.wordOut)));
  g.globalAlpha = word;
  g.fillStyle = '#1c1c1c';
  g.textAlign = 'center';
  g.font = '44px Georgia, serif'; // a stand-in: choose the type in TARGET.md, declare it in fonts
  g.fillText('hello', W / 2, lerp(H / 2 + 70, H / 2 + 60, word));
  g.globalAlpha = 1;
}
