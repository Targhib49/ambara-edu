"""Recomputes the answers of the new Intermediate Math after-lesson pairs
(scripts/content/math-bab<N>-pairs.ts) independently of the content file.
setup-math-pairs.ts validate checks that each key is accepted by the grader;
this checks that the key is mathematically right.

    python3 scripts/check-math-pairs.py
"""
from fractions import Fraction as F
from math import gcd, lcm, isqrt

checks = 0


def eq(label, got, want):
    global checks
    checks += 1
    assert got == want, f"{label}: computed {got!r}, content says {want!r}"


def divisors(n):
    return [d for d in range(1, n + 1) if n % d == 0]


def is_prime(n):
    return n > 1 and all(n % p for p in range(2, isqrt(n) + 1))


DAYS = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"]

# ── Bab 1 Sesi 1
eq("S1 W between -3..2", len([x for x in range(-10, 10) if -3 < x < 2]), 4)
eq("S1 W order", sorted([-3, 7, 0, -9, 2]), [-9, -3, 0, 2, 7])
eq("S1 C order desc 3rd", sorted([-2, 9, -17, 4, 0, -6], reverse=True)[2], 0)
eq("S1 C max x", max(x for x in range(-20, 20) if -7 < x < -2), -3)
eq("S1 C P,Q,between", (-3 - 4, -3 - 4 + 9, len(range(-7 + 1, 2))), (-7, 2, 8))

# ── Bab 1 Sesi 2
eq("S2 W", (-7 + 3, -5 + -6, 3 - -8, -2 - 7, -4 - -10, -3 + 8), (-4, -11, 11, -9, 6, 5))
eq("S2 C dasar", (-12 + 20, -3 - 5, 0 - -9), (8, -8, 9))
eq("S2 C smart", 47 + -18 + 53 + -82, 0)
eq("S2 C diver", (-18 + 7, -18 + 7 - 12), (-11, -23))
eq("S2 C positive", [-9 + 4, -3 - -8, 5 - 11, -2 + -1], [-5, 5, -6, -3])
eq("S2 C Nia", -15 + 6 - -4, -5)
eq("S2 C box", next(x for x in range(-50, 50) if -14 - x == 6), -20)
eq("S2 C city B", -4 + (9 - -13), 18)
eq("S2 C rounds", (15 - 22, 15 - 22 - 8, 15 - 22 - 8 + 11), (-7, -15, -4))

# ── Bab 1 Sesi 3
eq("S3 W", (4 * -6, -7 * -3, -36 // 4, -4 + 3 * -2, (-20) // (-4) * 2), (-24, 21, -9, -10, 10))
eq("S3 W sign", (-2) * 5 * (-1) * (-3) < 0, True)
eq("S3 C dasar", (-9 * 6, 72 // -8, (-1) ** 4, -5 * 0 * -12), (-54, -9, 1, 0))
eq("S3 C menengah", ((-3) * (-4) - 20, 18 - (-24) // 6, 7 * -12, 56 // -7), (-8, 22, -84, -8))
eq("S3 C chain", F(-2 * -3 * -4, -6) - -5, 9)
wrong = (12 * 5 - 46) // 2
eq("S3 C quiz blank", 20 - 12 - wrong, 1)
eq("S3 C mountain", (5 * -2, 7 + 5 * -2, next(k for k in range(20) if 7 - 2 * k == -5)), (-10, -3, 6))

# ── Bab 1 Sesi 4
eq("S4 W factors 24", [x for x in (5, 6, 8, 9) if 24 % x == 0], [6, 8])
eq("S4 W composites", [x for x in (17, 21, 2, 25) if not is_prime(x)], [21, 25])
eq("S4 W div3", [x for x in (412, 507, 1001, 82) if x % 3 == 0], [507])
eq("S4 W 60", 2 ** 2 * 3 * 5, 60)
eq("S4 W 16", len(divisors(16)), 5)
eq("S4 C not factor 48", [x for x in (6, 8, 9, 12) if 48 % x], [9])
eq("S4 C prime>30", next(n for n in range(31, 100) if is_prime(n)), 31)
eq("S4 C div5", [x for x in (135, 502, 940, 1051) if x % 5 == 0], [135, 940])
eq("S4 C 280", 2 ** 3 * 5 * 7, 280)
eq("S4 C 126", (2 * 3 ** 2 * 7, 2 ** 2 * 3 * 7), (126, 84))
eq("S4 C primes 40-60", len([n for n in range(41, 60) if is_prime(n)]), 5)
eq("S4 C pairs 18", [(-2) * (-9), (-3) * 6, (-6) * (-3), 1 * 18], [18, -18, 18, 18])
eq("S4 C 72", (2 ** 3 * 3 ** 2, len(divisors(72))), (72, 12))
eq("S4 C prime n", [n for n in (21, 39, 41, 51) if is_prime(n)], [41])

# ── Bab 1 Sesi 5
eq("S5 W", (gcd(12, 18), lcm(4, 6), gcd(12, 18), lcm(12, 18), lcm(15, 20), gcd(30, 45)), (6, 12, 6, 36, 60, 15))
eq("S5 C dasar", (gcd(28, 42), lcm(6, 15), lcm(2 ** 3 * 5, 2 * 3 * 5 ** 2), gcd(13, 26)), (14, 30, 600, 13))
eq("S5 C bells", lcm(6, 10, 15), 30)
g = gcd(360, 240)
eq("S5 C tiles", (g, (360 // g) * (240 // g)), (120, 6))
eq("S5 C laps", lcm(4, 6), 12)
eq("S5 C lcm from product", 432 // 6, 72)
eq("S5 C rem 1", next(n for n in range(2, 1000) if n % 4 == n % 6 == n % 9 == 1), 37)
eq("S5 C piket", DAYS[(0 + lcm(6, 8)) % 7], "Kamis")

# ── Bab 1 Sesi 6
eq("S6 W", ((-2) ** 3, -(4 ** 2), 9 ** 0, divmod(53, 8), DAYS[10 % 7], 29 % 6, 3 ** 2 - 17 // 5), (-8, -16, 1, (6, 5), "Kamis", 5, 6))
eq("S6 W only -16", [(-4) ** 2, -(4 ** 2), (-2) ** 4, 4 ** 2].count(-16), 1)
eq("S6 C dasar", (5 ** 3, (-1) ** 7, 75 // 8), (125, -1, 9))
eq("S6 C menengah", ((-3) ** 3 + 3 ** 3, 100 // 7 * 7 + 100 % 7, 3 ** 4, (9 + 100) % 24), (0, 100, 81, 13))
eq("S6 C units 7^14", 7 ** 14 % 10, 9)
eq("S6 C mixed", -(3 ** 2) + (-2) ** 3 * (-1) ** 5, -1)
eq("S6 C 2^n>1000", next(n for n in range(1, 30) if 2 ** n > 1000), 10)

# ── Bab 2 Sesi 7
eq("S7 W", (F(20, 28), F(4, 5), F(3, 4) * 100, 1 + F(3, 4), F(45, 100)), (F(5, 7), F("0.8"), 75, F(7, 4), F(9, 20)))
eq("S7 C dasar", (F(9, 25) * 100, F("-1.2")), (36, F(-6, 5)))
eq("S7 C 5/16", F(5, 16), F("0.3125"))
eq("S7 C midpoint", (F(1, 3) + F(1, 2)) / 2, F(5, 12))


def terminates(fr):
    d = fr.denominator
    for p in (2, 5):
        while d % p == 0:
            d //= p
    return d == 1


eq("S7 C repeating", [x for x in (F(7, 40), F(11, 12), F(3, 50), F(13, 20)) if not terminates(x)], [F(11, 12)])
eq("S7 C 0.2727", F(27, 99), F(3, 11))
eq("S7 C n/40", sum(terminates(F(n, 40)) for n in range(1, 40)), 39)
eq("S7 C 3.125", (F("3.125"), F("3.125") * 100), (F(25, 8), F("312.5")))

# ── Bab 2 Sesi 8
eq("S8 W", (F(3, 8) < F(1, 2), F(2, 5) > F(2, 7), (F(3, 4) * 12, F(5, 6) * 12), F(-1, 2) > F(-3, 4), F(3, 5) == F(60, 100)), (True, True, (9, 10), True, True))
eq("S8 W order", sorted([F("0.5"), F(2, 5), F("0.45")]), [F("0.4"), F("0.45"), F("0.5")])
eq("S8 W min", min([F("-0.2"), F(-1, 4), F(0), F("-0.15")]), F(-1, 4))
eq("S8 C less half", [x for x in (F(4, 7), F(5, 9), F(6, 13), F(7, 12)) if x < F(1, 2)], [F(6, 13)])
eq("S8 C dec", [F("0.09") > F("0.1"), F("0.3") < F("0.29"), F("0.45") > F("0.405"), F("1.2") < F("1.02")], [False, False, True, False])
eq("S8 C 5/8 vs 0.6", F(5, 8) > F("0.6"), True)
eq("S8 C order desc", sorted([F("0.8"), F(3, 4), F(7, 9), F(81, 100)], reverse=True), [F(81, 100), F("0.8"), F(7, 9), F(3, 4)])
eq("S8 C x/10", len([x for x in range(-50, 50) if F(1, 4) < F(x, 10) < F(4, 5)]), 5)
eq("S8 C neg order", sorted([F("-0.6"), F(-2, 3), F("-0.66"), F(-5, 8)]), [F(-2, 3), F("-0.66"), F(-5, 8), F("-0.6")])
eq("S8 C basket", max([("Ayu", F(18, 30)), ("Bela", F(55, 100)), ("Caca", F(5, 8)), ("Dita", F("0.58"))], key=lambda t: t[1])[0], "Caca")
eq("S8 C n/8", max(n for n in range(-50, 50) if F(n, 8) < F(5, 7)), 5)
eq("S8 C closest 1", min([F(7, 8), F(9, 10), F(11, 12), F(5, 6)], key=lambda x: 1 - x), F(11, 12))
eq("S8 C k/12", [k for k in range(-20, 20) if F(-1, 2) < F(k, 12) < F(-1, 3)], [-5])

# ── Bab 2 Sesi 9
eq("S9 W", (F(3, 7) + F(2, 7), F(1, 3) + F(1, 4), F(5, 6) - F(1, 2), F("3.6") + F("1.45"), F(-3, 4) + F(1, 2), F(2, 3) + F(1, 5)), (F(5, 7), F(7, 12), F(1, 3), F("5.05"), F(-1, 4), F(13, 15)))
eq("S9 W mixed", F(5, 2) + F(4, 3), F(23, 6))
eq("S9 W estimate", round(F(23, 8) + F(7, 6)), 4)
eq("S9 C dasar", (F(5, 8) - F(3, 8), F(2, 3) + F(1, 6), 7 - F("2.35"), F(-1, 3) - F(1, 3)), (F(1, 4), F(5, 6), F("4.65"), F(-2, 3)))
eq("S9 C menengah", (F(9, 4) + F(11, 6), F("-2.4") + F("3.15") - F("0.5"), round(F("6.9") - F(17, 8))), (F(49, 12), F("0.25"), 5))
eq("S9 C flour", (F(3, 2) + F(3, 4), 3 - F(3, 2) - F(3, 4)), (F(9, 4), F(3, 4)))
eq("S9 C box", F(3, 5) - F(-1, 10), F(7, 10))
eq("S9 C rope cm", (5 - F("1.75") - F("2.15")) * 100, 110)
eq("S9 C alt", 1 - F(1, 2) + F(1, 3) - F(1, 4), F(7, 12))

# ── Bab 2 Sesi 10
eq("S10 W", (F(2, 3) * F(3, 5), F(1, 2) * F(3, 4), 1 / F(4, 9), F(3, 4) / F(3, 8), F("0.3") * F("0.4"), F("2.4") / F("0.3"), F(-2, 3) * F(9, 4)), (F(2, 5), F(3, 8), F(9, 4), 2, F("0.12"), 8, F(-3, 2)))
eq("S10 C dasar", (F(4, 9) * F(3, 8), F(7, 8) / F(7, 16), F("0.25") * F("0.8"), 1 / F("0.2")), (F(1, 6), 2, F("0.2"), 5))
eq("S10 C menengah", (F(5, 3) * F(9, 4), F("3.15") / F("0.05"), F(25, 2) / F(5, 8)), (F(15, 4), 63, 20))
eq("S10 C >30", [x for x in (30 * F("0.75"), 30 / F("1.5"), 30 / F("0.6"), 30 * F(2, 3)) if x > 30], [50])
eq("S10 C chain", F(-2, 5) / F(-4, 15) + F(1, 2) * -3, 0)
eq("S10 C Rina", F(30000) / ((1 - F(2, 3)) * F(3, 4)), 120000)
eq("S10 C wire", (int(F("9.4") / F("1.5")), F("9.4") - 6 * F("1.5")), (6, F("0.4")))

# ── Bab 2 Sesi 11 (the two Python outputs are run for real)
from fractions import Fraction
eq("S11 W", (250 * F(10, 100), 60000 * F(25, 100), 120000 * F(15, 100), 120000 * F(85, 100), round(5.374, 1), F(9, 10) ** 2, F(50 - 40, 40) * 100), (25, 15000, 18000, 102000, 5.4, F(81, 100), 25))
eq("S11 W Fraction print", str(Fraction(1, 2) + Fraction(1, 3)), "5/6")
eq("S11 C dasar", (450 * F(30, 100), round(12.0583, 2), 1500000 * F(9, 10)), (135, 12.06, 1350000))
eq("S11 C menengah", (F(11, 10) * F(9, 10) * 100, F(40 - 34, 40) * 100, 2400000 * F(5, 100) / 2), (99, 15, 60000))
eq("S11 C float", 0.1 + 0.2 == 0.3, False)
eq("S11 C before discount", F(156000) / F(65, 100), 240000)
eq("S11 C promos", 200000 * F(7, 10) - 200000 * F(8, 10) * F(85, 100), 4000)
eq("S11 C back", 1 - 1 / F(125, 100), F(1, 5))

# ── Bab 3 Sesi 12
eq("S12 W", (F(3, 8), 24 // 12, 36 // 12, 45 // 9 * 4, 45 // 9 * 5, F(50, 100), F(150, 100), F(15, 3)), (F(3, 8), 2, 3, 20, 25, F(1, 2), F(3, 2), 5))
eq("S12 C dasar", (F(8, 12), 28 * F(4, 7), F("2.5") / 1, F(1, 6)), (F(2, 3), 16, F(5, 2), F(1, 6)))
eq("S12 C menengah", (20000 // 2 * 3, F(30, 120), 5 * 56 // 14, F(150, 10) * 3), (30000, F(1, 4), 20, 45))
eq("S12 C umur", next(t for t in range(100) if 35 + t == 2 * (10 + t)), 15)
eq("S12 C pq", F(5 + 3, 5 - 3), 4)
eq("S12 C kelereng", next(5 * k for k in range(1, 50) if 3 * k + 10 == 5 * k), 25)

# ── Bab 3 Sesi 13
eq("S13 W", (4 * 5, 10000 // 4, 10000 // 4 * 6, 4 * 15 == 6 * 10, F(2, 3) > F(3, 5), 3 * 5, 6000 // 3 * 7), (20, 2500, 15000, True, True, 15, 14000))
eq("S13 C dasar", (F(20 * 9, 36), F(9, 20) != F(3, 5), F(150, 15), 5 * 8), (5, True, 10, 40))
eq("S13 C kelas", max([("A", F(18, 24)), ("B", F(21, 28)), ("C", F(20, 25))], key=lambda x: x[1])[0], "C")
eq("S13 C menengah", (F("1.5") * F(10, 4), F("1.5") * 24 / 2, 36000 // 4 * 7), (F("3.75"), 18, 63000))
eq("S13 C dua bilangan", next(10 * k for k in range(1, 50) if 2 * (3 * k + 4) == 7 * k + 4), 40)
eq("S13 C kue", min(F(600, 250) * 20, F(1000, 400) * 20), 48)
eq("S13 C parkir", 5 * 3000 - (3000 + 4 * 2000), 4000)

# ── Bab 3 Sesi 14 (km = cm / 100000)
eq("S14 W", (F(100000, 100000), 5 * F(300000, 100000), 6 * 3, F(4, 12), 800000 // 2, F("2.4") * 50 / 100, 9 * F(10, 6)), (1, 15, 18, F(1, 3), 400000, F("1.2"), 15))
eq("S14 C dasar", (4 * F(2500000, 100000), F(21 * 20, 100), 14 * F(1, 2), [F(a, b) == F(2, 3) for a, b in ((8, 12), (6, 8), (10, 15), (5, 7))]), (100, F("4.2"), 7, [True, False, True, False]))
eq("S14 C menengah", (F(36 * 100000, 600000), F(15 * 400, 100), 75 * 100000 // 5, 12 ** 2 // 3 ** 2), (6, 60, 1500000, 16))
eq("S14 C peta B", F(8 * 300000, 800000), 3)
eq("S14 C ubin", (F(6 * 250, 100) / F(1, 2)) * (F(4 * 250, 100) / F(1, 2)), 600)
eq("S14 C cetak ulang", 45 * 100000 // 6, 750000)

# ── Bab 3 Sesi 15
eq("S15 W", (240 // 4, 65000 // 5, 65000 // 5 * 3, F(72, F("3.6")), F(19000, 5) < F(12000, 3), 8 * 10, 45 * (2 + F(1, 3)), F(120, 3)), (60, 13000, 39000, 20, True, 80, 105, 40))
eq("S15 C dasar", (1500 // 5, 20 * F("3.6"), 1800 // 60, 2400 // 6), (300, 72, 30, 400))
eq("S15 C minyak", min([("1", F(18000, 1)), ("2", F(34000, 2)), ("5", F(87500, 5))], key=lambda x: x[1])[0], "2")
eq("S15 C menengah", (F(100, 80) * 60, 180 // 12, 18 * 4), (75, 15, 72))
eq("S15 C tantangan", (F(450, 15 - 3), F(210, 40 + 30), F(400 + 200, F(72000, 3600))), (F("37.5"), 3, 30))

# ── Bab 3 Sesi 16 (the two Python outputs are run for real)
import io, contextlib
def run(code):
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        exec(code, {})
    return buf.getvalue().splitlines()
eq("S16 W", (F(40 * 3, 60), 6 * 10, F(60, 4), {x * y for x, y in ((1, 12), (2, 6), (3, 4), (4, 3))}, 50 * 16000, 480000 // 12000), (2, 60, 15, {12}, 800000, 40))
eq("S16 W python", run("harga = 2500\nfor n in [2, 4]:\n    print(n * harga)")[-1], "10000")
eq("S16 C dasar", (F(12 * 10, 15), 350000 // 17500), (8, 20))
eq("S16 C menengah", (F(3000000, 3000000 + 4500000) * 1500000, {x * y for x, y in ((2, 30), (3, 20), (5, 12))}, F(60 * 4, 3)), (600000, {60}, 80))
eq("S16 C python", run("for v in [20, 40, 60]:\n    print(v, 120 / v)")[1], "40 3.0")
eq("S16 C tantangan", (F(40 * 20, 50), (3240000 // 12000 - 200) * 11800, (1 - 1 / F(125, 100)) * 100), (16, 826000, 20))

# ── Bab 4 Sesi 17
eq("S17 W", (2 * 10 + 1, [2 * n + 1 for n in (1, 2, 3)]), (21, [3, 5, 7]))
eq("S17 C pensil", 12 * 4 + 3, 51)
eq("S17 C koefisien", 2 - 5 + 1 - 3, -5)
eq("S17 C segi enam", [5 * n + 1 for n in (1, 2, 3)], [6, 11, 16])
eq("S17 C huruf L", 2 * 15 - 1, 29)
eq("S17 C c", 6 + (-4), 2)

# ── Bab 4 Sesi 18
x = -4
eq("S18 W", (3 * 6 + 4, 10 - 2 * 7, x ** 2, -(x ** 2), 2 * 5 + 3 * -2, 3 * (-2) ** 2), (22, -4, 16, -16, 4, 12))
eq("S18 C dasar", (7 * 3 - 5, 4 + 5 * -2, 4 ** 2 + 2 * 4, 12 // 3 + 1, 3000 + 2000 * 5, 9 * 6), (16, -6, 24, 5, 13000, 54))
eq("S18 C menengah", (2 * (-3) ** 2 - 1, 3 * -1 - 2 * 5 + (-1) * 5, F(9, 5) * -10 + 32, 6 * F(1, 3) + 2, [5 - 2 * x for x in range(5)], F(72) * F("2.5")), (17, -18, 14, 4, [5, 3, 1, -1, -3], 180))
eq("S18 C stik", [k for k in (50, 31, 61, 100) if (k - 1) % 3], [50])
eq("S18 C bus", next(b for b in range(1, 20) if 14 * b >= 100), 8)
eq("S18 C tantangan", ((-5) ** 2 - 3 ** 2, (-1) ** 3 - (-1) ** 2 + (-1) - 1, all((n + 1) % 2 == 0 for n in range(1, 99, 2))), (16, -4, True))

# ── Bab 4 Sesi 19
eq("S19 W", (4 + 7, 9 - 1, (6 - 1, -2 + 5), F(1, 3) + F(1, 6), (0 ** 2 + 1, 2 * 0), (1 ** 2 + 1, 2 * 1)), (11, 8, (5, 3), F(1, 2), (1, 0), (2, 2)))
eq("S19 C dasar", (12 - 5 + 2, -4 + 1), (9, -3))
eq("S19 C menengah", (F(3, 4) - F(1, 3), F("2.4") - F("0.9") + 1, 2 * ((3 * 4 + 2) + (4 - 1)), 5 * 2 - 3), (F(5, 12), F("2.5"), 34, 7))
eq("S19 C 3n-6", [n for n in range(-5, 6) if 6 - 3 * n != 3 * n - 6][:1], [-5])
eq("S19 C tantangan", (sum(range(5)), 9 - 4, F(30 - 2, 7), (1 + 2) * 2 == 4 * 1 * 2), (10, 5, 4, False))

# ── Bab 4 Sesi 20 (an identity is checked at many x)
def same(f, g, xs=range(-6, 7)):
    return all(f(x) == g(x) for x in xs)
eq("S20 W", (same(lambda x: 4*(x+2), lambda x: 4*x+8), same(lambda y: -3*(y-5), lambda y: -3*y+15), same(lambda x: (x+4)*(x+2), lambda x: x*x+6*x+8),
             same(lambda x: 2*(x+3)+4*x, lambda x: 6*x+6), (1*4, 1+4), same(lambda x: -2*(3*x-4), lambda x: -6*x+8)), (True, True, True, True, (4, 5), True))
eq("S20 C dasar", (same(lambda a: 6*(a+4), lambda a: 6*a+24), same(lambda m: 3*(2*m-5), lambda m: 6*m-15), gcd(8, 20), same(lambda x: 5*(x+2)-2*x, lambda x: 3*x+10),
                   [same(f, lambda y: 12*y-18) for f in (lambda y: 6*(2*y-3), lambda y: 3*(4*y-6), lambda y: 2*(6*y-9), lambda y: 6*(2*y-18))]), (True, True, 4, True, [True, True, True, False]))
eq("S20 C menengah", (same(lambda x: 3*(2*x+1)-2*(x-4), lambda x: 4*x+11), same(lambda x: (x+5)*(x+3), lambda x: x*x+8*x+15), same(lambda x: (x+6)*(x-2), lambda x: x*x+4*x-12),
                      same(lambda x: (x+2)*(x+6), lambda x: x*x+8*x+12), same(lambda x: (x+3)**2, lambda x: x*x+6*x+9), same(lambda a: 4*(a+2)-3*(a-1), lambda a: a+11)), (True,)*6)
eq("S20 C tantangan", (51 * 49, next(x for x in range(1, 20) if (x+5)*(x+2) == 40), next(a for a in range(-10, 11) if same(lambda x: (x+a)*(x+4), lambda x: x*x+9*x+20)),
                       same(lambda x: (x+4)**2 - x*x, lambda x: 8*x+16), next(k for k in range(-10, 11) if same(lambda x: 3*(2*x-k)+5, lambda x: 6*x-7))), (2499, 3, 5, True, 4))

# ── Bab 4 Sesi 21
eq("S21 W", (900 - 2 * 120, (4 - 1, 50000 + 30000 * 3), next(x for x in range(1, 20) if 20000 + 5000 * x == 10000 * x), 500 // 20, 15000 + 10000 * 3), (660, (3, 140000), 4, 25, 45000))
eq("S21 C dasar", (50000 + 8000 * 5, 24 - F("1.5") * 6, F(24) / F("1.5"), 9000 + 4000 * 5, [((2 * n + 10) // 2 - n) for n in range(10)]), (90000, 15, 16, 29000, [5] * 10))
eq("S21 C menengah", (next(b for b in range(1, 20) if 150000 + 50000 * b == 80000 * b), 150000 + 50000 * 3 > 80000 * 3, next(a for a in range(1, 30) if 6 * a + 4 == 64),
                      all(9000 + 4000 * (k - 1) == 4000 * k + 5000 for k in range(1, 20)), 2400 // 150, 75000 // 6000), (5, True, 10, True, 16, 12))
eq("S21 C tantangan", (next(t for t in range(100) if 500 + 15 * t == 800 - 10 * t), next(k for k in range(1, 20) if 4000 * k + 5000 < 6000 * k),
                       all((4 * n + 8) // 4 - 2 == n for n in range(20)), next(l for l in range(1, 30) if 6 * l + 6 == 54), next(m for m in range(30) if 40 + 12 * m > 150)), (12, 3, True, 8, 10))

# ── Bab 4 Sesi 22
def run(code, stdin=""):
    import io, contextlib, sys
    out = io.StringIO(); sys.stdin = io.StringIO(stdin)
    with contextlib.redirect_stdout(out): exec(code, {})
    sys.stdin = sys.__stdin__
    return out.getvalue().strip()
term = lambda a, b, n: a + (n - 1) * b
eq("S22 W", ([term(3, 4, n) for n in (1, 2)] == [4 * n - 1 for n in (1, 2)], 6 * 10 - 1, (7, term(2, 7, 20)), next(n for n in range(1, 99) if 4 * n + 1 == 45),
             all((2 * n + 8) // 2 - n == 4 for n in range(50)), run("def g(n):\n    return 3 * n - 1\n\nprint(g(5))")), (True, 59, (7, 135), 11, True, "14"))
eq("S22 C dasar", (same(lambda n: term(9, 5, n), lambda n: 5 * n + 4, range(1, 20)), term(8, 3, 30), term(30, -4, 6), all((5 * n + 15) // 5 - n == 3 for n in range(50)),
                   run("def h(x):\n    return 2 * x + 7\n\nprint(h(3))"), run("print(2 * (5 + 1) == 2 * 5 + 2)"), [2 * n + 5 for n in range(1, 5)], 46 // 2), (True, 95, 10, True, "13", "True", [7, 9, 11, 13], 23))
eq("S22 C menengah", (next(n for n in range(1, 99) if term(7, 6, n) == 121), any(term(4, 5, n) == 100 for n in range(1, 99)), next(n for n in range(1, 99) if term(75, -7, n) < 0),
                      run("for n in [1, 2, 3]:\n    print(n * n == 3 * n - 2)").split(), term(20, 3, 12), (6 * 1 + 4, term(4, 6, 10)),
                      [(3 * n + 18) // 3 - n for n in range(5)]), (20, False, 12, ["True", "True", "False"], 53, (10, 58), [6] * 5))
sol = "a = int(input())\nb = int(input())\nn = int(input())\nprint(a + (n - 1) * b)"
eq("S22 C tantangan", (next(n for n in range(1, 99) if term(3, 5, n) == term(52, -2, n)), (10 * 37 - 3 * 37 + 21) // 7, max(n for n in range(1, 99) if term(25, -3, n) > 0),
                       same(lambda n: 2 * (n + 5) - n, lambda n: n + 10), [run(sol, i) for i in ("2\n5\n10", "40\n-3\n10", "100\n-7\n15", "1\n1\n1000", "9\n0\n5")]),
   (8, 40, 9, True, ["47", "13", "2", "1000", "9"]))

# ── Bab 5 Sesi 23 (angles in degrees; clock: minute 6°/min, hour 30°/h + 0.5°/min)
def clock(h, m):
    d = abs((h % 12) * 30 + m * 0.5 - m * 6)
    return min(d, 360 - d)
eq("S23 W", (90 - 34, 180 - 58, (41, 180 - 41), 360 - 120 - 100, clock(1, 0), next((x, x + 20) for x in range(181) if x + x + 20 == 180)), (56, 122, (41, 139), 140, 30, (80, 100)))
eq("S23 C dasar", (90 - 61, 180 - 99, 25 + 65, 180 - 128, clock(8, 0), 360 // 6), (29, 81, 90, 52, 120, 60))
eq("S23 C menengah", (next(2 * p for p in range(181) if 3 * p == 180), next(x for x in range(91) if x + x + 20 == 90), next(4 * a + 10 for a in range(100) if 4 * a + 10 == 6 * a - 30),
                      next(3 * x for x in range(100) if 6 * x + 90 == 360), (65, 180 - 65), 360 - clock(5, 0), all((90 - x) + (180 - x) == 270 - 2 * x for x in range(1, 90))), (120, 35, 90, 135, (65, 115), 210, True))
eq("S23 C tantangan", (next(x for x in range(91) if 180 - x == 3 * (90 - x)), clock(3, 30), 180 - 50 - 70, clock(6, 20), next(x for x in range(91) if x - (90 - x) == 24)), (45, 75, 60, 70, 57))
eq("S23 PDF", (clock(4, 0), clock(2, 30), clock(3, 15), next(k for k in range(50) if 5 * k - 20 == 3 * k + 10), next(x for x in range(91) if 6 * x == 180)), (120, 105, 7.5, 15, 30))

# ── Bab 5 Sesi 24: figure angles 1..8 — odd = a, even = 180 - a (transversal on two parallels)
def eight(k, v):
    a = v if k % 2 else 180 - v
    return {i: (a if i % 2 else 180 - a) for i in range(1, 9)}
eq("S24 W", (eight(1, 75)[5], eight(1, 75)[6], next(x for x in range(90) if 2 * x + 20 == 80), 180 - 54), (75, 105, 30, 126))
eq("S24 C dasar", (eight(3, 81)[5], eight(4, 112)[5], eight(7, 44)[1], eight(2, 139)[7], sum(1 for v in eight(1, 50).values() if v == 50)), (81, 68, 44, 41, 4))
eq("S24 C menengah", (next(7 * x - 12 for x in range(60) if 7 * x - 12 == 4 * x + 24), next(3 * p + 10 for p in range(60) if 5 * p + 5 == 180), next(x for x in range(90) if x + 30 + 2 * x + 15 == 180),
                      next((4 * y, y + 30) for y in range(60) if 5 * y + 30 == 180), 104 + 76, 28 + 51, eight(4, 72)[1]), (72, 115, 45, (120, 60), 180, 79, 108))
eq("S24 C tantangan", ((180 - 145) + (180 - 150), next(4 * b for b in range(1, 90) if 5 * b == 180), next(5 * a for a in range(60) if 8 * a + 20 == 180), 180 - 115 != 70), (65, 144, 100, True))
eq("S24 PDF", (eight(6, 128)[1], eight(2, 108)[1], next(5 * x - 20 for x in range(60) if 5 * x - 20 == 3 * x + 30), next((2 * a, 3 * a) for a in range(60) if 5 * a == 180), (180 - 130) + (180 - 120)), (52, 72, 105, (72, 108), 110))

# ── Bab 5 Sesi 25: triangle 180, quadrilateral 360, exterior = sum of remote interiors
ratio = lambda parts, total: [total * q // sum(parts) for q in parts]
eq("S25 W", (180 - 70 - 45, 90 - 27, 180 // 3, 180 - 2 * 72, 38 + 57, 360 - 300, (75, 180 - 75), ratio([1, 1, 2], 180)), (65, 63, 60, 36, 95, 60, (75, 105), [45, 45, 90]))
eq("S25 C dasar", (180 - 81 - 44, 90 - 61, (180 - 80) // 2, 52 + 73, 360 - 75 - 105 - 100, [sum(t) == 180 for t in ((50, 60, 80), (40, 60, 80), (90, 45, 45), (20, 20, 140))], 180 - 124), (55, 29, 50, 125, 80, [False, True, True, True], 56))
eq("S25 C menengah", (max(ratio([1, 2, 6], 180)), 110 - 46, next(3 * x - 10 for x in range(60) if 6 * x == 180), next(p for p in range(90) if 5 * p == 180), (180 - 30) / 2, max(ratio([1, 2, 3, 4], 360)), 360 - 220 - 60), (120, 64, 80, 36, 75, 144, 80))
eq("S25 C tantangan", (4 * 180, 720 // 6, 3 * 180 - 180, 180 - 35 - 70), (720, 120, 360, 75))
eq("S25 PDF", (180 - 52 - 71, (180 - 50) // 2, 140 - 60, (360 - 170) // 2, ratio([2, 3, 4], 180), 180 - 47 - 68, (180 - 40) // 2, 125 - 50, 360 - 290, 540 // 5, 180 - 60, 180 - 80), (57, 65, 80, 95, [40, 60, 80], 65, 70, 75, 70, 108, 120, 100))

# ── Bab 5 Sesi 26: similarity of rectangles/triangles (exact fractions)
from fractions import Fraction as Fr
sim = lambda a, b: Fr(b[0], a[0]) == Fr(b[1], a[1])
eq("S26 W", (sim((2, 3), (4, 6)), 12 // 4, 8 * Fr(10, 5), sim((6, 6), (6, 9)), (Fr(6, 3), 5 * Fr(6, 3)), 18 * Fr(4, 12)), (True, 3, 16, False, (2, 10), 6))
eq("S26 C dasar", ([sim((3, 4), x) for x in ((9, 12), (5, 6), (6, 7), (4, 5))], Fr(9, 2), 7 * Fr(12, 4), 10 * Fr(1, 2), 25 * Fr(1, 5)), ([True, False, False, False], Fr(9, 2), 21, 5, 5))
eq("S26 C menengah", (12 * Fr(6, 8), 10 * Fr(6, 8), 6 * Fr(15, 9), 4 * Fr(9, 6), Fr(9, 6) == Fr(15, 10) == Fr(3, 2), 60 * Fr(10, 40), [sim((2, 5), x) for x in ((6, 15), (4, 10), (3, 6), (5, 12))]),
                     (9, Fr(15, 2), 10, 6, True, 15, [True, True, False, False]))
eq("S26 C tantangan", (Fr(12 * 15, 4 * 5), 2 * (8 + 28), round(7 / 3, 2), sim((6, 8), (8, 10)), 5 * Fr(48, 16)), (9, 72, 2.33, False, 15))
eq("S26 PDF", (180 * Fr(10, 120), sim((120, 180), (100, 160)), (6 * Fr(10, 4), 5 * Fr(10, 4)), 5 * Fr(20, 8), 9 * Fr(4, 6), 4 * Fr(25, 10), round(297 / 210, 2), round(210 / 148.5, 2)), (15, False, (15, Fr(25, 2)), Fr(25, 2), 6, 10, 1.41, 1.41))

# ── Bab 5 Sesi 27: similar triangles (nested: BC = DE·AB/AD; bow-tie: DE = AB·CE/AC)
def sss(a, b):
    a, b = sorted(a), sorted(b)
    r = {Fr(y).limit_denominator() / Fr(x).limit_denominator() for x, y in zip(a, b)}
    return r.pop() if len(r) == 1 else None
third = lambda x, y: 180 - x - y
nest = lambda ad, ab, de: Fr(de) * Fr(ab) / Fr(ad)
eq("S27 W", (max(35, 80, third(35, 80)), sss((3, 5, 6), (9, 15, 18)), nest(2, 6, 3), nest(5, 10, 4), nest(2, 6, 3), 7 * Fr(8, 4)), (80, 3, 9, 8, 9, 14))
eq("S27 C dasar", (sorted((30, 70, third(30, 70))) == sorted((70, 80, third(70, 80))), sorted((55, 60, third(55, 60))) == sorted((55, 70, third(55, 70))), sss((2, 3, 4), (6, 8, 4)), nest(4, 12, 5), nest(3, 9, 2), nest(5, 10, 4), 6 * Fr(8, 12)), (True, False, 2, 15, 6, 8, 4))
eq("S27 C menengah", (6 * Fr(10, 4), 6 * Fr(10, 4) - 6, Fr(9, 2) / Fr(9, 6), nest(2, 6, 3), 8 * Fr(15, 10), round(6 / 9, 2)), (15, 9, 3, 9, 12, 0.67))
eq("S27 C tantangan", (Fr(6 * 6, 10), 20 * Fr(2, 5), 9 * Fr(63, 21), next(Fr(ab, 10) * Fr(7, 3) for ab in range(1, 200) if Fr(ab, 10) * Fr(10, 3) == 15)), (Fr(18, 5), 8, 27, Fr(21, 2)))
eq("S27 PDF", (sss((4, 7, 6), (10.5, 9, 6)), nest(4, 10, 5), 16 * Fr(3, 12), 3 * Fr(6, 4), nest(3, 9, 4), sss((4, 6, 8), (9, 12, 6)), Fr(2, 1) / Fr(16, 5) * Fr(12, 5), 4 * Fr(2, 1) / Fr(16, 5)), (Fr(3, 2), Fr(25, 2), 4, Fr(9, 2), 12, Fr(3, 2), Fr(3, 2), Fr(5, 2)))

# ── Bab 5 Sesi 28: indirect measurement + the Python similarity checker
SEB = "def sebangun(s1, s2):\n    a, b, c = sorted(s1)\n    p, q, r = sorted(s2)\n    return p * b == q * a and p * c == r * a\n"
seb = lambda x, y: run(SEB + f"print(sebangun({x}, {y}))")
eq("S28 W", (15 * Fr(2, 3), 12 * Fr(15, 10) / 3, 3 * Fr(24, 4), run("print(sorted([8, 3, 5]))"), seb([2, 2, 3], [4, 4, 6]), (4 * 2, 20 // 2)), (10, 6, 18, "[3, 5, 8]", "True", (8, 10)))
eq("S28 C dasar", (Fr(9) / Fr(12, 10), 2 * Fr(25, 40), 15 * Fr(14, 10) / 2, 7 * Fr(40, 8), run("print(sorted([12, 5, 13]))"), seb([1, 2, 2], [3, 6, 6]), seb([2, 4, 5], [4, 8, 9])), (Fr(15, 2), Fr(5, 4), Fr(21, 2), 35, "[5, 12, 13]", "True", "False"))
eq("S28 C menengah", (30 * Fr(16, 10) / 2, 6 / Fr(15, 10) * Fr(1, 2), 18 * Fr(15, 10) / 9, 10 * Fr(15, 10) / 2, run("k = 1 / 1.25\nprint(10 * k)"), 45 / Fr(30, 6)), (24, 2, 3, Fr(15, 2), "8.0", 9))
eq("S28 C tantangan", (8 * (Fr(45, 10) / 6), round(4.8 / 1.8, 2), run("print(0.1 * 3)"), 50), (6, 2.67, "0.30000000000000004", 50))
SOL = "a, b, c = sorted(map(int, input().split()))\np, q, r = sorted(map(int, input().split()))\nif p * b == q * a and p * c == r * a:\n    print(\"sebangun\")\nelse:\n    print(\"tidak\")"
eq("S28 C code", [run(SOL, i) for i in ("3 4 5\n10 6 8", "2 3 4\n4 6 9", "7 7 7\n2 2 2", "5 12 13\n39 15 36", "3 3 5\n6 6 9", "4 6 8\n4 6 8")], ["sebangun", "tidak", "sebangun", "sebangun", "tidak", "sebangun"])
eq("S28 editors", (seb([5, 12, 13], [15, 36, 39]), run("mata = 1.6\nke_cermin = 2\ncermin_ke_gedung = 10\nprint(cermin_ke_gedung * mata / ke_cermin)")), ("True", "8.0"))
eq("S28 PDF", (12 * Fr(15, 10) / 2, 6 / Fr(8, 10), 16 * Fr(15, 10) / 2, 6 * Fr(20, 5), 8 / Fr(16, 10), 10 * Fr(16, 10) / 2, 2 * Fr(18, 30), 5 * Fr(30, 6), seb([5, 12, 13], [26, 10, 24]), seb([1, 1, 1], [7, 7, 7]), seb([3, 3, 5], [6, 6, 9]), 9 * Fr(1, 2), Fr(9, 2) * Fr(8, 10)),
   (9, Fr(15, 2), 12, 24, 5, 8, Fr(6, 5), 25, "True", "True", "False", Fr(9, 2), Fr(18, 5)))

# ── Bab 6 Sesi 29: tallies, ranges, groups, percents
from collections import Counter
pets = "kucing ikan kucing burung kucing ikan kucing anjing ikan kucing burung kucing".split()
shoe = [37, 38, 38, 39, 37, 38, 40, 38, 39, 37]
mandi = [5, 8, 12, 7, 15, 10, 6, 9, 11, 14, 4, 13, 8, 10, 16, 7]
pct = lambda a, b: Fr(a * 100, b)
eq("S29 W", (Counter(pets)["kucing"], 3 + 5 + 4 + 2, max([4, 9, 6, 12, 7, 5]) - min([4, 9, 6, 12, 7, 5]), (5 + 4, pct(9, 20)), pct(10, 25)), (6, 14, 8, (9, 45), 40))
eq("S29 C dasar", (Counter(shoe)[38], max(shoe) - min(shoe), max({2: 1, 3: 4, 4: 6, 5: 3}.items(), key=lambda kv: kv[1])[0], 6 + 3, 5 + 5 + 3), (4, 3, 4, 9, 13))
eq("S29 C menengah", (sum(10 <= x <= 14 for x in mandi), sum(5 <= x <= 9 for x in mandi), pct(8 + 4 + 2, 20), max([6, 11, 3, 9, 14, 8]) - min([6, 11, 3, 9, 14, 8]), 40 - 14 - 6 - 8), (6, 7, 70, 11, 12))
eq("S29 C tantangan", (next(3 * v for v in range(30) if 4 * v == 26 - 6), 10 - 8, pct(9, 20) - pct(12, 32), (7 * 5 + 4 + 6) // 5, (7 * 5 + 4 + 6) % 5), (15, 2, Fr(15, 2), 9, 0))
saudara = [2, 1, 1, 0, 3, 2, 1, 2, 4, 1, 0, 2, 1, 3, 1, 2, 1, 3, 0, 1, 2, 3, 1, 2]
trip = [5, 8, 12, 15, 15, 18, 20, 22, 25, 25, 27, 30, 32, 35, 38, 40, 12, 9, 17, 28]
skor = [3, 7, 12, 15, 18, 21, 22, 25, 9, 14, 27, 11, 16, 4, 19]
step = [4, 7, 8, 6, 9, 12, 5, 7, 8, 10, 11, 6, 7, 9]
eq("S29 PDF", (sorted(Counter(saudara).items()), sorted(Counter(x // 10 for x in trip).items()), round(7 / 24 * 100), sorted(Counter("J S M M A J M S M J A M S M J M A M S M".split()).items()),
               sorted(Counter(x // 10 for x in skor).items()), (sum(x >= 8 for x in step), max(step) - min(step), sorted(Counter((x - 4) // 3 for x in step).items())), next((12 - 0, 6) for k in [6] if 3 * k == 30 - 8 - 4)),
   ([(0, 3), (1, 9), (2, 7), (3, 4), (4, 1)], [(0, 3), (1, 6), (2, 6), (3, 4), (4, 1)], 29, [("A", 3), ("J", 4), ("M", 9), ("S", 4)], [(0, 4), (1, 7), (2, 4)], (7, 8, [(0, 4), (1, 7), (2, 3)]), (12, 6)))

# ── Bab 6 Sesi 30: data types (percents and ranges)
eq("S30 W", (max({"IPA": 6, "Matematika": 8, "Bahasa": 4, "Seni": 2}.values()), pct(8, 20)), (8, 40))
eq("S30 C", (pct(14, 40), Fr("6") - Fr("0.8"), 12 + 30 + 8 + 25 + 15, 32 - (Fr(125, 1000) * 32 + Fr(25, 100) * 32)), (35, Fr(26, 5), 90, 20))
eq("S30 PDF", (pct(12, 30), 6 - 2, 2 + 3 + 3 + 4 + 2 + 5 + 3 + 6, pct(10, 25), (30 - 8, 15 + 8 + 22 + 30 + 12 + 18)), (40, 4, 28, 40, (22, 105)))

# ── Bab 6 Sesi 31: pictograms, line charts, truncated axes
uks = [4, 9, 7, 15, 6]
eq("S31 W", (7 * 3, Fr(7, 2) * 10, max(uks), uks[3] - uks[2], (3 * 8, Fr(3, 2) * 8)), (21, 35, 15, 8, (24, 12)))
eq("S31 C dasar", (4 * 6, Fr(5, 2) * 6, 4 * 6 + Fr(5, 2) * 6 + 5 * 6, uks[3] - uks[4], max(range(4), key=lambda i: uks[i + 1] - uks[i])), (24, 15, 69, 9, 2))
eq("S31 C menengah", (Fr(40, 5), Fr(42, 12), Fr(64 - 58, 60 - 58), Fr(4, 1) * 5 + Fr(5, 2), (30 + 26) / 2), (8, Fr(7, 2), 3, Fr(45, 2), 28))
eq("S31 C tantangan", (Fr(5, 2) * Fr(78, Fr(13, 2)), (18 - 12) + (24 - 15), Fr(13, 4) * 20), (30, 15, 65))
eq("S31 PDF", ([k * 5 for k in (4, 6, Fr(5, 2), 5)], 30 - Fr(25, 2), [k * 4 for k in (5, 3, Fr(9, 2), 2, 6)], sum(k * 4 for k in (5, 3, Fr(9, 2), 2, 6)), (Fr(960 - 900, 40), Fr(1020 - 900, 40)), round((1020 - 960) / 960 * 100, 1),
               max(range(5), key=lambda i: [10, 15, 40, 55, 20, 45][i + 1] - [10, 15, 40, 55, 20, 45][i]), min(range(5), key=lambda i: [10, 15, 40, 55, 20, 45][i + 1] - [10, 15, 40, 55, 20, 45][i]), (52 - 45, 48 - 45), Fr(54, Fr(9, 2)),
               max(range(10), key=lambda i: [0, 0, .5, 1.5, 3, 5, 6.5, 7.5, 8.2, 8.6, 9][i + 1] - [0, 0, .5, 1.5, 3, 5, 6.5, 7.5, 8.2, 8.6, 9][i])),
   ([20, 30, Fr(25, 2), 25], Fr(35, 2), [20, 12, 18, 8, 24], 82, (Fr(3, 2), 3), 6.2, 1, 3, (7, 3), 12, 4))

# ── Bab 6 Sesi 32: bar and double-bar charts
panen = {"cabai": 12, "tomat": 30, "terong": 18, "kangkung": 24, "bayam": 6}
a7, b7 = [8, 14, 11, 9], [12, 10, 11, 15]
eq("S32 W", (panen["tomat"] - panen["cabai"], panen["tomat"] // panen["bayam"], sum(panen.values()), (sum(a7), sum(b7))), (18, 5, 90, (42, 48)))
eq("S32 C dasar", (panen["kangkung"] - panen["terong"], round(30 / 90 * 100), [k for k, v in panen.items() if v * 2 == panen["kangkung"]], b7[3] - a7[3], [i for i in range(4) if a7[i] == b7[i]]), (6, 33, ["cabai"], 6, [2]))
eq("S32 C menengah", (sum(b > a for a, b in zip(a7, b7)), max(range(4), key=lambda i: abs(a7[i] - b7[i])), 30 - 4 - 9 - 11 - 2, max(84 - 78, 81 - 76), Fr(36, 9) * Fr(3, 2)), (2, 3, 4, 6, 6))
eq("S32 C tantangan", (120 + 5 * 3, next(2 * b for b in range(40) if 4 * b + 20 == 80), pct(8, 20) - pct(14, 40), 60 // 5), (135, 30, 5, 12))
teh, jus = [30, 25, 35, 28, 40], [18, 22, 20, 30, 24]
P, Q = [280, 250, 210, 150, 90, 60], [180, 200, 230, 190, 120, 70]
eq("S32 PDF", ([i for i in range(5) if jus[i] > teh[i]], max(range(5), key=lambda i: teh[i] - jus[i]), (sum(teh), sum(jus)), 46 + 38 + 22 + 14 + 9, round(46 / 129 * 100), 38 - 9, (14 + 9 + 5 + 7, pct(14, 35)),
               (max(range(4), key=lambda i: abs([12, 15, 10, 18][i] - [14, 11, 16, 13][i])), sum([12, 15, 10, 18]), sum([14, 11, 16, 13])), 100 - 22 - 30 - 25, 100 - 16, (P.index(max(P)), Q.index(max(Q)), sum(q > p for p, q in zip(P, Q)), sum(P), sum(Q))),
   ([3], 4, (158, 114), 129, 36, 29, (35, 40), (2, 55, 54), 23, 84, (0, 2, 4, 1040, 990)))

# ── Bab 6 Sesi 33: pie charts (central angle = f/n · 360)
ang = lambda f, n: Fr(f * 360, n)
eq("S33 W", (Fr(90, 360) * 100, Fr(20, 100) * 360, ang(10, 30), Fr(360, 60), 360 - 150 - 120, Fr(30, 100) * 200, (ang(8, 24), ang(10, 24))), (25, 72, 120, 6, 90, 60, (120, 150)))
eq("S33 C dasar", (Fr(180, 360) * 100, Fr(54, 360) * 100, Fr(40, 100) * 360, ang(15, 45), 360 - 290, Fr(20, 100) * 150, Fr(30, 100) * 360), (50, 15, 144, 120, 70, 30, 108))
eq("S33 C menengah", (15 * Fr(360, 60), Fr(35, 100) * 400000, ang(20, 72), [Fr(p, 100) * 360 for p in (25, 35, 40)], Fr(63, 360) * 100, Fr(135 - 45, 360) * 80), (90, 140000, 100, [90, 126, 144], Fr(35, 2), 20))
eq("S33 C tantangan", (Fr(99, 360) * 40 - Fr(150, 360) * 24, Fr(4, 9) * 360, ang(24 - 8 - 7, 24), Fr(126, Fr(84, 14)), 60 + 45 + 30), (1, 160, 135, 21, 135))
eq("S33 PDF", ([ang(f, 36) for f in (15, 9, 6, 6)], [ang(f, 40) for f in (16, 10, 8, 6)], [Fr(a, 360) * 100 for a in (180, 36, 108, 270)], [Fr(p, 100) * 360 for p in (20, 45, 35, 5, Fr(125, 2))], [ang(f, 24) for f in (6, 4, 10, 4)],
               [Fr(p, 100) * 20000 for p in (45, 30, 25)], 360 - 120 - 90 - 75, 12 * Fr(360, 40), (Fr(120, 360) * 30, Fr(96, 360) * 45), [Fr(p, 100) * 360 for p in (40, 25, 20, 10, 5)], (Fr(40, 100) * 600, Fr(10, 100) * 600), round(180 / 540 * 100)),
   ([150, 90, 60, 60], [144, 90, 72, 54], [50, 10, 30, 75], [72, 162, 126, 18, 225], [90, 60, 150, 60], [9000, 6000, 5000], 75, 108, (10, 12), [144, 90, 72, 36, 18], (240, 60), 33))

# ── Bab 6 Sesi 34: Python data tools
eq("S34 W", (run("data = [3, 5, 3, 3, 8]\nprint(data.count(3))"), run("data = [3, 5, 3, 3, 8]\nprint(len(data))"), run('print("#" * 3)'), list(range(2, 6)), run("f = 6\nn = 24\nprint(f * 360 / n)"), run("data = [4, 9, 6, 2, 7]\nprint(max(data))\nprint(max(data) - min(data))").split()), ("3", "5", "###", [2, 3, 4, 5], "90.0", ["9", "7"]))
pets = "data = ['kucing', 'ikan', 'kucing', 'burung', 'kucing', 'ikan']\n"
eq("S34 C", (run(pets + "print(data.count('kucing'))"), run(pets + "print(len(data))"), round(float(run(pets + "print(data.count('ikan') * 100 / len(data))")), 2), run('print("*" * 4)'), list(range(1, 6)), run("print(18 * 360 / 40)"),
             run("nilai = [70, 85, 90, 70, 60, 85, 70]\nprint(nilai.count(70) + nilai.count(85))"), run('skor = [2, 4, 4, 5]\nfor s in range(2, 6):\n    print(s, "#" * skor.count(s))').splitlines()[1], run("print(6 * 100 / 20)"),
             run("gelas = [8, 5, 9, 8, 6, 10, 7]\nprint(gelas.count(8) + gelas.count(9) + gelas.count(10))"), round(3 * round(100 / 3, 1), 1), run("print(7 * 360 / 21)")),
   ("3", "6", 33.33, "****", [1, 2, 3, 4, 5], "162.0", "5", "3 ", "30.0", "4", 99.9, "120.0"))
TOP = "data = input().split()\nterbaik = data[0]\nfor x in data:\n    if data.count(x) > data.count(terbaik):\n        terbaik = x\nprint(terbaik, data.count(terbaik))"
eq("S34 C code", [run(TOP, i) for i in ("teh jus teh air teh", "merah biru biru hijau merah biru", "a b a b", "kucing", "x y z z y z", "bola bola raket raket raket bola")], ["teh 3", "biru 3", "a 2", "kucing 1", "z 3", "bola 3"])
eq("S34 >= variant", run(TOP.replace(" > ", " >= "), "a b a b"), "b 2")
eq("S34 PDF", (run('data = ["roti"] * 9 + ["x"] * 15\nn = len(data)\nf = data.count("roti")\nprint("roti", f, f * 100 / n, f * 360 / n)'), [pct(f, 40) for f in (18, 12, 6, 4)], [ang(f, 40) for f in (18, 12, 6, 4)], sum(x >= 8 for x in [6, 8, 5, 7, 8, 4, 6, 9, 8, 7, 3, 8, 6, 7, 10, 8, 5, 6, 7, 8])),
   ("roti 9 37.5 135.0", [45, 30, 15, 10], [162, 108, 54, 36], 8))

print(f"✓ {checks} checks passed")
