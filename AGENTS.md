# Making a GIF with gifscene

You write one file, a **scene**, that draws any moment of the film on a canvas. gifscene draws
every frame in Chrome and encodes the GIF with ffmpeg. It also shows you stills and a sheet of
the finished GIF, so you look at your work before anyone else does.

The steps below are the way of working. Do them in order.

## 1. Write the target

```sh
gifscene new christmas-card
```

This makes `christmas-card/TARGET.md` and `christmas-card/scene.mjs`. Fill in `TARGET.md` before
you touch the scene: what the GIF is for, its format, the one object that carries it, each beat
with its times, the type, the palette, and your answer to each of the guard rails below. You
build towards this page and you check every still against it.

If you are replacing an existing GIF, look at its frames first and write down what is wrong with
each part. That list becomes the quality bar.

## 2. Write the scene

`scene.mjs` exports one object:

| Field      | What it is                                                                                         |
| ---------- | -------------------------------------------------------------------------------------------------- |
| `size`     | `[width, height]` of the GIF in pixels                                                             |
| `fps`      | Frames per second. A GIF counts in hundredths of a second, so use 10, 20, 25 or 50                 |
| `duration` | Length in seconds                                                                                  |
| `fonts`    | `google`: Google Fonts families. `files`: font files beside the scene. `check`: every font you use |
| `assets`   | Pictures beside the scene, by name. You get them as `k.assets.<name>`                              |
| `beats`    | `[{ at, name }]`: the moments you want to see as stills                                            |
| `gif`      | Optional `{ dither, maxMB, fades, fadeColors }`. `fades` lists the `[from, to]` seconds in which the whole picture changes colour; `fadeColors` is how many colours each of those frames gets (16 to 256, default 128) |
| `setup(k)` | Runs once. Build everything that never changes as layers, return it as your state                  |
| `draw(k, t, state)` | Runs for every frame. Draws the film at time `t` (seconds) on `k.ctx`                     |

`k` is the kit:

| In the kit                  | What it does                                                             |
| --------------------------- | ------------------------------------------------------------------------ |
| `ctx`, `W`, `H`             | The canvas context and the size, in scene pixels                         |
| `layer()`                   | An offscreen `{ canvas, ctx }` of the same size, for things drawn once   |
| `assets`                    | Your pictures, loaded                                                    |
| `prog(t, a, b)`             | How far `t` is through the window from `a` to `b`, as 0 to 1             |
| `ease`                      | `in`, `out`, `inOut`, `outBack`, `outBounce`, `linear`                   |
| `smooth(p)`                 | Smooth start and smooth stop, for anything that changes without weight   |
| `spring(p)`                 | Arrives with weight: past the mark, back, still                          |
| `wobble(dt, freq, decay)`   | The answer to a hit, `dt` seconds after it: a swing that dies away       |
| `writeOn(text, x, y, p, o)` | Writes text on from left to right; `p` is how much. `o`: `{ font, fill, align, soft, style, on }`, where `on` is another layer's `ctx` to write on. Returns the pen's `{ x, y }` |
| `lerp`, `clamp`             | The usual two                                                            |
| `rng(seed)`, `gauss(r)`     | Seeded random numbers: the same seed gives the same picture every time   |
| `mix(a, b, t)`, `rgba(h, a)` | Blend two `#rrggbb` colours; a colour with alpha                         |
| `mixHex(a, b, t)`           | The blend as `#rrggbb`, for a blend that goes into another blend         |

Four rules hold the scene together:

- **`draw` depends on `t` and nothing else.** Carry nothing from one frame to the next. Then a
  still at 7.0 s is exactly frame 140 of the GIF, and you can draw any moment on its own.
- **One timeline.** Keep every time in one `T` object at the top. Retiming the film is then a
  change to that object and nowhere else.
- **Seed all randomness** with `rng(seed)`. `Math.random()` gives a different film every render.
- **Name every font in `fonts.check`.** A font that fails to load stops the render with an
  error. Without the check the browser draws its default font and you ship that.

## 3. Look at the stills

```sh
gifscene stills christmas-card/scene.mjs
```

You get one PNG per beat in `christmas-card/stills/` and `sheet.png` with all of them. Open
every still at full size and compare it with the target, line by line. Zoom into the part that
carries the quality (a face, a tree, a logo). Fix what falls short and run it again. `--at 3.2,3.4,3.6`
draws other moments, which is how you check a transition.

## 4. Make the GIF and look at it

```sh
gifscene render christmas-card/scene.mjs
```

This writes `christmas-card/christmas-card.gif` and `christmas-card.sheet.png`: 16 frames
decoded from the GIF itself. A GIF has 256 colours for the whole film, so this sheet is the
only place where banding, muddy colours and broken text show. The stills cannot show them.

`render` also compares every frame of the GIF with the frame you drew and names the one that
is furthest off. Under 35 dB the colours band at that moment; look at that frame of the GIF
before anything else.

`gifscene check file.gif` gives the same report and sheet for any GIF, including one you were
handed to improve.

## 5. Show it

Show the GIF once the checks in `TARGET.md` pass. Say what each beat does and what you changed.
When the person corrects one thing, look for the same mistake in every other beat.

## Guard rails: what makes a good GIF card great

A good card says the greeting nicely. A great one is watched three times and forwarded. These
checks are the difference. Answer each one in `TARGET.md` before you build, and hold every
still against them before you show anything.

**The idea**

1. **It could only come from this sender to these people.** The idea is taken from something
   they share: a job, a joke, a place. Put a stranger's name on it: if the card still works, the
   idea is generic. Find another.
2. **One turn.** The receiver recognises something, then it becomes something else. Setup, turn,
   payoff, signature. A second idea weakens both.
3. **The setup is true to life.** What stands before the turn looks exactly like the real thing,
   down to its fonts and tick marks. The turn needs something real to turn from.
4. **Something for the second viewing.** A GIF loops. Put in one detail people notice only the
   second time. That is what makes them watch again and send it on.

**Time and motion**

5. **Quick moves between poses that are held.** When a cut feels too fast or too slow, the
   length is rarely the fault: an even glide is. Move fast, arrive, hold. A pose holds as long
   as it takes to read and no longer: a picture the viewer watched being built needs no hold at
   all, and a finished card stands half a second to a second after its last word, because its
   words were read while they were written. The way from the card to the endmark takes one
   second at most.
6. **Every move has a cause and a weight.** Something acts and the picture answers: a spark
   passes and the tree grows where it passed, a star lands and the lights go on from the top
   down. Time an effect from its cause, never from a clock of its own. What moves gets ready
   first, goes a little too far, and settles. One action asks for the eye at a time.
7. **The background changes its light. It never travels.** Day turns to night over the whole
   picture at once, the way a room does when the lamp is turned down. No edge crosses the
   frame. Pause the film anywhere in the change: the frame is one whole picture.
8. **The words come the way they are said.** The greeting is written on. The line with the joke
   arrives in the rhythm of speech, with the pause where a speaker would pause. The name comes
   last, like a signature.

**The look**

9. **Few things, chosen.** One hero object that runs through the film. Two type families, each
   with a reason. Three or four ornament colours look decorated; six look like confetti. Every
   effect belongs to someone: gold dust to the star that sheds it, a smile to the one who got
   the hat. Nothing glitters on its own.
10. **It ends warm, with a person.** The last words are the sender's own. A logo comes after
    them as the endmark, in its own colours and shapes, on a background it was made for.

**The format**

11. **It survives being a GIF.** The first frame is a picture, never blank: mail programs such as
    Outlook show only that one. The whole film fits 256 colours. Still areas stay still. The file
    is within its limit. The last frame meets the first without a seam.

## Craft notes

**Type**
- The fonts a model reaches for first (Lora, Playfair Display, Cormorant, Fraunces, Inter,
  Poppins, Montserrat) are the ones people now read as "an AI made this". Choose type that
  belongs to the subject, and say why in the target.
- Before you decide, draw the real words in five to eight candidate fonts on the real background
  and look at them. Choose with your eyes.
- Text that belongs to the subject keeps its own plain type. A chart's axis labels stay in the
  chart's font, so the change to the display type is felt.

**Motion**

The twelve principles Disney's animators wrote down are the checklist. In a scene they come to
this:
- **Anticipation.** Before a big move, a small one the other way: a crouch of a quarter second
  before a leap, a dip before a take-off.
- **Squash and stretch.** Flatter on landing, longer along the path in flight. Keep the area.
- **Overshoot and settle.** Anything with weight arrives through a spring (past the mark, back,
  still), never through a plain ease-out. A hit is answered by a wobble that dies away.
- **Overlap.** The parts of one thing start a tenth of a second apart and stop apart: a tier
  shoots up, then spreads; a hat lands, then its bobble swings.
- **Arcs.** Paths curve. A climb is a spiral, a fall has a sideways drift.
- **Cause.** Derive an effect's time from where its cause is (the tier opens when the hero
  passes its lower edge), so retiming the cause retimes everything.
- **A moving hold.** While a pose is held, something small keeps living: snow, a twinkle, a
  glow that breathes.
- **Check it frame by frame.** Draw every frame of a fast move with `--at` and look at the
  spacing: close together where it is slow, far apart where it is fast.

Two functions of the kit carry most of it: `k.spring(k.prog(t, a, b))` for an arrival, and
`k.wobble(t - hit, 3, 5)` for what a hit does to the thing it hits.

- To write text on, use `k.writeOn`. It returns where the pen is, for a nib or a spark.
  To let words arrive one by one, measure them and give each its own
  time in the timeline.

**The GIF format**
- Draw at twice the size (the default `--scale 2`). Edges and text come out smoother.
- Keep the default Bayer dithering. It leaves still areas untouched from frame to frame, so
  they neither flicker nor cost bytes.
- A change of light over the whole picture (day to night, a fade to white) passes through
  colours the film's 256 have no room for, and the sky comes out in bands. Name those seconds
  in the scene: `gif: { fades: [[3.4, 4.9]] }`. Their frames get palettes of their own.
- File size comes from pixels that change. Falling snow over the whole frame costs more than
  anything else; a long hold on a still picture costs almost nothing. So slowing a film down
  is cheap, and texture that does not move is free.

## The examples

`examples/` holds three finished cards. Each folder has the `TARGET.md` the card was built
towards and the `scene.mjs` that draws it. Read a target next to its scene to see how a target
turns into a timeline, layers and a hero, and how each guard rail is answered.

| Example     | The turn                                                    | Worth reading for                                                                 |
| ----------- | ----------------------------------------------------------- | --------------------------------------------------------------------------------- |
| `birthday`  | A pen circle on a calendar lifts off as a balloon           | A line drawn along its path, a string that trails, followers timed from the hero  |
| `thank-you` | The steam of a cup of coffee writes the words               | A landing with weight, writing led by a moving tip, words that leave as steam     |
| `new-year`  | A clock's second hand launches as the first rocket          | A launch with anticipation, fireworks that slow and fall, a loop closed by a cause |

```sh
gifscene stills examples/birthday/scene.mjs
gifscene render examples/birthday/scene.mjs -o birthday.gif
```
