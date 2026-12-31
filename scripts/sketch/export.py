import subprocess
import sys
from pathlib import Path

sys.dont_write_bytecode = True

import moments
import steps
from outline import outline_words

ROOT = Path(__file__).resolve().parents[2]
WORK = ROOT / "static" / "img" / "work"
GOALS = {
    "academy": (("Enquiries",), ("Interest in joining",), ("Interest in a", "certificate")),
    "airport-drupal": (("Calls",), ("Parking",), ("Alerts",), ("Assistance",)),
    "amazing-landing": (("Entries",), ("Visits",), ("Subscribers",)),
    "bhx-travel": (("Quotes",), ("Calls",), ("Updates",)),
    "boxes": (("Orders",), ("Accounts",), ("Enquiries",)),
    "halveron": (("Enquiries",), ("Bookings",), ("Members",), ("Applicants",)),
    "legal": (("Calls",), ("Enquiries",), ("Emails",), ("Subscribers",)),
    "parley": (("Enquiries",), ("Calls",), ("Referrals",), ("Subscribers",)),
    "wealth": (("Enquiries",), ("Downloads",), ("Press",)),
}
EXPORTED_STEPS = {"step-goals", "step-audience", "step-roles", "step-assets"}


def step_pictures(goal_count):
    for name, draw, seed in steps.STEPS:
        file_name = f"step-{name.lower().replace(' ', '-')}"

        if file_name in EXPORTED_STEPS:
            sketch = steps.Sketch(steps.WIDTH, steps.HEIGHT, seed)
            if draw is steps.goals:
                draw(sketch, goal_count)
            else:
                draw(sketch)
            yield file_name, sketch.svg()


def main():
    shared = {
        "moment-team": moments.team_picture(),
        "moment-pages": moments.pages_picture(),
        "moment-arrow": moments.arrow_picture(),
    }

    for study, goals in GOALS.items():
        output = WORK / study / "sketch"
        pictures = {
            "moment-goals": moments.goals_picture(goals),
            **shared,
            **dict(step_pictures(len(goals))),
        }

        output.mkdir(parents=True, exist_ok=True)
        for name, svg in pictures.items():
            (output / f"{name}.svg").write_text(f"{outline_words(svg)}\n", encoding="utf-8")

        subprocess.run(["deno", "fmt", str(output)], cwd=ROOT, check=True)


if __name__ == "__main__":
    main()
