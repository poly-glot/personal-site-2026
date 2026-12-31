from sketch import Sketch

WIDTH, HEIGHT = 280, 331
GROUND = 327
AUTHOR = 5


def floor(s):
    s.line(6, GROUND, WIDTH - 6, GROUND, "soft")


def board_leg(s, x, top):
    s.line(x, top, x, GROUND - 3)
    s.line(x - 10, GROUND - 2, x + 10, GROUND - 2)


def goals_picture(goals):
    s = Sketch(WIDTH, HEIGHT, seed=11)
    floor(s)
    board_leg(s, 22, 224)
    board_leg(s, 262, 224)
    s.whiteboard(8, 8, 264, 214)

    s.words(28, 54, "Goals", 32)
    s.target(132, 43, 28)

    for digit, lines in enumerate(goals, 1):
        baseline = 60 + digit * 34
        s.number(28, baseline, digit, 17)
        for index, text in enumerate(lines):
            s.words(50, baseline + index * 25, text, 23)

    s.person(235, GROUND - 2, "point", AUTHOR, 1.1, "left")
    return s.svg()


def fine_box(s, x, y, w, h):
    s.stroke([(x, y), (x + w, y), (x + w, y + h), (x, y + h)], closed=True, loose=0.45)


def site_map(s, x, y):
    fine_box(s, x - 10, y, 20, 13)
    s.stroke([(x, y + 13), (x, y + 24)], "soft", loose=0.4)
    s.stroke([(x - 30, y + 34), (x - 30, y + 24), (x + 30, y + 24), (x + 30, y + 34)], "soft", loose=0.4)

    for offset in (-30, -10, 10, 30):
        s.stroke([(x + offset, y + 24), (x + offset, y + 34)], "soft", loose=0.4)
        fine_box(s, x + offset - 6, y + 34, 12, 13)


def team_picture():
    s = Sketch(WIDTH, HEIGHT, seed=23)
    floor(s)

    with s.at(0, 0, 1.2):
        for look, x in ((1, 48), (2, 117), (0, 186)):
            s.person(x, 115, "sit_front", look)

        s.table(5, 104, 223, 166)

        with s.at(117, 156, angle=-2, squash=0.85):
            s.sheet(-40, -31, 80, 62)
            site_map(s, 0, -23)

        s.cup(68, 121, 18)
        s.sticky(137, 108, 15, -6)
        s.sticky(160, 110, 15, 7)

        for look, x in ((3, 49), (4, 185)):
            s.person(x, 229, "sit_back", look)

    return s.svg()


def pages_picture():
    s = Sketch(WIDTH, HEIGHT, seed=31)
    floor(s)

    with s.at(66, 76, angle=-2):
        s.wireframe(-54, -66, 108, 126, ("header", "picture", "text", "footer"))
        s.tape(0, -66, 30)

    with s.at(202, 150, angle=1):
        s.wireframe(-70, -134, 140, 262)
        s.tape(0, -134, 34)

    s.person(82, GROUND - 2, "point", AUTHOR, 1.1)
    return s.svg()


def arrow_picture():
    s = Sketch(44, 44, seed=5)
    s.arrow(7, 22, 37, 22)
    return s.svg()
