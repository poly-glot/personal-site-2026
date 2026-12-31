# Sketches

These scripts draw the hand-sketched pictures on the nine CMS case studies:
Academy, Amazing Landing, BHX Travel, Boxes, Halveron, Legal, Meridian Airport,
Parley and Wealth. The pictures are static SVG files in
`static/img/work/<id>/sketch/`.

## Redraw the pictures

Run this from the repository root:

```sh
python3 scripts/sketch/export.py
```

The SVG files are never edited by hand. Change the scripts and run the export
again.

## Requirements

- Python 3 with its standard library.
- Deno, which formats the output.
- A Mac with Swift. The handwritten words are outlined from the system font
  Bradley Hand with CoreText, so that no font is needed to show them.

## Scripts

- `sketch.py` is the drawing kit: the pen, the people, the props and the SVG
  output.
- `moments.py` draws the pictures for the three moments of the process.
- `steps.py` draws the nine step pictures and lists the seed of each.
- `outline.py` replaces the words in an SVG with outlined paths.
- `outline.swift` reads the glyph outlines from the font with CoreText.
- `export.py` draws the pictures, outlines their words and writes the files.

## Output

The export writes eight files for each study. The goals differ between studies:
`GOALS` in `export.py` gives the words on the whiteboard in `moment-goals.svg`
and the number of lines on the board in `step-goals.svg`, which can be three or
four. A new study needs one entry there.

- `moment-goals.svg`, `moment-team.svg`, `moment-pages.svg` and
  `moment-arrow.svg`.
- `step-goals.svg`, `step-audience.svg`, `step-roles.svg` and `step-assets.svg`.

The five other step drawings (content architecture, workflow, components,
editing and editorial control) are kept in `steps.py` and are not exported.
Content architecture, workflow, components and editorial control have diagrams
or a drawing on the page, and editing was merged into editorial control.

## Self-checks

```sh
python3 scripts/sketch/sketch.py
python3 scripts/sketch/outline.py
```

## Kit reference

The kit produces white line art as SVG.

```python
from sketch import Sketch

s = Sketch(620, 400, seed=7)
table = (40, 230, 350, 140)
seats = s.table_seats(*table)
for look, (x, y) in enumerate(seats["back"]):
    s.person(x, y, "sit_front", look)
s.table(*table)
with s.at(200, 270, angle=12, squash=0.6):
    s.sheet(-24, -28, 48, 56)
for look, (x, y) in enumerate(seats["front"], 3):
    s.person(x, y, "sit_back", look)
picture = s.svg()
```

Draw from back to front, because each masked shape hides what was drawn before
it.

### Tones

The tones are `ink`, `soft` for secondary marks and `focal`, which is blue and
marks the one subject. `words` refuses `focal`, and `arrow` refuses a diagonal.

### Where (x, y) is

| Part                                                                              | (x, y)                                                                                                                 |
| --------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `rect`, `soft_box`, `hatch`, `whiteboard`, `sticky`, `sheet`, `wireframe`, `part` | Top-left corner before turning. `angle` turns the part about its centre.                                               |
| `table`                                                                           | Top-left of the whole table, legs included. The top takes the upper half of `h` and its far edge is inset by `w / 10`. |
| `ellipse` and all props                                                           | Centre. A prop fills about `size` by `size`.                                                                           |
| `squiggle`                                                                        | Left end of the line.                                                                                                  |
| `words`, `number`                                                                 | Start of the baseline. `anchor` applies to `words`.                                                                    |
| `person` standing (`stand`, `point`)                                              | On the ground between the feet. The top of the head is at y - 150.                                                     |
| `person` seated (`sit_front`, `sit_back`, `sit_side`)                             | Middle of the seat, under the body. The top of the head is at y - 91 and the floor at y + 43.                          |

`facing="left"` mirrors a person. The marker tip of `point` is about (54, -143)
from the feet at scale 1. `sit_front` has no legs, so put a masked shape in
front of it, up to y - 11.

### Looks

The looks are 0 short crop, 1 bob, 2 curls, 3 bun, 4 long hair and 5 swept-up.
Other numbers wrap round.

### Table

`table(x, y, w, h, back=2, front=2)` returns
`{"back": [...], "front": [...], "left": (x, y), "right": (x, y)}`.
`table_seats` takes the same arguments and draws nothing. Draw `sit_front` at
`back`, then the table, then any papers, then `sit_back` at `front`. `left` and
`right` are for `sit_side`, facing right and left.

### Wireframe parts

The parts are `header`, `picture`, `text`, `panel`, `button` and `footer`.
`part(name, x, y, w, h, tone)` draws one alone, in any box. Below about 130 by
190 a full page of seven parts is crowded, so use fewer parts.

### Other helpers

- `at(dx, dy, scale=1.0, angle=0, squash=1.0)` moves, scales, turns and
  flattens. `squash=0.6` lays paper on a table.
- `number(x, y, digit, size=16, tone="focal")` draws a digit from 1 to 9 with
  the pen, for blue numbering.
- `soft_box(x, y, w, h, radius=8, tone, mask, angle)` draws a box with round
  corners.
- `stroke` and `curve` take `loose=1.0`. Use about 0.5 for details under 15
  units.

### Handwriting

Words are set in Bradley Hand at 21 units or more. The export turns them into
paths.
