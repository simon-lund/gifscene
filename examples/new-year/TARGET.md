# Target: New Year, the wall clock

Every line here is something a still can be checked against.

## What it is for
- Who gets it, and where they see it: anyone, from anyone, in a mail or a chat on New Year's Eve. This is a stock card: the two lines of words are constants at the top of `scene.mjs`.
- What they know after three seconds: it is three seconds to midnight on a public wall clock, and the red second hand does not stop at twelve.
- The one idea, in one sentence: the wall clock is a launch pad, the red tip of its second hand is the first rocket and its hour marks are the rest.

## Format
- Size and fps: 600 × 600, 25 frames a second
- Length, and how it loops: 9.88 s, 247 frames. The film ends on the picture it begins with: the red tip falls back onto its hand, the hands are knocked back to 23:59:57, the marks return, the evening light is back, and the last seven frames are the first frame, pixel for pixel
- Largest file size: 4 MB
- First frame: the clock on the evening wall at 23:59:57, a whole picture

## The hero
The red tip of the second hand: a small drop with a pointed nose, the shape of a thing that is about
to fly. It ticks three times, crouches on the hand, leaves it nose first as a rocket and bursts. Every later time in the film is counted from where it is: the night comes while it
rises, the marks let go because it burst, the evening comes back while it falls, and the clock is set
back because it lands.

## Beats
| From–to (s) | What is on screen | What moves |
| ----------- | ----------------- | ---------- |
| 0–1.6 | A plain public wall clock on a stone wall in evening light, 23:59:57 | The second hand ticks at 0.4, 1.0 and 1.6, each tick two frames of travel, a small overshoot and a settle |
| 1.6–2.2 | Midnight: three hands on twelve | At 1.64 the minute hand jumps to twelve and bounces, as the minute hand of a public clock does. From 1.88 the red tip slides down its hand and squashes, short and wide |
| 2.2–2.88 | The turn | The tip leaves the hand, long and thin and nose first, and rises on a curved path with a thin trail; the hand swings and the clock dips. From 2.28 to 2.84 the whole picture goes from evening through dusk to night and the face lights up from inside |
| 2.88–3.16 | The first burst, a gold shell round a red heart | Sparks leave fast, slow down, fall a little, die. A short glow on the sky, on the coping and on the rim. Every hour mark shivers |
| 3.16–4.48 | The payoff | Marks one to eleven let go in clock order, one every 0.12 s: each crouches and swings round to aim, heats up, flies on a curve, wide end first with its narrow end for a stick, and bursts in gold, blue, silver or red. At 4.0, in its turn, mark eight aims, glows, hops, wobbles and stays |
| 4.48–5.44 | The twelfth mark | Last in order, it lobs over the dying bursts to the top left. At 4.8 mark eight, alone on the face, tries again |
| 5.44–6.6 | "Happy New Year" | The twelfth rocket is the spark that writes it, word by word with a lift between; then it flicks off the end of the line and bursts small at 6.6 |
| 6.6–7.4 | The late mark | Shaken loose by that burst, mark eight crouches, goes up at 6.76 and bursts small at 7.16 |
| 7.4–8.04 | The sign-off | Written last, plainly, like a hand, once the late mark's burst is fading |
| 8.04–8.76 | The card | It stands 0.72 s; six stars breathe |
| 8.76–9.04 | The tip comes back | It falls out of the sky on a curve, nose up like a drop, a thin red line behind it, past the title; the words go while it falls |
| 9.04–9.6 | The landing | It lands flat on its hand and springs up; the hit knocks the second hand back three seconds and the minute hand back its one step, and the marks pop back in clock order, one every 0.03 s. From 8.84 to 9.32 the evening light returns everywhere at once |
| 9.6–9.88 | The first picture again | Still |

## Type
- **Title: Corinthia, 84 px.** The greeting is written by a spark in the dark, the way people write with sparklers on that night, so it has to be one stroke of nearly even weight, a hand and not an engraving, and sturdy enough to glow in a GIF. Corinthia is that: a single line with a lively baseline and a wide `Y`, and every letter stays legible at this size.
- **Sign-off: Homemade Apple, 30 px.** A person's pen, connected and a little uneven, in a second family, smaller, so it reads as the sender signing the card. It has the sturdiest stroke of the hands tried, and at 30 px the line still reads when the GIF is shown at half size.
- The clock carries no type at all: wedges for the hours, no numerals.
- Not considered: Lora, Playfair Display, Cormorant, Fraunces, Inter, Poppins, Montserrat, and the worn scripts (Great Vibes, Pacifico, Dancing Script, Lobster, Sacramento, Allura, Parisienne, Caveat).
- Both were chosen by eye from a trial of the real words on the real night picture. The trial is at the end of this page.

## Palette
- Evening: sky from slate blue through mauve to peach, the wall in warm stone, a steel rim, a white face
- Dusk, seen only for half a second each way: violet sky with a last rose band, the wall in mauve
- Night: sky from near black to deep blue, the wall in slate, the face lit from inside in warm white, a soft halo on the wall
- The clock: black marks and hands, one red for the second hand
- Fireworks: gold, clear blue, silver white, and a red. No fifth colour
- Words: warm ivory with a gold glow; the sign-off a shade darker

## Quality bar
- A flat white circle with sticks would be clip art. The clock has a rim with a bevel and a highlight, a recessed face with the rim's shadow, hands with a belly and a point that cast a shadow in the evening, a red tip with a line of light on it, and a shadow on the wall.
- Sparks sprayed evenly over the sky would be confetti. Every spark belongs to one rocket and follows drag and gravity from its burst.
- A night that wipes in would be two pictures. Paused anywhere in the change, the frame is one picture.
- A second hand that glides would be a screen clock. It ticks, overshoots and settles.

## Guard rails
One line each on how this GIF meets it (each is explained in AGENTS.md).

1. Only from this sender to these people: it does not hold, and cannot for a stock card: there is no sender. It draws on what everyone shares on that night, watching a second hand reach twelve. The sign-off is one constant, so whoever sends it writes their own.
2. One turn (setup, turn, payoff, signature): a public wall clock at three seconds to midnight; the tip of the second hand does not stop at twelve, it launches; the hour marks follow it as fireworks; the sign-off.
3. The setup is true to life: a plain public wall clock that belongs to nobody. Twelve slim wedges for the hours, wider at the rim, and sixty fine minute marks (twelve of them lie under the wedges and show once those have flown); black hands that swell a little beyond the hub and taper to a point; a thin red second hand with a small pointed drop at its tip; no numerals; a white face in a slim steel rim, lit from inside at night; a minute hand that jumps at the full minute and bounces.
4. Something for the second viewing: mark eight is late. In its turn it glows and wobbles and stays, it is alone on the face while the title is written, and it goes up small after everyone else.
5. Quick moves between poses that are held (seconds per pose): a tick moves for 0.08 s and holds 0.5 s; crouch 0.28 s; rise 0.72 s; the light changes in 0.56 s going and 0.48 s coming back; a mark every 0.12 s; the card stands 0.72 s; the fall takes 0.28 s and the clock is itself again 0.56 s after the landing.
6. Every move has a cause and a weight (who causes what): the second hand's arrival makes the minute hand jump; the tip's leaving makes hand and clock wobble; its rise brings the night; its burst shakes the marks loose; the twelfth rocket writes the title; its burst frees the late mark; the tip's fall brings the evening back, and its landing knocks the hands back and the marks into place.
7. The background changes its light and never travels: evening, dusk and night are three whole pictures crossed over the full frame, the first change driven by the hero's rise and the second by its fall, both named in `gif.fades`.
8. The words come the way they are said: "Happy", "New", "Year", each written in one go with the pen lifting between; the sign-off comes last and smaller, like a signature.
9. Few things, chosen (hero, type, colours): one hero (the red tip), two type families, four firework colours. Every spark belongs to a rocket. The one thing that moves without one: six stars that hold still through the fireworks and breathe while the card stands, so the held picture is alive.
10. It ends warm, with a person: the last words are the sender's. There is no logo: a stock card has no brand, and the endmark is the clock itself, back at 23:59:57.
11. It survives being a GIF (first frame, 256 colours, size, loop): the first frame is the clock; the sky's gradients run straight down; glows are small and short; the frames of both light changes have palettes of their own, 256 colours each (`gif.fadeColors`); 3.55 MB; the last frames are drawn by the same code as the first and equal it.

## Checks before showing
- [x] Every beat's still matches this target at full size (all twelve, after the last change)
- [x] Every guard rail above holds in the stills (rail 1 as far as a stock card can, rail 10 without a logo: see their lines)
- [x] Every frame of each fast move and each change of light, one by one (`--at`): the first tick, the minute hand's jump, the tip's squash, stretch and the frame it leaves the hand, the rise and the light, the first burst, the marks aiming and letting go, the late mark's attempt, its start and its burst, the twelfth mark's lob and the pen's touchdown, the tip's fall and landing, the light coming back
- [x] The sheet of the GIF itself: no banding, crisp text, no flicker in still areas. Paused inside a light change (2.30–2.82 s, 8.86–9.30 s) and enlarged, the face and the sky show fine steps: those frames carry no dither. With 128 colours the steps were plain, so the scene asks for 256 there
- [x] Frames of the GIF itself at full size: the launch (frames 54 to 56), one from the middle of each light change (64 and 227), the furthest frame (101), the card (211)
- [x] The card of the GIF itself scaled to 300 px: the sign-off reads
- [x] `render` reports that every frame matches its drawing (the furthest: 38.2 dB, at 4.04 s)
- [x] File size within the limit (3.55 MB of 4)
- [x] The loop: the GIF's own frames 240 to 246 compared with its frame 0: no pixel differs

## The type trial
The real words, on the night picture, each candidate at the size that makes the line 430 px wide.

Title, "Happy New Year":

| Font | What the eye said |
| ---- | ----------------- |
| **Corinthia** | Chosen. One even line, lively, every letter legible, glows well |
| Vujahday Script | Second. Fast and energetic, but its dry-brush ends are ink, not light |
| Meow Script | Third. An even line too, but the curls on H, N and Y turn cute |
| Ephesis | Elegant, and a wedding |
| WindSong | Hairline, flourishes so wide the letters come out at 45 px |
| Waterfall | Too thin; the p reads as s |
| League Script | A wire: too thin to carry a glow |
| Imperial Script, Pinyon Script | Engraved invitations: thick and hairline, typeset, not written by a spark |
| Rochester | Upright Victorian, stiff |
| Mr Dafoe, Yesteryear | Sign-painter's brush, heavy: a diner |
| Limelight | A cinema marquee. Strong, but set, not written |
| Monoton | Neon tubes, a disco |
| Codystar | Letters made of lights: right in spirit, but its dots are a pixel wide and would not survive the GIF |

Sign-off, "here's to a good one", at 215 px wide:

| Font | What the eye said |
| ---- | ----------------- |
| **Homemade Apple** | Chosen. A real pen, connected, the sturdiest stroke |
| Cedarville Cursive | Second. Clear, but school handwriting |
| La Belle Aurore | Elegant, too light on the dark wall |
| Nothing You Could Do, Reenie Beanie | Loose and spindly, letters far apart |
| Zeyada, Over the Rainbow | Quirky, the line does not hold together |
| Dawning of a New Day | The name fits and the stroke is too faint |
