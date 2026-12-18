# Target: Thank you

A stock example for gifscene: a thank-you card. A cup of coffee is set down, and its steam writes
the words.

## What it is for
- Who gets it, and where they see it (mail, chat, a page): someone who did something for the sender,
  in a chat or a mail, on a phone as often as on a desk. The sender changes the two lines at the top
  of `scene.mjs` and renders.
- What they know after three seconds: a hot coffee was just put down for them, and its steam is up to
  something.
- The one idea, in one sentence: the steam from a cup of coffee is handwriting, and it writes
  "Thank you".

## Format
- Size and fps: 600 × 600, 25 frames a second
- Length, and how it loops (it ends where it begins): 232 frames, 9.28 s. The words rise and
  dissolve, the light cools, the cup lifts away; the last frames are the first picture again.
- Largest file size: 4 MB (it is 2.56 MB)
- First frame (mail programs show only this one, so it is never blank): the desk in cool early light,
  the saucer waiting, the old coffee ring beside it.

## The hero
The steam. The cup's landing starts it; for a second it is nothing but steam; then its strands
gather into one thread whose tip is the pen. The words appear where the tip has been, the light
turns when the tip has finished the first line, and the words leave the way steam leaves.

## Beats
| From–to (s) | What is on screen | What moves |
| ----------- | ----------------- | ---------- |
| 0–0.56      | Desk, saucer, coffee ring, cool light | Nothing; then the cup's shadow gathers on the saucer, seen from about 0.52, four frames before the cup is in the picture |
| 0.56–1.0    | The cup comes down | In from above on a short arc from the right, leaning, faster and faster, a little longer along its way |
| 1.0–1.6     | The landing | The cup is flat for two frames and springs back, the saucer rattles and comes to rest, the coffee tilts and settles, a low breath of steam is knocked out |
| 1.1–2.5     | Steam, as steam is | Three strands climb out of the cup, curl and thin out |
| 2.34–2.9    | The turn begins | The strands sink a little, lean together to one point up on the left in five frames, and rest there |
| 2.9–4.5     | "Thank you" | The tip writes the line at the height of the letters; the three strands follow it as one thread; just behind the tip the line is still vapour; a breath between the two words |
| 4.3–5.0     | The light turns | The whole picture goes from cool through rose to warm, everywhere at once. Meanwhile the tip swings down to the second line |
| 5.0–5.8     | "for everything" | The tip writes it, smaller, in one go |
| 5.8–6.6     | The card | It stands. The thread lets go and is steam again, less of it, still rising |
| 6.6–7.7     | The words leave | They settle, then drift up in wisps, grow taller and thinner and are gone, first line first |
| 7.2–7.9     | The light cools | Warm through rose to cool, everywhere at once |
| 7.96–8.66   | The cup leaves | It is pressed down, then lifted away, slow at first, on the arc it came on; the saucer answers |
| 8.66–9.28   | The first picture again | Still |

## Type
- Each font, where it is used, and why it belongs to this subject: one script for both lines, because
  both are written by the same steam. It has to look as if a thread of vapour could have made it:
  thin, of one stroke width, joined up, a little uneven.
- Chosen: **WindSong**. Its line has one width, like a thread. Its letters sit low and far apart on
  long joining strokes, so a word looks drawn out the way steam is drawn out, and its T starts with a
  loop that curls the way a strand curls. At this size the stroke is about two pixels: thin, and it
  still holds in 256 colours. The second line is set at 0.62 of the first with a hairline round its
  strokes, so that it reads on a phone at half size.
- What WindSong costs: two of its strokes reach back, the loop of the T and the tail of the y. The
  words are written on from the left, so for a quarter of a second the loop opens as two arcs at once
  (3.04–3.24 s), and the y begins with its tail: a first trace of it at 3.76 s, then the tip goes
  down to it and rests on it for the breath between the two words (3.80–4.04 s), and the bowl comes
  after. With the tip on it, it looks meant.
- Drawn on the real wall in both lights, finished and half written, and put aside:
  - Whisper: the nearest. Heavier, with the swelling stroke of a pen, its letters set close, and
    the tail of its y hangs into the second line.
  - Waterfall: the easiest to read, upright and tidy. It reads as stationery; nothing in it drifts.
  - League Script: the truest single thread, and a hairline: the second line was nearly gone on the
    warm wall.
  - Mrs Saint Delafield: the thick and thin of a pointed pen, tall and dark. Ink, not vapour.
  - Herr Von Muellerhoff: the same pen, steeper and heavier. A formal invitation.
  - La Belle Aurore: a felt-tip hand whose letters hardly join. Too heavy for steam.
  - Cedarville Cursive: school cursive, round and even. An exercise book.

## Palette
Each colour has a cool value (early light) and a warm one (after the words). The picture's 256
colours go to these two states; the frames in between get palettes of their own.
- Wall: slate blue #3a475a to burnt umber #8e5633. Mid-dark and flat in both lights, because the
  words are pale and steam needs calm ground.
- Desk: grey walnut to honey walnut, with a quiet grain and two joints.
- Porcelain: blue-white to cream, with a shadow side, light sent back at the far edge, and shadows on
  it in its own darker colour.
- Coffee: near-black brown, a rim of crema, one reflection of the window.
- Steam and words: the lightest colour in the picture, #e4ecf5 to #fff2d6.
- Shadows: the colour of what they lie on, darker. No black.
- Rose #c98791: only on the way between the two lights, as a morning has it. At the half-way point
  it tints the whole picture at once, strongest for about four frames, and is gone at both ends.

## Quality bar
- What would make this look cheap, and what you do instead:
  - A flat clip-art cup. Instead: a body with a lit side, a shadow side and reflected light, a rim
    with thickness and a highlight, the window mirrored in the glaze, coffee with a surface, a
    contact shadow and a soft cast shadow.
  - Steam as fog over the whole frame. Instead: three thin strands above the cup only.
  - Words that fade in as a block. Instead: written from the left, with the steam's tip on the letter
    being written, at the height of that letter.
  - A worn script face. Instead: one chosen by eye from eight.
  - Warm light as a filter over a cool picture. Instead: every material has a cool colour and a warm
    colour of its own, and the two lights are two whole pictures. Only the passage between them has
    one tint over everything: the rose, for a third of a second.
  - Moves at an even speed. Instead: the cup falls faster and faster and stops with a squash; the pen
    runs through a word and rests between words; the words leave slowly at first.

## Guard rails
One line each on how this GIF meets it (each is explained in AGENTS.md).

1. Only from this sender to these people: as a stock card it is not. The second line is where it becomes one sender's ("for the lift on Tuesday"), and both lines are constants at the top of the scene; the layout follows whatever they say.
2. One turn (setup, turn, payoff, signature): a coffee is set down and steams; the steam is handwriting; it writes "Thank you" and the room warms; "for everything" is the signature.
3. The setup is true to life: a porcelain cup on its saucer on a wooden desk, and steam in thin strands that curl and thin out, for 1.4 s before anything else happens.
4. Something for the second viewing: the coffee ring an earlier cup left on the desk, in the front left corner from the first frame to the last, is a shy smile.
5. Quick moves between poses that are held (seconds per pose): the empty desk 1.1 across the loop, the fall 0.44, steam alone 1.4, the reach to the first letter 0.2 and 0.2 at rest there, the first line 1.6, the light 0.7, the second line 0.8, the finished card 0.8, the words leaving 1.1, the cup's way out 0.5.
6. Every move has a cause and a weight (who causes what): the landing flattens the cup, rattles the saucer, tilts the coffee and starts the steam; the steam's tip writes; the last letter of the first line turns the light; the words leaving cool it; the cup pressing down and letting go makes the saucer answer.
7. The background changes its light and never travels: the cool room and the warm room are two whole pictures crossed into each other, with one rose tint over all of it half way; no edge, no beam, and every frame of the change is one picture.
8. The words come the way they are said: "Thank you" with a breath between the words; then a pause while the light turns; then "for everything" in one go, smaller, like something added.
9. Few things, chosen (hero, type, colours): the steam; one script; a cup, a saucer, a desk, a wall and one stain. Nothing moves that the cup or the steam did not move.
10. It ends warm, with a person: the last thing written is the sender's own line, in the warm light, and the card stands on it for 0.8 s.
11. It survives being a GIF (first frame, 256 colours, size, loop): the first frame is the desk and saucer; the wall is flat behind the steam; the two changes of light are named in `gif.fades`; 2.56 MB of 4; the last frame is the first, pixel for pixel.

## Checks before showing
- [x] Every beat's still matches this target at full size (all twelve; the four that the last
      changes touched, again)
- [x] Every guard rail above holds in the stills (rail 1 is open on purpose: see its line)
- [x] Every frame of each fast move and each change of light, one by one, from the GIF itself: the
      fall and the landing (0.36–1.60), the reach (2.32–3.00), the first line (3.00–4.40), both
      changes of light (4.28–5.08, 7.16–7.96), the second line (5.00–5.92), the words leaving
      (6.52–7.60), the press and the lift (7.96–8.88)
- [x] The sheet of the GIF itself: no banding, crisp text, no flicker in still areas (desk and wall
      are the same pixels a second apart, counted)
- [x] `render` reports that every frame matches its drawing (the furthest, at 2.12 s, by 43.2 dB)
- [x] File size within the limit (2.56 MB)
