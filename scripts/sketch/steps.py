from sketch import Sketch

WIDTH, HEIGHT = 264, 146
GROUND = 141
PERSON = 0.82
GOAL_ROWS = {
    3: ((65, 112), (87, 86), (109, 126)),
    4: ((60, 112), (78, 86), (96, 126), (114, 100)),
}


def floor(s, left, right):
    s.line(left, GROUND, right, GROUND, "soft")


def goals(s, count=3):
    floor(s, 2, 64)
    s.whiteboard(70, 5, 190, 122)
    s.words(90, 40, "Goals", 30)
    s.target(186, 31, 28)

    for digit, (level, length) in enumerate(GOAL_ROWS[count], 1):
        s.number(91, level, digit, 13)
        s.squiggle(112, level - 5, length, "ink")

    s.person(28, GROUND, "point", 1, PERSON)


def side_laptop(s, x, y):
    s.stroke([(x, y - 5), (x + 24, y - 5), (x + 24, y - 1), (x, y - 1)], closed=True, mask=True, loose=0.4)
    s.stroke([(x + 21, y - 5), (x + 30, y - 29), (x + 34, y - 28), (x + 25, y - 4)], closed=True, mask=True, loose=0.4)


def desk(s, left, right, top):
    s.stroke([(left, top), (right, top)])
    s.line(left + 6, top + 2, left + 5, GROUND)
    s.line(right - 6, top + 2, right - 5, GROUND)


def audience(s):
    floor(s, 2, 262)
    s.person(30, GROUND, "stand", 0, PERSON)
    s.sheet(28, 58, 27, 33, 7)
    for level in (68, 75, 82):
        s.squiggle(33, level, 16)

    s.person(92, GROUND, "stand", 4, PERSON)
    s.person(160, GROUND - 43 * PERSON, "sit_side", 2, PERSON)
    desk(s, 184, 256, 86)
    side_laptop(s, 194, 86)


def map_box(s, x, y, w, h):
    s.rect(x, y, w, h)
    s.squiggle(x + 8, y + h / 2, w - 16)


def content_architecture(s):
    lefts = [4, 72, 140, 208]
    centres = [left + 26 for left in lefts]

    map_box(s, 98, 4, 68, 27)
    s.line(132, 32, 132, 43)
    s.line(centres[0], 43, centres[-1], 43)
    for left, centre in zip(lefts, centres):
        s.line(centre, 43, centre, 54)
        map_box(s, left, 55, 52, 26)

    s.line(12, 82, 12, 129)
    for level in (102, 128):
        s.line(12, level, 23, level)
        s.rect(24, level - 8, 38, 16)


def gripping_hands(s, left, right, y):
    for edge in (left, right):
        s.curve([(edge - 4, y - 3), (edge + 1, y - 4), (edge + 4, y), (edge + 1, y + 4), (edge - 4, y + 3)], closed=True, mask=True, loose=0.4)


def held_card(s, x, prop, size):
    with s.at(x, GROUND - 70, angle=-3):
        s.sheet(-20, -17, 40, 35)
        prop(0, -2, size)
        gripping_hands(s, -20, 20, 9)


def roles(s):
    floor(s, 2, 262)
    s.person(28, GROUND, "stand", 3, PERSON)

    for x, look, prop, size in [(97, 0, s.pencil, 24), (166, 4, s.tick, 24), (235, 5, s.key, 25)]:
        s.person(x, GROUND, "stand", look, PERSON)
        held_card(s, x + 1, prop, size)


def paper(s, x, y, w, h, lines):
    s.sheet(x, y, w, h)
    for index in range(lines):
        s.squiggle(x + 10, y + 16 + index * 13, w - (20 if index < lines - 1 else 34))


def workflow(s):
    paper(s, 4, 28, 66, 90, 5)
    s.arrow(80, 73, 107, 73)

    for level in (26, 61, 96):
        s.rect(120, level, 24, 24)
        s.tick(134, level + 10, 25)

    s.arrow(157, 73, 184, 73)
    paper(s, 194, 28, 66, 90, 2)
    s.tick(228, 84, 48)


def thumbnail(s, x, y, w, h, angle):
    with s.at(x, y, angle=angle):
        s.rect(0, 0, w, h, mask=True)
        s.ellipse(w * 0.72, h * 0.28, 5, 5, "soft")
        s.stroke([(4, h - 6), (w * 0.34, h * 0.42), (w * 0.56, h * 0.74), (w * 0.7, h * 0.56), (w - 4, h - 6)], "soft", loose=0.6)


def assets(s):
    s.stroke([(5, 138), (5, 38), (54, 38), (66, 52), (164, 52), (164, 78)], mask=True)
    s.sheet(110, 18, 46, 70, 9)
    for level in (32, 42, 52):
        s.squiggle(121, level, 28)
    thumbnail(s, 18, 30, 58, 52, -7)
    thumbnail(s, 68, 26, 58, 52, 4)
    s.stroke([(5, 138), (24, 74), (188, 74), (166, 138)], closed=True, mask=True)
    with s.at(210, 72, angle=6):
        paper(s, 0, 0, 48, 64, 4)


def components(s):
    s.rect(4, 5, 86, 136, mask=True)
    for name, top, height in [("header", 13, 18), ("picture", 38, 42), ("text", 86, 20), ("button", 114, 18)]:
        s.part(name, 13, top, 68, height)

    for name, left, top, height, angle in [("header", 108, 24, 18, -4), ("text", 116, 70, 20, 3), ("button", 112, 116, 18, -3)]:
        with s.at(left, top, angle=angle):
            s.part(name, 0, 0, 68, height)

    floor(s, 200, 258)
    s.person(227, GROUND, "stand", 2, PERSON)
    with s.at(194, 52, angle=-4):
        s.sheet(0, 0, 68, 42)
        s.part("picture", 0, 0, 68, 42)
        gripping_hands(s, 0, 68, 24)


def small_page(s, x, y):
    s.sheet(x, y, 38, 38)
    s.line(x + 6, y + 9, x + 32, y + 9, "soft")
    s.squiggle(x + 6, y + 19, 26)
    s.squiggle(x + 6, y + 28, 17)


def form(s, x, y, w, h):
    s.soft_box(x, y, w, h, 6, mask=True)
    for index in range(3):
        s.rect(x + 10, y + 12 + index * 23, w - 20, 14, "soft")
        s.squiggle(x + 15, y + 19 + index * 23, w - 44 + index * 5)
    s.soft_box(x + 10, y + h - 25, 32, 15, 6)


def editing(s):
    floor(s, 2, 66)
    s.person(27, GROUND - 43 * PERSON, "sit_side", 3, PERSON)
    form(s, 66, 14, 82, 108)
    with s.at(53, 83, angle=-24):
        s.stroke([(-3, -2.5), (17, -2.5), (23, 0), (17, 2.5), (-3, 2.5)], closed=True, mask=True, loose=0.4)
    s.line(150, 69, 178, 69)
    s.line(178, 22, 178, 119)

    for top in (3, 50, 100):
        s.arrow(178, top + 19, 208, top + 19)
        small_page(s, 218, top)


def editorial_control(s):
    s.rect(4, 5, 178, 136, mask=True)
    s.part("header", 14, 13, 158, 16)
    s.squiggle(16, 45, 146, "ink")
    s.squiggle(16, 57, 116)
    s.part("picture", 14, 69, 158, 62)
    s.padlock(93, 101, 48)

    floor(s, 196, 262)
    s.person(226, GROUND, "point", 5, PERSON, facing="left")
    s.pencil(183, 29, 38)


STEPS = (
    ("Goals", goals, 41),
    ("Audience", audience, 42),
    ("Content architecture", content_architecture, 43),
    ("Roles", roles, 44),
    ("Workflow", workflow, 45),
    ("Assets", assets, 46),
    ("Components", components, 47),
    ("Editing", editing, 48),
    ("Editorial control", editorial_control, 49),
)
