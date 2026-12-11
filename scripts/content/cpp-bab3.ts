/**
 * Chapter 3: Composition — follows lecture deck 3 (Composition, friends and
 * proxy classes). MCU Lab: a traffic light that has three Leds.
 */
import { cpp, md } from "./cpp-build";
import { COMPILE, type CppChapter, type CppChapterTest } from "./cpp-quiz";
import { LEDS, LED_CLASS, TOP, hv, sv, type Paired } from "./cpp-common";

// ---------------------------------------------------------------------------
// 3.1 Objects inside objects

const ORDER_TRACE = cpp(`
#include <iostream>
using namespace std;

class Led {
public:
    Led(int p) : pin(p) { cout << "Led " << pin << endl; }
    ~Led() { cout << "~Led " << pin << endl; }
private:
    int pin;
};

class Signal {
public:
    Signal() : red(2), green(4) { cout << "Signal" << endl; }
    ~Signal() { cout << "~Signal" << endl; }
private:
    Led red;
    Led green;
};

int main() {
    Signal s;
    cout << "running" << endl;
    return 0;
}`);

const t1 = "Led 2\n";
const t2 = t1 + "Led 4\n";
const t3 = t2 + "Signal\n";
const t4 = t3 + "running\n";
const t5 = t4 + "~Signal\n";
const t6 = t5 + "~Led 4\n";
const t7 = t6 + "~Led 2\n";

const lesson1: Paired = {
  lesson: {
    title: "3.1 Objects inside objects",
    blocks: [
      md(
        "## has-a",
        "",
        "A class can have **objects of other classes as data members**. This is **composition**, the *has-a* relationship: a car *has an* engine, an employee *has a* birth date, a traffic light *has* three LEDs.",
        "",
        "```cpp",
        "class Date { /* day, month, year */ };",
        "",
        "class Employee {",
        "    string name;",
        "    Date birth;      // an Employee has a Date",
        "    Date hired;      // … and another one",
        "};",
        "```",
        "",
        "Composition is how big programs are built from small, tested classes. `Employee` doesn't need to know how `Date` checks that 31 February is invalid; it just has one.",
        "",
        "> **On a microcontroller.** A robot has two motor drivers and a distance sensor; a weather station has a temperature sensor, a display and a radio. Each part is a class you already trust."
      ),
      md(
        "## Building the parts first",
        "",
        "Member objects must be constructed **before** the object that contains them, because its constructor may use them. So:",
        "",
        "1. the member objects are constructed, **in the order they are declared in the class**;",
        "2. then the containing object's constructor body runs.",
        "",
        "Destruction is the exact reverse. Arguments for a member's constructor go in the **member initializer list**, and if a member has no default constructor, that is the only place they can go.",
        "",
        "Step through and notice: the initializer list says `red(2), green(4)`, but even if it said `green(4), red(2)`, `red` would still be built first, because it is **declared** first."
      ),
      {
        kind: "trace",
        title: "Members first, then the whole",
        code: ORDER_TRACE,
        steps: [
          { line: 22, also: 14, note: "Making s starts with its members, in declaration order. red comes first.", stack: [sv("s.red", "Led", "pin = 2", "new")], output: t1 },
          { line: 22, also: 6, note: "Then green, the second member declared.", stack: [sv("s.red", "Led", "pin = 2"), sv("s.green", "Led", "pin = 4", "new")], output: t2 },
          { line: 22, also: 14, note: "With both parts ready, Signal's constructor body runs.", stack: [sv("s", "Signal", "red, green", "new"), sv("s.red", "Led", "pin = 2"), sv("s.green", "Led", "pin = 4")], output: t3 },
          { line: 23, note: "The program uses s.", stack: [sv("s", "Signal", "red, green"), sv("s.red", "Led", "pin = 2"), sv("s.green", "Led", "pin = 4")], output: t4 },
          { line: 25, also: 15, note: "main ends. The whole is destroyed first: Signal's destructor body runs while its parts still exist.", stack: [sv("s", "Signal", "destroyed", "gone"), sv("s.red", "Led", "pin = 2"), sv("s.green", "Led", "pin = 4")], output: t5 },
          { line: 25, also: 7, note: "Then the members, in reverse declaration order: green first…", stack: [sv("s", "Signal", "destroyed", "gone"), sv("s.red", "Led", "pin = 2"), sv("s.green", "Led", "destroyed", "gone")], output: t6 },
          { line: 25, also: 7, note: "…and red last.", stack: [sv("s", "Signal", "destroyed", "gone"), sv("s.red", "Led", "destroyed", "gone"), sv("s.green", "Led", "destroyed", "gone")], output: t7 },
        ],
      },
      {
        kind: "example",
        lead: "Deck 3's classic: an `Employee` has two `Date` members, passed their values through the initializer list. `Date` validates itself, so `Employee` doesn't have to.",
        code: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Date {
public:
    Date(int d, int m, int y) : day(d), month(m >= 1 && m <= 12 ? m : 1), year(y) { }
    void print() const { cout << day << "/" << month << "/" << year; }
private:
    int day, month, year;
};

class Employee {
public:
    Employee(string n, const Date& born, const Date& joined)
        : name(n), birth(born), hired(joined) { }
    void print() const {
        cout << name << ", born ";
        birth.print();
        cout << ", hired ";
        hired.print();
        cout << endl;
    }
private:
    string name;
    Date birth;
    Date hired;
};

int main() {
    Date b(7, 24, 1999);        // month 24 is invalid: Date makes it 1
    Date h(3, 9, 2024);
    Employee e("Aina", b, h);
    e.print();
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake: no way to build a member",
        code: cpp(`
#include <iostream>
using namespace std;

class Led {
public:
    Led(int p) : pin(p) { }
    int getPin() const { return pin; }
private:
    int pin;
};

class Lamp {
public:
    Lamp(int p) { bulb = Led(p); }
    int pin() const { return bulb.getPin(); }
private:
    Led bulb;
};

int main() {
    Lamp desk(13);
    cout << desk.pin() << endl;
    return 0;
}`),
        explain: "bulb is constructed before Lamp's body runs. With nothing in the initializer list, C++ tries Led(), which doesn't exist. The body's assignment comes too late. Build the member in the initializer list.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Led {
public:
    Led(int p) : pin(p) { }
    int getPin() const { return pin; }
private:
    int pin;
};

class Lamp {
public:
    Lamp(int p) : bulb(p) { }
    int pin() const { return bulb.getPin(); }
private:
    Led bulb;
};

int main() {
    Lamp desk(13);
    cout << desk.pin() << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: a car with an engine",
        task: "Give `Car` a private `Engine` member, built in the initializer list with the horsepower passed to `Car`'s constructor. `Car::describe()` prints the car's name and then asks the engine for its power, as in the target output.",
        starterCode: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Engine {
public:
    Engine(int hp) : power(hp) { }
    int getPower() const { return power; }
private:
    int power;
};

class Car {
public:
    Car(string n, int hp) : name(n) { }
    void describe() const { cout << name << endl; }
private:
    string name;
};

int main() {
    Car a("Saga", 94), b("Myvi", 102);
    a.describe();
    b.describe();
    return 0;
}`),
        solution: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Engine {
public:
    Engine(int hp) : power(hp) { }
    int getPower() const { return power; }
private:
    int power;
};

class Car {
public:
    Car(string n, int hp) : name(n), engine(hp) { }
    void describe() const { cout << name << ": " << engine.getPower() << " hp" << endl; }
private:
    string name;
    Engine engine;
};

int main() {
    Car a("Saga", 94), b("Myvi", 102);
    a.describe();
    b.describe();
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- **Composition**: a class has objects of other classes as members (*has-a*).",
        "- Member objects are built **before** the container, in **declaration order**; destroyed in reverse, after the container's destructor body.",
        "- Pass a member's constructor arguments in the **member initializer list**: `Lamp(int p) : bulb(p) { }`."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Part {
public:
    Part(char c) : id(c) { cout << id; }
private:
    char id;
};

class Machine {
public:
    Machine() : b('B'), a('A') { cout << "M"; }
private:
    Part a;
    Part b;
};

int main() {
    Machine m;
    cout << endl;
    return 0;
}`),
      options: ["ABM", "BAM", "MAB", "MBA"],
      hints: ["Members are built before the container.", "The order is the declaration order, not the initializer list order."],
      explanation: "a is declared before b, so A prints first, then B, then the Machine body prints M.",
    },
    {
      kind: "choice",
      prompt: "Which relationship is composition?",
      options: ["A Robot has a Motor", "A Square is a Shape", "A Motor is a Device", "An int is a number"],
      answer: 0,
      hints: ["Composition is has-a."],
      explanation: "Composition is has-a: the robot contains a motor object. is-a is inheritance (Chapter 5).",
    },
    {
      kind: "blanks",
      prompt: "Build the member object in the initializer list.",
      code: cpp(`
${TOP}

class Sensor {
public:
    Sensor(int ch) : channel(ch) { }
    int getChannel() const { return channel; }
private:
    int channel;
};

class Station {
public:
    Station(int ch) : [___]([___]) { }
    void print() const { cout << "channel " << probe.getChannel() << endl; }
private:
    Sensor probe;
};

int main() {
    Station s(5);
    s.print();
    return 0;
}`),
      answers: [["probe"], ["ch"]],
      hints: ["Name the member, then give its constructor argument."],
      explanation: "Station(int ch) : probe(ch) { } builds probe with the channel.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class In {
public:
    ~In() { cout << "in "; }
};

class Out {
public:
    ~Out() { cout << "out "; }
private:
    In part;
};

int main() {
    { Out o; }
    cout << endl;
    return 0;
}`),
      options: ["out in ", "in out ", "out ", "in "],
      hints: ["Destruction is the reverse of construction.", "The container's destructor body runs while its parts still exist."],
      explanation: "Out's destructor body runs first, then its member part is destroyed.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class P {
public:
    P(int n) : n(n) { cout << "+" << n; }
    ~P() { cout << "-" << n; }
private:
    int n;
};

class Q {
public:
    Q() : y(2), x(1) { cout << "Q"; }
    ~Q() { cout << "~Q"; }
private:
    P x;
    P y;
};

int main() {
    { Q q; }
    cout << endl;
    return 0;
}`),
      options: ["+1+2Q~Q-2-1", "+2+1Q~Q-1-2", "Q+1+2~Q-2-1", "+1+2Q-2-1~Q"],
      explanation: "x then y are built (declaration order), then Q's body. On destruction: ~Q's body, then y, then x.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Motor {
public:
    Motor(int pin) : p(pin) { }
private:
    int p;
};
class Robot {
public:
    Robot() { }
private:
    Motor left;
};
int main() { Robot r; }`),
      options: [5, 11, 13, 15],
      explanation: "Robot's constructor (line 11) doesn't build left, so C++ tries Motor(), which doesn't exist.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Wheel {
public:
    Wheel(int s) : size(s) { }
    int getSize() const { return size; }
private:
    int size;
};

class Bike {
public:
    Bike(int f, int r) : front(f), rear(r) { }
    int total() const { return front.getSize() + rear.getSize(); }
private:
    Wheel front, rear;
};

int main() {
    Bike b(26, 28);
    cout << b.total() << endl;
    return 0;
}`),
      explanation: "front is 26 and rear 28: total 54.",
    },
    {
      kind: "choice",
      prompt: "Why must a member object of a class with no default constructor be set in the member initializer list?",
      options: [
        "Members are constructed before the constructor body runs, so assigning in the body is too late",
        "Member objects can't be assigned at all",
        "The body of a constructor can't call other constructors",
        "Private members can only be used in initializer lists",
      ],
      answer: 0,
      explanation: "By the time the body runs, every member already exists. With no default constructor, it couldn't be built without arguments.",
    },
    {
      kind: "mistake",
      prompt: "The program should print 3 2 (front then back pins). One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Led {
public: Led(int p) : pin(p) { } int get() const { return pin; }
private: int pin; };
class Bar {
public:
    Bar(int f, int b) : front(b), back(f) { }
    void show() const { cout << front.get() << " " << back.get() << endl; }
    Led front, back;
};
int main() { Bar x(3, 2); x.show(); }`),
      wrongLine: 8,
      fixed: "Bar(int f, int b) : front(f), back(b) { }",
      explanation: "The arguments are swapped: front is given b and back is given f.",
    },
    {
      kind: "write",
      prompt: "Classes Point (constructor Point(int x, int y), int getX() const, int getY() const) is given. Write a class Segment that has two Points, a constructor Segment(int x1, int y1, int x2, int y2), and int lengthSquared() const returning (x2-x1)² + (y2-y1)².",
      starter: cpp(`
#include <iostream>
using namespace std;

class Point {
public:
    Point(int x, int y) : x(x), y(y) { }
    int getX() const { return x; }
    int getY() const { return y; }
private:
    int x, y;
};

class Segment {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Point {
public:
    Point(int x, int y) : x(x), y(y) { }
    int getX() const { return x; }
    int getY() const { return y; }
private:
    int x, y;
};

class Segment {
public:
    Segment(int x1, int y1, int x2, int y2) : a(x1, y1), b(x2, y2) { }
    int lengthSquared() const {
        int dx = b.getX() - a.getX();
        int dy = b.getY() - a.getY();
        return dx * dx + dy * dy;
    }
private:
    Point a, b;
};
`),
      tests: [
        { call: "    Segment s(0, 0, 3, 4);\n    cout << s.lengthSquared() << endl;" },
        { call: "    Segment s(2, 2, 2, 2);\n    cout << s.lengthSquared() << endl;" },
        { call: "    Segment s(5, -1, 1, 2);\n    cout << s.lengthSquared() << endl;", hidden: true },
      ],
      points: 4,
      explanation: "Segment has two Point members, each built in the initializer list with two arguments; lengthSquared asks them for their coordinates.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 3.2 friend functions and friend classes

const lesson2: Paired = {
  lesson: {
    title: "3.2 friend functions and friend classes",
    blocks: [
      md(
        "## Letting one outsider in",
        "",
        "Private members are closed to everything outside the class. Sometimes one specific outside function or class needs to see them: a function that compares two objects, or a test class that inspects internals. A class can name such an outsider its **friend**:",
        "",
        "```cpp",
        "class Battery {",
        "    friend void report(const Battery& b);   // this function may use b's private members",
        "    friend class Charger;                    // every member function of Charger may too",
        "private:",
        "    int millivolts;",
        "};",
        "```",
        "",
        "Rules from deck 3:",
        "",
        "- Friendship is **granted** by the class, never taken. Only the class itself can name its friends.",
        "- A friend function is **not a member**: it has no `this`, and is called as `report(b)`, not `b.report()`.",
        "- Friendship is **not symmetric** (if A is B's friend, B is not automatically A's) and **not transitive** (a friend of a friend is not a friend).",
        "- The `friend` line can go anywhere in the class; `public` and `private` don't apply to it.",
        "",
        "Use friends sparingly: every friend is one more place that depends on how the class stores its data."
      ),
      {
        kind: "example",
        lead: "A friend function reads private members directly. It is an ordinary function, so it takes the object as a parameter.",
        code: cpp(`
#include <iostream>
using namespace std;

class Battery {
    friend void report(const Battery& b);
public:
    Battery(int mv) : millivolts(mv) { }
private:
    int millivolts;
};

void report(const Battery& b) {
    cout << b.millivolts / 1000 << "." << b.millivolts % 1000 / 100 << " V" << endl;
}

int main() {
    Battery cell(3700);
    report(cell);
    return 0;
}`),
      },
      {
        kind: "example",
        lead: "A **friend class**: every member function of `Charger` may use a `Battery`'s private members.",
        code: cpp(`
#include <iostream>
using namespace std;

class Battery {
    friend class Charger;
public:
    Battery(int mv) : millivolts(mv) { }
    int volts() const { return millivolts / 1000; }
private:
    int millivolts;
};

class Charger {
public:
    void charge(Battery& b, int mv) {
        b.millivolts += mv;
        if (b.millivolts > 4200) b.millivolts = 4200;   // never overcharge
    }
};

int main() {
    Battery cell(3000);
    Charger usb;
    usb.charge(cell, 800);
    usb.charge(cell, 800);
    cout << cell.volts() << " V" << endl;
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake: calling a friend like a member",
        code: cpp(`
#include <iostream>
using namespace std;

class Gauge {
    friend void show(const Gauge& g);
public:
    Gauge(int v) : value(v) { }
private:
    int value;
};

void show(const Gauge& g) { cout << g.value << endl; }

int main() {
    Gauge fuel(42);
    fuel.show();
    return 0;
}`),
        explain: "show is a friend, not a member, so Gauge has no member called show. Call it like any function and pass the object.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Gauge {
    friend void show(const Gauge& g);
public:
    Gauge(int v) : value(v) { }
private:
    int value;
};

void show(const Gauge& g) { cout << g.value << endl; }

int main() {
    Gauge fuel(42);
    show(fuel);
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: a friend that compares",
        task: "Make `bool sameSpeed(const Fan& a, const Fan& b)` a friend of `Fan`, and write it so it compares the two private `rpm` values directly.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Fan {
public:
    Fan(int r) : rpm(r) { }
private:
    int rpm;
};

int main() {
    Fan a(1200), b(1200), c(900);
    // cout << sameSpeed(a, b) << sameSpeed(a, c) << endl;
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Fan {
    friend bool sameSpeed(const Fan& a, const Fan& b);
public:
    Fan(int r) : rpm(r) { }
private:
    int rpm;
};

bool sameSpeed(const Fan& a, const Fan& b) { return a.rpm == b.rpm; }

int main() {
    Fan a(1200), b(1200), c(900);
    cout << sameSpeed(a, b) << sameSpeed(a, c) << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- `friend void f(…);` lets one function use the class's private members; `friend class C;` lets every member function of `C` do so.",
        "- A friend is **not a member**: no `this`, called as `f(obj)`.",
        "- Friendship is granted, not symmetric, not transitive. Use it sparingly."
      ),
    ],
  },
  warmup: [
    {
      kind: "choice",
      prompt: "How is a friend function of class Gauge called?",
      options: ["show(g), passing the object", "g.show()", "Gauge::show()", "this->show()"],
      answer: 0,
      hints: ["A friend is not a member function."],
      explanation: "A friend is an ordinary function with extra access, so it is called normally and takes the object as an argument.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Tank {
    friend void drain(Tank& t, int n);
public:
    Tank(int l) : litres(l) { }
    int get() const { return litres; }
private:
    int litres;
};

void drain(Tank& t, int n) { t.litres -= n; if (t.litres < 0) t.litres = 0; }

int main() {
    Tank t(10);
    drain(t, 4);
    drain(t, 9);
    cout << t.get() << endl;
    return 0;
}`),
      options: ["0", "-3", "6", COMPILE],
      hints: ["drain is a friend, so it may change litres.", "It never goes below 0."],
      explanation: "10 - 4 = 6; 6 - 9 would be -3, so it becomes 0.",
    },
    {
      kind: "blanks",
      prompt: "Let the function peek use the private value.",
      code: cpp(`
${TOP}

class Box {
    [___] int peek(const Box& b);
public:
    Box(int v) : value(v) { }
private:
    int value;
};

int peek(const Box& b) { return b.[___]; }

int main() {
    Box b(8);
    cout << peek(b) << endl;
    return 0;
}`),
      answers: [["friend"], ["value"]],
      hints: ["The class grants access to the function.", "Read the private member directly."],
      explanation: "friend int peek(const Box& b); inside the class lets peek read b.value.",
    },
    {
      kind: "choice",
      prompt: "Class A declares friend class B;. Which is true?",
      options: [
        "B's member functions may use A's private members",
        "A's member functions may use B's private members",
        "Both may use each other's private members",
        "B becomes a member of A",
      ],
      answer: 0,
      hints: ["Who grants the friendship?", "Friendship is not symmetric."],
      explanation: "A grants access to B. It doesn't work the other way unless B also declares A a friend.",
    },
  ],
  check: [
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Meter {
    friend int read(const Meter& m);
public:
    Meter(int v) : value(v) { }
private:
    int value;
};
int read(const Meter& m) { return m.value; }
int twice(const Meter& m) { return m.value * 2; }
int main() { Meter m(4); cout << read(m) << twice(m); }`),
      options: [4, 10, 11, 12],
      explanation: "read is a friend; twice is not. Line 11 reads m.value from a function that isn't a friend.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Counter {
    friend class Reset;
public:
    void add() { n++; }
    int get() const { return n; }
private:
    int n = 0;
};

class Reset {
public:
    void zero(Counter& c) { c.n = 0; }
    void set(Counter& c, int v) { c.n = v; }
};

int main() {
    Counter c;
    Reset r;
    c.add(); c.add();
    r.set(c, 10);
    c.add();
    cout << c.get() << endl;
    return 0;
}`),
      options: ["11", "3", "10", "1"],
      explanation: "Reset is a friend class, so set may change n. 2 → set to 10 → add → 11.",
    },
    {
      kind: "multi",
      prompt: "Which statements about friends are true? Choose all that apply.",
      options: [
        "A friend function has no this pointer",
        "Friendship is not transitive: a friend of a friend is not a friend",
        "A class can make itself a friend of another class",
        "A friend declaration is not affected by public: or private:",
      ],
      answer: [0, 1, 3],
      explanation: "Friendship is granted by the class whose privates are shared; a class can't make itself someone else's friend.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Vec {
    friend int dot(const Vec& a, const Vec& b);
public:
    Vec(int x, int y) : x(x), y(y) { }
private:
    int x, y;
};

int dot(const Vec& a, const Vec& b) { return a.x * b.x + a.y * b.y; }

int main() {
    Vec u(2, 3), v(4, -1);
    cout << dot(u, v) << endl;
    return 0;
}`),
      explanation: "2·4 + 3·(−1) = 8 − 3 = 5.",
    },
    {
      kind: "choice",
      prompt: "When is a friend function a reasonable choice?",
      options: [
        "When a function naturally works on two objects of the class at once, such as comparing them",
        "Whenever a get function would be slow to write",
        "To let main change any private member",
        "To avoid writing a constructor",
      ],
      answer: 0,
      explanation: "Friends fit functions that belong with the class but aren't naturally called on one object, such as comparisons and, in Chapter 4, operator<<.",
    },
    {
      kind: "write",
      prompt: "Write a class Wallet with a constructor Wallet(int cents) and a friend function void transfer(Wallet& from, Wallet& to, int cents) that moves the money only if from has enough. Also write the friend function int total(const Wallet& a, const Wallet& b). Wallet has no get function.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Wallet {
    // write the class here
};

// write transfer and total here
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Wallet {
    friend void transfer(Wallet& from, Wallet& to, int cents);
    friend int total(const Wallet& a, const Wallet& b);
public:
    Wallet(int c) : cents(c) { }
private:
    int cents;
};

void transfer(Wallet& from, Wallet& to, int c) {
    if (from.cents >= c) { from.cents -= c; to.cents += c; }
}

int total(const Wallet& a, const Wallet& b) { return a.cents + b.cents; }
`),
      tests: [
        { call: "    Wallet a(500), b(100);\n    transfer(a, b, 200);\n    cout << total(a, b) << endl;" },
        { call: "    Wallet a(50), b(0), c(70);\n    transfer(a, b, 80);\n    transfer(c, b, 70);\n    cout << total(a, b) << \" \" << total(c, b) << endl;", hidden: true },
      ],
      points: 4,
      explanation: "Both functions are declared friends inside Wallet and written outside as ordinary functions that use cents directly.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 3.3 Proxy classes

const PROXY_TRACE = cpp(`
#include <iostream>
using namespace std;

class Implementation {
public:
    Implementation(int v) : value(v) { }
    void setValue(int v) { value = v; }
    int getValue() const { return value; }
private:
    int value;
};

class Interface {
public:
    Interface(int v) : ptr(new Implementation(v)) { }
    ~Interface() { delete ptr; }
    void setValue(int v) { ptr->setValue(v); }
    int getValue() const { return ptr->getValue(); }
private:
    Implementation* ptr;
};

int main() {
    Interface i(5);
    i.setValue(10);
    cout << i.getValue() << endl;
    return 0;
}`);

const lesson3: Paired = {
  lesson: {
    title: "3.3 Proxy classes",
    blocks: [
      md(
        "## Hiding even the private part",
        "",
        "A header shows the class's **private** members too: anyone reading `Sensor.h` sees how the data is stored, and every file that includes it must be recompiled when a private member changes.",
        "",
        "A **proxy class** (deck 3) hides all of that. Users only see the proxy, `Interface`. It holds just a **pointer** to the real class, `Implementation`, and passes every call on to it:",
        "",
        "```cpp",
        "class Implementation;          // a forward declaration: the name is all the proxy needs",
        "",
        "class Interface {              // this is the whole of Interface.h",
        "public:",
        "    Interface(int v);",
        "    ~Interface();",
        "    void setValue(int v);",
        "    int getValue() const;",
        "private:",
        "    Implementation* ptr;       // the only private member users can see",
        "};",
        "```",
        "",
        "`Implementation` can now gain or lose members without any user of `Interface` being recompiled. This is also called the **pimpl** idiom (*pointer to implementation*).",
        "",
        "> **On a microcontroller.** Vendor libraries use proxies to ship a clean header while keeping register-level code (and their trade secrets) in a precompiled library."
      ),
      md("## Following a call through the proxy", "", "Step through: the proxy lives on the stack, the real object on the heap, and each call is forwarded through `ptr`."),
      {
        kind: "trace",
        title: "A proxy forwards every call",
        code: PROXY_TRACE,
        steps: [
          { line: 24, also: 15, note: "Making i runs Interface's constructor, which makes the Implementation on the heap.", stack: [sv("i.ptr", "Implementation*", "0x91c", "new")], heap: [hv("0x91c", "Implementation", "value = 5", "new")], arrows: [{ from: "i.ptr", to: "0x91c" }], output: "" },
          { line: 25, also: 17, note: "i.setValue forwards the call: ptr->setValue(10).", stack: [sv("i.ptr", "Implementation*", "0x91c")], heap: [hv("0x91c", "Implementation", "value = 10", "changed")], arrows: [{ from: "i.ptr", to: "0x91c" }], output: "" },
          { line: 26, also: 18, note: "getValue is forwarded too. main never touches Implementation directly.", stack: [sv("i.ptr", "Implementation*", "0x91c")], heap: [hv("0x91c", "Implementation", "value = 10")], arrows: [{ from: "i.ptr", to: "0x91c" }], output: "10\n" },
          { line: 28, also: 16, note: "When i is destroyed, its destructor deletes the Implementation, so nothing leaks.", stack: [sv("i.ptr", "Implementation*", "destroyed", "gone")], heap: [hv("0x91c", "Implementation", "freed", "gone")], arrows: [], output: "10\n" },
        ],
      },
      {
        kind: "mistake",
        title: "Mistake: a proxy without a destructor",
        code: cpp(`
#include <iostream>
using namespace std;

class Real {
public:
    Real() { cout << "real made" << endl; }
    ~Real() { cout << "real freed" << endl; }
};

class Proxy {
public:
    Proxy() : ptr(new Real) { }
private:
    Real* ptr;
};

int main() {
    { Proxy p; }
    cout << "done" << endl;
    return 0;
}`),
        explain: "The proxy makes the real object with new but never deletes it. When p goes away, only the pointer is destroyed and the Real object leaks: real freed is never printed.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Real {
public:
    Real() { cout << "real made" << endl; }
    ~Real() { cout << "real freed" << endl; }
};

class Proxy {
public:
    Proxy() : ptr(new Real) { }
    ~Proxy() { delete ptr; }
private:
    Real* ptr;
};

int main() {
    { Proxy p; }
    cout << "done" << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: a proxy for a secret counter",
        task: "Complete `Proxy` so it forwards `add()` and `total()` to the `Hidden` object it owns, and deletes it in its destructor.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Hidden {
public:
    void add(int x) { sum += x; calls++; }
    int total() const { return sum; }
    ~Hidden() { cout << calls << " calls" << endl; }
private:
    int sum = 0, calls = 0;
};

class Proxy {
public:
    Proxy() : impl(new Hidden) { }
    void add(int x) { }
    int total() const { return 0; }
private:
    Hidden* impl;
};

int main() {
    Proxy p;
    p.add(4);
    p.add(6);
    cout << p.total() << endl;
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Hidden {
public:
    void add(int x) { sum += x; calls++; }
    int total() const { return sum; }
    ~Hidden() { cout << calls << " calls" << endl; }
private:
    int sum = 0, calls = 0;
};

class Proxy {
public:
    Proxy() : impl(new Hidden) { }
    ~Proxy() { delete impl; }
    void add(int x) { impl->add(x); }
    int total() const { return impl->total(); }
private:
    Hidden* impl;
};

int main() {
    Proxy p;
    p.add(4);
    p.add(6);
    cout << p.total() << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- A **proxy class** shows users only its public functions and one pointer; the real class stays out of the header.",
        "- A **forward declaration** (`class Implementation;`) is enough to declare a pointer to a class.",
        "- The proxy **owns** the real object: it makes it with `new` and must `delete` it in its destructor."
      ),
    ],
  },
  warmup: [
    {
      kind: "choice",
      prompt: "What does a proxy class hide from its users?",
      options: [
        "The real class's data members and how its functions work",
        "Its own public member functions",
        "The fact that it is a class",
        "Nothing: it only renames functions",
      ],
      answer: 0,
      hints: ["What does the proxy's header show?"],
      explanation: "Users see only the proxy's public functions and an opaque pointer; the real class's details stay out of sight.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Impl {
public:
    int twice(int x) const { return 2 * x; }
};

class Face {
public:
    Face() : p(new Impl) { }
    ~Face() { delete p; }
    int twice(int x) const { return p->twice(x) + 1; }
private:
    Impl* p;
};

int main() {
    Face f;
    cout << f.twice(4) << endl;
    return 0;
}`),
      options: ["9", "8", "5", COMPILE],
      hints: ["The proxy forwards the call, then adds 1."],
      explanation: "Impl gives 8, and the proxy adds 1: 9.",
    },
    {
      kind: "blanks",
      prompt: "Complete the proxy's destructor and a forwarded call.",
      code: cpp(`
${TOP}

class Real {
public:
    int value() const { return 7; }
};

class Proxy {
public:
    Proxy() : impl(new Real) { }
    ~Proxy() { [___] impl; }
    int value() const { return impl[___]value(); }
private:
    Real* impl;
};

int main() {
    Proxy p;
    cout << p.value() << endl;
    return 0;
}`),
      answers: [["delete"], ["->"]],
      hints: ["The proxy made the Real with new.", "impl is a pointer."],
      explanation: "delete impl; frees the real object, and impl->value() forwards the call through the pointer.",
    },
    {
      kind: "choice",
      prompt: "Why can Interface.h use class Implementation; instead of including Implementation.h?",
      options: [
        "Interface only stores a pointer to Implementation, and declaring a pointer needs only the class's name",
        "Forward declarations include the file automatically",
        "Implementation has no members",
        "Pointers can point to any type without declaring it",
      ],
      answer: 0,
      hints: ["How much does the compiler need to know to make a pointer?"],
      explanation: "A pointer's size doesn't depend on the class, so the name is enough. The full class is only needed where its members are used.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Store {
public:
    Store() { cout << "store "; }
    ~Store() { cout << "~store "; }
    void put(int v) { last = v; }
    int get() const { return last; }
private:
    int last = 0;
};

class Cache {
public:
    Cache() : s(new Store) { cout << "cache "; }
    ~Cache() { delete s; cout << "~cache "; }
    void put(int v) { s->put(v * 10); }
    int get() const { return s->get(); }
private:
    Store* s;
};

int main() {
    {
        Cache c;
        c.put(3);
        cout << c.get() << " ";
    }
    cout << endl;
    return 0;
}`),
      options: ["store cache 30 ~store ~cache ", "cache store 30 ~cache ~store ", "store cache 3 ~store ~cache ", "store cache 30 ~cache ~store "],
      explanation: "The Store is made inside Cache's initializer list, before Cache's body prints. Cache's destructor deletes the Store (printing ~store) before printing ~cache.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Engine {
public:
    int rpm() const { return 3000; }
};
class Car {
public:
    Car() : e(new Engine) { }
    ~Car() { delete e; }
    int rpm() const { return e.rpm(); }
private:
    Engine* e;
};
int main() { Car c; cout << c.rpm(); }`),
      options: [9, 10, 11, 13],
      explanation: "e is a pointer, so the call must be e->rpm(), not e.rpm() (line 11).",
    },
    {
      kind: "multi",
      prompt: "What do you gain by putting a class behind a proxy? Choose all that apply.",
      options: [
        "Users of the proxy need not be recompiled when the real class's private members change",
        "The real class's data layout stays out of the header users read",
        "Calls run faster, since they go through a pointer",
        "The real object no longer needs to be deleted",
      ],
      answer: [0, 1],
      explanation: "A proxy hides details and cuts recompilation. Each call costs an extra pointer hop, and the proxy must still delete the real object.",
    },
    {
      kind: "mistake",
      prompt: "The program should print 12. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Real {
public: void add(int x) { sum += x; } int get() const { return sum; }
private: int sum = 0; };
class Proxy {
public:
    Proxy() : r(new Real) { } ~Proxy() { delete r; }
    void add(int x) { r->get(); } int get() const { return r->get(); }
    Real* r;
};
int main() { Proxy p; p.add(5); p.add(7); cout << p.get() << endl; }`),
      wrongLine: 9,
      fixed: "void add(int x) { r->add(x); } int get() const { return r->get(); }",
      explanation: "The proxy's add calls get instead of forwarding to add, so nothing is ever added.",
    },
    {
      kind: "choice",
      prompt: "A proxy class makes its real object with new in its constructor. What happens if it has no destructor?",
      options: [
        "The real object is never deleted: a memory leak",
        "The compiler adds a delete automatically",
        "The program doesn't compile",
        "The real object is deleted when main ends",
      ],
      answer: 0,
      explanation: "C++ never deletes heap objects for you. Without a destructor that deletes it, the real object leaks.",
    },
    {
      kind: "write",
      prompt: "The class Engine is given. Write a proxy class Throttle that owns an Engine made with new. Throttle(int start) makes the engine at that speed; void up() and void down() change the speed by 100 (never below 0, never above 6000); int rpm() const forwards to the engine; the destructor deletes the engine.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Engine {
public:
    Engine(int r) : speed(r) { }
    void set(int r) { speed = r; }
    int get() const { return speed; }
private:
    int speed;
};

class Throttle {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Engine {
public:
    Engine(int r) : speed(r) { }
    void set(int r) { speed = r; }
    int get() const { return speed; }
private:
    int speed;
};

class Throttle {
public:
    Throttle(int start) : e(new Engine(start)) { }
    ~Throttle() { delete e; }
    void up() { if (e->get() + 100 <= 6000) e->set(e->get() + 100); }
    void down() { if (e->get() - 100 >= 0) e->set(e->get() - 100); }
    int rpm() const { return e->get(); }
private:
    Engine* e;
};
`),
      tests: [
        { call: "    Throttle t(1000);\n    t.up();\n    t.up();\n    t.down();\n    cout << t.rpm() << endl;" },
        { call: "    Throttle t(0);\n    t.down();\n    cout << t.rpm() << endl;" },
        { call: "    Throttle t(5950);\n    t.up();\n    cout << t.rpm() << endl;", hidden: true },
      ],
      points: 4,
      explanation: "The proxy owns one Engine pointer: new in the constructor, delete in the destructor, and every other call goes through ->.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 3.4 MCU Lab: a traffic light

const LIGHT_CLASS = `class TrafficLight {
    friend void diagnose(const TrafficLight& t);
public:
    TrafficLight(int r, int y, int g) : red(r), yellow(y), green(g), phase(0) { red.on(); }
    void next() {
        phase = (phase + 1) % 3;
        red.off(); yellow.off(); green.off();
        if (phase == 0) red.on();
        else if (phase == 1) green.on();
        else yellow.on();
        cout << "#SEG " << phase << endl;
    }
private:
    Led red, yellow, green;
    int phase;
};

void diagnose(const TrafficLight& t) {
    cout << "phase " << t.phase << ": " << t.red.isOn() << t.yellow.isOn() << t.green.isOn() << endl;
}`;

const DEMO = `#include <iostream>
using namespace std;

${LED_CLASS}

${LIGHT_CLASS}

int main() {
    TrafficLight junction(2, 3, 4);
    diagnose(junction);
    for (int i = 0; i < 3; i++) {
        junction.next();
        diagnose(junction);
    }
    return 0;
}`;

const step = (cls: string, main: string) => `#include <iostream>\nusing namespace std;\n\n${LED_CLASS}\n\n${cls}\n\nint main() {\n${main}\n    return 0;\n}`;

const L1 = `class TrafficLight {
public:
    TrafficLight(int r, int y, int g) : red(r), yellow(y), green(g) { red.on(); }
private:
    Led red, yellow, green;
};`;

const L2 = `class TrafficLight {
public:
    TrafficLight(int r, int y, int g) : red(r), yellow(y), green(g), phase(0) { red.on(); }
    void next() {
        phase = (phase + 1) % 3;
        red.off(); yellow.off(); green.off();
        if (phase == 0) red.on();
        else if (phase == 1) green.on();
        else yellow.on();
    }
private:
    Led red, yellow, green;
    int phase;
};`;

const L3 = L2.replace("        else yellow.on();\n    }", "        else yellow.on();\n        cout << \"#SEG \" << phase << endl;\n    }");

const lesson4: Paired = {
  lesson: {
    title: "3.4 MCU Lab: a traffic light",
    blocks: [
      md(
        "## A device made of devices",
        "",
        "A traffic light **has** three LEDs. Instead of three loose `Led` objects in `main`, the `TrafficLight` class owns them as members and keeps them in a legal state: exactly one lit, in the order red → green → yellow → red.",
        "",
        "- **Composition**: three `Led` members, built in the initializer list with their pins.",
        "- A `phase` that `next()` moves on, shown on the display.",
        "- A **friend** `diagnose` function for the service technician: it reads the private state without adding public get functions that normal code could misuse.",
        "",
        "Run the finished light."
      ),
      { kind: "board", title: "A junction light", starterCode: DEMO, leds: LEDS, segment: true },
      md("## Build it yourself", "", "The `Led` class from Chapter 1 is already in the editor."),
      {
        kind: "guided",
        title: "MCU Lab: the TrafficLight class",
        intro: "Build a class that has three Leds. Do one step, press **✓ Check step**, and the next one opens.",
        starterCode: step("// step 1: the TrafficLight class goes here", "    // step 1: make a TrafficLight on pins 2, 3 and 4"),
        steps: [
          {
            title: "Three Led members",
            instructions: "Write `class TrafficLight` with three private `Led` members, `red`, `yellow` and `green`, declared in that order. Its constructor `TrafficLight(int r, int y, int g)` builds each one in the **initializer list**, then switches red on.\n\nIn `main`, make `TrafficLight junction(2, 3, 4);`.",
            hints: ["TrafficLight(int r, int y, int g) : red(r), yellow(y), green(g) { red.on(); }", "Led has no default constructor, so the initializer list is the only place to build the members."],
            codeChecks: [{ pattern: ":\\s*red\\s*\\(\\s*r\\s*\\)", message: "Build red from r in the initializer list" }],
            solution: step(L1, "    TrafficLight junction(2, 3, 4);"),
          },
          {
            title: "Move to the next phase",
            instructions: "Add a private `int phase`, set to 0 in the initializer list. Add `void next()`: it moves `phase` on by one (0 → 1 → 2 → 0), switches **all three** LEDs off, then lights red for phase 0, green for 1 and yellow for 2.\n\nIn `main`, call `junction.next()` three times.",
            hints: ["phase = (phase + 1) % 3;", "Switch them all off first, then light the right one."],
            codeChecks: [{ pattern: "void\\s+next\\s*\\(", message: "Write the member function next()" }],
            solution: step(L2, "    TrafficLight junction(2, 3, 4);\n    junction.next();\n    junction.next();\n    junction.next();"),
          },
          {
            title: "Show the phase",
            instructions: "At the end of `next()`, print `#SEG ` followed by the phase, so the display shows it.",
            hints: ["cout << \"#SEG \" << phase << endl;"],
            solution: step(L3, "    TrafficLight junction(2, 3, 4);\n    junction.next();\n    junction.next();\n    junction.next();"),
          },
          {
            title: "A friend for the technician",
            instructions: "Make `void diagnose(const TrafficLight& t)` a **friend** of `TrafficLight`, and write it after the class. It prints `phase <p>: ` and then `isOn()` of red, yellow and green with nothing between them, e.g. `phase 1: 001`.\n\nIn `main`, call `diagnose(junction)` once at the start and again after each `next()`.",
            hints: ["friend void diagnose(const TrafficLight& t); goes inside the class.", "cout << \"phase \" << t.phase << \": \" << t.red.isOn() << t.yellow.isOn() << t.green.isOn() << endl;"],
            codeChecks: [{ pattern: "friend\\s+void\\s+diagnose", message: "Declare diagnose a friend inside TrafficLight" }],
            solution: `#include <iostream>\nusing namespace std;\n\n${LED_CLASS}\n\n${LIGHT_CLASS}\n\nint main() {\n    TrafficLight junction(2, 3, 4);\n    diagnose(junction);\n    junction.next();\n    diagnose(junction);\n    junction.next();\n    diagnose(junction);\n    junction.next();\n    diagnose(junction);\n    return 0;\n}`,
          },
        ],
      },
      md("## On the board", "", "A pedestrian crossing has its **own** light: the blue LED (pin 13) is the *walk* signal. Write a class `Crossing` that **has** a `TrafficLight` (on pins 2, 3, 4) and an `Led walk` (pin 13). Its `void cycle()` calls `next()` on the traffic light and lights `walk` only while the traffic light is red (phase 0), otherwise switches it off. As `Crossing` can't read the phase, keep your own count in `Crossing`. In `main`, make a crossing and call `cycle()` three times, then print `cycles done`."),
      {
        kind: "board",
        title: "Your turn: a pedestrian crossing",
        starterCode: `#include <iostream>\nusing namespace std;\n\n${LED_CLASS}\n\n${LIGHT_CLASS}\n\n// write class Crossing here\n\nint main() {\n    // make a crossing and cycle it three times\n    return 0;\n}`,
        solution: `#include <iostream>\nusing namespace std;\n\n${LED_CLASS}\n\n${LIGHT_CLASS}\n\nclass Crossing {\npublic:\n    Crossing() : light(2, 3, 4), walk(13), count(0) { }\n    void cycle() {\n        light.next();\n        count = (count + 1) % 3;\n        if (count == 0) walk.on();\n        else walk.off();\n    }\nprivate:\n    TrafficLight light;\n    Led walk;\n    int count;\n};\n\nint main() {\n    Crossing c;\n    c.cycle();\n    c.cycle();\n    c.cycle();\n    cout << "cycles done" << endl;\n    return 0;\n}`,
        leds: LEDS,
        segment: true,
      },
      md(
        "## Summary",
        "",
        "- A class that **has** other objects keeps them in a valid state together: one LED lit at a time.",
        "- Members with constructor arguments are built in the **initializer list**.",
        "- A **friend** gives one trusted function access without widening the public interface."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

${LED_CLASS}

class Pair {
public:
    Pair() : b(4), a(3) { a.on(); }
private:
    Led a, b;
};

int main() {
    Pair p;
    return 0;
}`),
      options: ["#LED 3 ON", "#LED 4 ON", "#LED 3 ON\n#LED 4 ON", "(no output)"],
      hints: ["Only a.on() is called.", "a was built with pin 3."],
      explanation: "a is built with pin 3 and switched on. The Led destructor here prints nothing (LED_CLASS has none).",
    },
    {
      kind: "choice",
      prompt: "Why is diagnose a friend of TrafficLight instead of TrafficLight having public get functions for every LED?",
      options: [
        "Get functions would let any code read and rely on the internal state; a friend opens it to one trusted function",
        "Friends run faster than member functions",
        "Get functions can't return a bool",
        "TrafficLight can't have public functions",
      ],
      answer: 0,
      hints: ["Who can call a public function?"],
      explanation: "A friend grants access to exactly one function, keeping the public interface small.",
    },
    {
      kind: "blanks",
      prompt: "Complete the constructor so each Led member is built with its pin.",
      code: cpp(`
${TOP}

${LED_CLASS}

class Duo {
public:
    Duo(int a, int b) : [___](a), right([___]) { }
    void both() { left.on(); right.on(); }
private:
    Led left, right;
};

int main() {
    Duo d(2, 4);
    d.both();
    return 0;
}`),
      answers: [["left"], ["b"]],
      hints: ["Name each member, with its argument."],
      explanation: "Duo(int a, int b) : left(a), right(b) { } builds both members.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

int main() {
    int phase = 0;
    for (int i = 0; i < 4; i++) {
        phase = (phase + 1) % 3;
        cout << phase;
    }
    cout << endl;
    return 0;
}`),
      options: ["1201", "1230", "0120", "1212"],
      hints: ["% 3 wraps 3 back to 0."],
      explanation: "The phase goes 1, 2, 0, 1.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

${LED_CLASS}

${LIGHT_CLASS}

int main() {
    TrafficLight t(2, 3, 4);
    t.next();
    t.next();
    diagnose(t);
    return 0;
}`),
      options: [
        "#LED 2 ON\n#LED 2 OFF\n#LED 3 OFF\n#LED 4 OFF\n#LED 4 ON\n#SEG 1\n#LED 2 OFF\n#LED 3 OFF\n#LED 4 OFF\n#LED 3 ON\n#SEG 2\nphase 2: 010",
        "#LED 2 ON\n#LED 2 OFF\n#LED 3 OFF\n#LED 4 OFF\n#LED 4 ON\n#SEG 1\n#LED 2 OFF\n#LED 3 OFF\n#LED 4 OFF\n#LED 3 ON\n#SEG 2\nphase 2: 001",
        "#LED 2 ON\n#LED 4 ON\n#SEG 1\n#LED 3 ON\n#SEG 2\nphase 2: 010",
        "#LED 2 ON\n#LED 2 OFF\n#LED 4 ON\n#SEG 1\n#LED 4 OFF\n#LED 3 ON\n#SEG 2\nphase 2: 010",
      ],
      explanation: "The constructor lights red. Each next() switches all three off, lights green (phase 1), then yellow (phase 2). diagnose prints red, yellow, green: 010.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Led {
public:
    Led(int p) : pin(p) { }
private:
    int pin;
};
class Panel {
public:
    Panel(int p) { }
private:
    Led power;
};
int main() { Panel x(13); }`),
      options: [5, 11, 13, 15],
      explanation: "Panel's constructor (line 11) doesn't build power, and Led has no constructor without arguments.",
    },
    {
      kind: "choice",
      prompt: "The Crossing class has a TrafficLight member but can't read its phase. Why?",
      options: [
        "phase is private to TrafficLight, and Crossing isn't its friend",
        "A member object's members are always const",
        "Crossing has no constructor",
        "phase is static",
      ],
      answer: 0,
      explanation: "Having an object as a member gives no extra access: Crossing sees only TrafficLight's public interface.",
    },
    {
      kind: "write",
      prompt: "The Led class is given. Write a class BarGraph that has four Leds on pins 2, 3, 4 and 13 (in that order) and void show(int level): it lights the first level LEDs and switches the rest off, in pin order (level 0 to 4; anything bigger counts as 4, smaller as 0).",
      starter: `#include <iostream>
using namespace std;

${LED_CLASS}

class BarGraph {
    // write the class here
};
`,
      solution: `#include <iostream>
using namespace std;

${LED_CLASS}

class BarGraph {
public:
    BarGraph() : a(2), b(3), c(4), d(13) { }
    void show(int level) {
        if (level < 0) level = 0;
        if (level > 4) level = 4;
        Led* leds[4] = { &a, &b, &c, &d };
        for (int i = 0; i < 4; i++) {
            if (i < level) leds[i]->on();
            else leds[i]->off();
        }
    }
private:
    Led a, b, c, d;
};
`,
      tests: [
        { call: "    BarGraph g;\n    g.show(2);" },
        { call: "    BarGraph g;\n    g.show(0);" },
        { call: "    BarGraph g;\n    g.show(9);\n    g.show(-1);", hidden: true },
      ],
      points: 4,
      explanation: "Four Led members built in the initializer list; show clamps the level and lights or switches off each LED in order.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Part {
public:
    Part(int w) : weight(w) { }
    int get() const { return weight; }
private:
    int weight;
};

class Drone {
public:
    Drone() : body(300), battery(120), camera(45) { }
    int total() const { return body.get() + battery.get() + camera.get(); }
private:
    Part body, battery, camera;
};

int main() {
    Drone d;
    cout << d.total() << endl;
    return 0;
}`),
      explanation: "300 + 120 + 45 = 465.",
    },
    {
      kind: "multi",
      prompt: "In TrafficLight, which design choices keep the LEDs in a legal state? Choose all that apply.",
      options: [
        "The Led members are private, so only TrafficLight's functions switch them",
        "next() switches all three off before lighting one",
        "diagnose is a friend that only reads, taking a const reference",
        "The pins are passed to main",
      ],
      answer: [0, 1, 2],
      explanation: "Private members, an all-off-then-one rule, and a read-only friend all protect the invariant: exactly one LED lit.",
    },
  ],
};

export const CPP_BAB3: CppChapter = {
  chapterTitle: "Chapter 3: Composition",
  slides: {
    title: "3.0 Lecture slides: Composition",
    file: "3_Composition.pdf",
    outline: [
      "The lecture deck for this chapter, as presented in class. The lessons after it go through the same material one idea at a time, with animations you can step through and code you can run.",
      "",
      "**In this deck**",
      "",
      "- Composition: objects as members of other classes (the “has-a” relationship)",
      "- Two worked composition examples",
      "- `friend` functions and `friend` classes",
      "- Proxy classes for hiding implementation details",
    ].join("\n"),
  },
  lessons: [lesson1, lesson2, lesson3, lesson4],
};

export const CPP_TEST_BAB3: CppChapterTest = {
  title: "Unit Test — Chapter 3: Composition",
  timeLimitMinutes: 45,
  maxAttempts: 2,
  questions: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class A {
public:
    A(int n) : n(n) { cout << "A" << n; }
    ~A() { cout << "~A" << n; }
private:
    int n;
};

class B {
public:
    B() : second(2), first(1) { cout << "B"; }
    ~B() { cout << "~B"; }
private:
    A first;
    A second;
};

int main() {
    B* p = new B;
    cout << "|";
    delete p;
    cout << endl;
    return 0;
}`),
      options: ["A1A2B|~B~A2~A1", "A2A1B|~B~A1~A2", "BA1A2|~A2~A1~B", "A1A2B|~A1~A2~B"],
      explanation: "Members are built in declaration order (first, second) before B's body; delete runs ~B's body, then the members in reverse.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Secret {
    friend void reveal(const Secret& s);
public:
    Secret(int c) : code(c) { }
private:
    int code;
};
void reveal(const Secret& s) { cout << s.code; }
class Spy { public: void peek(const Secret& s) { cout << s.code; } };
int main() { Secret s(42); reveal(s); }`),
      options: [5, 10, 11, 12],
      explanation: "reveal is a friend, but Spy is not, so Spy::peek can't read code (line 11).",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Coin {
public:
    Coin(int v) : value(v) { }
    int get() const { return value; }
private:
    int value;
};

class Purse {
    friend int count(const Purse& p);
public:
    Purse() : a(50), b(20), c(10) { }
private:
    Coin a, b, c;
};

int count(const Purse& p) { return p.a.get() + p.b.get() + p.c.get(); }

int main() {
    Purse p;
    cout << count(p) << endl;
    return 0;
}`),
      explanation: "count is a friend of Purse, so it may use a, b and c, then their public get: 50 + 20 + 10 = 80.",
    },
    {
      kind: "choice",
      prompt: "A Date member of Employee has no default constructor. Where must its arguments be given?",
      options: ["In Employee's member initializer list", "In Employee's constructor body", "In main, before Employee is made", "In Date's destructor"],
      answer: 0,
      explanation: "Members are built before the body runs, so arguments must be given in the initializer list.",
    },
    {
      kind: "mistake",
      prompt: "The program should print real freed. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Real { public: ~Real() { cout << "real freed" << endl; } };
class Proxy {
public:
    Proxy() : r(new Real) { }
    ~Proxy() { r = nullptr; }
    Real* r;
};
int main() { Proxy p; }`),
      wrongLine: 7,
      fixed: "~Proxy() { delete r; }",
      explanation: "Setting the pointer to nullptr only forgets the address; the Real object leaks and its destructor never runs. The proxy must delete it.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class X {
    friend class Y;
private:
    int v = 1;
};

class Y {
public:
    void bump(X& x) { x.v *= 3; }
    int read(const X& x) const { return x.v; }
};

int main() {
    X a, b;
    Y y;
    y.bump(a);
    y.bump(a);
    y.bump(b);
    cout << y.read(a) << y.read(b) << endl;
    return 0;
}`),
      options: ["93", "33", "91", "63"],
      explanation: "a is tripled twice (1 → 3 → 9), b once (3).",
    },
    {
      kind: "multi",
      prompt: "Which are examples of composition (has-a)? Choose all that apply.",
      options: ["A Robot has two Motor members", "A Clock has a Display member", "An ElectricCar is a Car", "A Phone has a Battery member"],
      answer: [0, 1, 3],
      explanation: "Having a member object is composition. An ElectricCar is a Car is inheritance (is-a).",
    },
    {
      kind: "blanks",
      prompt: "Complete the proxy: a forward declaration, then a forwarded call.",
      code: cpp(`
${TOP}

[___] Impl;

class Face {
public:
    Face();
    ~Face();
    int get() const;
private:
    Impl* p;
};

class Impl {
public:
    int get() const { return 6; }
};

Face::Face() : p(new Impl) { }
Face::~Face() { delete p; }
int Face::get() const { return p[___]get(); }

int main() {
    Face f;
    cout << f.get() << endl;
    return 0;
}`),
      answers: [["class"], ["->"]],
      explanation: "class Impl; is enough for Face to hold an Impl*; the call goes through the pointer with ->.",
    },
    {
      kind: "write",
      prompt: "A class Date (Date(int d, int m), int day() const, int month() const) is given. Write a class Booking that has two Dates, from and to, a constructor Booking(int d1, int m1, int d2, int m2), and bool sameMonth() const. Also make bool overlaps(const Booking& a, const Booking& b) a friend of Booking: assume all dates are in one year, and two bookings overlap if neither ends before the other starts (compare month first, then day).",
      starter: cpp(`
#include <iostream>
using namespace std;

class Date {
public:
    Date(int d, int m) : d(d), m(m) { }
    int day() const { return d; }
    int month() const { return m; }
private:
    int d, m;
};

class Booking {
    // write the class here
};

// write overlaps here
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Date {
public:
    Date(int d, int m) : d(d), m(m) { }
    int day() const { return d; }
    int month() const { return m; }
private:
    int d, m;
};

class Booking {
    friend bool overlaps(const Booking& a, const Booking& b);
public:
    Booking(int d1, int m1, int d2, int m2) : from(d1, m1), to(d2, m2) { }
    bool sameMonth() const { return from.month() == to.month(); }
private:
    Date from, to;
};

int key(const Date& x) { return x.month() * 100 + x.day(); }

bool overlaps(const Booking& a, const Booking& b) {
    return !(key(a.to) < key(b.from) || key(b.to) < key(a.from));
}
`),
      tests: [
        { call: "    Booking a(1, 3, 10, 3), b(5, 3, 2, 4);\n    cout << a.sameMonth() << b.sameMonth() << overlaps(a, b) << endl;" },
        { call: "    Booking a(1, 3, 10, 3), b(11, 3, 12, 3);\n    cout << overlaps(a, b) << overlaps(b, a) << endl;" },
        { call: "    Booking a(28, 2, 2, 3), b(2, 3, 9, 3), c(3, 1, 27, 2);\n    cout << overlaps(a, b) << overlaps(a, c) << overlaps(b, c) << endl;", hidden: true },
      ],
      points: 5,
      explanation: "Two Date members built in the initializer list; the friend compares dates as month·100 + day so they order correctly.",
    },
    {
      kind: "choice",
      prompt: "Friendship is not transitive. What does that mean?",
      options: [
        "If B is A's friend and C is B's friend, C is not A's friend",
        "If B is A's friend, A is not B's friend",
        "A friend can't be passed to another function",
        "A friend function can't call other functions",
      ],
      answer: 0,
      explanation: "Transitive would mean passing friendship along a chain; it doesn't. (Not symmetric is the second option.)",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Inner {
public:
    Inner() { cout << "i"; }
    ~Inner() { cout << "I"; }
};

class Outer {
public:
    Outer() { cout << "o"; }
    ~Outer() { cout << "O"; }
private:
    Inner x[2];
};

int main() {
    { Outer a; Outer b; }
    cout << endl;
    return 0;
}`),
      options: ["iioiioOIIOII", "oiioiiOIIOII", "iioiioIIOIIO", COMPILE],
      explanation: "Each Outer builds its two Inners (ii) then prints o. b is destroyed first: O then II, then a: O then II.",
    },
  ],
};
