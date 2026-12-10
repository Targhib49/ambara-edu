"""
Checks that an ORDER_LINES question has exactly one right order.

    echo '{"lines": [...], "distractors": [...], "stdin": ""}' | python3 scripts/content/orders.py

Runs every distinct order of the lines (up to 8 lines) and reports the ones
that run without error and print the same as the right order, and every way a
distractor line slipped in anywhere still prints the same. Prints JSON:
{"target": "...", "error": null | "...", "alternatives": [[...]], "distractorFits": [[...]]}
"""

import contextlib
import io
import itertools
import json
import signal
import sys


class Timeout(Exception):
    pass


def on_alarm(signum, frame):
    raise Timeout()


signal.signal(signal.SIGALRM, on_alarm)


def run(lines, stdin):
    source = "\n".join(lines) + "\n"
    try:
        code = compile(source, "<main>", "exec")
    except SyntaxError:
        return None
    out = io.StringIO()
    old_stdin = sys.stdin
    sys.stdin = io.StringIO(stdin)
    signal.setitimer(signal.ITIMER_REAL, 0.5)
    try:
        with contextlib.redirect_stdout(out):
            exec(code, {"__name__": "__main__"})
        return out.getvalue()
    except BaseException:
        return None
    finally:
        signal.setitimer(signal.ITIMER_REAL, 0)
        sys.stdin = old_stdin


def norm(text):
    return "\n".join(line.rstrip() for line in text.replace("\r\n", "\n").split("\n")).rstrip("\n")


def main():
    spec = json.load(sys.stdin)
    lines, distractors, stdin = spec["lines"], spec.get("distractors", []), spec.get("stdin", "")
    target = run(lines, stdin)
    if target is None:
        print(json.dumps({"target": None, "error": "the right order does not run", "alternatives": [], "distractorFits": []}))
        return
    goal = norm(target)
    alternatives = []
    if len(lines) <= 8:
        seen = {tuple(lines)}
        for perm in itertools.permutations(lines):
            if perm in seen:
                continue
            seen.add(perm)
            out = run(list(perm), stdin)
            if out is not None and norm(out) == goal:
                alternatives.append(list(perm))
                if len(alternatives) >= 3:
                    break
    fits = []
    for d in distractors:
        for i in range(len(lines) + 1):
            for drop in [None] + list(range(len(lines))):
                # the distractor added, or swapped in for one line
                program = lines[:i] + [d] + lines[i:]
                if drop is not None:
                    program = [l for j, l in enumerate(program) if j != (drop if drop < i else drop + 1)]
                out = run(program, stdin)
                if out is not None and norm(out) == goal:
                    fits.append(program)
                    break
    print(json.dumps({"target": target, "error": None, "alternatives": alternatives, "distractorFits": fits[:3]}))


main()
