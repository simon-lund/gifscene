# Target: Birthday card

Every line is something you can check a still against.

## What it is for
- Who gets it, and where they see it (mail, chat, a page): a colleague or a friend on their birthday, from a group, in a chat or a mail.
- What they know after three seconds: a date on the wall calendar was circled in red pen, and the circle is a balloon that has just lifted off the page.
- The one idea, in one sentence: the red circle someone drew around the date is the birthday balloon.

## Format
- Size and fps: 600 × 600, 25 frames a second.
- Length, and how it loops (it ends where it begins): 8.56 s, 214 frames. The balloons leave over the top, the light cools and takes the words with it, and from 7.96 s the page hangs exactly as in the first frame.
- Largest file size: 4 MB.
- First frame (mail programs show only this one, so it is never blank): the whole calendar page on the wall, with the note in the box of the 23rd.

## The hero
The one object that carries the film from the first beat to the last: the red pen line. It is drawn as a circle around the 22nd, the circle is the balloon's edge, the flick at its end is the string, and the balloon leads the others up, and out at the end.

## Beats
| From–to (s) | What is on screen | What moves |
| ----------- | ----------------- | ---------- |
| 0–0.5       | A June page of a wall calendar on a plain office wall | Nothing |
| 0.5–1.25    | The same | A red pen circles the 22nd: quick all the way round, across its own start, and off the paper with a flick (1.16–1.25) |
| 1.25–1.55   | The circle | The breath: it tightens, sinks a little, and the paper inside it blushes |
| 1.55–2.15   | The turn | The circle swells into a balloon, past its size and back; the pen line is its edge until the colour has filled it; the flick straightens into the string |
| 1.77–3.27   | The rise | The balloon lifts off while it still swells. At 2.14 its string pulls taut and lets go of the paper, and the page swings on its nail (still again at 4.03). It climbs quick, then slower and slower, on an arc to the upper right |
| 1.82–2.77   | The light | Wall and paper warm, everywhere at once |
| 2.00–2.85   | The dates it passes | A balloon swells out of the 15th (2.00), the 9th (2.21) and the 3rd (2.37), each as the red one is closest, and strains upward at its string |
| 2.67–4.07   | They follow | They let go in line, the nearest to the red one first (the 3rd at 2.67, the 9th at 2.76, the 15th at 2.85), and gather round it, strings trailing; the teal one passes behind the red one on its way |
| 4.12–5.24   | The words | "Happy" (4.12–4.57), then "Birthday" (4.59–5.24), written on the wall, upper left |
| 5.57–6.17   | The signature | The sign-off is written into the page's Notes box |
| 6.17–6.97   | The card | It stands; balloons bob, strings sway |
| 6.97–7.96   | The way out | The red balloon dips and leaves over the top, the others 0.07 s apart after it; from 7.27 to 7.92 the light cools and the words go with it |
| 7.96–8.56   | The page as it was | Nothing; the loop starts again |

## Type
- The calendar: Arimo, 400 and 700, the free face with Helvetica's widths. Helvetica is what a printed office calendar is set in. Month name (bold 36 px), weekday row (bold 7.5 px, spaced capitals), dates (15 px) and "NOTES" stay in it for the whole film, so the handwriting is felt as someone's.
- The hand: Mynerve, for the note in the box (12.5 px), "Happy Birthday" (66 px) and the sign-off (27 px). One hand writes all three, and it is the hand that drew the circle. Chosen by eye from twelve candidates, each drawn with the real title, note and sign-off on the warm wall and on the paper: it writes like a quick felt-tip with an even line, as the pen circle has; it has the weight to carry the wall at 66 px; and its two-line note still reads at 12.5 px.
- Looked at and turned down:
  - Nanum Pen Script: the close second, lively and heavy enough. It is a brush, thick and thin in one stroke, and that is not the pen that drew the circle.
  - Reenie Beanie, Zeyada, Square Peg, Grape Nuts: too thin or too light to hold the wall as a title.
  - Homemade Apple: dense; the note is a thread at its size.
  - Oooh Baby: a wedding invitation.
  - Borel: a schoolbook, too careful for a note on a calendar.
  - Gaegu, Delicious Handrawn: a child's card, not a colleague's.
  - Covered By Your Grace: all capitals in effect; it shouts.

## Palette
- Wall: plain `#e3e2dd`, warm `#f7dcb0`. Paper: plain `#fbfaf6`, warm `#fff6e1`. Both flat, so the GIF's colours go to the print and the balloons.
- Print: ink `#2b2b2b`, soft grey for the weekend `#8d8c88`, grid `#cdccc6`, weekend tint `#f1f0eb`; each a little browner in the warm light.
- Red: the pen `#d4352c` and the red balloon `#dc392e`. Everything the red pen writes is this red: the circle, "Happy Birthday", the sign-off.
- Followers: yolk yellow `#f5b72b` (two) and teal `#1f9c9b` (one). Three balloon colours in all.
- The note: ballpoint blue `#3d4a73`. It was written on another day, with another pen.
- Nail: grey metal.

## Quality bar
- What would make this look cheap, and what you do instead:
  - A calendar that is only a grid. Instead: weekday row, weekend columns tinted, a Notes box where the month ends, a punched hole on a nail, paper that stands off the wall at the bottom.
  - A circle that fades in, or a perfect one. Instead: drawn along its path, uneven, across its own start, with a flick.
  - A balloon that fades in over the circle. Instead: the stroke is the balloon's edge, and the fill grows inside it.
  - Flat discs. Instead: an egg shape with a knot, light from the upper left, a deeper lower right, light coming through the far side, a highlight, and a shadow that moves away as the balloon leaves the paper.
  - Balloons that slide. Instead: a breath, a swell past the size, a quick climb that slows, a little past the place and back, a string that arrives late.
  - Followers that appear on a clock. Instead: each one swells when the red balloon is closest to its date, is held by its string, and lets go in line.
  - A warm band wiping over the wall. Instead: wall and paper change together, everywhere at once.

## Guard rails
One line each on how this GIF meets it (each is explained in AGENTS.md).

1. Only from this sender to these people: the wall calendar is what a team shares, and the card leaves the sender's own words open. `SIGN_OFF` and `NOTE` are two constants at the top of the scene; the month and the circled date are there too, with the dates the balloon passes, which you choose again when you move the birthday.
2. One turn (setup, turn, payoff, signature): a calendar page; the pen circle is a balloon; the dates it passes let balloons of their own go and "Happy Birthday" is written; "from all of us".
3. The setup is true to life: a printed month page as it hangs in an office: Helvetica's widths, weekday row, grey weekend columns, a Notes box, a punched hole on a nail, a soft shadow. No year, no brand.
4. Something for the second viewing: "(cake for breakfast)" in the box of the 23rd, the day after, there from the first frame and never pointed at.
5. Quick moves between poses that are held (seconds per pose): the page 0.5 s (1.1 s across the loop); the circle 0.75 s and no hold after it; breath 0.3 s; swell 0.6 s, with the lift-off starting 0.22 s into it; the rise 1.5 s, most of the way in the first half; each date holds its balloon 0.3 to 0.85 s; the words 1.1 s, a third of a second, the sign-off 0.6 s; the card stands 0.8 s; the way out 1.0 s.
6. Every move has a cause and a weight (who causes what): the pen draws the circle; the circle tightens before it swells and swells past its size; the lift-off warms the light; the string pulling taut swings the page; the red balloon passing a date brings out that date's balloon (the moment is found from its path); the followers let go once it has passed the last of them, nearest first; strings trail the way their balloon went and swing out when it stops; the title is written 0.05 s after the last follower has settled; at the end the red balloon leaves first and the light goes with it.
7. The background changes its light and never travels: wall and paper cross from plain to warm, and back, as two whole pictures; both changes are named in `gif.fades`.
8. The words come the way they are said: "Happy", then "Birthday", written on; a pause; the sign-off last and smaller, where a note belongs.
9. Few things, chosen (hero, type, colours): one pen line, two families (Arimo printed, Mynerve by hand), three balloon colours, four balloons, no confetti.
10. It ends warm, with a person: the last thing written is the sign-off, in the hand that drew the circle. There is no logo: the page as it was is the endmark.
11. It survives being a GIF (first frame, 256 colours, size, loop): the first frame is the whole page with its note; wall and paper are flat, and the frames of both changes of light get 256 colours of their own; 3.20 MB; the last fifteen frames are the first frame, pixel for pixel.

## Checks before showing
- [x] Every beat's still matches this target at full size (all twelve)
- [x] Every guard rail above holds in the stills (rail 1 is open on purpose: see its line)
- [x] Every frame of each fast move and each change of light, one by one (`--at`): the pen circle
      and the breath (0.48–1.56), the turn (1.24–2.12), the rise, the change of light and the
      followers (1.72–4.20), the words (4.08–5.36), the sign-off (5.64–6.32), the way out and the
      light cooling (6.96–8.24)
- [x] The sheet of the GIF itself: no banding, crisp text, no flicker in still areas. Frames taken
      from the GIF at full size as well: the light warming (2.00–2.72), the followers arriving
      (3.36–4.20), the words (4.12–5.32), the card (6.56), the way out (7.16–7.92). Counted, not
      looked at: the page under the balloons is the same pixels from one frame of the card to the
      next, and frames 199 to 213 are frame 0
- [x] `render` reports that every frame matches its drawing (the furthest, at 3.16 s, by 43.0 dB)
- [x] File size within the limit (3.20 MB of 4)
