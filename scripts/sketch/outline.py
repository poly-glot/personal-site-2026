import html
import json
import re
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
SOURCE = HERE / "outline.swift"
FONT = "/System/Library/Fonts/Supplemental/Bradley Hand Bold.ttf"

WORDS = re.compile(
    r'<text class="(sk-words[^"]*)" font-size="([^"]+)" text-anchor="(start|middle|end)"'
    r' transform="([^"]+)">([^<]*)</text>'
)
WORDS_RULE = re.compile(r"\.sk-words(-soft)?\s*\{\s*fill: ([^;}]+);[^}]*\}")
SHIFT = {"start": 0, "middle": 0.5, "end": 1}


def glyph_outlines(requests):
    run = subprocess.run(
        ["swift", str(SOURCE), FONT], input=json.dumps(requests), capture_output=True, text=True
    )

    if run.returncode != 0:
        raise RuntimeError(run.stderr.strip() or f"outline exited with {run.returncode}")

    return json.loads(run.stdout)


def as_path(match, outline):
    names, _, anchor, transform, _ = match.groups()
    shift = outline["advance"] * SHIFT[anchor]

    if shift:
        transform = shifted(transform, shift)

    return f'<path class="{names}" transform="{transform}" d="{outline["d"]}"/>'


def shifted(transform, distance):
    a, b, c, d, e, f = map(float, transform.removeprefix("matrix(").removesuffix(")").split())
    return f"matrix({a:.3f} {b:.3f} {c:.3f} {d:.3f} {e - a * distance:.3f} {f - b * distance:.3f})"


def words_rule(rule):
    soft, colour = rule.groups()
    paint = f"fill: {colour}; stroke: {colour};"

    if soft:
        return f".sk-words-soft {{ {paint} }}"

    return f".sk-words {{ {paint} stroke-linejoin: round; stroke-width: 0.5; }}"


def outline_words(svg: str) -> str:
    matches = list(WORDS.finditer(svg))
    requests = [
        {"text": " ".join(html.unescape(match[5]).split()), "size": float(match[2])} for match in matches
    ]
    outlines = iter(glyph_outlines(requests) if requests else [])

    result = WORDS.sub(lambda match: as_path(match, next(outlines)), svg)
    result = WORDS_RULE.sub(words_rule, result)

    if "<text" in result:
        raise ValueError("a <text> element was not turned into a path")

    return result


def self_check():
    matrix = "matrix(1.000 0.000 0.000 1.000 28.000 54.000)"
    word = f'<text class="{{}}" font-size="32" text-anchor="{{}}" transform="{matrix}">{{}}</text>'
    style = '<style>.sk-words { fill: red; font-family: "Bradley Hand", cursive; font-weight: 700; }'
    style += ".sk-words-soft { fill: blue; }</style>"
    stroked = (
        "<style>.sk-words { fill: red; stroke: red; stroke-linejoin: round; stroke-width: 0.5; }"
        ".sk-words-soft { fill: blue; stroke: blue; }</style>"
    )
    sample = (
        style
        + word.format("sk-words", "start", "Goals")
        + word.format("sk-words sk-words-soft", "start", "R&amp;D")
    )
    result = outline_words(sample)

    assert result.count("<path ") == 2
    assert "<text" not in result
    assert "font-family" not in result and "font-weight" not in result
    assert result.startswith(stroked)
    assert 'class="sk-words"' in result and 'class="sk-words sk-words-soft"' in result
    assert result.count(f'transform="{matrix}"') == 2
    assert outline_words(style) == stroked

    short, long = glyph_outlines([{"text": "Goals", "size": 32}, {"text": "Enquiries today", "size": 32}])
    assert long["advance"] > short["advance"] > 0 and short["d"].startswith("M")

    half = shifted(matrix, short["advance"] / 2)
    whole = shifted(matrix, short["advance"])
    assert f'transform="{half}"' in outline_words(word.format("sk-words", "middle", "Goals"))
    assert f'transform="{whole}"' in outline_words(word.format("sk-words", "end", "Goals"))
    assert shifted("matrix(0 1 -1 0 10 10)", 4) == "matrix(0.000 1.000 -1.000 0.000 10.000 6.000)"

    try:
        glyph_outlines([{"text": "\U0001F600", "size": 32}])
    except RuntimeError as error:
        assert "U+1F600" in str(error)
    else:
        raise AssertionError("a missing glyph was accepted")

    print("outline self-check passed")


if __name__ == "__main__":
    self_check()
