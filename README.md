# gifscene

Write a scene, get a GIF. gifscene gives an AI agent a fixed way to make an animated GIF: it
writes down a target, writes one scene file that can draw any moment of the film, looks at
stills, renders the GIF and checks what the GIF really looks like. It is a command-line tool,
so any agent that can run a command can use it.

<p>
  <img src="examples/birthday/birthday.gif" width="32%" alt="A pen circles a date on a wall calendar; the circle lifts off as a red balloon, more balloons follow, and Happy Birthday is written on the wall">
  <img src="examples/thank-you/thank-you.gif" width="32%" alt="A cup of coffee is set down on its saucer; its steam rises and writes Thank you, and the morning light turns warm">
  <img src="examples/new-year/new-year.gif" width="32%" alt="A wall clock reaches midnight; the tip of its second hand shoots up as a rocket, the hour marks follow as fireworks, and Happy New Year is written in the night sky">
</p>

These three are in [`examples`](examples), each with its target, its scene and its GIF:
[birthday](examples/birthday), [thank-you](examples/thank-you) and [new-year](examples/new-year).

## Install

gifscene needs Node 20 or newer, Google Chrome and ffmpeg.

```sh
npm install --global github:simon-lund/gifscene
```

To work on gifscene itself, clone it and link your copy:

```sh
git clone https://github.com/simon-lund/gifscene
cd gifscene
pnpm install
pnpm link --global
```

Without Google Chrome, `npx playwright-core install chromium` brings a browser of its own, and
`GIFSCENE_CHROME=/path/to/chrome` points at any other one.

## Use

```sh
gifscene new my-card                  # my-card/TARGET.md and my-card/scene.mjs
gifscene stills my-card/scene.mjs     # one PNG per beat and a sheet of all of them
gifscene render my-card/scene.mjs     # my-card/my-card.gif and a sheet of the GIF
gifscene check any.gif                # size, frames, duration and a sheet, for any GIF
```

Give your agent [AGENTS.md](AGENTS.md). It holds the way of working, the scene file's contract
and the guard rails for what makes a good GIF card great.

## How it works

- **A scene is one JavaScript file.** It names its size, fps, length, fonts, pictures and beats,
  and it has a `draw(kit, t, state)` that paints the film at time `t` on a canvas. `draw` depends
  on `t` alone, so every frame can be drawn on its own and a still is exactly a frame of the GIF.
- **Chrome draws the frames.** Each frame is painted at twice its size and scaled down, which
  gives smooth edges and text. Fonts come from Google Fonts or from files beside the scene, and
  a font that fails to load stops the render.
- **ffmpeg encodes the GIF** with one palette for the whole film and ordered dithering, so
  still areas stay still and cost nothing. Seconds a scene names in `gif.fades`, where the whole
  picture changes its light, get palettes of their own, so a sky turning to night stays smooth.
- **You see what people will see.** `render` and `check` decode the finished GIF and lay 16 of
  its frames out as one picture, and `render` compares every frame of the GIF with the frame
  that was drawn.

## Options

| Option            | For              | What it does                                                    |
| ----------------- | ---------------- | --------------------------------------------------------------- |
| `-o`, `--out`     | `stills`, `render` | Where the stills folder or the GIF goes                       |
| `--at 1.5,4,9`    | `stills`         | Draw these times instead of the scene's beats                   |
| `--fps 10`        | `render`         | Another frame rate (100 / fps must be whole)                    |
| `--scale 1`       | `stills`, `render` | Drawing scale before scaling down (default 2; 1 is faster)    |
| `--dither bayer5` | `render`         | `bayer3`, `bayer4` (default), `bayer5`, `sierra` or `none`      |
| `--max-mb 4`      | `render`, `check` | Fail when the GIF is larger (default 6)                        |
| `--keep-frames`   | `render`         | Keep the PNG frames beside the GIF                              |

## License

[MIT](LICENSE)
