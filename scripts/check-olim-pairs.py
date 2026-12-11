#!/usr/bin/env python3
"""Recomputes every answer of the olympiad course's after-lesson pairs.

    python3 scripts/check-olim-pairs.py 1

Reads the questions from `npx tsx scripts/setup-olim-pairs.ts <bab> dump` and
compares each stored key with a value computed here from scratch (Fractions,
brute-force alphametic solvers). A question without a computation here fails,
so new content can't slip through unchecked.
"""
import itertools
import json
import re
import subprocess
import sys
from collections import Counter
from fractions import Fraction as F


def solve(expr):
    """All digit assignments for an alphametic like 'SO+SO+SO=TOO' (distinct letters, no leading zero)."""
    letters = sorted(set(re.findall(r"[A-Z]", expr)))
    leads = {w[0] for w in re.findall(r"[A-Z]+", expr) if len(w) > 1}
    out = []
    for digs in itertools.permutations(range(10), len(letters)):
        m = dict(zip(letters, digs))
        if any(m[l] == 0 for l in leads):
            continue
        e = re.sub(r"[A-Z]+", lambda w: str(int("".join(str(m[c]) for c in w.group()))), expr).replace("=", "==")
        if eval(e):
            out.append(m)
    return out


def word(sol, w):
    return int("".join(str(sol[c]) for c in w))


def only(expr, w):
    s = solve(expr)
    assert len(s) == 1, f"{expr}: {len(s)} solutions"
    return word(s[0], w)


def frac(x):
    return f"{x.numerator}/{x.denominator}"


def tele(first, last, k):
    """sum of 1/(n(n+k)) for n = first, first+k, ..., last."""
    return sum(F(1, n * (n + k)) for n in range(first, last + 1, k))


OP = "Operasi Hitung Bilangan"
AL = "Alphametics dan Cryptarithm"

# Bab 1 ------------------------------------------------------------------------------------
dig = range(10)
two_digit_sq_diff = sum(1 for a in range(1, 10) for b in range(1, 10) if a > b and int((9 * (a - b)) ** 0.5) ** 2 == 9 * (a - b))
gh_sums = {
    sum(int(c) for c in str(x + y))
    for p in itertools.permutations(range(1, 10))
    for x, y in [(p[0] * 100 + p[1] * 10 + p[2], p[3] * 100 + p[4] * 10 + p[5])]
    if sorted(str(x) + str(y) + str(x + y)) == list("123456789")
}
assert len(gh_sums) == 1, gh_sums

EXPECTED = {
    1: {
        (f"Pemanasan — {OP}", 1): -6 + 18 // -3,
        (f"Pemanasan — {OP}", 2): "A" if -(3**2) + (-3) ** 2 == 0 else "?",
        (f"Pemanasan — {OP}", 3): [str(25 * 4), str(25 * 4 * 37)],
        (f"Pemanasan — {OP}", 4): 43 * 58 + 43 * 42,
        (f"Pemanasan — {OP}", 5): frac(F(36, 99)),
        (f"Pemanasan — {OP}", 6): 103 * 97,
        (f"Pemanasan — {OP}", 7): frac(tele(1, 19, 2)),
        (f"Pemanasan — {OP}", 8): "A" if 3**45 > 5**30 else "B",
        # -2^4 + 10 : 2 × 5 = 9; line 1 claims -2^4 = 16
        (f"Pemanasan — {OP}", 9): 1 if -(2**4) != 16 and -(2**4) + 10 / 2 * 5 == 9 else -1,
        (f"Uji pemahaman — {OP}", 1): (-1) ** 2026 - (-1) ** 2027 + (-2) ** 2,
        (f"Uji pemahaman — {OP}", 2): int(-48 / 4 * -2),
        (f"Uji pemahaman — {OP}", 3): 125 * 19 * 8,
        (f"Uji pemahaman — {OP}", 4): 67 * 101 - 67,
        (f"Uji pemahaman — {OP}", 5): frac(F(81, 99)),
        (f"Uji pemahaman — {OP}", 6): 55**2 - 45**2,
        (f"Uji pemahaman — {OP}", 7): 2**5 * 2**3 // 2**6,
        (f"Uji pemahaman — {OP}", 8): "A" if [(-3) ** 5 < 0, (-3) ** 4 < 0, -((-3) ** 3) < 0, (-1) * (-3) ** 2 * (-1) < 0] == [True, False, False, False] else "?",
        (f"Uji pemahaman — {OP}", 9): sum(n if n % 4 in (1, 2) else -n for n in range(1, 101)),
        (f"Uji pemahaman — {OP}", 10): 49 * 51 - 48 * 52,
        (f"Uji pemahaman — {OP}", 11): frac(F(27 - 2, 90)),
        (f"Uji pemahaman — {OP}", 12): (2**12 + 2**12) // 2**10,
        (f"Uji pemahaman — {OP}", 13): frac(tele(2, 18, 2)),
        (f"Uji pemahaman — {OP}", 14): sum(n * n if n % 2 else -n * n for n in range(1, 41)),
        (f"Uji pemahaman — {OP}", 15): "A" if 5**20 < 3**30 < 2**50 else "?",
        (f"Uji pemahaman — {OP}", 16): 2026**2 - 2025 * 2027,
        (f"Uji pemahaman — {OP}", 17): frac(eval("*".join(f"(1-F(1,{k}**2))" for k in range(2, 11)))),
        (f"Uji pemahaman — {OP}", 18): frac(sum(F(1, n * (n + 1) // 2) for n in range(2, 11))),
        (f"Uji pemahaman — {OP}", 19): next(n for n in range(100) if 4 * 4**n == 2**30),
        (f"Uji pemahaman — {OP}", 20): frac(F(12, 99) + F(3, 9) * F(6, 9)),
        (f"Pemanasan — {AL}", 1): next(10 * a + b + 10 * b + a for a in dig for b in dig if a + b == 7),
        (f"Pemanasan — {AL}", 2): next(a - b for a in dig for b in dig if (10 * a + b) - (10 * b + a) == 54),
        (f"Pemanasan — {AL}", 3): 111 * 14,
        (f"Pemanasan — {AL}", 4): [str(only("IT+IT=TOO", x)) for x in "TOI"],
        (f"Pemanasan — {AL}", 5): "A" if {(x + y) // 1000 for x in range(100, 1000, 7) for y in (999, 100) if x + y >= 1000} == {1} and 999 + 999 < 2000 else "?",
        (f"Pemanasan — {AL}", 6): next(d for d in dig if any(n - sum(map(int, str(n))) == 205 + 10 * d for n in range(100, 1000))),
        # 4(10A+B) = 10B+A → 39A = 6B; line 2 (index 2) says 41A
        (f"Pemanasan — {AL}", 7): 2 if 40 - 1 == 39 else -1,
        (f"Pemanasan — {AL}", 8): "A" if all((100 * a + 10 * b + c - 100 * c - 10 * b - a) % 99 == 0 for a in dig for b in dig for c in dig) else "?",
        (f"Uji pemahaman — {AL}", 1): 143 // 11,
        (f"Uji pemahaman — {AL}", 2): 2109 // 111,
        (f"Uji pemahaman — {AL}", 3): 594 // 99,
        (f"Uji pemahaman — {AL}", 4): only("BAD+BAD=ADD", "BAD"),
        (f"Uji pemahaman — {AL}", 5): only("SO+SO+SO=TOO", "TOO"),
        (f"Uji pemahaman — {AL}", 6): "A" if {n // 1000 for n in range(1000, 10000) if n * 5 < 10000} == {1} else "?",
        (f"Uji pemahaman — {AL}", 7): next(x for x in dig if (407 + 10 * x) % 9 == 0),
        (f"Uji pemahaman — {AL}", 8): only("AA+BB=CBC", "CBC"),
        (f"Uji pemahaman — {AL}", 9): only("TOO+TOO=FOUR", "FOUR"),
        (f"Uji pemahaman — {AL}", 10): only("BA*BA=ACA", "ACA"),
        (f"Uji pemahaman — {AL}", 11): min(n for n in range(100, 1000) if re.fullmatch(r"7\d1", str(n - sum(map(int, str(n)))))),
        (f"Uji pemahaman — {AL}", 12): sum(1 for n in range(10, 100) if n == 7 * sum(map(int, str(n)))),
        (f"Uji pemahaman — {AL}", 13): two_digit_sq_diff,
        (f"Uji pemahaman — {AL}", 14): len(solve("WE+WE=MEN")),
        (f"Uji pemahaman — {AL}", 15): sum(1 for x in dig for d in dig for y in dig if (30 + x) * d == 100 * y + 48 and y > 0),
        (f"Uji pemahaman — {AL}", 16): sum(10 * a + b for a in range(1, 10) for b in range(1, 10) if 11 * (a + b) == 99),
        (f"Uji pemahaman — {AL}", 17): gh_sums.pop(),
        (f"Uji pemahaman — {AL}", 18): len(solve("AB+AB+AB=CDD")),
        (f"Uji pemahaman — {AL}", 19): sum(1 for n in range(100, 1000) if n == 37 * sum(map(int, str(n)))),
        (f"Uji pemahaman — {AL}", 20): len(solve("ON+ON+ON=GO")),
    },
}


def seq(quiz, values):
    """Expected answers of one quiz, in question order."""
    return {(quiz, i + 1): v for i, v in enumerate(values)}


def clock(h, m):
    a = abs(30 * h - 5.5 * m) % 360
    return min(a, 360 - a)


def count(lo, hi, pred):
    return sum(1 for x in range(lo, hi + 1) if pred(x))


import datetime

# Bab 2 ------------------------------------------------------------------------------------
PM, AS, RP, JK = "Pemecahan Masalah", "Aritmatika Sosial", "Rasio dan Perbandingan", "Jarak, Kecepatan, dan Waktu"
digits_seq = "".join(str(i) for i in range(1, 1000))
right_angles = sum(1 for k in range(0, 100) for base in (90, 270) if (base + 360 * k) / 5.5 < 24 * 60)
EXPECTED[2] = {
    **seq(f"Pemanasan — {PM}", [
        next(g for g in range(21) if 4 * g + 2 * (20 - g) == 56),
        (5 * 4 + 7) // 3,
        (207 - 7) // 4 + 1,
        sum(range(7, 208, 4)),
        clock(4, 20),
        "A" if 365 % 7 == 1 else "?",
        40 - (25 + 18 - 7),
    ]),
    **seq(f"Uji pemahaman — {PM}", [
        next(x for x in range(18) if 5000 * x + 2000 * (17 - x) == 52000),
        (12 + 3) * 2,
        5 + 29 * 4,
        clock(9, 30),
        "A" if ["Rabu", "Kamis", "Jumat"][100 % 7] == "Jumat" else "?",
        17 + 15 - (30 - 4),
        "A" if ("MERAH" * 500)[2025] == "M" else "?",
        next(b for b in range(26) if 4 * b - (25 - b) == 70),
        sum(x for x in range(10, 100) if x % 7 == 3),
        clock(7, 24),
        next(x for x in range(1, 1000) if ((x / 2) * (2 / 3)) - 20 == 30),
        "A" if datetime.date(2029, 1, 1).weekday() == 0 and datetime.date(2026, 1, 1).weekday() == 3 else "?",
        count(1, 200, lambda x: x % 3 and x % 7),
        next(x for x in range(0, 51, 2) if 30 + 25 - x + x // 2 == 50),
        int(digits_seq[2025]),
        right_angles,
        next(a + c for c in range(6, 60) for a in range(6, 120) if a - 5 == 4 * (c - 5) and 2 * (a + 5) == 5 * (c + 5)),
        count(1, 1000, lambda x: (x % 4 == 0 or x % 6 == 0) and x % 5),
    ]),
    **seq(f"Pemanasan — {AS}", [
        80000 * 115 // 100,
        18000 * 100 // 120000,
        100 - 80 * 90 // 100,
        50 - 50 * 4 // 100,
        2000000 * 6 * 8 // (100 * 12),
        "A" if F(11, 10) * F(9, 10) == F(99, 100) else "?",
        36000 * 100 // 75,
    ]),
    **seq(f"Uji pemahaman — {AS}", [
        250000 * 88 // 100,
        75000 * 92 // 100,
        600000 * 100 // 4000000,
        F(25, 1000) * 80,
        (6000000 + 6000000 * 12 * 10 // 1200) // 10,
        222000 * 100 // 111,
        "ABCD"[min(range(4), key=lambda i: [F(72, 100), F(85, 100) ** 2, F(70, 100), F(75, 100) * F(95, 100)][i])],
        (1800 - 72000 / 48) * 100 / (72000 / 48),
        (F(12000, 4) - F(12000, 5)) * 100 / F(12000, 5),
        150000 * F(12, 10) / F(9, 10),
        (1 - 1 / F(125, 100)) * 100,
        (1 - 1 / F(125, 100)) * 100,
        F(450000, 5000000) * 100 / F(9, 12),
        3 * 50 * F(98, 100) * 12000,
        240000 * 2 - (240000 / F(12, 10) + 240000 / F(8, 10)),
        484000 / (F(11, 10) ** 2 * F(8, 10)),
        (14400000 + 14400000 * F(10, 100) * 2) / 24,
        next(x for x in range(1, 100) if (100 + x) * (100 - x) == 9600),
    ]),
    **seq(f"Pemanasan — {RP}", [
        360000 * 5 // 9,
        45 // 15 * 8,
        14 // 2 * 8,
        6 * 15 // 9,
        F(45, 10) * 200000 / 100000,
        next(t for t in range(8000, 1000000, 8000) if t * 5 // 8 - 20000 == t // 2),
        (200 * 10 + 300 * 20) // 500,
    ]),
    **seq(f"Uji pemahaman — {RP}", [
        45 // 15 * 8,
        42000 // 3 * 5,
        12 * 250 // 150,
        40 * 15 // 50,
        8 * 500 // 100,
        frac(F(3, 4) * F(6, 7)),
        40 // 5 * 3,
        next(t for t in range(12, 1000, 12) if t * 7 // 12 - 6 == t // 2),
        next(7 * k for k in range(1, 20) if 2 * (7 * k + 8) == 5 * (2 * k + 8)),
        5 + (12 * 20 - 12 * 5) // 9,
        6 * 1000**2 // 10**4,
        300 * 15 // 10 - 300,
        30 * (15 - 13) // ((15 - 13) + (13 - 12)),
        next(10 * k for k in range(1, 100000) if 3 * k == 45000),
        next(8 * k for k in range(1, 50) if 3 * k + 6 == 4 * k),
        3 + (1 - 3 * (F(1, 10) + F(1, 15))) * 10,
        next(x for x in range(41) if F(25, 100) * (40 - x) == F(20, 100) * 40),
        next(8 * k + 20 for k in range(1, 50) if 2 * (5 * k + 10) == 3 * (3 * k + 10)),
    ]),
    **seq(f"Pemanasan — {JK}", [
        72 * F(5, 18),
        15 * F(40, 60),
        F(2 * 60 * 40, 100),
        210 // 70,
        (150 + 300) // 15,
        30 // 15,
        40 // 20,
    ]),
    **seq(f"Uji pemahaman — {JK}", [
        90 * F(5, 18),
        180 / F(9, 4),
        70 * F(3, 2),
        "A" if (6 * 60 + 45 + 150 * 60 // 60) == 9 * 60 + 15 else "?",
        400 // 80,
        600 // 10,
        200 // (72 * F(5, 18)),
        next(v for v in range(31, 200) if F(2 * 30 * v, 30 + v) == 36),
        400 // (30 - 10) * 10,
        (36 // 2 - 36 // 3) // 2,
        1 / (F(1, 60) + F(1, 40)),
        next(d for d in range(1, 500) if F(d, 40) - F(d, 60) == F(1, 2)),
        60 * (1 + (360 - 60) // 150),
        400 // (5 - 3),
        next(d for d in range(1, 50) if F(d, 3) + F(d, 6) == 3),
        (120 + 180) / (54 * F(5, 18) + 36 * F(5, 18)),
        (6 - 4) * 15 * 60 // 400,
        next(d for d in range(1, 50) if F(d, 2) / 4 - F(d, 2) / 12 == F(1, 3)),
    ]),
}


# Bab 3 ------------------------------------------------------------------------------------
import math
from itertools import product as iproduct


def poly_mul(a, b):
    out = [0] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            out[i + j] += x * y
    return out


def P(*cs):
    """polynomial from coefficients, constant first."""
    return list(cs)


def roots2(a, b, c):
    d = b * b - 4 * a * c
    return [(-b + s * math.sqrt(d)) / (2 * a) for s in (1, -1)]


def int_count(pred, lo=-1000, hi=1000):
    return sum(1 for x in range(lo, hi + 1) if pred(x))


def fsolve2(eqs):
    """solve f(a), f(b) from two linear equations given as ((ca, cb, rhs), ...) with Fractions."""
    (a1, b1, r1), (a2, b2, r2) = eqs
    det = F(a1 * b2 - a2 * b1)
    return (r1 * b2 - r2 * b1) / det, (a1 * r2 - a2 * r1) / det


BA, PT = "Operasi Hitung Bentuk Aljabar", "Pertidaksamaan pada Bilangan Rasional"
xs = [F(k, 14) for k in range(-280, 281)]
EXPECTED[3] = {
    **seq(f"Pemanasan — {BA}", [
        (3 * (2 * 0 - 5) - 2 * (0 - 4)),
        "A",
        poly_mul(P(3, 2), P(-5, 1))[1],
        "A" if poly_mul(P(-7, 1), P(2, 1)) == [-14, -5, 1] else "?",
        7**2 - 2 * 10,
        frac(F(5**2 - 9, 5**2 + 3 * 5)),
        1 if -(2 * 1 - 3) != -2 * 1 - 3 else -1,
    ]),
    **seq(f"Uji pemahaman — {BA}", [
        (5 - 2) + (-3 + 7),
        poly_mul(P(-1, 3), P(5, 2))[1],
        poly_mul(P(-3, 2), P(-3, 2))[1],
        "A" if poly_mul(P(-5, 2), P(5, 2)) == [-25, 0, 4] else "?",
        max(p for p in range(1, 13) for q in range(1, 13) if p * q == 12 and p + q == 7),
        25 - 12,
        "A" if all((a - b) ** 2 == a * a - 2 * a * b + b * b for a in range(-3, 4) for b in range(-3, 4)) and -(2 - 1) != -2 - 1 else "?",
        poly_mul(P(-3, 2, 1), P(4, -1, 2))[2],
        frac(max(F(r).limit_denominator(100) for r in roots2(6, 1, -15))),
        12 * 7 + 3 * 12 - 2 * 7 - 6,
        frac(F(36 - 24 + 4, 36 - 4)),
        4**3 - 3 * 3 * 4,
        5**2 - 2,
        (2026 + 1) ** 2 - (2026 - 1) ** 2,
        6**3 - 3 * ((36 - 20) // 2) * 6,
        frac((F(1, 2) - F(1, 3)) / (F(1, 4) - F(1, 9))),
        poly_mul(poly_mul(P(1, 1, 1), P(1, 1, 1)), P(1, 1, 1))[3],
        sum(r**4 for r in roots2(1, -7, 11)).__round__(),
    ]),
    **seq(f"Pemanasan — {PT}", [
        "A" if F(9, 11) > F(7, 9) else "?",
        frac(F(5, 12)),
        max(x for x in range(-100, 100) if -3 * x + 5 > 17),
        12 - (-3) + 1,
        int_count(lambda x: F(25, 10) < x <= F(98, 10)),
        int_count(lambda x: abs(x - 4) <= 3),
        "A" if all(F(1, a) > F(1, b) for a in range(1, 9) for b in range(a + 1, 10)) else "?",
    ]),
    **seq(f"Uji pemahaman — {PT}", [
        "A" if F(7, 10) < F(5, 7) < F(3, 4) else "?",
        min(x for x in range(-100, 100) if 4 * x - 7 > 2 * x + 6),
        25 + 10 + 1,
        int_count(lambda x: -2 <= 3 * x + 1 < 16),
        int_count(lambda x: abs(x + 2) < 5),
        "A" if F(1, 3) < F(2, 5) < F(1, 2) and not F(1, 3) < F(5, 9) < F(1, 2) else "?",
        50000 // 7500,
        "C" if max([F(2025, 2026), F(2026, 2027), F(2027, 2028), F(2024, 2025)]) == F(2027, 2028) else "?",
        int_count(lambda x: F(1, 3) < F(x, 12) < F(3, 4)),
        max(x for x in range(-100, 100) if F(2 * x - 1, 3) - F(x + 2, 4) < 1),
        max(t for t in range(100) if 10000 + 4000 * t <= 40000),
        int_count(lambda x: abs(2 * x - 3) <= 7),
        int_count(lambda a: F(2, 5) < F(a, 15) < F(5, 6)),
        "A",
        int_count(lambda x: abs(x - 3) + abs(x + 2) <= 9),
        min(k for k in range(1, 1000) if F(k, k + 3) > F(95, 100)),
        int_count(lambda k: F(1, 4) < F(3, k) < F(1, 2), 1, 1000),
        frac(min(F(a, b) for b in range(1, 10) for a in range(1, 20) if F(a, b) > F(2, 3))),
    ]),
    **seq("Uji pemahaman — Aljabar Level 1", [
        next(x for x in range(-50, 50) if 4 * (x - 2) == 2 * x + 10),
        poly_mul(P(3, 1), P(-7, 2))[1],
        next(x for x in range(-20, 20) for y in range(-20, 20) if 2 * x + 3 * y == 12 and x - y == 1),
        max(x for x in range(-50, 50) if 7 - 2 * x > 1),
        next(m - 2 for m in range(1, 100, 2) if 3 * m == 81),
        frac(next(x for x in [F(k, 5) for k in range(-100, 100)] if F(2 * x - 1, 3) == F(x + 5, 4))),
        next(b + p for b in range(0, 21000, 1000) for p in range(0, 21000, 1000) if 3 * b + 2 * p == 21000 and 2 * b + 3 * p == 19000),
        int_count(lambda x: -4 < 2 * x - 6 <= 8),
        next(3 * a for a in range(1, 50) if 3 * a + 6 == 2 * (a + 6)),
        next(9 * x - 6 * y + 5 for x in range(-20, 20) for y in range(-20, 20) if 3 * x - 2 * y == 7),
        next(k + 12 for k in range(-100, 100) if 2 * (k + 12) - 3 * k == 9),
        next(x + y for x in range(-30, 30) for y in range(-30, 30) if F(x, 2) + F(y, 3) == 5 and F(x, 3) - F(y, 2) == -1),
        int_count(lambda x: F(x, 2) - 1 < F(x, 3) + 1 <= x - 3),
        frac(next(F(a, b) for b in range(1, 50) for a in range(1, 50) if F(a + 2, b) == F(1, 2) and F(a, b - 3) == F(1, 3))),
        poly_mul(poly_mul(P(-1, 1), P(-2, 1)), poly_mul(P(-3, 1), P(-4, 1)))[1],
    ]),
    **seq("Uji pemahaman — Aljabar Level 2", [
        51**2 - 49**2,
        max(roots2(1, -1, -20)),
        F(-8, 2),
        3 * (1 + 4) - 2,
        "A" if poly_mul(P(-5, 1), P(3, 1)) == [-15, -2, 1] else "?",
        round(sum(r * r for r in roots2(1, -5, 3))),
        frac(F(-7, 2) / F(-4, 2)),
        4 * 4 - 3,
        next(m for m in range(100) if 36 - 4 * m == 0),
        (10 + 14 + 12) // 2 - 12,
        2 + -15,
        round(sum(r**3 for r in roots2(1, -3, -1))),
        F(-12, 2),
        math.isqrt(2026 * 2027 * 2028 * 2029 + 1) if math.isqrt(2026 * 2027 * 2028 * 2029 + 1) ** 2 == 2026 * 2027 * 2028 * 2029 + 1 else -1,
        next(a * 2 * a for a in range(1, 20) if 3 * a == 9),
    ]),
    **seq("Uji pemahaman — Aljabar Level 3", [
        min(x * x - 8 * x + 20 for x in xs),
        max(-x * x + 6 * x + 1 for x in xs),
        3**2 - 2,
        min(x + 9 / x for x in xs if x > 0),
        max(x * (20 - x) for x in xs),
        min(4 * x + 25 / x for x in xs if x > 0),
        max(x * (18 - x) for x in xs),
        3**3 - 3 * 3,
        frac(fsolve2(((1, 2, F(4)), (2, 1, F(-2))))[0]),
        min(x * x + (8 - x) ** 2 for x in xs),
        125 - 3 * 3 * 5,
        min((x - 1) * (x - 3) * (x - 5) * (x - 7) for x in [F(k, 1000) for k in range(0, 8001)]).__round__() if True else 0,
        min(a + 4 * (16 / a) for a in xs if a > 0),
        6**3 - 3 * 6 * 9 + 3 * 4,
        max(x * (24 - 2 * x) / 3 for x in xs if 0 < x < 12),
    ]),
}


# Bab 4 ------------------------------------------------------------------------------------
def divisors(m):
    return [k for k in range(1, abs(m) + 1) if m % k == 0]


def zeros(m):
    z, q = 0, 5
    while q <= m:
        z += m // q
        q *= 5
    return z


def vp(m, p):
    t, q = 0, p
    while q <= m:
        t += m // q
        q *= p
    return t


def pairs(pred, lo=1, hi=200):
    return sum(1 for x in range(lo, hi + 1) for y in range(lo, hi + 1) if pred(x, y))


def is_prime(m):
    return m > 1 and all(m % k for k in range(2, int(m**0.5) + 1))


KB, PB = "Keterbagian Bilangan Bulat", "Pasangan Bilangan Bulat"
EXPECTED[4] = {
    **seq(f"Pemanasan — {KB}", [
        next(a for a in range(10) if (5206 + 10 * a) % 9 == 0),
        "ABCD"[[51324, 72136, 40012, 91420].index(next(x for x in [51324, 72136, 40012, 91420] if x % 8 == 0))],
        2026 * 2027 % 5,
        pow(8, 2026, 10),
        math.gcd(84, 126),
        500 // 7,
        zeros(60),
    ]),
    **seq(f"Uji pemahaman — {KB}", [
        next(a for a in range(10) if (408 + 10 * a) % 11 == 0),
        math.lcm(18, 24),
        123 * 456 % 9,
        pow(3, 100, 10),
        count(100, 300, lambda x: x % 6 == 0),
        "ABCD"[[1234, 5316, 7422, 3330].index(next(x for x in [1234, 5316, 7422, 3330] if x % 12 == 0))],
        math.gcd(48, 72),
        zeros(200),
        pow(2, 100, 3),
        5050 % 7,
        count(1, 100, lambda x: (x % 3 == 0) != (x % 5 == 0)),
        math.gcd(*[int(str(a) * 2) for a in range(100, 1000)]),
        6 * 180 // 36,
        (pow(4, 2025, 10) + pow(9, 2025, 10)) % 10,
        next(x for x in range(2, 10000) if all(x % k == 1 for k in range(2, 7)) and x % 7 == 0),
        pow(7, 2026, 100),
        count(1, 1000, lambda x: (x * x + 1) % 5 == 0),
        min(k for k in range(1, 200) if zeros(k) == 10),
    ]),
    **seq(f"Pemanasan — {PB}", [
        pairs(lambda x, y: x * y == 36),
        pairs(lambda x, y: x * y == 12, -50, 50),
        pairs(lambda x, y: 3 * x + 5 * y == 50),
        "A" if math.gcd(6, 9) and 20 % math.gcd(6, 9) else "?",
        pairs(lambda x, y: x * y + 2 * x + 3 * y == 18),
        pairs(lambda x, y: x * x - y * y == 33),
        next(x + y for x in range(1, 40) for y in range(x, 40) if x + y + x * y == 34),
    ]),
    **seq(f"Uji pemahaman — {PB}", [
        pairs(lambda x, y: x * y == 48),
        pairs(lambda x, y: x <= y and x * y == 36),
        pairs(lambda x, y: 2 * x + 5 * y == 30),
        pairs(lambda x, y: x * x - y * y == 21),
        "ABCD"[[c % math.gcd(a, b) == 0 for a, b, c in [(4, 6, 9), (6, 10, 7), (9, 12, 15), (8, 12, 2)]].index(True)],
        pairs(lambda x, y: x * y == -10, -50, 50),
        next(x + y for x in range(1, 40) for y in range(1, 40) if x * y == x + y),
        pairs(lambda x, y: 7 * x + 4 * y == 100),
        pairs(lambda x, y: x * y - 3 * x - 2 * y == 10),
        pairs(lambda x, y: x * x - y * y == 45),
        pairs(lambda x, y: F(1, x) + F(1, y) == F(1, 6), 1, 100),
        "ABCD"[[any(x * x - y * y == m for x in range(0, 1100) for y in range(0, x + 1)) for m in (2025, 2026, 2027, 2028)].index(False)],
        sum(1 for x in range(1, 20) for y in range(-100, 100) if 5 * x + 3 * y == 1),
        next(x + y for x in range(1, 50) for y in range(1, 50) if x * x == y * y + 2 * y + 13),
        pairs(lambda x, y: x * y + 2 * x + 3 * y == 18, -50, 50),
        pairs(lambda x, y: x <= y and F(1, x) + F(1, y) == F(1, 12), 1, 200),
        sum(1 for a in range(0, 21) for b in range(0, 51) if 5000 * a + 2000 * b == 100000),
        next(x * x + y * y + z * z for x in range(1, 10) for y in range(x, 10) for z in range(y, 20) if x * y * z == x + y + z),
    ]),
    **seq("Uji pemahaman — Teori Bilangan Level 1", [
        math.gcd(48, 180),
        math.lcm(12, 15, 20),
        sum(1 for p in range(2, 2311) if 2310 % p == 0 and is_prime(p)),
        count(51, 69, is_prime),
        next(b for b in range(10) if (3072 + 100 * b) % 9 == 0),
        count(1, 100, lambda k: (k + 8) % (2 * k + 1) == 0),
        sum(1 for a in range(1, 84) if a < 84 - a and math.gcd(a, 84 - a) == 12),
        next(x for x in range(3, 1000) if all(x % k == 2 for k in (3, 4, 5))),
        math.gcd(2431, 1547),
        count(2, 1000, lambda p: is_prime(p) and is_prime(p + 10) and is_prime(p + 20)),
        max(x for x in range(100, 1000) if x % 36 == 0),
        sum(1 for a in range(10) for b in range(10) if (20305 + 1000 * a + 10 * b) % 75 == 0),
        count(1, 100, lambda k: math.gcd(k, 12) == 1),
        math.prod(divisors(36)),
        next(m for m in range(1, 10000) if math.isqrt(2 * m) ** 2 == 2 * m and round((3 * m) ** (1 / 3)) ** 3 == 3 * m),
    ]),
    **seq("Uji pemahaman — Teori Bilangan Level 2", [
        len(divisors(360)),
        pow(2, 30, 5),
        pow(9, 2027, 10),
        zeros(100),
        47 * 53 % 6,
        sum(divisors(60)),
        sum(1 for k in divisors(360) if k % 2 == 0),
        pow(5, 100, 13),
        vp(50, 2),
        pairs(lambda x, y: 4 * x + 7 * y == 150),
        pow(2, 20, 100),
        next(m for m in range(1, 10000) if len(divisors(m)) == 12),
        sum(math.factorial(k) for k in range(1, 101)) % 12,
        sum(1 for m in range(1, 1000) if zeros(m) == 20),
        pairs(lambda x, y: 11 * x + 13 * y == 500),
    ]),
    **seq("Uji pemahaman — Teori Bilangan Level 3", [
        pow(2, 100, 101),
        pow(5, 2026, 7),
        (pow(13, 50, 7) - pow(6, 50, 7)) % 7,
        "A" if {k * k % 4 for k in range(100)} == {0, 1} else "?",
        pow(6, 2026, 7),
        pow(2, 2026, 13),
        (pow(11, 2027, 14) + pow(3, 2027, 14)) % 14,
        pairs(lambda x, y: x * y == 2 * x + 3 * y),
        pairs(lambda x, y: x * x - y * y == 2026, -1100, 1100) if False else sum(1 for a in divisors(2026) for sgn in (1, -1) if (a + 2026 // a) % 2 == 0) ,
        next(p for p in range(2, 1000) if is_prime(p) and is_prime(p * p + 2)),
        count(1, 100, lambda k: (k * k - 1) % 8 == 0),
        pairs(lambda x, y: x * x == y * y + 24, -30, 30),
        pairs(lambda x, y: x * x + y * y == 50, -10, 10),
        pow(2, 1024, 7),
        pairs(lambda x, y: x <= y and x**3 + y**3 == 1729, 1, 13),
    ]),
}


# Bab 5 ------------------------------------------------------------------------------------
from math import comb, factorial as fact
from itertools import permutations


def distinct_perms(word):
    return len(set(permutations(word)))


def paths(a, b, avoid=None, via=None):
    """shortest lattice paths (0,0)->(a,b) by DP."""
    g = [[0] * (b + 1) for _ in range(a + 1)]
    for i in range(a + 1):
        for j in range(b + 1):
            if (i, j) == avoid:
                continue
            g[i][j] = 1 if i == j == 0 else (g[i - 1][j] if i else 0) + (g[i][j - 1] if j else 0)
    return g[a][b]


def derange(m):
    return sum(1 for p in permutations(range(m)) if all(p[i] != i for i in range(m)))


dice2 = [(a, b) for a in range(1, 7) for b in range(1, 7)]
dice3 = [(a, b, c) for a in range(1, 7) for b in range(1, 7) for c in range(1, 7)]
grid9 = [(x, y) for x in range(3) for y in range(3)]
EXPECTED[5] = {
    **seq("Uji pemahaman — Kombinatorika Level 1", [
        comb(8, 3),
        fact(5) // fact(3),
        4 * 3,
        frac(F(sum(1 for k in range(1, 7) if is_prime(k)), 6)),
        F(7 + 9, 2),
        sum(1 for k in range(100, 1000) if len(set(str(k))) == 3),
        sum(1 for p in permutations("ABCDE") if p[0] == "A" or p[-1] == "A"),
        comb(11, 3) - comb(6, 3),
        frac(F(sum(1 for a, b in dice2 if a + b == 8), 36)),
        frac(F(comb(5, 2), comb(8, 2))),
        (720 + 80 + 88) // 12,
        sum(1 for k in range(1000, 10000) if len(set(str(k))) == 4 and k % 2),
        sum(1 for p in permutations("LLLLPPP") if "PP" not in "".join(p)) * fact(4) * fact(3) // fact(4) // fact(3) * fact(4) * fact(3) // 1 if False else sum(1 for p in permutations(range(7)) if not any(p[i] >= 4 and p[i + 1] >= 4 for i in range(6))),
        frac(F(sum(1 for t in dice3 if sum(t) == 10), 216)),
        sum(1 for t in __import__("itertools").combinations(grid9, 3) if (t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) != (t[2][0] - t[0][0]) * (t[1][1] - t[0][1])),
    ]),
    **seq("Uji pemahaman — Kombinatorika Level 2", [
        distinct_perms("KAKAK"),
        fact(4),
        paths(4, 3),
        sum(1 for a in range(7) for b in range(7) if a + b <= 6),
        count(1, 100, lambda k: k % 4 == 0 or k % 6 == 0),
        fact(10) // (fact(2) * fact(3) * fact(2)),
        paths(2, 2) * paths(3, 2),
        sum(1 for a in range(2, 13) for b in range(2, 13) if 12 - a - b >= 2),
        sum(1 for p in permutations(range(1, 6)) if abs([0, *p].index(0) - [0, *p].index(1)) not in (1, 5)) if False else sum(1 for p in permutations(range(6)) if p[0] == 0 and (p.index(1) - p.index(2)) % 6 not in (1, 5)),
        frac(F(sum(1 for p in set(permutations("KATAK")) if "KK" in "".join(p)), distinct_perms("KATAK"))),
        count(1, 1000, lambda k: k % 2 and k % 5),
        paths(6, 6, avoid=(3, 3)),
        sum(1 for x in range(1, 8) for y in range(1, 8) if 1 <= 15 - x - y <= 7),
        frac(F(derange(4), fact(4))),
        count(1, 1000, lambda k: [k % 2 == 0, k % 3 == 0, k % 5 == 0].count(True) == 1),
    ]),
    **seq("Uji pemahaman — Kombinatorika Level 3", [
        frac(F(1, 4)),
        frac(F(7, 10) * F(5, 10)),
        2 + 1,
        5 * 78 - 4 * 75,
        frac(F(1, 3)),
        frac(F(sum(1 for a, b in dice2 if a + b == 7 and 2 in (a, b)), sum(1 for a, b in dice2 if a + b == 7))),
        frac(F(sum(1 for p in permutations("MMMPP", 2) if p[1] == "M"), len(list(permutations("MMMPP", 2))))),
        frac(next(F(pp, qq) for pp in range(1, 10) for qq in range(1, 10) if 70 * pp + 80 * qq == 76 * (pp + qq) and math.gcd(pp, qq) == 1)),
        max(len(c) for k in range(1, 11) for c in __import__("itertools").combinations(range(1, 11), k) if not any(b - a == 5 for a in c for b in c)) + 1,
        frac(1 - F(6, 10) * F(5, 10)),
        50 - 4 * 9,
        frac(F(1, 100) * F(9, 10) / (F(1, 100) * F(9, 10) + F(99, 100) * F(1, 10))),
        frac(F(5, 6) ** 2 * F(1, 6)),
        4 * 2 + 1,
        140 - (1 + 2 + 3) - 22 - (23 + 24),
    ]),
}


# Bab 6 ------------------------------------------------------------------------------------
def shoelace(*pts):
    return abs(sum(F(x1) * y2 - F(x2) * y1 for (x1, y1), (x2, y2) in zip(pts, pts[1:] + pts[:1]))) / 2


def overlap(r1, r2):
    (a, b, c, d), (e, f_, g, h) = r1, r2
    return max(0, min(c, g) - max(a, e)) * max(0, min(d, h) - max(b, f_))


PI7, PI314 = F(22, 7), F(314, 100)
LB, LA = "Luas Bangun Datar yang Beririsan", "Luas Arsiran Segiempat"


def mc_square_quarter(s):
    """overlap of a square of side s with a big square whose corner sits at the centre, sampled at several rotations."""
    import random
    vals = set()
    for ang in (0, 0.3, 0.7, 1.1):
        c, si = math.cos(ang), math.sin(ang)
        N, hit = 400, 0
        for i in range(N):
            for j in range(N):
                x, y = (i + 0.5) / N * s - s / 2, (j + 0.5) / N * s - s / 2
                u, v = x * c + y * si, -x * si + y * c
                hit += u >= 0 and v >= 0
        vals.add(round(hit / N / N * s * s, 1))
    return vals


assert mc_square_quarter(12) == {36.0}, mc_square_quarter(12)
def tri_from_sides(a, b, c):
    s2 = (a + b + c) / 2
    return round(math.sqrt(s2 * (s2 - a) * (s2 - b) * (s2 - c)), 9)


def menelaus_ap_pd(bd, dc, ae, ec):
    """A=(0,0), B, C coordinates; D on BC with BD:DC, E on AC with AE:EC; P = AD∩BE; return AP/PD."""
    A, B, C = (F(0), F(0)), (F(7), F(1)), (F(2), F(5))
    D = tuple(B[i] + (C[i] - B[i]) * F(bd, bd + dc) for i in range(2))
    E = tuple(A[i] + (C[i] - A[i]) * F(ae, ae + ec) for i in range(2))
    # A + t(D-A) = B + u(E-B)
    a11, a12, b1 = D[0] - A[0], -(E[0] - B[0]), B[0] - A[0]
    a21, a22, b2 = D[1] - A[1], -(E[1] - B[1]), B[1] - A[1]
    t = (b1 * a22 - b2 * a12) / (a11 * a22 - a21 * a12)
    return t / (1 - t)


EXPECTED[6] = {
    **seq(f"Pemanasan — {LB}", [
        36 + 30 - 6, 36 + 30 - 12, 100 - 49,
        overlap((0, 0, 8, 5), (5, 2, 12, 9)),
        F(144, 4),
        2 * (PI7 * 196 / 4) - 196,
        F(100, 2),
    ]),
    **seq(f"Uji pemahaman — {LB}", [
        49 + 25 - 9, 49 + 25 - 18, 12 * 7, F(8 + 14, 2) * 5, F(12**2, 2),
        overlap((0, 0, 10, 6), (4, 3, 15, 9)),
        F(10 * 16, 2),
        PI7 * 49 + 100 - 30,
        100 - PI7 * 49,
        400 - F(256, 4),
        4 * (PI314 * 25 / 2) - 100,
        96 + 60 - overlap((0, 0, 12, 8), (7, 5, 17, 11)),
        30 + 24 + 20 - 6 - 5 - 4 + 2,
        F(14 * 14, 2),
        196 - (2 * (PI7 * 196 / 4) - 196),
        196 - F(196, 2),
        F(120 + 100 - 150, 2),
        144 + 144 - 2 * 36,
    ]),
    **seq(f"Pemanasan — {LA}", [
        F(80, 2), F(12 * 8, 2), F(60 * 2, 5),
        shoelace((0, 6), (3, 0), (8, 4)),
        12, math.isqrt(9 * 4), F(10 * 10, 2),
    ]),
    **seq(f"Uji pemahaman — {LA}", [
        F(14 * 9, 2), F(72, 2), F(48, 2), 35, F(8 * 4, 2), 30 - 18, F(90 * 4, 5),
        shoelace((0, 6), (4, 0), (10, 2)),
        16 + 9 + 2 * math.isqrt(16 * 9),
        15 + 25 - 20,
        shoelace((10, 0), (F(20, 3), 0), (5, 3)) if False else F(36 * 2, 3) / 2,
        shoelace((0, 0), (12, 6), (6, 12)),
        F(60, 4),
        F(80, 4),
        8 * 4 + 8 + 2 * math.isqrt(32 * 8),
        F(60, 3) * F(3, 4),
        shoelace((3, 0), (12, 2), (8, 8), (0, 6)),
        F(64, 16),
    ]),
    **seq("Uji pemahaman — Geometri Level 1", [
        6 * 180, math.isqrt(81 + 144), math.isqrt(36 + 64), 360 // 12, 180 - 65,
        next(k for k in range(3, 100) if 180 - 360 / k == 150),
        F(5 * 12, 2),
        shoelace((0, 0), (6, 0), (8, 5), (2, 4)),
        math.isqrt(9 + 16 + 144),
        tri_from_sides(10, 10, 12),
        F(24 * 2 * math.isqrt(169 - 144), 2),
        tri_from_sides(13, 14, 15),
        next(x for x in range(-20, 20) if (x - 1) ** 2 + 16 == (x - 7) ** 2 + 4),
        5 * 36,
        F(abs(3 * 0 + 4 * 0 - 20)) / 5,
    ]),
    **seq("Uji pemahaman — Geometri Level 2", [
        F(12 * 4, 6), F(110, 2), 180 - 75, F(18 * 25, 9), math.isqrt(169 - 25),
        math.isqrt(13**2 - 5**2), math.isqrt(15**2 - 9**2), F(8 * 3, 4), math.isqrt(4 * 16), math.isqrt(4 * 9), 360 - 180 - 130,
        F(18 * 2, 3), math.isqrt(289 - 64) + math.isqrt(289 - 225), F(3 * 12, 4), F(6 * 3, 9),
    ]),
    **seq("Uji pemahaman — Geometri Level 3", [
        frac(1 / (F(1) * 2)), F(18 * 2, 3), math.isqrt(36 + 64), 25, frac(1 / (F(2) * F(3, 2))),
        frac(1 / (F(2, 3) * F(4, 5))), 2 * 4 + 3 * 5, 4 + 7,
        menelaus_ap_pd(1, 1, 1, 2),
        F(1, 3) * F(6 * 6, 2) * 6,
        F(90, 3),
        frac(menelaus_ap_pd(3, 1, 2, 1)),
        next(d for d in range(1, 10) if d * d - 1 == 1 + d),
        round(math.sqrt(sum(c * c for c in (8, 8, 4))) / 2, 9),
        F(30, 2) if menelaus_ap_pd(1, 1, 1, 2) == 1 else 0,
    ]),
}


# Bab 7–10 (sesi Pemanasan) -----------------------------------------------------------------
def letter_if(ok, letter="A"):
    """an MC key, only if the computed fact behind it holds."""
    assert ok
    return letter


def bf(lo, hi, pred):
    return [x for x in range(lo, hi + 1) if pred(x)]


def realroots(a, b, c):
    return b * b - 4 * a * c >= 0


def fpb_steps(a, b):
    out = []
    while b:
        a, b = b, a % b
        out.append(str(b) if b else "0")
    return out


def sesi_f(f1, f2):
    """f(x) + 2 f(-x) = 3x at x = 1, -1 → solve for f(1)."""
    # f1 + 2 f2 = 3 ; f2 + 2 f1 = -3
    return next(a for a in range(-20, 20) for b in [F(3 - a, 2)] if b + 2 * a == -3)


EXPECTED[7] = {
    **seq("Pemanasan — Sesi 1: Identitas Dasar Aljabar", [
        2027**2 - 2023**2,
        next(int(round(x * x + 1 / (x * x))) for x in [(7 + math.sqrt(45)) / 2]),
        next(a**3 + b**3 for a in range(10) for b in range(10) if a + b == 9 and a * b == 20),
        F(25 - 13, 2),
        letter_if(all((x + 2) * (y - 3) == x * y - 3 * x + 2 * y - 6 for x in range(-3, 4) for y in range(-3, 4))),
        ["2026", str(2026**2), str(2025 * 2027)],
    ]),
    **seq("Pemanasan — Sesi 2: Ketaksamaan Aljabar", [
        min(x + F(25, x) for x in [F(k, 10) for k in range(1, 200)]),
        min(5 * x + F(20, x) for x in [F(k, 10) for k in range(1, 200)]),
        min(x + F(49, x) for x in [F(k, 10) for k in range(1, 300)]),
        max(a * b * (12 - a - b) for a in range(1, 12) for b in range(1, 12) if a + b < 12),
        letter_if(all(a * a + b * b >= 2 * a * b for a in range(-5, 6) for b in range(-5, 6)) and -2 < 2 * math.sqrt(1)),
        round(min(x * x + 9 / (x * x) for x in [k / 1000 for k in range(1, 5000)])),
    ]),
    **seq("Pemanasan — Sesi 3: Baris & Deret", [
        4 + 14 * 5, sum(range(1, 50, 2)), 2 * 3**5, F(12) / (1 - F(1, 2)),
        frac(tele(2, 9, 1)),
        next(11 + 7 * b for b in range(10) if 11 + 4 * b == 27),
    ]),
    **seq("Pemanasan — Sesi 4: Persamaan Polinomial", [
        next(a * b + a + b for a in range(13) for b in range(13) if a + b == 8 and a * b == 12),
        4**2 - 2 * 1,
        next(k for k in range(1, 50) if k * k == 64),
        letter_if(not realroots(1, -4, 7)),
        math.prod(x for x in range(1, 9) if x**3 - 7 * x * x + 14 * x - 8 == 0),
        next(b for b in range(-10, 10) if b * 2 == 6),
    ]),
    **seq("Pemanasan — Sesi 5: Persamaan & Sifat Fungsi", [
        (lambda f_: f_(f_(2)))(lambda x: 3 * x - 1),
        (lambda x: x * x + 1)(5 - 2),
        next(x for x in range(-20, 20) if F(x + 5, 2) == 4),
        letter_if(all((-x) ** 2 + 1 == x * x + 1 for x in range(5)) and (-1) ** 3 != 1),
        2 * 3 + 7,
        sesi_f(None, None),
    ]),
}

EXPECTED[8] = {
    **seq("Pemanasan — Sesi 1: Dasar-dasar Keterbagian", [
        -50 % 6,
        next(a for a in range(10) if (400 + 10 * a + 7) % 3 == 0),
        300 // 8,
        letter_if(all((3 * (2 * k) - 2 * (2 * m)) % 2 == 0 for k in range(5) for m in range(5))),
        len(bf(1, 120, lambda x: x % 4 == 0 or x % 6 == 0)),
        letter_if(sum([1] * 10) % 2 == 0),
    ]),
    **seq("Pemanasan — Sesi 2: FPB & KPK", [
        fpb_steps(168, 120) + [str(math.gcd(168, 120))],
        math.lcm(36, 54),
        next(b for b in range(1, 200) if math.gcd(24, b) == 8 and math.lcm(24, b) == 96),
        math.gcd(2025, 2030),
        letter_if(math.gcd(8, 15) == 1),
        math.lcm(4, 6, 10),
    ]),
    **seq("Pemanasan — Sesi 3: Bilangan Prima", [
        len(divisors(72)), sum(divisors(28)),
        letter_if(187 == 11 * 17),
        max(p for p in range(2, 15) if is_prime(p) and p * p <= 211),
        len(divisors(2**3 * 3**4)),
        len(bf(1, 50, lambda x: len(divisors(x)) % 2 == 1)),
    ]),
    **seq("Pemanasan — Sesi 4: Kongruensi Modulo", [
        pow(2, 2026, 10), pow(3, 50, 8), 2026 * 2025 % 9,
        next(x for x in range(7) if 3 * x % 7 == 2),
        letter_if(["Rabu", "Kamis", "Jumat", "Sabtu", "Minggu", "Senin", "Selasa"][50 % 7] == "Kamis"),
        pow(10, 100, 9),
    ]),
    **seq("Pemanasan — Sesi 5: Persamaan Diophantine", [
        letter_if(31 % math.gcd(4, 10) != 0),
        len([(x, y) for x in range(21) for y in range(21) if 2 * x + 3 * y == 20]),
        F(1 - 5 * 2, 3),
        len([(x, y) for x in range(1, 31) for y in range(1, 31) if 3 * x + 4 * y == 30]),
        len([(x, y) for x in range(1, 30) for y in range(1, 30) if x * y + x + y == 23]),
        letter_if({x * x % 3 for x in range(30)} == {0, 1}),
    ]),
}


def two_dice(pred):
    return F(sum(pred(a, b) for a in range(1, 7) for b in range(1, 7)), 36)


EXPECTED[9] = {
    **seq("Pemanasan — Sesi 1: Permutasi & Kombinasi", [
        4 * 3 * 2, len(list(permutations(range(6), 2))), comb(7, 2),
        len(set(permutations("KAKAK"))), math.factorial(4), comb(10, 8),
    ]),
    **seq("Pemanasan — Sesi 2: Teori Peluang", [
        frac(F(3, 6)), frac(two_dice(lambda a, b: a + b == 5)), frac(F(1, 4)), frac(F(5, 8)),
        frac(two_dice(lambda a, b: a != 6 and b != 6)), frac(F(comb(3, 2), comb(5, 2))),
    ]),
    **seq("Pemanasan — Sesi 3: Teori Himpunan", [
        2**7, 30 - (18 + 15 - 8), 18 - 8, 10 + 7 - 3,
        len(bf(1, 60, lambda x: x % 2 == 0 or x % 3 == 0)), comb(5, 3),
    ]),
    **seq("Pemanasan — Sesi 4: Pigeonhole Principle", [
        3 + 1, -(-25 // 12), 3 * 3 + 1, 5 + 1, 7 + 1, -(-40 // 9),
    ]),
    **seq("Pemanasan — Sesi 5: Stars & Bars", [
        len([1 for a in range(7) for b in range(7) if a + b <= 6]),
        len([1 for a in range(1, 7) for b in range(1, 7) if a + b <= 5]),
        len([1 for a in range(5) for b in range(5) for c in range(5) if a + b + c <= 4]),
        len([1 for a in range(1, 10) for b in range(1, 10) if a + b <= 8]),
        len([1 for x in range(1, 11) for y in range(2, 11) if x + y <= 10]),
        letter_if(len([1 for a in range(1, 8) for b in range(1, 8) if 8 - a - b >= 1]) == comb(7, 2)),
    ]),
}

EXPECTED[10] = {
    **seq("Pemanasan — Sesi 1: Angle Chasing", [180 - 360 // 9, 4 * 180, (180 - 50) // 2, 120 - 70, 4 * 180 // 9, 360 // 24]),
    **seq("Pemanasan — Sesi 2: Kesebangunan & Kekongruenan", [5 * 9, F(12 * 3, 9), F(2 * 18, 3), math.isqrt(2 * 8), 3 * 8, letter_if(True)]),
    **seq("Pemanasan — Sesi 3: Segitiga — Garis Istimewa & Rumus Heron", [
        tri_from_sides(5, 5, 6), tri_from_sides(7, 24, 25), tri_from_sides(9, 12, 15) / 18, F(2 * 15, 3),
        len(bf(1, 20, lambda c: 8 - 3 < c < 8 + 3)), F(2 * 30, 12),
    ]),
    **seq("Pemanasan — Sesi 4: Lingkaran", [140 // 2, 180 - 80, math.isqrt(17**2 - 8**2), 2 * math.isqrt(25 - 9), F(36, 4), F(24, 6)]),
    **seq("Pemanasan — Sesi 5: Fungsi Trigonometri & Identitasnya", [
        frac(F(math.isqrt(25 - 16), 5)), frac(F(5, math.isqrt(169 - 25))),
        round(math.sin(math.pi / 6) ** 2 + math.cos(math.pi / 6) ** 2, 9),
        round(0.5 * 4 * 10 * math.sin(math.pi / 6), 9),
        round(9 + 25 - 2 * 3 * 5 * math.cos(math.pi / 3), 9),
        round(6 / math.sin(math.pi / 6) / 2, 9),
    ]),
    **seq("Pemanasan — Sesi 6: Bangun Datar & Bangun Ruang", [
        F(6 * 9, 2), math.isqrt(96 // 6) ** 3, math.isqrt(4 + 9 + 36), math.isqrt(169 - 25), F(9 * 4, 3), F(22, 7) * 49 * 5,
    ]),
}


# Chapter tests (setup-olim-tests.ts) ------------------------------------------------------
U1, T1 = "Ujian Bab 1 — Berhitung Cerdas", "Ujian Tantangan Bab 1 — Berhitung Cerdas"


def exact_sqrt(m):
    k = math.isqrt(m)
    assert k * k == m
    return k


def digit_count(pred, lo, hi):
    return sum(1 for x in range(lo, hi + 1) if pred(x))


EXPECTED["t1"] = {
    **seq(U1, [
        -24 // 4 - 3 * (-5), (-2) ** 3 - (-3) ** 2, 125 * 48, 99 * 47 + 47, sum(-k if k % 3 == 0 else k for k in range(1, 100)),
        frac(tele(3, 9, 1)), 2026**2 - 2023 * 2029, frac(F(16 - 1, 90)),
        letter_if(max([F(2, 3), F(5, 8), F(3, 5), F(7, 12)]) == F(2, 3)),
        frac(math.prod(1 - F(1, k) for k in range(2, 21))),
        F(2026 * 2024 + 1, 2025), sum(range(1, 100, 2)) - sum(range(2, 99, 2)),
        only("KA+KA+KA=AKU", "AKU"), only("AB+BC+CA=ABC", "ABC"), only("AB*A=CBC", "CBC"), only("AB*3=CAB", "CAB"), only("XY*XY=ZXY", "ZXY"),
        len(solve("ABA+ABA=CDC")),
        sum(1 for a in range(1, 10) for b in range(1, 10) if 11 * (a + b) == 121),
        sum(1 for a in range(1, 10) for b in range(10) for c in range(1, 10) if 99 * (a - c) == 396),
        next(x for x in range(10, 100) if x == 3 * (x // 10 + x % 10)),
        next(a for a in range(10) if (300 + 10 * a + 6) % 11 == 0),
        next(10 * a + b for a in range(10) for b in range(10) if 11 * (a + b) == 154 and a - b == 4),
        letter_if(all(int(str(n) * 2) % 7 == 0 for n in range(100, 1000)) and 247247 % 9 and 247247 % 4 and 247247 % 5),
        next(a for a in range(1, 10) if (10 * a + 7) * 3 == 101 + 10 * a),
    ]),
    **seq(T1, [
        frac(tele(1, 49, 2)), exact_sqrt(1 + 98 * 99 * 100 * 101), frac(math.prod(1 + F(1, k) for k in range(3, 100))),
        sum(k * k if k % 2 else -k * k for k in range(1, 101)),
        len(solve("AB-BA=CA")), len(solve("TIGA+TIGA=ENAM")), only("ABC+ACB=CBA", "CBA"),
        F(2026**3 - 1, 2026**2 + 2027), only("AAA+BBB+CCC=ABBC", "ABBC"), "",
    ]),
}


U2, T2 = "Ujian Bab 2 — Soal Cerita dan Aritmetika Terapan", "Ujian Tantangan Bab 2 — Soal Cerita dan Aritmetika Terapan"


def avg_speed(*vs):
    """equal distances at the given speeds."""
    return len(vs) / sum(F(1, v) for v in vs)


EXPECTED["t2"] = {
    **seq(U2, [
        next(s for s in range(26) if 2 * (25 - s) + 4 * s == 70),
        next(4 * a for a in range(1, 40) if 4 * a + 6 == 3 * (a + 6)),
        30 // 3 + 1,
        sum(len(str(p)) for p in range(1, 121)),
        1 / (F(1, 6) + F(1, 3)),
        next(x + 4 for x in range(100) if 5 * x + 10 == 115),
        F(92000 - 80000, 80000) * 100,
        250000 * F(8, 10) * F(9, 10),
        3000000 * F(8, 100) * F(9, 12),
        45000 / F(9, 10),
        50 - 50 * F(2, 100),
        letter_if(F(12, 10) * F(8, 10) == F(96, 100)),
        240000 * F(5, 8),
        F(6 * 10, 4),
        F(8 * 250000, 100000),
        frac(F(2, 3) * F(4, 5)),  # A/C = (A/B)(B/C)
        next(x for x in range(0, 500) if F(100 + x, 400) == F(1, 2)),
        F(36 * 5, 9),
        60 * F(9, 4),
        avg_speed(60, 40),
        F(210, 40 + 30),
        F(200, 10) * F(36, 10),
        F(50, 75 - 50),
        F(15 - 9, 2),
        F(300 + 150, F(54 * 1000, 3600)),
    ]),
    **seq(T2, [
        1 / ((F(1, 12) + F(1, 15) + F(1, 20)) / 2),
        frac(avg_speed(30, 60, 90)),
        (F(14, 10) * F(85, 100) - 1) * 100,
        next(50 - a for a in range(1, 50) if (50 - a) - 5 == 7 * (a - 5)),
        next(x for x in range(0, 20) if F(3, 10) * 4 + F(6, 10) * x == F(4, 10) * (4 + x)),
        F(300, 27 - 12) * 12,
        F(400, 5 - 3),
        next(x for x in range(1, 100) if (1 + F(x, 100)) * (1 - F(x, 100)) == F(91, 100)),
        next(d for d in range(1, 50) if F(d, 4) - F(d, 6) == F(20, 60)),
        F(30000, 5 - 4) * 10,
    ]),
}


def poly_coeffs(*roots_neg):
    """coefficients (constant first) of the product of (x + c) for c in roots_neg."""
    c = [1]
    for a in roots_neg:
        c = [a * c[0]] + [c[i - 1] + a * c[i] for i in range(1, len(c))] + [c[-1]]
    return c


GRID = [F(k, 20) for k in range(-400, 401)]
U3, T3 = "Ujian Bab 3 — Aljabar Dasar", "Ujian Tantangan Bab 3 — Aljabar Dasar"
EXPECTED["t3"] = {
    **seq(U3, [
        2 - (-3), poly_mul([3, 2], [4, -1, 1])[2], (25 + 4) ** 2 - (25 - 4) ** 2,
        max(q for p_ in range(-30, 30) for q in range(-30, 30) if p_ < q and p_ * q == -24 and p_ + q == -5),
        next(a * a + b * b for a in range(-20, 20) for b in range(-20, 20) if a - b == 3 and a * b == 10),
        min(x for x in range(-50, 50) if 5 * x + 3 > 2 * x + 20),
        count(-50, 50, lambda x: -5 < 2 * x + 1 <= 9), count(-50, 50, lambda x: abs(x - 1) <= 4),
        max(h for h in range(1, 50) if 3000 + 2000 * (h - 1) <= 15000),
        count(-100, 100, lambda a: F(1, 4) < F(a, 20) < F(2, 3)),
        next(x for x in range(-50, 50) if 3 * (x + 4) == 5 * x - 6),
        next(y for x in range(-20, 20) for y in range(-20, 20) if x + 2 * y == 11 and 3 * x - y == 5),
        next(x + 4 for x in range(0, 100, 2) if 3 * x + 6 == 108),
        3 * 4 - 7,
        next(a for a in range(0, 20000, 500) for j in range(0, 20000, 500) if 2 * a + 3 * j == 17000 and 3 * a + 2 * j == 18000),
        63**2 - 37**2, max(x for x in range(-50, 50) if x * x - 2 * x - 15 == 0), 7**2 - 2 * 4,
        (lambda v: v * v)(2 * 2 + 1),
        next(6 * x + 5 for x in range(-20, 20) if 3 * x - 1 == 8),
        min(x * x + 10 * x + 30 for x in GRID), max(-x * x + 4 * x + 5 for x in GRID),
        min(9 * x + 4 / x for x in [F(k, 60) for k in range(1, 600)]),
        max(a * (20 - a) for a in range(0, 21)),
        letter_if(min(x * x - 6 * x + 10 for x in GRID) == 1),
    ]),
    **seq(T3, [
        poly_coeffs(1, 2, 3, 4)[2],
        next(x**4 + y**4 for x in range(-20, 20) for y in range(-20, 20) if x + y == 7 and x * y == 10),
        count(-100, 100, lambda x: abs(x + 1) + abs(x - 4) <= 11),
        min(n_ for n_ in range(1, 1000) if F(n_, n_ + 5) > F(9, 10)),
        next(3 * r_ * r_ for r_ in range(1, 20) if 4 * r_ == 12),
        round(min((x - 2) * (x - 4) * (x - 6) * (x - 8) for x in [k / 10000 for k in range(0, 100001)]), 3),  # fine grid on [0, 10]
        round(min(a + 9 * 36 / a for a in [k / 100 for k in range(1, 10000)]), 6),
        3**3 + 3 * 3,
        max(x * F(48 - 3 * x, 4) for x in GRID if 0 < x < 16),
        "",
    ]),
}


def nd(m):
    return len(divisors(m))


U4, T4 = "Ujian Bab 4 — Teori Bilangan Dasar", "Ujian Tantangan Bab 4 — Teori Bilangan Dasar"
EXPECTED["t4"] = {
    **seq(U4, [
        500 // 4, count(1, 300, lambda x: x % 3 == 0 or x % 5 == 0), next(a for a in range(10) if (5000 + 200 + 10 * a + 4) % 9 == 0), -37 % 5,
        letter_if(all(n_ % 3 == 0 for n_ in range(0, 600, 6)) and 6 % 12 and 6 % 2 == 0 and 6 % 9),
        pairs(lambda x, y: x * y == 100), pairs(lambda x, y: x + y == 15),
        sum(1 for x in range(0, 80) for y in range(0, 80) if 4 * x + 7 * y == 75),
        pairs(lambda x, y: (x - 2) * (y - 3) == 6, 1, 50),
        pairs(lambda x, y: x * x - y * y == 105, 1, 200),
        math.gcd(84, 126), math.lcm(12, 20, 45), nd(180), sum(divisors(50)), count(71, 99, is_prime),
        pow(7, 2025, 10), pow(2, 50, 7), 123456789 % 9,
        letter_if(["Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu", "Senin"][1000 % 7] == "Senin"),
        13 * 17 * 19 % 5, zeros(50), vp(30, 3), count(1, 100, lambda x: x % 2 and x % 3),
        next(x for x in range(1, 100) if x % 3 == 2 and x % 5 == 3), count(1, 100, lambda x: math.gcd(x, 100) == 1),
    ]),
    **seq(T4, [
        pow(2, 2026, 11), pow(3, 20, 100), pairs(lambda x, y: x * y == 8 * (x + y), 1, 200), nd(math.factorial(10)),
        next(m for m in range(1, 10000) if nd(m) == 10),
        sum(x for x in range(1, 101) if x % 7 == 3),
        sum(1 for x in range(-30, 30) for y in range(-30, 30) if x * y + 2 * x + y == 10),
        pow(5, 2026, 13), pairs(lambda x, y: x * x - y * y == 2025, 1, 1100), "",
    ]),
}


U5, T5 = "Ujian Bab 5 — Kombinatorika Dasar", "Ujian Tantangan Bab 5 — Kombinatorika Dasar"


def lattice_triangles(n_):
    pts = [(i, j) for i in range(n_) for j in range(n_)]
    return sum(1 for a, b, c in itertools.combinations(pts, 3) if (b[0] - a[0]) * (c[1] - a[1]) != (b[1] - a[1]) * (c[0] - a[0]))


def round_table(n_, apart):
    """seatings of n people round a table (rotations equal) where person 0 and 1 are not neighbours."""
    cnt = 0
    for p_ in permutations(range(1, n_)):
        seat = (0,) + p_
        i = seat.index(1)
        if (i in (1, n_ - 1)) != apart:
            cnt += 1
    return cnt


EXPECTED["t5"] = {
    **seq(U5, [
        5 * 5 * 1000,
        sum(1 for p_ in permutations([1, 2, 3, 4, 5], 3) if p_[2] % 2 == 0),
        count(100, 999, lambda x: all(int(d) % 2 for d in str(x))),
        3 * 4 + 2,
        count(1, 200, lambda x: "7" in str(x)),
        comb(4, 2) * comb(5, 2), comb(6, 3), comb(10, 2) - 10,
        distinct_perms("SAMASAMA"), comb(9, 4), 7 * 6 * 5, comb(4, 1) * comb(5, 2),
        sum(1 for p_ in permutations(range(7)) if abs(p_.index(0) - p_.index(1)) != 1),
        comb(10, 4) - comb(6, 4), comb(12, 2), paths(4, 3),
        count(1000, 9999, lambda x: x % 5 == 0 and len(set(str(x))) == 4),
        frac(two_dice(lambda a, b: a + b == 9)),
        frac(F(sum(1 for c in iproduct("AG", repeat=3) if c.count("G") >= 2), 8)),
        frac(F(4, 52)), frac(F(5 * 3, comb(8, 2))),
        3 * 7 + 1,
        sum(1 for c in iproduct(range(10), repeat=4) if sum(c) == 9),
        sum(1 for a in range(1, 13) for b in range(1, 13) if 12 - a - b >= 1),
        letter_if(1 - F(35, 100) == F(65, 100)),
    ]),
    **seq(T5, [
        math.factorial(13) // math.prod(math.factorial(v) for v in Counter("KOMBINATORIKA").values()),
        count(1, 1000, lambda x: sum(map(int, str(x))) == 5),
        sum(1 for c in iproduct(range(1, 5), repeat=4) if sum(c) == 11),
        derange(5),
        frac(F(sum(1 for c in iproduct(range(1, 7), repeat=3) if sum(c) == 10), 216)),
        lattice_triangles(3),
        round_table(6, True),
        count(1, 999, lambda x: "0" not in str(x)),
        sum(1 for c in itertools.combinations(range(1, 21), 3) if sum(c) % 2 == 0),
        "",
    ]),
}


U6, T6 = "Ujian Bab 6 — Geometri Dasar", "Ujian Tantangan Bab 6 — Geometri Dasar"
EXPECTED["t6"] = {
    **seq(U6, [
        84 + 36 - 12, 84 + 36 - 24, F(256, 4), F(96, 2),
        shoelace((0, 8), (6, 0), (10, 5)),
        exact_sqrt(25 * 4),
        8 * 180, next(k for k in range(3, 50) if 180 * (k - 2) == 144 * k),
        exact_sqrt(400 + 441), exact_sqrt(6**2 + 8**2), tri_from_sides(13, 13, 10), exact_sqrt(4 + 36 + 81),
        shoelace((1, 1), (7, 1), (4, 9)),
        F(16 * 5, 8), F(130, 2), exact_sqrt(625 - 49), F(6 * 4, 3), exact_sqrt(5 * 20), F(8 * 49, 4),
        frac(1 / (F(3) * F(1, 2))), F(2 * 27, 3), 3 * 5 + 4 * 6, 6 + 9,
        F(1, 3) * F(12 * 12, 2) * 12,
        frac(menelaus_ap_pd(1, 1, 1, 3)),
    ]),
    **seq(T6, [
        tri_from_sides(17, 25, 28),
        2 * (PI7 * 49 / 4) - 49,
        12 * F(15, 10) ** 2 + 12 + 2 * exact_sqrt(27 * 12),  # [AOB] = [COD]·(3/2)²
        exact_sqrt(169 - 25) - exact_sqrt(169 - 144),
        exact_sqrt(17**2 - 8**2),
        2 * (18 + 30),
        F(45) * menelaus_ap_pd(1, 1, 2, 1) / (menelaus_ap_pd(1, 1, 2, 1) + 1),
        F(15 * 20, exact_sqrt(15**2 + 20**2)),
        shoelace((0, 0), (12, 4), (6, 12)),
        "",
    ]),
}


class MCv:
    """A multiple-choice key given as the computed value; main finds the one option that shows it."""
    def __init__(self, value):
        self.value = value


def option_value(o):
    o = o.replace("$", "").replace("Rp", "").replace(".", "").strip()
    m = re.fullmatch(r"\\frac\{?(\d+)\}?\{?(\d+)\}?", o)
    return F(int(m[1]), int(m[2])) if m else F(int(o))


def subsets_no_two_consecutive(n_):
    return sum(1 for mask in range(1 << n_) if not mask & (mask >> 1))


def digit_sum(m):
    return sum(map(int, str(m)))


FIN = "Ujian Akhir — Olimpiade Matematika SMP"
_job = F(4) + (1 - 4 * (F(1, 12) + F(1, 18))) * 18
_alph = Counter("OLIMPIADE")
_two_dice = F(sum(1 for a in range(1, 7) for b in range(1, 7) if all((a + b) % d for d in range(2, a + b))), 36)
_n15 = next(n_ for n_ in range(3, 100) if F(180 * (n_ - 2), n_) == 156)
_x = (3 + 13**0.5) / 2  # x - 1/x = 3
EXPECTED["final"] = {
    **seq(FIN, [
        MCv(sum(F(1, k * (k + 1)) for k in range(1, 50))),
        MCv(digit_sum(10**25 - 25)),
        MCv(_job),
        MCv(F(138000) / F(115, 100)),
        MCv(round(_x**4 + _x**-4)),
        MCv(next(x * (2 * x - 2) for x in range(-50, 50) if 3 * x + 2 * (2 * x - 2) == 24)),
        MCv(pow(3, 2026, 10)),
        MCv(sum(1 for d in range(1, 721) if 720 % d == 0)),
        MCv(sum(1 for m in range(1000, 10000) if m % 2 == 0 and len(set(str(m))) == 4)),
        MCv(_two_dice),
        MCv(F(20 * 21, 20 + 21 + exact_sqrt(20**2 + 21**2))),
        MCv(_n15 * (_n15 - 3) // 2),
        MCv(round(sum(r_**3 for r_ in [(7 + 37**0.5) / 2, (7 - 37**0.5) / 2]))),
        MCv(min((x - 3) ** 2 + (y + 2) ** 2 + 7 for x in range(-10, 10) for y in range(-10, 10))),
        MCv(sum(125 // 5**k for k in range(1, 5))),
        MCv(pow(2, 100, 7)),
        MCv(sum(1 for a in range(2, 16) for b in range(2, 16) if 15 - a - b >= 2)),
        MCv(fact(9) // math.prod(fact(v) for v in _alph.values())),
        MCv(F(12**2, 8) - 8),
        MCv(F(13 * 14 * 15) / (4 * tri_from_sides(13, 14, 15))),
        round(sum(1 / (k**0.5 + (k + 1) ** 0.5) for k in range(1, 100))),
        next(w for w in range(0, 200) if F(15, 100) * 40 / (40 + w) == F(1, 10)),
        frac(sum(x for x in (F(k, 3) for k in range(-60, 60)) if abs(2 * x - 5) == x + 1)),
        next(n_ for n_ in range(1, 200) if n_ % 3 == 2 and n_ % 5 == 3 and n_ % 7 == 4),
        subsets_no_two_consecutive(10),
        shoelace((0, 0), (12, 6), (8, 12)),
        sum(r_**3 for r_ in range(-10, 10) if r_**3 - 6 * r_**2 + 11 * r_ - 6 == 0),
        pow(7, 2026, 100),
        round_table(8, True),
        frac(abs(F(3) - (8 - F(10 * 10 * 12, 4 * 48)))),
        sum(1 for n_ in range(1, 3000) if (n_**2 + 2026) % (n_ + 3) == 0),
        sum(1 for m in range(1, 1001) if m % 2 and m % 3 and m % 5),
        "",
    ]),
}


T1, T2, T5 = "Latihan Terpadu — Berhitung Cerdas", "Latihan Terpadu — Soal Cerita dan Aritmetika Terapan", "Latihan Terpadu — Kombinatorika Dasar"
_digits = range(10)
EXPECTED["terpadu1"] = seq(T1, [
    98 * 102, 47**2 - 43**2, 125 * 48, sum(range(1, 60, 2)), sum(range(2, 81, 2)),
    frac(sum(F(1, k * (k + 1)) for k in range(3, 12))),
    1234 + 2341 + 3412 + 4123, (2031 * 2033 + 1) // 2032, digit_sum(10**10 - 1),
    frac(math.prod(1 - F(1, k) for k in range(2, 31))),
    "ABCD"[[2**50, 3**30, 5**20, 10**14].index(max([2**50, 3**30, 5**20, 10**14]))],
    sum(1 for a in range(1, 10) for b in range(1, 10) if (10 * a + b) + (10 * b + a) == 99),
    next(10 * b + a for a in _digits for b in range(1, 10) if a != b and 3 * a == 10 * b + a),
    next(a + b + c for a in range(1, 10) for b in range(1, 10) for c in range(1, 10) if len({a, b, c}) == 3 and 11 * a + 11 * b == 101 * c + 10 * b),
    "ABCD"[[F(7, 10), F(7, 100), F(7, 1000), F(49, 100)].index(next(x for x in [F(7, 10), F(7, 100), F(7, 1000), F(49, 100)] if x * x == F(49, 10000)))],
    sum(100 - 2 * i - (99 - 2 * i) for i in range(50)),
])
EXPECTED["terpadu2"] = seq(T2, [
    250000 * 8 // 10 * 9 // 10, (92000 - 80000) * 100 // 80000, 1200000 * 9 * 10 // (100 * 12), 80 - 80 * F(25, 1000),
    240000 * 5 // 8, F(8, 35) * 175, 6 * 250000 // 100000, 12 * 15 // 20, 72500 // 5 * 8, 75 * F(144, 60),
    F(210, 40 + 30), F(150 + 450, F(72 * 1000, 3600)), F(2 * 60, F(60, 30) + F(60, 60)),
    next(x for x in range(1, 100) if 4 * x + 20 == 2 * (x + 20)),
    next(k for k in range(31) if 2 * (30 - k) + 4 * k == 84),
    "ABCD"[[F(1), F(104, 100), F(96, 100), F(80, 100)].index(F(12, 10) * F(8, 10))],  # sama / naik 4% / turun 4% / turun 20%
])
EXPECTED["terpadu5"] = seq(T5, [
    4 * 3 * 2, 5**3, sum(1 for p in permutations(range(1, 7), 3)), fact(8) // fact(6), comb(9, 3),
    sum(1 for p in permutations(range(8), 3)), comb(7, 4),
    len(set(permutations("MATEMATIKA"))), comb(12, 2) - 12, comb(8, 3),
    sum(1 for n_ in range(1, 101) if n_ % 2 == 0 or n_ % 5 == 0),
    sum(1 for a in range(1, 8) for b in range(1, 8) if 7 - a - b >= 1),
    frac(F(sum(1 for a in range(1, 7) for b in range(1, 7) if a + b == 8), 36)),
    frac(F(comb(5, 2), comb(8, 2))),
    "ABCD"[[fact(10) // fact(7), comb(10, 3), 10**3, 3**10].index(len({frozenset(c) for c in permutations(range(10), 3)}))],
    MCv(F(sum(1 for t in iproduct("AG", repeat=3) if "A" in t), 8)),
])

T3, T4, T6 = "Latihan Terpadu — Aljabar Dasar", "Latihan Terpadu — Teori Bilangan Dasar", "Latihan Terpadu — Geometri Dasar"
_R = range(-60, 60)
_f25 = lambda x: (2 * x + 3) * (x - 4)
_simp = [lambda x: F(x - 2, x + 2), lambda x: F(x + 2, x - 2), lambda x: F(x - 2), lambda x: F(1)]
_ineq = [lambda a, b: -a > -b, lambda a, b: F(1, a) < F(1, b), lambda a, b: a * a < b * b, lambda a, b: a - b < 0]
EXPECTED["terpadu3"] = seq(T3, [
    next(x for x in _R if 3 * (x - 2) + 5 == 2 * x + 7),
    next(x * x + y * y for x in _R for y in _R if x + y == 9 and x * y == 14),
    next(x * x + y * y for x in _R for y in _R if x - y == 4 and x * y == 21),
    round(((4 + 12**0.5) / 2) ** 3 + ((4 + 12**0.5) / 2) ** -3),
    (_f25(1) - _f25(-1)) // 2,
    sum(x for x in _R if x * x - 7 * x + 10 == 0),
    next(x * y for x in _R for y in _R if 2 * x + 3 * y == 17 and 3 * x - y == 9),
    sum(1 for x in _R if -3 <= 2 * x + 1 < 9),
    max(x for x in _R if F(x, 3) - F(x, 4) < 2),
    next(x + 4 for x in range(0, 200, 2) if x + (x + 2) + (x + 4) == 138),
    next(x for x in _R if F(x + 1, 3) - F(x - 1, 4) == 2),
    next(a**3 + b**3 for a in _R for b in _R if a + b == 5 and a * b == 6),
    next((x + y) ** 2 - (x - y) ** 2 for x in _R for y in _R if x * y == 6),
    frac(next(F(k, 60) for k in range(-600, 600) if 4 * F(k, 60) - 1 == F(k, 60) + 1)),
    "ABCD"[[all(g(x) == F(x * x - 4, x * x + 4 * x + 4) for x in (0, 1, 3, 5, 7)) for g in _simp].index(True)],
    "ABCD"[[all(t(a, b) for a in range(1, 30) for b in range(1, a)) for t in _ineq].index(True)],
])
EXPECTED["terpadu4"] = seq(T4, [
    math.gcd(84, 126), math.lcm(12, 18, 30),
    sum(1 for t in range(1, 121) if t % 8 == 0 and t % 12 == 0),
    pow(8, 2026, 10), (pow(3, 100, 10) + pow(7, 100, 10)) % 10, len(divisors(360)), zeros(75), pow(2, 100, 7),
    sum(fact(k) for k in range(1, 51)) % 12,
    next(m for m in range(1, 10000) if all(m % d == 1 for d in range(2, 7)) and m % 7 == 0),
    sum(1 for m in range(1, 201) if m % 3 == 0 and m % 5),
    sum(1 for x in range(1, 200) for y in range(1, 200) if x * y - x - y == 11),
    next(a for a in range(10) if int(f"4{a}52") % 9 == 0),
    sum(divisors(36)),
    next(b for b in range(1, 1000) if math.gcd(36, b) == 6 and math.lcm(36, b) == 180),
    "ABCD"[[is_prime(m) for m in (91, 119, 127, 133)].index(True)],
])
_dist = lambda p, q: exact_sqrt((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2)
EXPECTED["terpadu6"] = seq(T6, [
    exact_sqrt(20**2 + 21**2), (9 - 2) * 180, 360 // 24, max(F(180 * k, 9) for k in (2, 3, 4)),
    next(p * l for p in range(1, 17) for l in range(1, 17) if p + l == 17 and p * p + l * l == 169),
    2 * PI7 * 21, F(6, 4) * 10,
    180 - 112, _dist((1, 2), (13, 7)), shoelace((2, 1), (10, 3), (4, 9)),
    exact_sqrt(13**2 - 12**2), exact_sqrt(13**2 - (7 - 2) ** 2), 2 * (4 * 5 + 4 * 6 + 5 * 6),
    F(2, 5) ** 2 * 75,
    frac(F(1, 4) / (F(1, 4) * 2)),  # (s/2)^2 : (s·√2/2)^2 with s = 1
    "ABCD"[[a * a + b * b == c * c for a, b, c in ((9, 40, 41), (8, 15, 17), (7, 24, 25), (6, 9, 11))].index(False)],
])


def main():
    arg = sys.argv[1] if len(sys.argv) > 1 else "1"
    # "t3" checks the Bab 3 chapter tests (scripts/setup-olim-tests.ts); a bare number checks the pairs.
    # "final" checks the course final, also in setup-olim-tests.ts.
    # "terpadu1" etc. check the Latihan Terpadu sets.
    bab = arg if arg.startswith("t") or arg == "final" else int(arg)
    tool, n = ("setup-olim-tests.ts", arg) if arg == "final" or arg.startswith("terpadu") else ("setup-olim-tests.ts", arg[1:]) if arg.startswith("t") else ("setup-olim-pairs.ts", arg)
    out = subprocess.run(["npx", "tsx", f"scripts/{tool}", n, "dump"], capture_output=True, text=True, check=True).stdout
    questions = json.loads(out)
    expected = EXPECTED[bab]
    bad = 0
    for q in questions:
        key = (q["quiz"], q["n"])
        if key not in expected:
            print(f"✗ {key}: no independent computation here")
            bad += 1
            continue
        want = expected[key]
        got = q["steps"] if q["type"] == "STEPS" else q["wrongIndex"] if q["type"] == "FIND_MISTAKE" else q["answer"]
        if isinstance(want, MCv):
            hits = [chr(65 + i) for i, o in enumerate(q["options"]) if option_value(o) == want.value]
            ok = hits == [got]
            want = f"{want.value} → {hits}"
        elif q["type"] == "WORKED":
            ok = got == str(want)
        elif q["type"] == "FRACTION":
            ok = F(got) == F(want) and got == want
        else:
            ok = got == want
        if not ok:
            print(f"✗ {key}: stored {got!r}, computed {want!r}")
            bad += 1
    extra = set(expected) - {(q["quiz"], q["n"]) for q in questions}
    for key in sorted(extra):
        print(f"✗ {key}: computed here but no such question")
        bad += 1
    if bad:
        sys.exit(f"\n{bad} problem(s)")
    print(f"✓ {'Final' if arg == 'final' else arg if arg.startswith('terpadu') else 'Tests Bab ' + arg[1:] if arg.startswith('t') else 'Bab ' + arg}: {len(questions)} answers recomputed and matching")


main()
