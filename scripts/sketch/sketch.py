import html
import math
import random
from contextlib import contextmanager

IDENTITY = (1, 0, 0, 1, 0, 0)
HAND_FONTS = '"Bradley Hand", "Noteworthy", "Marker Felt", cursive'
TONES = ("ink", "soft", "focal")

STYLE = f"""
.sk-ink, .sk-soft, .sk-focal {{ fill: none; stroke-linecap: round; stroke-linejoin: round; }}
.sk-ink {{ stroke: var(--fg, #f9f9f7); stroke-width: 2.4; }}
.sk-soft {{ stroke: var(--muted, #aaaaa0); stroke-width: 1.6; }}
.sk-focal {{ stroke: var(--diagram, #2193b0); stroke-width: 2.4; }}
.sk-mask {{ fill: var(--stage-black, #000); stroke: none; }}
.sk-words {{ fill: var(--fg, #f9f9f7); font-family: {HAND_FONTS}; font-weight: 700; }}
.sk-words-soft {{ fill: var(--muted, #aaaaa0); }}
"""

DIGITS = {
    1: [("stroke", [(.08, -.76), (.34, -1), (.34, 0)])],
    2: [("curve", [(.05, -.78), (.3, -1), (.55, -.76), (.36, -.38), (.04, 0)]), ("stroke", [(.04, 0), (.6, -.02)])],
    3: [("curve", [(.06, -.88), (.34, -1), (.52, -.77), (.24, -.55), (.56, -.3), (.34, 0), (.02, -.12)])],
    4: [("stroke", [(.38, -1), (.03, -.34), (.62, -.34)]), ("stroke", [(.44, -.62), (.42, 0)])],
    5: [("stroke", [(.54, -1), (.14, -1), (.1, -.58)]), ("curve", [(.1, -.58), (.4, -.62), (.56, -.32), (.34, 0), (.02, -.1)])],
    6: [("curve", [(.48, -1), (.16, -.62), (.07, -.25), (.3, 0), (.55, -.25), (.32, -.5), (.1, -.3)])],
    7: [("stroke", [(.04, -1), (.56, -1), (.2, 0)])],
    8: [("curve", [(.5, -.84), (.28, -1), (.09, -.78), (.3, -.54), (.54, -.25), (.3, 0), (.06, -.25), (.3, -.54), (.5, -.8)])],
    9: [("curve", [(.52, -.74), (.28, -.5), (.07, -.75), (.28, -1), (.52, -.78), (.48, -.35), (.3, 0)])],
}

PART_WEIGHTS = {"header": 1.3, "picture": 3.2, "text": 1.5, "panel": 2.4, "button": 0.9, "footer": 1}


def compose(outer, inner):
    a, b, c, d, e, f = outer
    g, h, i, j, k, m = inner

    return (
        a * g + c * h,
        b * g + d * h,
        a * i + c * j,
        b * i + d * j,
        a * k + c * m + e,
        b * k + d * m + f,
    )


def placement(dx, dy, scale_x, scale_y, angle=0):
    turn = math.radians(angle)
    cos, sin = math.cos(turn), math.sin(turn)

    return (scale_x * cos, scale_y * sin, -scale_x * sin, scale_y * cos, dx, dy)


def lerp(start, end, t):
    return (start[0] + (end[0] - start[0]) * t, start[1] + (end[1] - start[1]) * t)


def rotated(points, centre, angle):
    turn = math.radians(angle)
    cos, sin = math.cos(turn), math.sin(turn)
    cx, cy = centre

    return [(cx + (x - cx) * cos - (y - cy) * sin, cy + (x - cx) * sin + (y - cy) * cos) for x, y in points]


def box_corners(x, y, w, h, angle=0):
    corners = [(x, y), (x + w, y), (x + w, y + h), (x, y + h)]
    return rotated(corners, (x + w / 2, y + h / 2), angle)


def rounded_corners(points, radius):
    softened = []

    for index, corner in enumerate(points):
        before = points[index - 1]
        after = points[(index + 1) % len(points)]
        into = min(0.45, radius / max(math.dist(corner, before), 0.01))
        out = min(0.45, radius / max(math.dist(corner, after), 0.01))
        entry, leave = lerp(corner, before, into), lerp(corner, after, out)
        softened += [entry, lerp(lerp(entry, leave, 0.5), corner, 0.42), leave]

    return softened


def spline_point(p0, p1, p2, p3, t):
    t1 = max(math.dist(p0, p1), 0.01) ** 0.5
    t2 = t1 + max(math.dist(p1, p2), 0.01) ** 0.5
    t3 = t2 + max(math.dist(p2, p3), 0.01) ** 0.5
    at = t1 + (t2 - t1) * t

    a1 = lerp(p0, p1, at / t1)
    a2 = lerp(p1, p2, (at - t1) / (t2 - t1))
    a3 = lerp(p2, p3, (at - t2) / (t3 - t2))
    b1 = lerp(a1, a2, at / t2)
    b2 = lerp(a2, a3, (at - t1) / (t3 - t1))

    return lerp(b1, b2, (at - t1) / (t2 - t1))


def smooth_samples(points, closed, spacing=9):
    count = len(points)
    spans = count if closed else count - 1
    samples = [points[0]]

    for index in range(spans):
        p1, p2 = points[index], points[(index + 1) % count]
        p0 = points[index - 1] if closed or index > 0 else lerp(p2, p1, 2)
        p3 = points[(index + 2) % count] if closed or index + 2 < count else lerp(p1, p2, 2)
        steps = max(3, round(math.dist(p1, p2) / spacing))
        samples += [spline_point(p0, p1, p2, p3, step / steps) for step in range(1, steps + 1)]

    return samples


def turn_samples(points, overlap):
    travelled, extra = 0, []

    for before, after in zip(points, points[1:]):
        travelled += math.dist(before, after)
        extra.append(after)
        if travelled >= overlap:
            break

    return points + extra


def pair_text(point):
    return f"{point[0]:.1f} {point[1]:.1f}"


def bezier_text(points):
    if len(points) == 2:
        return f"L{pair_text(points[1])}"

    pieces = []
    last = len(points) - 1

    for index in range(last):
        before, start = points[max(index - 1, 0)], points[index]
        end, after = points[index + 1], points[min(index + 2, last)]
        lead = (start[0] + (end[0] - before[0]) / 6, start[1] + (end[1] - before[1]) / 6)
        trail = (end[0] - (after[0] - start[0]) / 6, end[1] - (after[1] - start[1]) / 6)
        pieces.append(f"C{pair_text(lead)} {pair_text(trail)} {pair_text(end)}")

    return "".join(pieces)


class Hand:
    def __init__(self, seed):
        self.random = random.Random(seed)

    def between(self, low, high):
        return self.random.uniform(low, high)

    def near(self, point, reach):
        return (point[0] + self.between(-reach, reach), point[1] + self.between(-reach, reach))

    def drift(self, strength):
        phases = [self.between(0, math.tau) for _ in range(4)]

        def offset(travelled):
            slow, quick = math.tau * travelled / 96, math.tau * travelled / 43
            return (
                strength * (0.6 * math.sin(slow + phases[0]) + 0.28 * math.sin(quick + phases[1])),
                strength * (0.6 * math.sin(slow + phases[2]) + 0.28 * math.sin(quick + phases[3])),
            )

        return offset


class Sketch:
    def __init__(self, width, height, seed=7):
        self.width = width
        self.height = height
        self.hand = Hand(seed)
        self.frame = IDENTITY
        self.marks = []

    def svg(self):
        body = "\n".join(self.marks)
        return (
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.width:g} {self.height:g}">'
            f"\n<style>{STYLE}</style>\n{body}\n</svg>"
        )

    @contextmanager
    def at(self, dx, dy, scale=1.0, angle=0, squash=1.0):
        with self._framed(placement(dx, dy, scale, scale * squash, angle)):
            yield self

    @contextmanager
    def _framed(self, inner):
        outer = self.frame
        self.frame = compose(outer, inner)
        try:
            yield
        finally:
            self.frame = outer

    def _placed(self, points):
        a, b, c, d, e, f = self.frame
        return [(a * x + c * y + e, b * x + d * y + f) for x, y in points]

    def _mark(self, tone, path):
        if tone not in TONES:
            raise ValueError(f"tone must be one of {TONES}, not {tone!r}")

        self.marks.append(f'<path class="sk-{tone}" d="{path}"/>')

    def _hide(self, points):
        outline = "L".join(pair_text(point) for point in points)
        self.marks.append(f'<path class="sk-mask" d="M{outline}Z"/>')

    def _flowing(self, samples, tone, loose=1.0):
        shared = self.hand.drift(loose)
        path = "".join(self._flowing_pass(samples, shared, loose) for _ in range(2))
        self._mark(tone, path)

    def _flowing_pass(self, samples, shared, loose):
        own = self.hand.drift(loose)
        length = sum(math.dist(p, q) for p, q in zip(samples, samples[1:]))
        starts, ends = self.hand.near((0, 0), 1.3 * loose), self.hand.near((0, 0), 1.3 * loose)
        travelled, moved = 0, []

        for index, (x, y) in enumerate(samples):
            travelled += math.dist(samples[index - 1], (x, y)) if index else 0
            head, tail = max(0, 1 - travelled / 14), max(0, 1 - (length - travelled) / 14)
            common, private = shared(travelled), own(travelled)
            moved.append((
                x + common[0] + private[0] + starts[0] * head + ends[0] * tail,
                y + common[1] + private[1] + starts[1] * head + ends[1] * tail,
            ))

        return f"M{pair_text(moved[0])}{bezier_text(moved)}"

    def _bowed(self, start, end, bend, loose):
        length = max(math.dist(start, end), 0.01)
        normal = ((start[1] - end[1]) / length, (end[0] - start[0]) / length)
        drift = self.hand.drift(0.55 * loose)
        steps = max(2, round(length / 34))
        points = [start]

        for step in range(1, steps):
            t = step / steps
            x, y = lerp(start, end, t)
            fade = math.sin(math.pi * t)
            sway = drift(length * t)
            points.append((x + (normal[0] * bend + sway[0]) * fade, y + (normal[1] * bend + sway[1]) * fade))

        return points + [end]

    def _bend(self, start, end, loose):
        reach = (0.006 * math.dist(start, end) + 0.8) * loose
        return self.hand.between(0.25, 0.9) * reach * self.hand.random.choice((-1, 1))

    def _straight(self, points, tone, loose=1.0):
        spans = list(zip(points, points[1:]))
        bends = [self._bend(start, end, loose) for start, end in spans]
        path = "".join(self._straight_pass(points, bends, loose) for _ in range(2))
        self._mark(tone, path)

    def _straight_pass(self, points, bends, loose):
        corners = [self.hand.near(point, 1.2 * loose) for point in points]
        path = f"M{pair_text(corners[0])}"

        for start, end, bend in zip(corners, corners[1:], bends):
            path += bezier_text(self._bowed(start, end, bend * self.hand.between(0.3, 1.2), loose))

        return path

    def _box_outline(self, corners, tone, loose=1.0):
        sides = list(zip(corners, corners[1:] + corners[:1]))
        bends = [self._bend(start, end, loose) for start, end in sides]
        path = ""

        for _ in range(2):
            for (start, end), bend in zip(sides, bends):
                path += self._straight_pass(self._overshot(start, end, loose), [bend], 0.75 * loose)

        self._mark(tone, path)

    def _overshot(self, start, end, loose):
        length = max(math.dist(start, end), 0.01)
        early, late = self.hand.between(0, 2) * loose / length, self.hand.between(0, 2) * loose / length
        return [lerp(start, end, -early), lerp(start, end, 1 + late)]

    def line(self, x1, y1, x2, y2, tone="ink"):
        self._straight(self._placed([(x1, y1), (x2, y2)]), tone)

    def stroke(self, points, tone="ink", closed=False, mask=False, loose=1.0):
        placed = self._placed(points)
        if mask:
            self._hide(placed)

        self._straight(placed + placed[:1] if closed else placed, tone, loose)

    def curve(self, points, tone="ink", closed=False, mask=False, loose=1.0):
        samples = smooth_samples(self._placed(points), closed)
        if mask:
            self._hide(samples)

        self._flowing(turn_samples(samples, 6) if closed else samples, tone, loose)

    def soft_box(self, x, y, w, h, radius=8, tone="ink", mask=False, angle=0):
        self.curve(rounded_corners(box_corners(x, y, w, h, angle), radius), tone, closed=True, mask=mask)

    def rect(self, x, y, w, h, tone="ink", mask=False, angle=0):
        corners = self._placed(box_corners(x, y, w, h, angle))
        if mask:
            self._hide(corners)

        self._box_outline(corners, tone)

    def ellipse(self, cx, cy, rx, ry, tone="ink", mask=False):
        begin = self.hand.between(-2.4, -1.6)
        around = [begin + math.tau * step / 14 for step in range(14)]
        placed = self._placed([(cx + rx * math.cos(t), cy + ry * math.sin(t)) for t in around])
        samples = smooth_samples(placed, True)
        if mask:
            self._hide(samples)

        radius = min(math.dist(placed[0], placed[7]), math.dist(placed[3], placed[10])) / 2
        self._flowing(turn_samples(samples, min(9, radius * 0.7)), tone, min(1.0, 0.35 + radius / 26))

    def hatch(self, x, y, w, h, tone="soft", gap=7):
        across = gap * math.sqrt(2)
        reach = across * 0.6

        while reach < w + h - 2:
            top = (x + min(reach, w), y + max(0, reach - w))
            foot = (x + max(0, reach - h), y + min(reach, h))
            self._straight(self._placed([top, foot]), tone, 0.6)
            reach += across * self.hand.between(0.88, 1.12)

    def squiggle(self, x, y, w, tone="soft"):
        points, along, side = [(x, y)], 0, -1

        while along < w - 4:
            along += self.hand.between(3.6, 8.2)
            points.append((x + min(along, w), y + side * self.hand.between(0.7, 3.1)))
            side = -side

        self.curve(points, tone, loose=0.4)

    def arrow(self, x1, y1, x2, y2, tone="ink"):
        if x1 != x2 and y1 != y2:
            raise ValueError("an arrow runs horizontally or vertically, never diagonally")

        length = max(math.dist((x1, y1), (x2, y2)), 0.01)
        ahead = ((x2 - x1) / length, (y2 - y1) / length)
        back, wide = 10, 6.5
        barbs = [
            (x2 - ahead[0] * back + side * ahead[1] * wide, y2 - ahead[1] * back + side * ahead[0] * wide)
            for side in (1, -1)
        ]

        self.line(x1, y1, x2, y2, tone)
        self.stroke([barbs[0], (x2, y2), barbs[1]], tone, loose=0.7)

    def words(self, x, y, text, size=22, tone="ink", anchor="start", angle=0):
        if tone == "focal":
            raise ValueError("words are ink or soft, never focal")

        matrix = " ".join(f"{value:.3f}" for value in compose(self.frame, placement(x, y, 1, 1, angle)))
        names = "sk-words sk-words-soft" if tone == "soft" else "sk-words"
        self.marks.append(
            f'<text class="{names}" font-size="{size:g}" text-anchor="{anchor}" transform="matrix({matrix})">'
            f"{html.escape(text)}</text>"
        )

    def number(self, x, y, digit, size=16, tone="focal"):
        for kind, points in DIGITS[digit]:
            draw = self.curve if kind == "curve" else self.stroke
            draw([(x + px * size, y + py * size) for px, py in points], tone, loose=0.45)

    def whiteboard(self, x, y, w, h):
        self.rect(x, y, w, h, mask=True)
        self.soft_box(x + 6, y + 6, w - 12, h - 12, 7, "soft")

        tray_x, tray_w = x + w * 0.26, w * 0.48
        self.stroke([(tray_x, y + h), (tray_x + 3, y + h + 8), (tray_x + tray_w - 3, y + h + 8), (tray_x + tray_w, y + h)])
        self._marker_pen(tray_x + tray_w * 0.2, y + h - 4)
        self._marker_pen(tray_x + tray_w * 0.58, y + h - 4)

        return (x + 18, y + 16, w - 36, h - 34)

    def _marker_pen(self, x, y):
        with self.at(x, y):
            self.stroke([(0, -3), (19, -3), (19, 3), (0, 3)], closed=True, mask=True, loose=0.5)
            self.line(13, -3, 13, 3)

    def sticky(self, x, y, size=44, angle=-4, tone="ink"):
        curl = size * 0.24
        outline = [(x, y), (x + size, y), (x + size, y + size - curl), (x + size - curl, y + size), (x, y + size)]
        fold = [(x + size, y + size - curl), (x + size - curl * 0.9, y + size - curl * 0.9), (x + size - curl, y + size)]
        centre = (x + size / 2, y + size / 2)

        self.stroke(rotated(outline, centre, angle), tone, closed=True, mask=True)
        self.stroke(rotated(fold, centre, angle), tone, loose=0.7)

    def sheet(self, x, y, w, h, angle=0):
        self.rect(x, y, w, h, mask=True, angle=angle)

    def wireframe(self, x, y, w, h, parts=("header", "picture", "text", "panel", "text", "button", "footer"), focal=None):
        self.rect(x, y, w, h, mask=True)

        inset, gap = 9, 8
        room = h - 2 * inset - gap * (len(parts) - 1)
        share = room / sum(PART_WEIGHTS[name] for name in parts)
        top = y + inset

        for index, name in enumerate(parts):
            height = PART_WEIGHTS[name] * share
            self.part(name, x + inset, top, w - 2 * inset, height, "focal" if index == focal else "ink")
            top += height + gap

    def part(self, name, x, y, w, h, tone="ink"):
        quiet = "focal" if tone == "focal" else "soft"
        getattr(self, f"_part_{name}")(x, y, w, h, tone, quiet)

    def _part_header(self, x, y, w, h, tone, quiet):
        self.rect(x, y, w, h, tone)
        logo = min(h - 9, 12)
        middle = y + h / 2
        self.stroke(box_corners(x + 7, middle - logo / 2, logo, logo), quiet, closed=True, loose=0.5)

        tick = min(14, w * 0.11)
        for index in range(3):
            left = x + w - 7 - (index + 1) * tick - index * 6
            self.line(left, middle, left + tick, middle, quiet)

    def _part_picture(self, x, y, w, h, tone, quiet):
        self.rect(x, y, w, h, tone)
        self.line(x + 3, y + 3, x + w - 3, y + h - 3, quiet)
        self.line(x + w - 3, y + 3, x + 3, y + h - 3, quiet)

    def _part_text(self, x, y, w, h, tone, quiet):
        count = 3 if h >= 27 else 2

        for index in range(count):
            share = 0.58 if index == count - 1 else self.hand.between(0.9, 0.98)
            self.squiggle(x + 2, y + h * (index + 0.5) / count, w * share, quiet)

    def _part_panel(self, x, y, w, h, tone, quiet):
        self.rect(x, y, w, h, tone)
        rows = max(2, min(4, int((h - 10) / 9)))
        column = (w - 30) / 2

        for left in (x + 10, x + 20 + column):
            for row in range(rows):
                level = y + h * (row + 0.75) / (rows + 0.5)
                self.line(left, level, left + column * self.hand.between(0.72, 1), level, quiet)

    def _part_button(self, x, y, w, h, tone, quiet):
        width = min(max(w * 0.36, 34), w)
        self.soft_box(x, y, width, h, h * 0.4, tone)
        self.hatch(x + 6, y + 4, width - 12, h - 8, quiet, 6)

    def _part_footer(self, x, y, w, h, tone, quiet):
        self.rect(x, y, w, h, tone)
        self.squiggle(x + 8, y + h / 2, w * 0.5, quiet)

    def table_seats(self, x, y, w, h, back=2, front=2):
        near, depth = y + h * 0.5, h * 0.5

        return {
            "back": [(x + w * (0.2 + 0.6 * (i + 0.5) / back), y + 11) for i in range(back)],
            "front": [(x + w * (-0.08 + 1.16 * (i + 0.5) / front), near + 30) for i in range(front)],
            "left": (x - 16, y + depth * 0.95),
            "right": (x + w + 16, y + depth * 0.95),
        }

    def table(self, x, y, w, h, back=2, front=2):
        rear, near, edge = w * 0.1, y + h * 0.5, 9
        top = [(x + rear, y), (x + w - rear, y), (x + w, near), (x, near)]

        for left in (x + rear + 4, x + w - rear - 4):
            self.line(left, near + edge, left, y + h * 0.86, "soft")
        for left in (x + 10, x + w - 10):
            self.line(left - 3, near + edge, left - 2, y + h)
            self.line(left + 4, near + edge, left + 2, y + h)

        self._hide(self._placed([(x, near), (x + w, near), (x + w - 2, near + edge), (x + 2, near + edge)]))
        self.stroke([(x, near), (x + 2, near + edge), (x + w - 2, near + edge), (x + w, near)])
        self.curve(rounded_corners(top, 7), closed=True, mask=True)

        return self.table_seats(x, y, w, h, back, front)

    def _prop(self, x, y, size):
        return self._framed(placement(x, y, size / 40, size / 40))

    def target(self, x, y, size, tone="focal"):
        with self._prop(x, y, size):
            self.ellipse(0, 0, 19, 19, tone)
            self.ellipse(0, 0, 10, 10, tone)
            self.ellipse(0, 0, 1.6, 1.6, tone)

    def tick(self, x, y, size, tone="ink"):
        with self._prop(x, y, size):
            self.stroke([(-16, 2), (-5, 14), (17, -15)], tone)

    def padlock(self, x, y, size, tone="ink"):
        with self._prop(x, y, size):
            self.curve([(-9, -3), (-9, -12), (0, -20), (9, -12), (9, -3)], tone)
            self.soft_box(-15, -4, 30, 23, 4, tone, mask=True)
            self.ellipse(0, 5, 2, 2, tone)
            self.line(0, 7, 0, 12, tone)

    def folder(self, x, y, size, tone="ink"):
        with self._prop(x, y, size):
            self.stroke([(-19, 14), (-19, -14), (-6, -14), (-2, -9), (17, -9), (17, -3)], tone)
            self.stroke([(-19, 14), (-14, -3), (21, -3), (16, 14)], tone, closed=True, mask=True)

    def pencil(self, x, y, size, tone="ink"):
        with self.at(x, y, size / 40, angle=-45):
            self.stroke([(-22, 0), (-13, -5), (20, -5), (20, 5), (-13, 5)], tone, closed=True, mask=True, loose=0.7)
            self.line(-13, -5, -13, 5, tone)
            self.line(14, -5, 14, 5, tone)

    def key(self, x, y, size, tone="ink"):
        with self._prop(x, y, size):
            self.ellipse(-11, 0, 9, 9, tone)
            self.ellipse(-11, 0, 2.4, 2.4, tone)
            self.stroke([(-2, 0), (20, 0), (20, 8)], tone)
            self.line(12, 0, 12, 6, tone)

    def cup(self, x, y, size, tone="ink"):
        with self._prop(x, y, size):
            self.curve([(11, -6), (20, -5), (19, 6), (9, 9)], tone)
            self.curve([(-14, -9), (-12, 8), (-8, 16), (5, 16), (10, 8), (12, -9)], tone, mask=True)
            self.ellipse(-1, -9, 13, 4.5, tone, mask=True)

    def laptop(self, x, y, size, tone="ink"):
        with self._prop(x, y, size):
            self.soft_box(-15, -14, 30, 22, 3, tone, mask=True)
            self.stroke([(-15, 9), (15, 9), (21, 15), (-21, 15)], tone, closed=True, mask=True)

    def tape(self, x, y, size, tone="ink"):
        with self.at(x, y, size / 40, angle=-8):
            self.rect(-20, -6, 40, 12, tone, mask=True)
            for left in (-11, -1, 9):
                self.line(left, 5, left + 5, -5, "soft")

    def person(self, x, y, pose="stand", look=0, scale=1.0, facing="right"):
        mirror = -1 if facing == "left" else 1
        with self._framed(placement(x, y, scale * mirror, scale)):
            getattr(self, f"_person_{pose}")(look)

    def _person_stand(self, look):
        self.curve([(-7, -62), (-8, -32), (-8, -5), (-11, -1), (-18, 0)])
        self.curve([(7, -62), (9, -32), (9, -5), (12, -1), (19, 0)])
        self._torso(0, -59)
        self.curve([(-17, -106), (-24, -93), (-27, -78), (-24, -63)])
        self.curve([(17, -106), (24, -96), (31, -86), (25, -78), (15, -73)])
        self._head(1, -135, look, "front")

    def _person_point(self, look):
        self.curve([(-7, -62), (-10, -32), (-11, -5), (-9, -1), (-2, 0)])
        self.curve([(7, -62), (9, -32), (11, -5), (14, -1), (21, 0)])
        self._torso(0, -59)
        self.curve([(-17, -106), (-24, -93), (-27, -78), (-23, -63)])
        self.curve([(17, -107), (27, -103), (36, -108), (42, -118), (47, -131)])
        with self.at(47, -131, angle=28):
            self.stroke([(-2.5, 4), (-2.5, -12), (2.5, -12), (2.5, 4)], closed=True, mask=True, loose=0.4)
        self._head(2, -135, look, "front")

    def _person_sit_front(self, look):
        self._torso(0, 0)
        self.curve([(-17, -47), (-24, -36), (-28, -24), (-20, -16), (-5, -15)])
        self.curve([(17, -47), (24, -36), (28, -24), (21, -17), (8, -19)])
        self._head(1, -76, look, "front")

    def _person_sit_back(self, look):
        self.curve([(-17, -47), (-24, -38), (-29, -27), (-23, -20)])
        self.curve([(17, -47), (24, -38), (29, -27), (23, -20)])
        self._torso(0, 0, collar=False)
        self._chair_back()
        self._head(0, -76, look, "back")

    def _chair_back(self):
        for side in (-1, 1):
            self.line(side * 15, 4, side * 18, 38)
            self.line(side * 15, -12, side * 15, -2)
        self.soft_box(-20, -3, 40, 8, 4, mask=True)
        self.soft_box(-20, -35, 40, 23, 8, mask=True)

    def _person_sit_side(self, look):
        self.line(-15, 3, -18, 43)
        self.line(15, 3, 17, 43)
        self.curve([(-15, 3), (-20, -16), (-23, -40)])
        self.line(-18, 3, 19, 3)
        self.curve([(-2, -7), (20, -9), (31, -6), (34, 6), (33, 36), (36, 42), (45, 43)])
        self.curve(
            [(2, -59), (10, -54), (13, -40), (11, -14), (8, -2), (-9, -1), (-13, -12), (-12, -38), (-7, -54)],
            closed=True,
            mask=True,
        )
        self.curve([(-1, -46), (0, -33), (7, -24), (18, -24), (32, -28)])
        self._head(5, -76, look, "side")

    def _torso(self, x, foot, collar=True):
        shape = [
            (0, -59), (8, -58), (15, -53), (18, -43), (16, -25), (15, -6), (9, -1),
            (-9, -1), (-15, -6), (-16, -25), (-18, -43), (-15, -53), (-8, -58),
        ]
        self.curve([(x + px, foot + py) for px, py in shape], closed=True, mask=True)
        if collar:
            self.curve([(x - 7, foot - 57), (x, foot - 51), (x + 7, foot - 57)], "soft", loose=0.6)

    def _head(self, x, y, look, view):
        style = HAIR[look % len(HAIR)][view]

        with self.at(x, y):
            for points in style.get("behind", ()):
                self.curve(points, closed=True, mask=True)
            if "face" in style:
                self.curve(style["face"], closed=True, mask=True, loose=0.7)
            else:
                self.ellipse(0, 0, 13, 13, mask=True)
            for points in style.get("over", ()):
                self.curve(points, closed=True, mask=True, loose=0.7)
            for points in style.get("strands", ()):
                self.curve(points, "soft", loose=0.6)


def curls(start, stop, count, hairline):
    sweep = math.radians(stop - start) / count
    ring, puff = 14, 14 * math.sin(sweep / 2) * 1.08
    outline = []

    for index in range(count):
        middle = math.radians(start) + sweep * (index + 0.5)
        cx, cy = ring * math.cos(middle), ring * math.sin(middle)
        outline += [
            (cx + puff * math.cos(middle + lean), cy + puff * math.sin(middle + lean))
            for lean in (-1.45, -0.75, 0, 0.75, 1.45)
        ]

    return outline + hairline


HAIR = (
    {
        "front": {
            "over": [[(-13.5, 0), (-14, -8), (-7, -15), (4, -16), (12, -11), (14, -1), (10, -6), (0, -7), (-9, -5)]],
            "strands": [[(-9, -7), (-5, -13)], [(-3, -8), (1, -14)], [(3, -8), (7, -13)]],
        },
        "back": {
            "over": [[(-13.5, 4), (-14, -7), (-7, -15), (4, -16), (12, -11), (14, 3), (8, 8), (0, 9), (-8, 8)]],
            "strands": [[(-9, 5), (-6, -9)], [(-3, 7), (-1, -11)], [(3, 7), (4, -10)], [(9, 4), (9, -6)]],
        },
        "side": {
            "over": [[(11, -8), (6, -15), (-5, -16), (-13, -9), (-14, 3), (-9, 9), (-4, 4), (-2, -4), (5, -7)]],
            "strands": [[(-10, 4), (-9, -8)], [(-5, 0), (-3, -12)], [(1, -7), (4, -13)]],
        },
    },
    {
        "front": {
            "behind": [[(-15, 12), (-18, 1), (-15, -12), (-4, -18), (8, -17), (17, -8), (18, 3), (15, 12), (0, 10)]],
            "face": [(-12.5, 1), (-11, -4), (-3, -5), (5, -10), (11, -4), (12.5, 2), (8, 11), (0, 14), (-8, 11)],
            "strands": [[(-13, -4), (-8, -11), (2, -13)], [(9, -12), (14, -6)]],
        },
        "back": {
            "over": [[(-16, 13), (-18, 1), (-15, -12), (-4, -18), (8, -17), (17, -8), (18, 3), (16, 13), (0, 15)]],
            "strands": [[(-10, 11), (-10, -6)], [(-3, 12), (-2, -12)], [(4, 12), (4, -11)], [(11, 11), (10, -5)]],
        },
        "side": {
            "over": [[(11, -9), (4, -17), (-8, -16), (-17, -6), (-18, 5), (-14, 14), (-3, 12), (-1, 1), (4, -6)]],
            "strands": [[(-12, 10), (-11, -5)], [(-6, 10), (-5, -10)]],
        },
    },
    {
        "front": {"over": [curls(170, 370, 6, [(9, -5), (0, -7), (-9, -5)])]},
        "back": {
            "over": [curls(125, 415, 8, [(0, 11)])],
            "strands": [[(-8, 0), (-5, -5), (-1, -1)], [(2, -8), (6, -10), (8, -5)], [(0, 7), (4, 3), (8, 6)]],
        },
        "side": {"over": [curls(125, 325, 6, [(5, -8), (-2, -5), (-4, 4)])]},
    },
    {
        "front": {
            "behind": [[(-7, -20), (-3, -27), (5, -27), (9, -20), (4, -14), (-3, -14)]],
            "over": [[(-13.5, 1), (-14, -8), (-6, -15), (6, -15), (14, -8), (13.5, 1), (9, -5), (1, -7), (-8, -5)]],
            "strands": [[(-9, -7), (-2, -13)], [(9, -7), (4, -13)]],
        },
        "back": {
            "behind": [[(-7, -20), (-4, -27), (4, -27), (7, -20), (4, -14), (-4, -14)]],
            "over": [[(-13.5, 4), (-14, -8), (-6, -15), (6, -15), (14, -8), (13.5, 4), (7, 9), (-7, 9)]],
            "strands": [[(-9, 5), (-8, -5), (-2, -13)], [(0, 7), (0, -12)], [(9, 5), (8, -5), (2, -13)]],
        },
        "side": {
            "behind": [[(-13, -18), (-20, -19), (-23, -12), (-19, -6), (-12, -7)]],
            "over": [[(11, -8), (6, -15), (-5, -16), (-13, -9), (-14, 2), (-9, 8), (-4, 3), (-1, -4), (5, -7)]],
            "strands": [[(-8, 4), (-10, -7)], [(4, -9), (-7, -11)]],
        },
    },
    {
        "front": {
            "behind": [[(-15, 28), (-18, 10), (-17, -8), (-6, -18), (7, -18), (17, -8), (18, 10), (16, 28), (8, 27), (0, 13), (-8, 27)]],
            "face": [(-12.5, 2), (-10, -5), (0, -12), (10, -5), (12.5, 2), (8, 11), (0, 14), (-8, 11)],
            "strands": [[(-14, 20), (-15, 2), (-12, -9)], [(14, 20), (15, 2), (12, -9)]],
        },
        "back": {
            "over": [[(-15, 27), (-18, 10), (-17, -8), (-6, -18), (7, -18), (17, -8), (18, 10), (15, 27), (0, 30)]],
            "strands": [[(-10, 24), (-11, -4)], [(-3, 26), (-3, -11)], [(4, 26), (4, -10)], [(11, 23), (11, -3)]],
        },
        "side": {
            "over": [[(11, -9), (4, -17), (-8, -16), (-17, -5), (-19, 12), (-19, 28), (-9, 26), (-6, 10), (-3, 0), (4, -7)]],
            "strands": [[(-15, 22), (-13, -4)], [(-10, 18), (-7, -9)]],
        },
    },
    {
        "front": {
            "over": [[(-13, 0), (-15, -9), (-10, -16), (0, -19), (9, -23), (17, -18), (15, -8), (13, 0), (9, -7), (0, -6), (-8, -8)]],
            "strands": [[(-7, -10), (1, -14), (10, -18)], [(1, -9), (8, -12), (13, -14)]],
        },
        "back": {
            "over": [[(-13, 3), (-15, -9), (-9, -16), (0, -19), (9, -21), (15, -15), (14, -5), (13, 3), (6, 8), (-6, 8)]],
            "strands": [[(-8, 4), (-6, -8), (2, -15)], [(1, 5), (2, -6), (9, -15)]],
        },
        "side": {
            "over": [[(14, -11), (15, -19), (5, -20), (-6, -17), (-14, -9), (-14, 2), (-9, 8), (-4, 3), (-2, -4), (6, -7)]],
            "strands": [[(-8, 2), (-7, -8), (3, -14)], [(2, -8), (10, -14)]],
        },
    },
)


def demo_svg(seed):
    s = Sketch(300, 200, seed)
    s.person(60, 180, "point", 2)
    s.wireframe(140, 20, 100, 160, focal=3)
    s.words(20, 20, "Goals & more")

    return s.svg()


def demo():
    assert demo_svg(7) == demo_svg(7)
    assert demo_svg(7) != demo_svg(8)
    assert 'style="' not in demo_svg(7)
    assert "Goals &amp; more" in demo_svg(7)


if __name__ == "__main__":
    demo()
    print("sketch: all checks passed")
