/**
 * Chapter 4: Operator Overloading — follows lecture deck 4. MCU Lab: a
 * 4-bit binary counter (a Nibble class) shown on the LEDs and the display.
 */
import { cpp, md } from "./cpp-build";
import { COMPILE, type CppChapter, type CppChapterTest } from "./cpp-quiz";
import { LEDS, TOP, sv, type Paired } from "./cpp-common";

// ---------------------------------------------------------------------------
// 4.1 Operators as functions

const PLUS_TRACE = cpp(`
#include <iostream>
using namespace std;

class Vec {
public:
    Vec(int x, int y) : x(x), y(y) { }
    Vec operator+(const Vec& other) const {
        return Vec(x + other.x, y + other.y);
    }
    void print() const { cout << "(" << x << ", " << y << ")" << endl; }
private:
    int x, y;
};

int main() {
    Vec a(1, 2), b(10, 20);
    Vec c = a + b;
    c.print();
    return 0;
}`);

const lesson1: Paired = {
  lesson: {
    title: "4.1 Operators as functions",
    blocks: [
      md(
        "## a + b is a function call",
        "",
        "For `int`s, `+` is built in. For your own classes, you can give `+` a meaning by writing a function called **`operator+`**. Then",
        "",
        "```cpp",
        "Vec c = a + b;          // what you write",
        "Vec c = a.operator+(b); // what C++ calls",
        "```",
        "",
        "When `operator+` is a **member function**, the left operand (`a`) is the object it is called on and the right operand (`b`) is the parameter. Take the parameter by `const&` (no copy, no change), make the function `const` (it doesn't change `a`), and **return a new object** by value: `a + b` changes neither `a` nor `b`.",
        "",
        "> **On a microcontroller.** Fixed-point numbers, vectors from an accelerometer, timestamps: `t2 - t1` reads far better than `subtract(t2, t1)`."
      ),
      md("## Following a + b", "", "Step through to see `a + b` become a call on `a`, with `b` as the argument."),
      {
        kind: "trace",
        title: "a + b calls a.operator+(b)",
        code: PLUS_TRACE,
        steps: [
          { line: 17, note: "Two Vec objects.", stack: [sv("a", "Vec", "(1, 2)", "new"), sv("b", "Vec", "(10, 20)", "new")], output: "" },
          { line: 18, also: 7, note: "a + b calls a.operator+(b). Inside, x and y are a's; other is b.", stack: [sv("a", "Vec", "(1, 2)"), sv("b", "Vec", "(10, 20)"), sv("other", "const Vec&", "→ b", "new")], output: "" },
          { line: 8, note: "It builds a new Vec from the sums and returns it. a and b are unchanged.", stack: [sv("a", "Vec", "(1, 2)"), sv("b", "Vec", "(10, 20)"), sv("other", "const Vec&", "→ b")], output: "" },
          { line: 18, note: "The returned Vec becomes c.", stack: [sv("a", "Vec", "(1, 2)"), sv("b", "Vec", "(10, 20)"), sv("c", "Vec", "(11, 22)", "new")], output: "" },
          { line: 19, also: 10, note: "c prints its values.", stack: [sv("a", "Vec", "(1, 2)"), sv("b", "Vec", "(10, 20)"), sv("c", "Vec", "(11, 22)")], output: "(11, 22)\n" },
        ],
      },
      md(
        "## The rules",
        "",
        "From deck 4:",
        "",
        "- You can only overload **existing** operators; you can't invent `**`.",
        "- **Precedence, associativity and the number of operands stay the same**: `a + b * c` still multiplies first.",
        "- At least one operand must be of your class: you can't change what `+` means for two `int`s.",
        "- A few can't be overloaded at all: `.`  `.*`  `::`  `?:` and `sizeof`.",
        "- `+` and `+=` are separate functions. Writing `operator+` gives you no `+=`.",
        "",
        "Overload an operator only when its meaning is obvious. `a + b` on vectors adds them; nobody expects it to print them."
      ),
      {
        kind: "example",
        lead: "Arithmetic, a compound assignment and comparison for a money class kept in cents. `+=` changes the left object and returns it by reference; `==` returns a `bool`.",
        code: cpp(`
#include <iostream>
using namespace std;

class Money {
public:
    Money(int cents = 0) : cents(cents) { }
    Money operator+(const Money& o) const { return Money(cents + o.cents); }
    Money operator-(const Money& o) const { return Money(cents - o.cents); }
    Money operator*(int n) const { return Money(cents * n); }
    Money& operator+=(const Money& o) { cents += o.cents; return *this; }
    bool operator==(const Money& o) const { return cents == o.cents; }
    bool operator<(const Money& o) const { return cents < o.cents; }
    void print() const { cout << "RM" << cents / 100 << "." << (cents % 100 < 10 ? "0" : "") << cents % 100 << endl; }
private:
    int cents;
};

int main() {
    Money coffee(450), cake(675);
    Money bill = coffee * 2 + cake;
    bill.print();
    bill += Money(100);
    bill.print();
    cout << (coffee < cake) << (bill == Money(1675)) << endl;
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake: + that changes its left operand",
        code: cpp(`
#include <iostream>
using namespace std;

class Score {
public:
    Score(int v) : v(v) { }
    Score operator+(const Score& o) {
        v += o.v;
        return *this;
    }
    int get() const { return v; }
private:
    int v;
};

int main() {
    Score a(3), b(4);
    Score c = a + b;
    cout << a.get() << " " << c.get() << endl;
    return 0;
}`),
        explain: "a + b should leave a alone, just as 3 + 4 doesn't change 3. This operator+ adds into a itself, so a becomes 7 too. Build and return a new object, and mark the function const so the compiler catches this.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Score {
public:
    Score(int v) : v(v) { }
    Score operator+(const Score& o) const {
        return Score(v + o.v);
    }
    int get() const { return v; }
private:
    int v;
};

int main() {
    Score a(3), b(4);
    Score c = a + b;
    cout << a.get() << " " << c.get() << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: comparing durations",
        task: "Give `Duration` (kept in seconds) an `operator-` that returns the difference as a new `Duration`, and `operator>` that compares two durations.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Duration {
public:
    Duration(int s) : secs(s) { }
    int seconds() const { return secs; }
    // operator- and operator> here
private:
    int secs;
};

int main() {
    Duration lap1(95), lap2(88);
    // Duration gap = lap1 - lap2;
    // cout << gap.seconds() << " " << (lap1 > lap2) << endl;
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Duration {
public:
    Duration(int s) : secs(s) { }
    int seconds() const { return secs; }
    Duration operator-(const Duration& o) const { return Duration(secs - o.secs); }
    bool operator>(const Duration& o) const { return secs > o.secs; }
private:
    int secs;
};

int main() {
    Duration lap1(95), lap2(88);
    Duration gap = lap1 - lap2;
    cout << gap.seconds() << " " << (lap1 > lap2) << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- `a + b` calls `a.operator+(b)` when `operator+` is a member.",
        "- Binary arithmetic operators: `const` functions, `const&` parameter, **return a new object**.",
        "- `+=` changes the left object and returns `*this` by reference; comparisons return `bool`.",
        "- Precedence and arity never change; `.` `.*` `::` `?:` `sizeof` can't be overloaded."
      ),
    ],
  },
  warmup: [
    {
      kind: "choice",
      prompt: "If operator+ is a member function of Vec, what does a + b call?",
      options: ["a.operator+(b)", "b.operator+(a)", "operator+(a, b) only", "Vec::operator+()"],
      answer: 0,
      hints: ["The left operand is the object the member function is called on."],
      explanation: "The left operand is this; the right one is the argument.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class N {
public:
    N(int v) : v(v) { }
    N operator*(const N& o) const { return N(v * o.v); }
    N operator+(const N& o) const { return N(v + o.v); }
    int get() const { return v; }
private:
    int v;
};

int main() {
    N a(2), b(3), c(4);
    cout << (a + b * c).get() << endl;
    return 0;
}`),
      options: ["14", "20", "24", "9"],
      hints: ["Overloading doesn't change precedence.", "* still happens before +."],
      explanation: "b * c is 12 first, then a + 12 = 14.",
    },
    {
      kind: "blanks",
      prompt: "Complete operator- so a - b returns a new Temp and changes neither.",
      code: cpp(`
${TOP}

class Temp {
public:
    Temp(int c) : c(c) { }
    Temp operator-(const Temp& o) [___] { return [___](c - o.c); }
    int get() const { return c; }
private:
    int c;
};

int main() {
    Temp hot(35), cool(22);
    cout << (hot - cool).get() << endl;
    return 0;
}`),
      answers: [["const"], ["Temp"]],
      hints: ["The function doesn't change the left operand.", "Build the result with the constructor."],
      explanation: "Temp operator-(const Temp& o) const { return Temp(c - o.c); }",
    },
    {
      kind: "choice",
      prompt: "Which operator can NOT be overloaded?",
      options: ["?:", "+", "==", "<<"],
      answer: 0,
      hints: ["The deck lists ., .*, ::, ?: and sizeof."],
      explanation: "The conditional operator ?: is one of the few that can't be overloaded.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Acc {
public:
    Acc(int v) : v(v) { }
    Acc& operator+=(int n) { v += n; return *this; }
    Acc operator+(int n) const { return Acc(v + n); }
    int get() const { return v; }
private:
    int v;
};

int main() {
    Acc a(5);
    Acc b = a + 3;
    a += 10;
    (a += 1) += 1;
    cout << a.get() << " " << b.get() << endl;
    return 0;
}`),
      options: ["17 8", "16 8", "17 5", "15 8"],
      explanation: "b = 8 and a is unchanged by +. Then a: 5 + 10 = 15, and += returns a itself, so the chained += 1 += 1 makes it 17.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Vec {
public:
    Vec(int x) : x(x) { }
    Vec operator+(const Vec& o) const { return Vec(x + o.x); }
private:
    int x;
};
int main() {
    Vec a(1), b(2);
    Vec c = a + b;
    a += b;
}`),
      options: [6, 11, 12, 13],
      explanation: "Only operator+ is written. += is a different operator, so a += b (line 13) has no meaning for Vec.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Frac {
public:
    Frac(int n, int d) : n(n), d(d) { }
    Frac operator*(const Frac& o) const { return Frac(n * o.n, d * o.d); }
    void print() const { cout << n << "/" << d << endl; }
private:
    int n, d;
};

int main() {
    Frac a(2, 3), b(5, 7);
    (a * b).print();
    return 0;
}`),
      explanation: "Numerators multiply (10) and denominators multiply (21): 10/21.",
    },
    {
      kind: "mistake",
      prompt: "The program should print 3 7 (a unchanged, then the sum). One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Box {
public:
    Box(int v) : v(v) { }
    Box operator+(const Box& o) { v = v + o.v; return *this; }
    int get() const { return v; }
private:
    int v;
};
int main() { Box a(3), b(4); Box c = a + b; cout << a.get() << " " << c.get() << endl; }`),
      wrongLine: 6,
      fixed: "Box operator+(const Box& o) const { return Box(v + o.v); }",
      explanation: "operator+ stores the sum in a itself. It should build a new Box and leave a unchanged.",
    },
    {
      kind: "multi",
      prompt: "Which statements about operator overloading are true? Choose all that apply.",
      options: [
        "a + b * c still multiplies first after overloading + and *",
        "You can overload + for a class without overloading +=",
        "You can create a new operator such as **",
        "You can make + mean something new for two ints",
      ],
      answer: [0, 1],
      explanation: "Precedence is fixed and + and += are separate. New operators and changing built-in types are not allowed.",
    },
    {
      kind: "write",
      prompt: "Write a class Vec2 with a constructor Vec2(int x, int y), int x() const and int y() const, and the operators + and - (component-wise), * with an int (scales both), == and !=.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Vec2 {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Vec2 {
public:
    Vec2(int x, int y) : a(x), b(y) { }
    int x() const { return a; }
    int y() const { return b; }
    Vec2 operator+(const Vec2& o) const { return Vec2(a + o.a, b + o.b); }
    Vec2 operator-(const Vec2& o) const { return Vec2(a - o.a, b - o.b); }
    Vec2 operator*(int k) const { return Vec2(a * k, b * k); }
    bool operator==(const Vec2& o) const { return a == o.a && b == o.b; }
    bool operator!=(const Vec2& o) const { return !(*this == o); }
private:
    int a, b;
};
`),
      tests: [
        { call: "    Vec2 p(1, 2), q(3, 5);\n    Vec2 r = p + q;\n    cout << r.x() << \",\" << r.y() << endl;" },
        { call: "    Vec2 p(4, 1);\n    Vec2 r = (p - Vec2(1, 1)) * 3;\n    cout << r.x() << \",\" << r.y() << endl;" },
        { call: "    Vec2 p(2, 2), q(2, 2), s(2, 3);\n    cout << (p == q) << (p != q) << (p == s) << (p != s) << endl;", hidden: true },
      ],
      points: 4,
      explanation: "Each arithmetic operator builds a new Vec2; != reuses ==.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 4.2 Stream operators and the Complex class

const lesson2: Paired = {
  lesson: {
    title: "4.2 Stream operators and the Complex class",
    blocks: [
      md(
        "## Printing with <<",
        "",
        "`cout << v` means `operator<<(cout, v)`. The left operand is **`cout`**, not your object, so `operator<<` can't be a member of your class (it would have to be a member of `ostream`). Write it as a **non-member** function, usually a **friend** so it can read the private data:",
        "",
        "```cpp",
        "class Vec {",
        "    friend ostream& operator<<(ostream& out, const Vec& v);",
        "    …",
        "};",
        "",
        "ostream& operator<<(ostream& out, const Vec& v) {",
        "    out << \"(\" << v.x << \", \" << v.y << \")\";",
        "    return out;",
        "}",
        "```",
        "",
        "Returning the stream by reference is what makes **chaining** work: `cout << a << b` is `(cout << a) << b`, and the first call must give back `cout` for the second.",
        "",
        "Reading is the mirror image: `istream& operator>>(istream& in, Vec& v)`. The object is a **non-const** reference, because reading changes it."
      ),
      {
        kind: "example",
        lead: "**Case study from deck 4: a Complex class.** `+`, `-` and `*` as members, `<<` and `>>` as friends. The program reads two numbers as `re im` pairs from the input.",
        code: cpp(`
#include <iostream>
using namespace std;

class Complex {
    friend ostream& operator<<(ostream& out, const Complex& c);
    friend istream& operator>>(istream& in, Complex& c);
public:
    Complex(double re = 0, double im = 0) : re(re), im(im) { }
    Complex operator+(const Complex& o) const { return Complex(re + o.re, im + o.im); }
    Complex operator-(const Complex& o) const { return Complex(re - o.re, im - o.im); }
    Complex operator*(const Complex& o) const {
        return Complex(re * o.re - im * o.im, re * o.im + im * o.re);
    }
private:
    double re, im;
};

ostream& operator<<(ostream& out, const Complex& c) {
    out << "(" << c.re << (c.im < 0 ? " - " : " + ") << (c.im < 0 ? -c.im : c.im) << "i)";
    return out;
}

istream& operator>>(istream& in, Complex& c) {
    in >> c.re >> c.im;
    return in;
}

int main() {
    Complex a, b;
    cin >> a >> b;
    cout << a << " + " << b << " = " << a + b << endl;
    cout << a << " * " << b << " = " << a * b << endl;
    return 0;
}`),
        stdin: "3 2\n1 -4",
      },
      {
        kind: "mistake",
        title: "Mistake: << that returns nothing",
        code: cpp(`
#include <iostream>
using namespace std;

class Pin {
    friend void operator<<(ostream& out, const Pin& p);
public:
    Pin(int n) : n(n) { }
private:
    int n;
};

void operator<<(ostream& out, const Pin& p) { out << "pin " << p.n; }

int main() {
    Pin a(2), b(13);
    cout << a << ", " << b << endl;
    return 0;
}`),
        explain: "cout << a returns void, so the next << in the chain has nothing to print into. Return the stream by reference.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Pin {
    friend ostream& operator<<(ostream& out, const Pin& p);
public:
    Pin(int n) : n(n) { }
private:
    int n;
};

ostream& operator<<(ostream& out, const Pin& p) { out << "pin " << p.n; return out; }

int main() {
    Pin a(2), b(13);
    cout << a << ", " << b << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: read and print a time",
        task: "Write `operator>>` to read a `Time` as two numbers, hours then minutes, and `operator<<` to print it as `h:mm` (minutes always two digits). Here the numbers come from an `istringstream`, a stream that reads from a string: your `>>` works on it exactly as on `cin`, because both are `istream`s.",
        starterCode: cpp(`
#include <iostream>
#include <sstream>
using namespace std;

class Time {
    friend ostream& operator<<(ostream& out, const Time& t);
    friend istream& operator>>(istream& in, Time& t);
private:
    int h = 0, m = 0;
};

// write the two operators here

int main() {
    Time a, b;
    istringstream input("9 5 14 30");
    input >> a >> b;
    cout << a << " to " << b << endl;
    return 0;
}`).replace("// write the two operators here", "ostream& operator<<(ostream& out, const Time& t) { return out; }\nistream& operator>>(istream& in, Time& t) { return in; }"),
        solution: cpp(`
#include <iostream>
#include <sstream>
using namespace std;

class Time {
    friend ostream& operator<<(ostream& out, const Time& t);
    friend istream& operator>>(istream& in, Time& t);
private:
    int h = 0, m = 0;
};

ostream& operator<<(ostream& out, const Time& t) {
    out << t.h << ":" << (t.m < 10 ? "0" : "") << t.m;
    return out;
}

istream& operator>>(istream& in, Time& t) {
    in >> t.h >> t.m;
    return in;
}

int main() {
    Time a, b;
    istringstream input("9 5 14 30");
    input >> a >> b;
    cout << a << " to " << b << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- `operator<<` and `operator>>` are **non-member** functions (the stream is the left operand), usually **friends**.",
        "- They take the stream by reference and **return it** by reference, so calls chain.",
        "- `<<` takes the object as `const&`; `>>` as a plain `&`, because it fills the object in."
      ),
    ],
  },
  warmup: [
    {
      kind: "choice",
      prompt: "Why can't operator<< for printing a Vec be a member function of Vec?",
      options: [
        "The left operand of cout << v is cout, so a member would have to belong to ostream",
        "Member functions can't print",
        "operator<< can't be overloaded",
        "Vec's members are private",
      ],
      answer: 0,
      hints: ["A member operator is called on its left operand."],
      explanation: "In cout << v the left operand is the stream. A member of Vec would need v on the left: v << cout.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Led {
    friend ostream& operator<<(ostream& out, const Led& l);
public:
    Led(int p, bool on) : pin(p), on(on) { }
private:
    int pin;
    bool on;
};

ostream& operator<<(ostream& out, const Led& l) {
    out << l.pin << (l.on ? "+" : "-");
    return out;
}

int main() {
    Led a(2, true), b(4, false);
    cout << a << " " << b << endl;
    return 0;
}`),
      options: ["2+ 4-", "2- 4+", "2+4-", COMPILE],
      hints: ["The function prints the pin, then + or -."],
      explanation: "a prints 2+, then a space, then b prints 4-.",
    },
    {
      kind: "blanks",
      prompt: "Complete the stream operator so the calls can be chained.",
      code: cpp(`
${TOP}

class Id {
    friend ostream& operator<<(ostream& out, const Id& i);
public:
    Id(int n) : n(n) { }
private:
    int n;
};

[___] operator<<(ostream& out, const Id& i) {
    out << "#" << i.n;
    return [___];
}

int main() {
    cout << Id(4) << Id(7) << endl;
    return 0;
}`),
      answers: [["ostream&"], ["out"]],
      hints: ["Return the stream itself, by reference."],
      explanation: "ostream& operator<<(…) { …; return out; } lets the next << use the same stream.",
    },
    {
      kind: "output",
      prompt: "The input is 5 8. What does this program print?",
      code: cpp(`
${TOP}

class Pair {
    friend istream& operator>>(istream& in, Pair& p);
public:
    int sum() const { return a + b; }
private:
    int a = 0, b = 0;
};

istream& operator>>(istream& in, Pair& p) {
    in >> p.a >> p.b;
    return in;
}

int main() {
    Pair p;
    cin >> p;
    cout << p.sum() << endl;
    return 0;
}`),
      stdin: "5 8",
      options: ["13", "0", "58", "5"],
      hints: [">> fills in a and b from the input."],
      explanation: "operator>> reads 5 into a and 8 into b, so the sum is 13.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Complex {
    friend ostream& operator<<(ostream& out, const Complex& c);
public:
    Complex(int re, int im) : re(re), im(im) { }
    Complex operator*(const Complex& o) const {
        return Complex(re * o.re - im * o.im, re * o.im + im * o.re);
    }
private:
    int re, im;
};

ostream& operator<<(ostream& out, const Complex& c) {
    out << c.re << "," << c.im;
    return out;
}

int main() {
    Complex a(1, 2), b(3, 4);
    cout << a * b << endl;
    return 0;
}`),
      options: ["-5,10", "3,8", "11,10", "-5,2"],
      explanation: "(1 + 2i)(3 + 4i) = 3 + 4i + 6i + 8i² = 3 − 8 + 10i = −5 + 10i.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Pin {
    friend ostream& operator<<(ostream& out, const Pin& p);
public:
    Pin(int n) : n(n) { }
private:
    int n;
};
ostream& operator<<(ostream& out, const Pin& p) { return out << p.n; }
istream& operator>>(istream& in, Pin& p) { return in >> p.n; }
int main() { Pin p(1); cout << p; }`),
      options: [5, 10, 11, 12],
      explanation: "operator>> isn't a friend of Pin, so it can't use the private n (line 11).",
    },
    {
      kind: "typed",
      prompt: "The input is 4 6 1 2. What does this program print?",
      code: cpp(`
${TOP}

class P {
    friend istream& operator>>(istream& in, P& p);
    friend ostream& operator<<(ostream& out, const P& p);
public:
    P operator+(const P& o) const { P r; r.x = x + o.x; r.y = y + o.y; return r; }
private:
    int x = 0, y = 0;
};

istream& operator>>(istream& in, P& p) { return in >> p.x >> p.y; }
ostream& operator<<(ostream& out, const P& p) { return out << "[" << p.x << " " << p.y << "]"; }

int main() {
    P a, b;
    cin >> a >> b;
    cout << a + b << endl;
    return 0;
}`),
      stdin: "4 6 1 2",
      explanation: "a is (4, 6) and b is (1, 2), so a + b is (5, 8), printed as [5 8].",
    },
    {
      kind: "choice",
      prompt: "Why does operator>> take its object as Complex& rather than const Complex&?",
      options: [
        "It fills the object in with what it reads, so it must be able to change it",
        "References can't be const",
        "So the object is copied",
        "Because istream is const",
      ],
      answer: 0,
      explanation: "Reading stores values into the object, so the reference can't be const.",
    },
    {
      kind: "mistake",
      prompt: "The program should print L2 L4. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Led {
    friend ostream& operator<<(ostream& out, const Led& l);
public:
    Led(int p) : pin(p) { }
private:
    int pin;
};
ostream& operator<<(ostream& out, const Led& l) { out << "L" << l.pin << endl; return out; }
int main() { Led a(2), b(4); cout << a << " " << b << endl; }`),
      wrongLine: 10,
      fixed: "ostream& operator<<(ostream& out, const Led& l) { out << \"L\" << l.pin; return out; }",
      explanation: "operator<< adds its own endl, so every Led printed ends the line, whatever comes after it. Leave line endings to the caller.",
    },
    {
      kind: "write",
      prompt: "Write a class Rgb (members r, g, b, each 0–255) with operator>> reading three numbers and operator<< printing the colour as # followed by six lowercase hex digits, e.g. #ff0820. Use friends.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Rgb {
    // write the class here
};

// write the operators here
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Rgb {
    friend istream& operator>>(istream& in, Rgb& c);
    friend ostream& operator<<(ostream& out, const Rgb& c);
private:
    int r = 0, g = 0, b = 0;
};

istream& operator>>(istream& in, Rgb& c) { return in >> c.r >> c.g >> c.b; }

ostream& operator<<(ostream& out, const Rgb& c) {
    const char* hex = "0123456789abcdef";
    int parts[3] = { c.r, c.g, c.b };
    out << "#";
    for (int i = 0; i < 3; i++) out << hex[parts[i] / 16] << hex[parts[i] % 16];
    return out;
}
`),
      tests: [
        { input: "255 8 32", call: "    Rgb c;\n    cin >> c;\n    cout << c << endl;" },
        { input: "0 0 0 16 160 255", call: "    Rgb a, b;\n    cin >> a >> b;\n    cout << a << \" \" << b << endl;" },
        { input: "171 205 239", call: "    Rgb c;\n    cin >> c;\n    cout << c << endl;", hidden: true },
      ],
      points: 4,
      explanation: "Two friends: >> reads the three parts, << prints each as two hex digits (value / 16 and value % 16).",
    },
  ],
};

// ---------------------------------------------------------------------------
// 4.3 Prefix and postfix ++

const INC_TRACE = cpp(`
#include <iostream>
using namespace std;

class Counter {
public:
    Counter(int v) : v(v) { }
    Counter& operator++() { ++v; return *this; }
    Counter operator++(int) {
        Counter old = *this;
        ++v;
        return old;
    }
    int get() const { return v; }
private:
    int v;
};

int main() {
    Counter c(5);
    Counter a = c++;
    Counter b = ++c;
    cout << a.get() << " " << b.get() << " " << c.get() << endl;
    return 0;
}`);

const lesson3: Paired = {
  lesson: {
    title: "4.3 Prefix and postfix ++",
    blocks: [
      md(
        "## Two operators with one name",
        "",
        "For an `int`, `++i` adds one and gives the **new** value; `i++` adds one and gives the **old** value. Your class can do the same, but the two need different function signatures. C++ tells them apart with a **dummy `int` parameter** on the postfix one:",
        "",
        "```cpp",
        "Counter& operator++();      // prefix:  ++c",
        "Counter  operator++(int);   // postfix: c++   (the int is never used)",
        "```",
        "",
        "- **Prefix** changes the object and returns **itself** by reference.",
        "- **Postfix** saves a **copy** of the old object, changes the object, and returns the copy **by value** (returning a reference to a local copy would dangle).",
        "",
        "Write postfix in terms of prefix, as above, so the actual increment is written once. Postfix makes a copy, so prefer `++c` when you don't need the old value."
      ),
      {
        kind: "trace",
        title: "c++ returns the old value, ++c the new one",
        code: INC_TRACE,
        steps: [
          { line: 19, note: "c holds 5.", stack: [sv("c", "Counter", "v = 5", "new")], output: "" },
          { line: 20, also: 9, note: "c++ calls operator++(int). It first copies c into old.", stack: [sv("c", "Counter", "v = 5"), sv("old", "Counter", "v = 5", "new")], output: "" },
          { line: 11, note: "Then c itself goes up to 6.", stack: [sv("c", "Counter", "v = 6", "changed"), sv("old", "Counter", "v = 5")], output: "" },
          { line: 20, also: 12, note: "The old copy (5) is returned, and a is made from it.", stack: [sv("c", "Counter", "v = 6"), sv("a", "Counter", "v = 5", "new")], output: "" },
          { line: 21, also: 7, note: "++c changes c to 7 and returns c itself, so b is made from 7.", stack: [sv("c", "Counter", "v = 7", "changed"), sv("a", "Counter", "v = 5"), sv("b", "Counter", "v = 7", "new")], output: "" },
          { line: 22, note: "a has the old value, b and c the new one.", stack: [sv("c", "Counter", "v = 7"), sv("a", "Counter", "v = 5"), sv("b", "Counter", "v = 7")], output: "5 7 7\n" },
        ],
      },
      {
        kind: "example",
        lead: "A `Hour` that wraps from 23 to 0, with prefix and postfix `++` and `--`.",
        code: cpp(`
#include <iostream>
using namespace std;

class Hour {
public:
    Hour(int h) : h(h % 24) { }
    Hour& operator++() { h = (h + 1) % 24; return *this; }
    Hour operator++(int) { Hour old = *this; ++(*this); return old; }
    Hour& operator--() { h = (h + 23) % 24; return *this; }
    Hour operator--(int) { Hour old = *this; --(*this); return old; }
    int get() const { return h; }
private:
    int h;
};

int main() {
    Hour h(23);
    cout << (h++).get() << " ";
    cout << h.get() << " ";
    cout << (--h).get() << " ";
    cout << (h--).get() << " " << h.get() << endl;
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake: a postfix ++ that returns the new value",
        code: cpp(`
#include <iostream>
using namespace std;

class Ticket {
public:
    Ticket(int n) : n(n) { }
    Ticket& operator++() { ++n; return *this; }
    Ticket operator++(int) { ++n; return *this; }
    int get() const { return n; }
private:
    int n;
};

int main() {
    Ticket queue(41);
    Ticket served = queue++;
    cout << "serving " << served.get() << ", next " << queue.get() << endl;
    return 0;
}`),
        explain: "Postfix must give back the value from before the increment. This one increments first and returns the new value, so it behaves like prefix: ticket 41 is never served.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Ticket {
public:
    Ticket(int n) : n(n) { }
    Ticket& operator++() { ++n; return *this; }
    Ticket operator++(int) { Ticket old = *this; ++n; return old; }
    int get() const { return n; }
private:
    int n;
};

int main() {
    Ticket queue(41);
    Ticket served = queue++;
    cout << "serving " << served.get() << ", next " << queue.get() << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: a step counter",
        task: "Give `Steps` a prefix `++` that adds 1 and a postfix `++` that adds 1 but returns the old value. Write postfix using prefix.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Steps {
public:
    int get() const { return n; }
    // operator++ (both) here
private:
    int n = 0;
};

int main() {
    Steps s;
    // ++s;
    // ++s;
    // Steps before = s++;
    // cout << before.get() << " " << s.get() << endl;
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Steps {
public:
    int get() const { return n; }
    Steps& operator++() { ++n; return *this; }
    Steps operator++(int) { Steps old = *this; ++(*this); return old; }
private:
    int n = 0;
};

int main() {
    Steps s;
    ++s;
    ++s;
    Steps before = s++;
    cout << before.get() << " " << s.get() << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- **Prefix** `T& operator++()`: change, then return `*this` by reference.",
        "- **Postfix** `T operator++(int)`: copy the old object, change, return the copy by value. The `int` is only a marker.",
        "- Write postfix with prefix: `T old = *this; ++(*this); return old;`.",
        "- The same pattern gives `--`."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class C {
public:
    C(int v) : v(v) { }
    C& operator++() { ++v; return *this; }
    C operator++(int) { C old = *this; ++v; return old; }
    int get() const { return v; }
private:
    int v;
};

int main() {
    C c(1);
    C a = c++;
    cout << a.get() << c.get() << endl;
    return 0;
}`),
      options: ["12", "22", "11", "21"],
      hints: ["Postfix returns the value from before the increment."],
      explanation: "a gets the old value 1; c becomes 2.",
    },
    {
      kind: "choice",
      prompt: "How does C++ tell the postfix operator++ apart from the prefix one?",
      options: [
        "The postfix one has an unused int parameter",
        "The postfix one is static",
        "The prefix one must be a friend",
        "By the return type only",
      ],
      answer: 0,
      hints: ["Look at the two signatures: operator++() and operator++(int)."],
      explanation: "operator++(int) is postfix; the dummy int only marks the difference.",
    },
    {
      kind: "blanks",
      prompt: "Complete the postfix operator++.",
      code: cpp(`
${TOP}

class Page {
public:
    Page& operator++() { ++n; return *this; }
    Page operator++([___]) {
        Page old = *this;
        ++(*this);
        return [___];
    }
    int get() const { return n; }
private:
    int n = 1;
};

int main() {
    Page p;
    Page q = p++;
    cout << q.get() << p.get() << endl;
    return 0;
}`),
      answers: [["int"], ["old"]],
      hints: ["The postfix marker.", "Return the saved copy."],
      explanation: "Page operator++(int) { Page old = *this; ++(*this); return old; }",
    },
    {
      kind: "choice",
      prompt: "Why does prefix ++ return a reference and postfix ++ a value?",
      options: [
        "Prefix returns the object itself; postfix returns a local copy, and a reference to a local would dangle",
        "References are faster for small objects only",
        "Postfix can't change the object",
        "It is only a convention with no reason",
      ],
      answer: 0,
      hints: ["What happens to old when the function ends?"],
      explanation: "old is local to the postfix function, so it must be returned by value. Prefix returns *this, which outlives the call.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class K {
public:
    K(int v) : v(v) { }
    K& operator++() { v *= 2; return *this; }
    K operator++(int) { K old = *this; ++(*this); return old; }
    int get() const { return v; }
private:
    int v;
};

int main() {
    K k(3);
    K a = k++;
    K b = ++k;
    ++(++k);
    cout << a.get() << " " << b.get() << " " << k.get() << endl;
    return 0;
}`),
      options: ["3 12 48", "3 12 24", "6 12 48", "3 6 24"],
      explanation: "Here ++ doubles. a gets 3 and k becomes 6; ++k makes 12 (b); ++(++k) doubles twice more: 48.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Dial {
public:
    Dial& operator++() { ++pos; return *this; }
    int get() const { return pos; }
private:
    int pos = 0;
};
int main() {
    Dial d;
    ++d;
    d++;
    cout << d.get();
}`),
      options: [5, 11, 12, 13],
      explanation: "Only prefix ++ is written. d++ needs operator++(int), so line 13 fails.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Wrap {
public:
    Wrap(int v) : v(v) { }
    Wrap& operator++() { v = (v + 1) % 4; return *this; }
    Wrap operator++(int) { Wrap old = *this; ++(*this); return old; }
    int get() const { return v; }
private:
    int v;
};

int main() {
    Wrap w(2);
    for (int i = 0; i < 3; i++) cout << (w++).get();
    cout << w.get() << endl;
    return 0;
}`),
      explanation: "Postfix prints the old value each time: 2, 3, 0, and w ends at 1. The output is 2301.",
    },
    {
      kind: "mistake",
      prompt: "The program should print 7 8 (the old value, then the new one). One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class N {
public:
    N(int v) : v(v) { }
    N& operator++() { ++v; return *this; }
    N operator++(int) { ++v; N old = *this; return old; }
    int get() const { return v; }
private:
    int v;
};
int main() { N n(7); N a = n++; cout << a.get() << " " << n.get() << endl; }`),
      wrongLine: 7,
      fixed: "N operator++(int) { N old = *this; ++v; return old; }",
      explanation: "The copy is taken after the increment, so it holds the new value. Copy first, then increment.",
    },
    {
      kind: "choice",
      prompt: "In a loop for (It i = begin; i != end; ++i), why prefer ++i to i++ for a class type?",
      options: [
        "Postfix makes and returns a copy that the loop throws away",
        "i++ doesn't compile in a for loop",
        "++i is evaluated before the condition",
        "Prefix can't be overloaded",
      ],
      answer: 0,
      explanation: "Both work, but postfix copies the object each time for nothing.",
    },
    {
      kind: "write",
      prompt: "Write a class Level with a constructor Level(int v) (clamped to 0..10), prefix and postfix ++ and -- (never going outside 0..10), and int get() const.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Level {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Level {
public:
    Level(int v) : v(v < 0 ? 0 : (v > 10 ? 10 : v)) { }
    Level& operator++() { if (v < 10) ++v; return *this; }
    Level operator++(int) { Level old = *this; ++(*this); return old; }
    Level& operator--() { if (v > 0) --v; return *this; }
    Level operator--(int) { Level old = *this; --(*this); return old; }
    int get() const { return v; }
private:
    int v;
};
`),
      tests: [
        { call: "    Level a(9);\n    Level b = a++;\n    ++a;\n    cout << b.get() << \" \" << a.get() << endl;" },
        { call: "    Level a(1);\n    --a;\n    Level b = a--;\n    cout << b.get() << \" \" << a.get() << endl;" },
        { call: "    Level a(42), b(-3);\n    cout << a.get() << \" \" << b.get() << \" \" << (a--).get() << \" \" << (--a).get() << endl;", hidden: true },
      ],
      points: 4,
      explanation: "Prefix forms clamp and return *this; postfix forms copy, call the prefix form, and return the copy.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 4.4 MCU Lab: a binary counter

const NIBBLE_CLASS = `const int BIT_PIN[4] = { 2, 3, 4, 13 };   // bit 0 is pin 2, bit 3 is pin 13

class Nibble {
    friend ostream& operator<<(ostream& out, const Nibble& n);
public:
    Nibble(int v = 0) : value(v & 15) { }
    Nibble& operator++() { value = (value + 1) & 15; return *this; }
    Nibble operator++(int) { Nibble old = *this; ++(*this); return old; }
    Nibble operator+(const Nibble& o) const { return Nibble(value + o.value); }
    bool operator==(const Nibble& o) const { return value == o.value; }
    int get() const { return value; }
private:
    int value;
};

ostream& operator<<(ostream& out, const Nibble& n) {
    for (int b = 0; b < 4; b++)
        out << "#LED " << BIT_PIN[b] << (((n.value >> b) & 1) ? " ON" : " OFF") << endl;
    out << "#SEG " << "0123456789ABCDEF"[n.value] << endl;
    return out;
}`;

const DEMO = `#include <iostream>
using namespace std;

${NIBBLE_CLASS}

int main() {
    Nibble count;
    for (int i = 0; i < 16; i++) {
        cout << count;
        ++count;
    }
    cout << "wrapped to " << count.get() << endl;
    return 0;
}`;

const step = (cls: string, main: string) => `#include <iostream>\nusing namespace std;\n\nconst int BIT_PIN[4] = { 2, 3, 4, 13 };   // bit 0 is pin 2, bit 3 is pin 13\n\n${cls}\n\nint main() {\n${main}\n    return 0;\n}`;

const N1 = `class Nibble {
public:
    Nibble(int v = 0) : value(v & 15) { }
    int get() const { return value; }
private:
    int value;
};`;

const N2 = `class Nibble {
    friend ostream& operator<<(ostream& out, const Nibble& n);
public:
    Nibble(int v = 0) : value(v & 15) { }
    int get() const { return value; }
private:
    int value;
};

ostream& operator<<(ostream& out, const Nibble& n) {
    for (int b = 0; b < 4; b++)
        out << "#LED " << BIT_PIN[b] << (((n.value >> b) & 1) ? " ON" : " OFF") << endl;
    out << "#SEG " << "0123456789ABCDEF"[n.value] << endl;
    return out;
}`;

const N3 = N2.replace("    int get() const { return value; }", "    Nibble& operator++() { value = (value + 1) & 15; return *this; }\n    Nibble operator++(int) { Nibble old = *this; ++(*this); return old; }\n    int get() const { return value; }");

const N4 = N3.replace("    int get() const { return value; }", "    Nibble operator+(const Nibble& o) const { return Nibble(value + o.value); }\n    bool operator==(const Nibble& o) const { return value == o.value; }\n    int get() const { return value; }");

const lesson4: Paired = {
  lesson: {
    title: "4.4 MCU Lab: a binary counter",
    blocks: [
      md(
        "## Four LEDs, sixteen numbers",
        "",
        "Four LEDs can show any number from 0 to 15 **in binary**: each LED is one bit. Four bits are called a **nibble**, and one nibble is exactly one **hex digit**, 0 to F, which the display can show.",
        "",
        "| value | bit 3 (pin 13) | bit 2 (pin 4) | bit 1 (pin 3) | bit 0 (pin 2) | display |",
        "|---|---|---|---|---|---|",
        "| 5 | off | **on** | off | **on** | 5 |",
        "| 12 | **on** | **on** | off | off | C |",
        "",
        "The `Nibble` class makes the hardware disappear behind operators:",
        "",
        "- `cout << n` sends the value to the board, so **printing it shows it**;",
        "- `++n` counts up, wrapping from 15 back to 0, just as a real 4-bit register overflows;",
        "- `a + b` adds two nibbles (also wrapping), and `==` compares them.",
        "",
        "`value & 15` keeps only the low four bits, and `(value >> b) & 1` reads bit `b`. Run the counter."
      ),
      { kind: "board", title: "Counting from 0 to F in binary", starterCode: DEMO, leds: LEDS, segment: true },
      md("## Build it yourself"),
      {
        kind: "guided",
        title: "MCU Lab: the Nibble class",
        intro: "Build the counter class one operator at a time. Do one step, press **✓ Check step**, and the next one opens.",
        starterCode: step("// step 1: the Nibble class goes here", "    // step 1: make Nibble a(5) and Nibble b(21), print their get()"),
        steps: [
          {
            title: "Keep four bits",
            instructions: "Write `class Nibble` with a private `int value` and a constructor `Nibble(int v = 0)` that keeps only the low four bits: `value(v & 15)`. Add `int get() const`.\n\nIn `main`, make `Nibble a(5), b(21);` and print `a.get()`, a space and `b.get()` (21 is 10101 in binary, so it keeps 0101: 5).",
            hints: ["Nibble(int v = 0) : value(v & 15) { }", "cout << a.get() << \" \" << b.get() << endl;"],
            solution: step(N1, "    Nibble a(5), b(21);\n    cout << a.get() << \" \" << b.get() << endl;"),
          },
          {
            title: "Show it with <<",
            instructions: "Write `operator<<` as a **friend**. For each bit `b` from 0 to 3 it prints `#LED <BIT_PIN[b]> ON` or `OFF`, depending on `(n.value >> b) & 1`. Then it prints `#SEG ` and the hex digit `\"0123456789ABCDEF\"[n.value]`. Return the stream.\n\nReplace `main`'s body with `Nibble a(12);` and `cout << a;`.",
            hints: ["for (int b = 0; b < 4; b++) out << \"#LED \" << BIT_PIN[b] << (((n.value >> b) & 1) ? \" ON\" : \" OFF\") << endl;", "Write to out, not cout, and return out."],
            codeChecks: [{ pattern: "ostream\\s*&\\s*operator\\s*<<", message: "Write ostream& operator<<(ostream& out, const Nibble& n)" }],
            solution: step(N2, "    Nibble a(12);\n    cout << a;"),
          },
          {
            title: "Count with ++",
            instructions: "Add prefix `++` (adds 1, wrapping 15 → 0 with `& 15`, returns `*this`) and postfix `++` written with prefix.\n\nReplace `main`'s body: `Nibble c(14);`, then `cout << c++;` and `cout << ++c;`. The first shows E (the old value), the second shows 0 (14 → 15 → 0).",
            hints: ["Nibble& operator++() { value = (value + 1) & 15; return *this; }", "Nibble operator++(int) { Nibble old = *this; ++(*this); return old; }"],
            codeChecks: [{ pattern: "operator\\s*\\+\\+\\s*\\(\\s*int\\s*\\)", message: "Write the postfix operator++(int)" }],
            solution: step(N3, "    Nibble c(14);\n    cout << c++;\n    cout << ++c;"),
          },
          {
            title: "Add and compare",
            instructions: "Add `Nibble operator+(const Nibble& o) const` (a new `Nibble` from the sum; the constructor does the wrapping) and `bool operator==(const Nibble& o) const`.\n\nReplace `main`'s body: `Nibble a(9), b(8);`, print `a + b` with `<<`, then print `(a + b == Nibble(1))` on its own line (9 + 8 = 17, which wraps to 1).",
            hints: ["Nibble operator+(const Nibble& o) const { return Nibble(value + o.value); }", "cout << a + b; then cout << (a + b == Nibble(1)) << endl;"],
            codeChecks: [{ pattern: "operator\\s*==", message: "Write operator==" }],
            solution: step(N4, "    Nibble a(9), b(8);\n    cout << a + b;\n    cout << (a + b == Nibble(1)) << endl;"),
          },
        ],
      },
      md("## On the board", "", "A **countdown**: write `operator--` (prefix, wrapping 0 → 15) for `Nibble`, then count down from 5 to 0, showing each value with `<<`. When it reaches 0, print `liftoff`."),
      {
        kind: "board",
        title: "Your turn: a countdown",
        starterCode: `#include <iostream>\nusing namespace std;\n\n${NIBBLE_CLASS}\n\nint main() {\n    Nibble n(5);\n    // show 5, 4, 3, 2, 1, 0, then print liftoff\n    return 0;\n}`,
        solution: `#include <iostream>\nusing namespace std;\n\n${NIBBLE_CLASS.replace("    Nibble operator++(int) { Nibble old = *this; ++(*this); return old; }", "    Nibble operator++(int) { Nibble old = *this; ++(*this); return old; }\n    Nibble& operator--() { value = (value + 15) & 15; return *this; }")}\n\nint main() {\n    Nibble n(5);\n    cout << n;\n    while (!(n == Nibble(0))) {\n        --n;\n        cout << n;\n    }\n    cout << "liftoff" << endl;\n    return 0;\n}`,
        leds: LEDS,
        segment: true,
      },
      md(
        "## Summary",
        "",
        "- Operators can hide hardware detail: `cout << n` shows a value on the LEDs and display.",
        "- `& 15` keeps four bits, so `++` and `+` **wrap** like a real 4-bit register.",
        "- `(value >> b) & 1` reads one bit; one nibble is one hex digit."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

int main() {
    int v = 21;
    cout << (v & 15) << " " << ((v >> 2) & 1) << endl;
    return 0;
}`),
      options: ["5 1", "21 1", "5 0", "1 5"],
      hints: ["21 is 10101 in binary.", "& 15 keeps the last four bits; >> 2 then & 1 reads bit 2."],
      explanation: "21 = 10101. The last four bits are 0101 = 5. Bit 2 (counting from 0 on the right) is 1.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

${NIBBLE_CLASS}

int main() {
    Nibble n(15);
    ++n;
    cout << n.get() << " " << (n + Nibble(7)).get() << endl;
    return 0;
}`),
      options: ["0 7", "16 23", "15 6", "0 23"],
      hints: ["++ wraps 15 to 0.", "The constructor keeps four bits."],
      explanation: "15 + 1 wraps to 0; 0 + 7 = 7.",
    },
    {
      kind: "choice",
      prompt: "Why is the Nibble's operator<< a good place to drive the LEDs?",
      options: [
        "Showing a value becomes as simple as printing it, and the bit-to-pin details live in one function",
        "operator<< runs faster than a member function",
        "The LEDs can only be driven from a friend function",
        "Because cout is connected to the board",
      ],
      answer: 0,
      hints: ["Where would the loop over the bits go otherwise?"],
      explanation: "The class hides how a value maps to LEDs; code using it just writes cout << n.",
    },
    {
      kind: "blanks",
      prompt: "Complete the prefix ++ so it wraps 15 to 0.",
      code: cpp(`
${TOP}

class Nib {
public:
    Nib(int v) : value(v & 15) { }
    Nib& operator++() { value = (value + 1) [___] 15; return [___]; }
    int get() const { return value; }
private:
    int value;
};

int main() {
    Nib n(15);
    ++n;
    cout << n.get() << endl;
    return 0;
}`),
      answers: [["&"], ["*this"]],
      hints: ["Keep the low four bits with a bitwise operator.", "Prefix returns the object itself."],
      explanation: "(value + 1) & 15 keeps four bits, so 16 becomes 0. Returning *this makes ++n the object itself.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

${NIBBLE_CLASS}

int main() {
    Nibble n(10);
    cout << n;
    return 0;
}`),
      options: [
        "#LED 2 OFF\n#LED 3 ON\n#LED 4 OFF\n#LED 13 ON\n#SEG A",
        "#LED 2 ON\n#LED 3 OFF\n#LED 4 ON\n#LED 13 OFF\n#SEG A",
        "#LED 2 OFF\n#LED 3 ON\n#LED 4 OFF\n#LED 13 ON\n#SEG 10",
        "#LED 13 ON\n#LED 4 OFF\n#LED 3 ON\n#LED 2 OFF\n#SEG A",
      ],
      explanation: "10 = 1010 in binary: bit 0 off (pin 2), bit 1 on (pin 3), bit 2 off (pin 4), bit 3 on (pin 13). In hex, 10 is A.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

${NIBBLE_CLASS}

int main() {
    Nibble a(13), b(6);
    Nibble c = a + b;
    Nibble d = c++;
    cout << c.get() << d.get() << endl;
    return 0;
}`),
      explanation: "13 + 6 = 19, which wraps to 3. d gets the old value 3, and c becomes 4. The output is 43.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Nib {
public:
    Nib(int v) : value(v & 15) { }
    Nib operator+(const Nib& o) const { return Nib(value + o.value); }
private:
    int value;
};
int main() {
    Nib a(3), b(4);
    cout << a + b << endl;
}`),
      options: [5, 6, 11, 12],
      explanation: "Nib has no operator<<, so cout << a + b (line 12) can't print it.",
    },
    {
      kind: "multi",
      prompt: "Which of these show 5 on the display? Choose all that apply.",
      options: [
        "cout << Nibble(5);",
        "cout << Nibble(25);",
        "cout << Nibble(2) + Nibble(3);",
        "cout << \"#SEG \" << 5 << endl;",
      ],
      answer: [0, 2, 3],
      explanation: "2 + 3 = 5, and printing #SEG 5 directly also works. 25 is 11001, which keeps 1001: 9.",
    },
    {
      kind: "write",
      prompt: "The Nibble class (without --) is given. Write a non-member function void showAll(const Nibble& from, const Nibble& to) that shows every value from from up to and including to, counting up with ++ and wrapping past 15 if needed (e.g. 14, 15, 0, 1). Use only Nibble's public members.",
      starter: `#include <iostream>
using namespace std;

${NIBBLE_CLASS}

void showAll(const Nibble& from, const Nibble& to) {
    // write the function here
}
`,
      solution: `#include <iostream>
using namespace std;

${NIBBLE_CLASS}

void showAll(const Nibble& from, const Nibble& to) {
    Nibble n = from;
    cout << n;
    while (!(n == to)) {
        ++n;
        cout << n;
    }
}
`,
      tests: [
        { call: "    showAll(Nibble(3), Nibble(5));" },
        { call: "    showAll(Nibble(14), Nibble(1));", hidden: true },
        { call: "    showAll(Nibble(9), Nibble(9));", hidden: true },
      ],
      points: 4,
      explanation: "Copy from into a local Nibble (the parameter is const), show it, then ++ and show until it equals to.",
    },
    {
      kind: "choice",
      prompt: "Nibble's postfix ++ returns Nibble, not Nibble&. Why?",
      options: [
        "It returns old, a local copy that is destroyed when the function ends",
        "References can't be returned from operators",
        "So that n++ changes the copy instead of n",
        "Because Nibble is small",
      ],
      answer: 0,
      explanation: "Returning a reference to the local old would leave the caller with a dangling reference.",
    },
  ],
};

export const CPP_BAB4: CppChapter = {
  chapterTitle: "Chapter 4: Operator Overloading",
  slides: {
    title: "4.0 Lecture slides: Operator Overloading",
    file: "4_Operator Overloading.pdf",
    outline: [
      "The lecture deck for this chapter, as presented in class. The lessons after it go through the same material one idea at a time, with animations you can step through and code you can run.",
      "",
      "**In this deck**",
      "",
      "- Which operators can be overloaded, and the rules that apply",
      "- Overloading arithmetic operators such as `+`",
      "- Overloading the stream operators `<<` and `>>`",
      "- Overloading prefix and postfix `++`",
      "- Case study: a `Complex` number class",
    ].join("\n"),
  },
  lessons: [lesson1, lesson2, lesson3, lesson4],
};

export const CPP_TEST_BAB4: CppChapterTest = {
  title: "Unit Test — Chapter 4: Operator Overloading",
  timeLimitMinutes: 45,
  maxAttempts: 2,
  questions: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class M {
public:
    M(int v) : v(v) { }
    M operator+(const M& o) const { return M(v + o.v); }
    M operator*(const M& o) const { return M(v * o.v); }
    M& operator+=(const M& o) { v += o.v; return *this; }
    int get() const { return v; }
private:
    int v;
};

int main() {
    M a(2), b(3);
    M c = a * b + a;
    c += c;
    cout << c.get() << endl;
    return 0;
}`),
      options: ["16", "8", "20", "10"],
      explanation: "a * b + a = 6 + 2 = 8. c += c doubles it: 16.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class T {
public:
    T(int v) : v(v) { }
    T& operator++() { v += 10; return *this; }
    T operator++(int) { T old = *this; v += 1; return old; }
    int get() const { return v; }
private:
    int v;
};

int main() {
    T t(0);
    T a = t++;
    T b = ++t;
    cout << a.get() << " " << b.get() << " " << t.get() << endl;
    return 0;
}`),
      options: ["0 11 11", "0 11 21", "1 11 11", "0 10 11"],
      explanation: "The two versions do different things here. t++ returns 0 and adds 1; ++t adds 10 to make 11 and returns it.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Vec {
public:
    Vec(int x) : x(x) { }
    ostream& operator<<(ostream& out) const { return out << x; }
private:
    int x;
};
int main() {
    Vec v(3);
    cout << v << endl;
}`),
      options: [6, 10, 11, 12],
      explanation: "operator<< is written as a member, so it is called as v << cout. cout << v (line 12) finds no match.",
    },
    {
      kind: "typed",
      prompt: "The input is 7 2. What does this program print?",
      code: cpp(`
${TOP}

class Q {
    friend istream& operator>>(istream& in, Q& q);
    friend ostream& operator<<(ostream& out, const Q& q);
public:
    Q operator-(const Q& o) const { Q r; r.a = a - o.a; r.b = b - o.b; return r; }
private:
    int a = 0, b = 0;
};

istream& operator>>(istream& in, Q& q) { return in >> q.a >> q.b; }
ostream& operator<<(ostream& out, const Q& q) { return out << q.a << "|" << q.b; }

int main() {
    Q x, zero;
    cin >> x;
    cout << zero - x << endl;
    return 0;
}`),
      stdin: "7 2",
      explanation: "x is (7, 2), so zero - x is (−7, −2): -7|-2.",
    },
    {
      kind: "choice",
      prompt: "Which of these is the correct declaration of a postfix -- for class Gear?",
      options: ["Gear operator--(int);", "Gear& operator--();", "Gear operator--(Gear&);", "void operator--(int, int);"],
      answer: 0,
      explanation: "The postfix form takes a dummy int and returns the old value by value.",
    },
    {
      kind: "mistake",
      prompt: "The program should print 5 6. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class C {
public:
    C(int v) : v(v) { }
    C& operator++() { ++v; return *this; }
    C operator++(int) { C old = *this; ++(*this); return *this; }
    int get() const { return v; }
private:
    int v;
};
int main() { C c(5); C a = c++; cout << a.get() << " " << c.get() << endl; }`),
      wrongLine: 7,
      fixed: "C operator++(int) { C old = *this; ++(*this); return old; }",
      explanation: "It saves the old value but returns *this, the new value. It must return old.",
    },
    {
      kind: "multi",
      prompt: "Which operators can NOT be overloaded? Choose all that apply.",
      options: ["::", ".", "sizeof", "[]"],
      answer: [0, 1, 2],
      explanation: ":: . sizeof (and .* and ?:) can't be overloaded. [] can.",
    },
    {
      kind: "blanks",
      prompt: "Complete operator<< so it prints Point(1,2) and can be chained.",
      code: cpp(`
${TOP}

class Point {
    [___] ostream& operator<<(ostream& out, const Point& p);
public:
    Point(int x, int y) : x(x), y(y) { }
private:
    int x, y;
};

ostream& operator<<(ostream& out, const Point& p) {
    out << "Point(" << p.x << "," << p.y << ")";
    return [___];
}

int main() {
    cout << Point(1, 2) << endl;
    return 0;
}`),
      answers: [["friend"], ["out"]],
      explanation: "operator<< is a friend so it can read x and y, and it returns out for chaining.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class S {
public:
    S(int v) : v(v) { }
    bool operator<(const S& o) const { return v % 10 < o.v % 10; }
    int get() const { return v; }
private:
    int v;
};

int main() {
    S a(19), b(23), c(31);
    S best = a;
    if (b < best) best = b;
    if (c < best) best = c;
    cout << best.get() << endl;
    return 0;
}`),
      options: ["31", "19", "23", COMPILE],
      explanation: "This < compares last digits: 9, 3 and 1. The smallest is 1, from 31.",
    },
    {
      kind: "write",
      prompt: "Write a class Money (kept in cents) with Money(int ringgit, int sen), operators +, - and *(int), +=, == and <, and a friend operator<< printing RM<ringgit>.<two-digit sen>, e.g. RM12.05. Negative amounts print as -RM3.50.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Money {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Money {
    friend ostream& operator<<(ostream& out, const Money& m);
public:
    Money(int ringgit = 0, int sen = 0) : cents(ringgit * 100 + sen) { }
    Money operator+(const Money& o) const { return fromCents(cents + o.cents); }
    Money operator-(const Money& o) const { return fromCents(cents - o.cents); }
    Money operator*(int n) const { return fromCents(cents * n); }
    Money& operator+=(const Money& o) { cents += o.cents; return *this; }
    bool operator==(const Money& o) const { return cents == o.cents; }
    bool operator<(const Money& o) const { return cents < o.cents; }
private:
    static Money fromCents(int c) { Money m; m.cents = c; return m; }
    int cents;
};

ostream& operator<<(ostream& out, const Money& m) {
    int c = m.cents;
    if (c < 0) { out << "-"; c = -c; }
    out << "RM" << c / 100 << "." << (c % 100 < 10 ? "0" : "") << c % 100;
    return out;
}
`),
      tests: [
        { call: "    Money a(12, 5), b(3, 50);\n    cout << a + b << \" \" << a - b << endl;" },
        { call: "    Money a(2, 25);\n    a += Money(0, 80);\n    cout << a * 3 << \" \" << (a == Money(3, 5)) << endl;" },
        { call: "    Money a(1, 0), b(4, 50);\n    cout << a - b << \" \" << (a < b) << (b < a) << endl;", hidden: true },
      ],
      points: 5,
      explanation: "Keep one int of cents. Arithmetic builds new objects; += returns *this; << handles the sign and pads the sen to two digits.",
    },
    {
      kind: "write",
      prompt: "Write a class Clock24 holding hours and minutes, with Clock24(int h, int m), prefix ++ adding one minute, postfix ++ (returns the old time), operator+(int minutes) returning a new clock, and a friend operator<< printing hh:mm with leading zeros. Times wrap past 23:59 to 00:00.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Clock24 {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Clock24 {
    friend ostream& operator<<(ostream& out, const Clock24& c);
public:
    Clock24(int h, int m) : mins(((h * 60 + m) % 1440 + 1440) % 1440) { }
    Clock24& operator++() { mins = (mins + 1) % 1440; return *this; }
    Clock24 operator++(int) { Clock24 old = *this; ++(*this); return old; }
    Clock24 operator+(int m) const { return Clock24(0, mins + m); }
private:
    int mins;
};

ostream& operator<<(ostream& out, const Clock24& c) {
    int h = c.mins / 60, m = c.mins % 60;
    out << (h < 10 ? "0" : "") << h << ":" << (m < 10 ? "0" : "") << m;
    return out;
}
`),
      tests: [
        { call: "    Clock24 c(9, 59);\n    ++c;\n    cout << c << endl;" },
        { call: "    Clock24 c(23, 59);\n    Clock24 old = c++;\n    cout << old << \" \" << c << endl;" },
        { call: "    Clock24 c(22, 30);\n    cout << c + 135 << \" \" << c << endl;", hidden: true },
      ],
      points: 5,
      explanation: "Keep minutes since midnight, wrapping with % 1440; postfix uses prefix; << splits into hours and minutes and pads both.",
    },
  ],
};
