/**
 * Chapter 2: Interface and Implementation — follows lecture deck 2 (Classes:
 * Interface and Implementation). MCU Lab: a temperature sensor driver.
 */
import { cpp, md } from "./cpp-build";
import { COMPILE, type CppChapter, type CppChapterTest } from "./cpp-quiz";
import { LEDS, LED_CLASS, TOP, hv, sv, type Paired } from "./cpp-common";

// ---------------------------------------------------------------------------
// 2.1 Interface, implementation, get and set

const lesson1: Paired = {
  lesson: {
    title: "2.1 Interface, implementation, get and set",
    blocks: [
      md(
        "## Two halves of a class",
        "",
        "The **interface** of a class is what its users need to know: the names and parameters of its public member functions. The **implementation** is how those functions work: their bodies.",
        "",
        "C++ lets you write the two apart. Inside the class you write only the **prototypes**; the bodies go outside, each name joined to its class with the **scope resolution operator** `::`.",
        "",
        "```cpp",
        "class Timer {",
        "public:",
        "    Timer(int ms);          // interface: prototypes only",
        "    int period() const;",
        "private:",
        "    int ms;",
        "};",
        "",
        "Timer::Timer(int m) : ms(m) { }        // implementation",
        "int Timer::period() const { return ms; }",
        "```",
        "",
        "`Timer::period` reads as *the `period` that belongs to `Timer`*. Without `Timer::`, you would be writing an ordinary function that has nothing to do with the class."
      ),
      md(
        "## Header and source files",
        "",
        "In a real project each half goes in its own file, as in deck 2:",
        "",
        "| File | Holds | Who reads it |",
        "|---|---|---|",
        "| `Timer.h` | the class definition (interface) | every file that uses a `Timer` |",
        "| `Timer.cpp` | the member function bodies | compiled once |",
        "| `main.cpp` | the program, with `#include \"Timer.h\"` | |",
        "",
        "```cpp",
        "// Timer.h",
        "#ifndef TIMER_H          // include guard: the class is",
        "#define TIMER_H          // defined only once, even if",
        "class Timer { /* … */ }; // Timer.h is included twice",
        "#endif",
        "```",
        "",
        "Users of the class only see `Timer.h`. The bodies can change, even be recompiled, without any user's code changing. The editors in this course hold one file, so the examples keep the class, its bodies and `main` together, in that order.",
        "",
        "> **On a microcontroller.** Driver libraries ship exactly like this: `Servo.h` tells you what you may call, `Servo.cpp` talks to the hardware registers. You never need to open the `.cpp`."
      ),
      {
        kind: "example",
        lead: "The interface first, then the implementation, then a program that uses only the interface.",
        code: cpp(`
#include <iostream>
using namespace std;

class Timer {
public:
    Timer(int ms);
    void setPeriod(int ms);
    int period() const;
private:
    int ms;
};

Timer::Timer(int m) { setPeriod(m); }

void Timer::setPeriod(int m) {
    ms = (m >= 10) ? m : 10;      // never faster than 10 ms
}

int Timer::period() const { return ms; }

int main() {
    Timer blink(500);
    cout << blink.period() << endl;
    blink.setPeriod(2);
    cout << blink.period() << endl;
    return 0;
}`),
      },
      md(
        "## get and set",
        "",
        "A member function that only **reads** a private member is an **accessor** or **get** function (`period()`); one that **changes** it is a **mutator** or **set** function (`setPeriod()`).",
        "",
        "Why not just make `ms` public? Because a set function can **check** the value (no period under 10 ms) and a get function can **compute** it. The class decides what values are allowed; nobody else can sneak in a bad one."
      ),
      {
        kind: "mistake",
        title: "Mistake: forgetting the class name",
        code: cpp(`
#include <iostream>
using namespace std;

class Timer {
public:
    void setPeriod(int m);
    int period() const { return ms; }
private:
    int ms = 0;
};

void setPeriod(int m) {
    ms = m;
}

int main() {
    Timer t;
    t.setPeriod(100);
    cout << t.period() << endl;
    return 0;
}`),
        explain: "Without Timer::, the function outside the class is a new, unrelated function called setPeriod. It has no ms to change, so it doesn't compile.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Timer {
public:
    void setPeriod(int m);
    int period() const { return ms; }
private:
    int ms = 0;
};

void Timer::setPeriod(int m) {
    ms = m;
}

int main() {
    Timer t;
    t.setPeriod(100);
    cout << t.period() << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: write the implementation",
        task: "The class `Rect` has its interface written. Write the three bodies **outside the class**: `setSize` stores the sides, but a negative side becomes 0; `area()` and `perimeter()` compute from the sides.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Rect {
public:
    void setSize(int w, int h);
    int area() const;
    int perimeter() const;
private:
    int width = 0, height = 0;
};

// the three bodies here

int main() {
    Rect r;
    r.setSize(4, 3);
    cout << r.area() << " " << r.perimeter() << endl;
    r.setSize(-2, 5);
    cout << r.area() << " " << r.perimeter() << endl;
    return 0;
}`).replace("// the three bodies here", "void Rect::setSize(int w, int h) { }\nint Rect::area() const { return 0; }\nint Rect::perimeter() const { return 0; }"),
        solution: cpp(`
#include <iostream>
using namespace std;

class Rect {
public:
    void setSize(int w, int h);
    int area() const;
    int perimeter() const;
private:
    int width = 0, height = 0;
};

void Rect::setSize(int w, int h) {
    width = (w > 0) ? w : 0;
    height = (h > 0) ? h : 0;
}

int Rect::area() const { return width * height; }

int Rect::perimeter() const { return 2 * (width + height); }

int main() {
    Rect r;
    r.setSize(4, 3);
    cout << r.area() << " " << r.perimeter() << endl;
    r.setSize(-2, 5);
    cout << r.area() << " " << r.perimeter() << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- The **interface** (class definition with prototypes) goes in a **header** `.h`; the **implementation** (bodies) in a `.cpp`.",
        "- A body written outside the class needs the class name: `int Timer::period() const { … }`.",
        "- An **include guard** (`#ifndef … #define … #endif`) stops a header being defined twice.",
        "- **get** functions read private data, **set** functions change it and can reject bad values."
      ),
    ],
  },
  warmup: [
    {
      kind: "choice",
      prompt: "In int Timer::period() const, what does Timer:: mean?",
      options: ["period is the member function of class Timer", "period returns a Timer", "period is private", "Timer is a namespace that must be included"],
      answer: 0,
      hints: [":: is the scope resolution operator: it says where a name belongs."],
      explanation: "Timer:: says the function being defined is the period member of Timer.",
    },
    {
      kind: "blanks",
      prompt: "Complete the body written outside the class.",
      code: cpp(`
${TOP}

class Fan {
public:
    void setSpeed(int s);
    int getSpeed() const { return speed; }
private:
    int speed = 0;
};

void [___]setSpeed(int s) {
    speed = (s <= 3) ? s : 3;
}

int main() {
    Fan f;
    f.setSpeed(5);
    cout << f.getSpeed() << endl;
    return 0;
}`),
      answers: [["Fan::"]],
      hints: ["Join the function name to its class."],
      explanation: "void Fan::setSpeed(int s) defines the setSpeed member of Fan.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Gain {
public:
    void set(int g);
    int get() const;
private:
    int g = 1;
};

void Gain::set(int v) { if (v > 0 && v <= 8) g = v; }
int Gain::get() const { return g; }

int main() {
    Gain a;
    a.set(4);
    a.set(20);
    cout << a.get() << endl;
    return 0;
}`),
      options: ["4", "20", "1", "8"],
      hints: ["set only accepts values from 1 to 8."],
      explanation: "4 is accepted; 20 is refused, so the gain stays 4.",
    },
    {
      kind: "choice",
      prompt: "Which file do other parts of a program #include to use a class?",
      options: ["The header, e.g. Timer.h", "The source file, e.g. Timer.cpp", "main.cpp", "Both Timer.h and Timer.cpp"],
      answer: 0,
      hints: ["Users need the interface, not the bodies."],
      explanation: "The header holds the interface. The .cpp is compiled once and linked; it is never included.",
    },
  ],
  check: [
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Pump {
public:
    void setRate(int r);
    int getRate() const;
private:
    int rate = 0;
};
void Pump::setRate(int r) { rate = r; }
int getRate() const { return rate; }
int main() { Pump p; p.setRate(3); cout << p.getRate(); }`),
      options: [6, 10, 11, 12],
      explanation: "Line 11 forgot Pump::, so it defines an ordinary function, which can't be const and has no rate.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Level {
public:
    Level(int v);
    void set(int v);
    int get() const;
private:
    int value;
};

Level::Level(int v) { set(v); }
void Level::set(int v) { value = (v < 0) ? 0 : (v > 9 ? 9 : v); }
int Level::get() const { return value; }

int main() {
    Level a(-3), b(12), c(5);
    cout << a.get() << b.get() << c.get() << endl;
    return 0;
}`),
      options: ["095", "-3125", "0125", "995"],
      explanation: "set clamps to 0..9: -3 becomes 0, 12 becomes 9, 5 stays 5.",
    },
    {
      kind: "choice",
      prompt: "What does an include guard (#ifndef TIMER_H / #define TIMER_H / #endif) prevent?",
      options: [
        "The class being defined twice when the header is included more than once",
        "Other files reading the private members",
        "The .cpp file being compiled",
        "Name clashes with the std namespace",
      ],
      answer: 0,
      explanation: "The second time the header is included, TIMER_H is already defined, so its contents are skipped.",
    },
    {
      kind: "multi",
      prompt: "Why use a set function instead of making the data member public? Choose all that apply.",
      options: [
        "It can reject values that make no sense",
        "The class can change how it stores the value without breaking its users",
        "It makes the object smaller",
        "It lets other classes change the data without a function call",
      ],
      answer: [0, 1],
      explanation: "A set function guards the data and hides how it is stored. It doesn't change the object's size.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Wallet {
public:
    void pay(int amount);
    int left() const;
private:
    int money = 50;
};

void Wallet::pay(int amount) {
    if (amount <= money) money -= amount;
}
int Wallet::left() const { return money; }

int main() {
    Wallet w;
    w.pay(20);
    w.pay(40);
    w.pay(25);
    cout << w.left() << endl;
    return 0;
}`),
      explanation: "50 - 20 = 30. 40 is more than 30, so it's refused. 30 - 25 = 5.",
    },
    {
      kind: "fix",
      prompt: "This program should print 30 then 100, but the implementation of Dimmer is broken. Fix it: set keeps values from 0 to 100 and ignores others.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Dimmer {
public:
    void set(int p);
    int get() const;
private:
    int percent = 0;
};

void set(int p) {
    if (p >= 0 || p <= 100) percent = p;
}
int Dimmer::get() const { return percent; }
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Dimmer {
public:
    void set(int p);
    int get() const;
private:
    int percent = 0;
};

void Dimmer::set(int p) {
    if (p >= 0 && p <= 100) percent = p;
}
int Dimmer::get() const { return percent; }
`),
      tests: [
        { call: "    Dimmer d;\n    d.set(30);\n    cout << d.get() << endl;\n    d.set(100);\n    cout << d.get() << endl;" },
        { call: "    Dimmer d;\n    d.set(40);\n    d.set(140);\n    cout << d.get() << endl;", hidden: true },
        { call: "    Dimmer d;\n    d.set(-1);\n    cout << d.get() << endl;", hidden: true },
      ],
      explanation: "Two bugs: the body needs Dimmer:: to belong to the class, and the range test needs && (with ||, every number passes).",
    },
  ],
};

// ---------------------------------------------------------------------------
// 2.2 const and static members

const STATIC_TRACE = cpp(`
#include <iostream>
using namespace std;

class Led {
public:
    Led(int p) : pin(p) { count++; }
    ~Led() { count--; }
    static int howMany() { return count; }
private:
    int pin;
    static int count;
};

int Led::count = 0;

int main() {
    cout << Led::howMany() << endl;
    Led a(2);
    {
        Led b(3), c(4);
        cout << Led::howMany() << endl;
    }
    cout << Led::howMany() << endl;
    return 0;
}`);

const lesson2: Paired = {
  lesson: {
    title: "2.2 const and static members",
    blocks: [
      md(
        "## const objects and const member functions",
        "",
        "A `const` object can't change after it is made: `const Time noon(12, 0);`. C++ enforces this by letting you call **only `const` member functions** on it.",
        "",
        "A **`const` member function** promises not to change the object. Write `const` after the parameter list, in both the prototype and the definition:",
        "",
        "```cpp",
        "int getHour() const;                       // in the class",
        "int Time::getHour() const { return hour; } // outside",
        "```",
        "",
        "Make every get function `const`. Then it works on `const` objects and on `const` references, which you will use a lot from Chapter 3 on.",
        "",
        "A **`const` data member** never changes after construction, so it must be set in the **member initializer list**: `Sensor(int ch) : channel(ch) { }`."
      ),
      {
        kind: "example",
        lead: "A `const` object can call `print()` because `print()` is `const`. The `const` data member `id` is set in the initializer list.",
        code: cpp(`
#include <iostream>
using namespace std;

class Board {
public:
    Board(int n, int v) : id(n), volts(v) { }
    void setVolts(int v) { volts = v; }
    void print() const { cout << "board " << id << ": " << volts << " V" << endl; }
private:
    const int id;
    int volts;
};

int main() {
    Board dev(7, 5);
    dev.setVolts(3);
    dev.print();
    const Board ref(1, 5);
    ref.print();          // fine: print() is const
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake: a get function that isn't const",
        code: cpp(`
#include <iostream>
using namespace std;

class Time {
public:
    Time(int h) : hour(h) { }
    int getHour() { return hour; }
private:
    int hour;
};

int main() {
    const Time noon(12);
    cout << noon.getHour() << endl;
    return 0;
}`),
        explain: "noon is const, and getHour() doesn't promise to leave the object alone, so C++ won't let it be called. getHour() changes nothing, so mark it const.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Time {
public:
    Time(int h) : hour(h) { }
    int getHour() const { return hour; }
private:
    int hour;
};

int main() {
    const Time noon(12);
    cout << noon.getHour() << endl;
    return 0;
}`),
      },
      md(
        "## static members: one per class",
        "",
        "Each object has its own copy of a normal data member. A **`static` data member** has **one copy shared by the whole class**, which exists even when there are no objects. Deck 2 uses one to count objects.",
        "",
        "- Declare it in the class: `static int count;`",
        "- Define it once, **outside**: `int Led::count = 0;`",
        "- A **`static` member function** can be called without an object, as `Led::howMany()`. It has no object, so it can only use static members.",
        "",
        "Step through and watch the single `Led::count` change as objects are made and destroyed."
      ),
      {
        kind: "trace",
        title: "One count, shared by every Led",
        code: STATIC_TRACE,
        steps: [
          { line: 17, also: 8, note: "No Led exists yet, but Led::count does: static members exist on their own.", stack: [sv("Led::count", "static int", "0", "new")], output: "0\n" },
          { line: 18, also: 6, note: "a is made; its constructor adds 1 to the shared count.", stack: [sv("Led::count", "static int", "1", "changed"), sv("a", "Led", "pin = 2", "new")], output: "0\n" },
          { line: 20, also: 6, note: "b and c are made: the same count goes to 3.", stack: [sv("Led::count", "static int", "3", "changed"), sv("a", "Led", "pin = 2"), sv("b", "Led", "pin = 3", "new"), sv("c", "Led", "pin = 4", "new")], output: "0\n" },
          { line: 21, note: "Three objects, one count.", stack: [sv("Led::count", "static int", "3"), sv("a", "Led", "pin = 2"), sv("b", "Led", "pin = 3"), sv("c", "Led", "pin = 4")], output: "0\n3\n" },
          { line: 22, also: 7, note: "The block ends: c and b are destroyed, and each destructor takes 1 off.", stack: [sv("Led::count", "static int", "1", "changed"), sv("a", "Led", "pin = 2"), sv("b", "Led", "destroyed", "gone"), sv("c", "Led", "destroyed", "gone")], output: "0\n3\n" },
          { line: 23, note: "Only a is left.", stack: [sv("Led::count", "static int", "1"), sv("a", "Led", "pin = 2")], output: "0\n3\n1\n" },
        ],
      },
      {
        kind: "try",
        title: "Try it: count the sensors",
        task: "Give `Sensor` a private `static int made` that counts every sensor ever created (it never goes down), and a `static int total()` that returns it. Don't forget to define `made` outside the class.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Sensor {
public:
    Sensor(int ch) : channel(ch) { }
private:
    const int channel;
};

int main() {
    Sensor a(0), b(1);
    {
        Sensor temp(5);
    }
    Sensor c(2);
    // print Sensor::total() here
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Sensor {
public:
    Sensor(int ch) : channel(ch) { made++; }
    static int total() { return made; }
private:
    const int channel;
    static int made;
};

int Sensor::made = 0;

int main() {
    Sensor a(0), b(1);
    {
        Sensor temp(5);
    }
    Sensor c(2);
    cout << Sensor::total() << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- A **`const` object** can only call **`const` member functions**; mark every function that doesn't change the object `const`.",
        "- A **`const` data member** must be set in the member initializer list.",
        "- A **`static` data member** is shared by the whole class; define it once outside: `int Led::count = 0;`.",
        "- A **`static` member function** is called as `Led::howMany()` and can use only static members."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Tag {
public:
    Tag() { n++; }
    static int count() { return n; }
private:
    static int n;
};

int Tag::n = 0;

int main() {
    Tag a, b;
    Tag c;
    cout << Tag::count() << endl;
    return 0;
}`),
      options: ["3", "1", "0", COMPILE],
      hints: ["n is static: all three objects share it.", "Each constructor adds 1."],
      explanation: "There is one n for the class. Three constructors run, so it reaches 3.",
    },
    {
      kind: "choice",
      prompt: "Which member functions can be called on a const object?",
      options: ["Only those declared const", "All public ones", "Only static ones", "None"],
      answer: 0,
      hints: ["A const member function promises not to change the object."],
      explanation: "Only const member functions, which promise to leave the object unchanged.",
    },
    {
      kind: "blanks",
      prompt: "Complete the code so the static member is defined and printed.",
      code: cpp(`
${TOP}

class Port {
public:
    Port() { opened++; }
    static int getOpened() { return opened; }
private:
    [___] int opened;
};

int [___] = 0;

int main() {
    Port a, b;
    cout << Port::getOpened() << endl;
    return 0;
}`),
      answers: [["static"], ["Port::opened"]],
      hints: ["The member is shared by the class.", "Define it outside, with its class name."],
      explanation: "static int opened; in the class, and int Port::opened = 0; once outside.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Pin {
public:
    Pin(int n) : num(n) { }
    int get() const { return num; }
    void set(int n) { num = n; }
private:
    int num;
};
int main() {
    const Pin led(13);
    cout << led.get() << endl;
    led.set(12);
}`),
      options: [6, 12, 13, 14],
      hints: ["led is const. Which function on it is not const?"],
      explanation: "set changes the object, so it isn't const and can't be called on the const led (line 14).",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Job {
public:
    Job() { live++; }
    ~Job() { live--; }
    static int running() { return live; }
private:
    static int live;
};

int Job::live = 0;

int main() {
    Job a;
    for (int i = 0; i < 3; i++) {
        Job temp;
        cout << Job::running();
    }
    cout << " " << Job::running() << endl;
    return 0;
}`),
      options: ["222 1", "234 1", "234 4", "111 1"],
      explanation: "temp is made and destroyed each pass, so during each print there are 2 jobs. After the loop only a is left.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Sensor {
public:
    Sensor(int ch) { channel = ch; }
    int get() const { return channel; }
private:
    const int channel;
};
int main() { Sensor s(4); cout << s.get(); }`),
      options: [5, 6, 8, 10],
      explanation: "channel is const, so it must be initialized in the member initializer list. Line 5 tries to assign it in the body.",
    },
    {
      kind: "choice",
      prompt: "A static member function wants to read the object's pin, a normal data member. Why can't it?",
      options: [
        "A static function isn't called on an object, so there is no pin to read",
        "Static functions can only return void",
        "pin is private",
        "It can, as long as pin is const",
      ],
      answer: 0,
      explanation: "A static function belongs to the class, not to an object. Without an object there is no pin.",
    },
    {
      kind: "mistake",
      prompt: "The program should print 2, the number of Counter objects made. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Counter {
public:
    Counter() { }
    static int total() { return made; }
private:
    static int made;
};
int Counter::made = 0;
int main() { Counter a, b; cout << Counter::total() << endl; }`),
      wrongLine: 5,
      fixed: "Counter() { made++; }",
      explanation: "Nothing ever adds to made, so it stays 0. Each constructor must add 1 to the shared count.",
    },
    {
      kind: "multi",
      prompt: "Which of these are true about a static data member? Choose all that apply.",
      options: [
        "There is one copy for the whole class",
        "It exists before any object is made",
        "Each object gets its own copy",
        "It is defined once outside the class, e.g. int Led::count = 0;",
      ],
      answer: [0, 1, 3],
      explanation: "A static data member is shared, exists on its own, and is defined once outside the class.",
    },
    {
      kind: "write",
      prompt: "Write a class Ticket. Each ticket gets the next number when it is made: the first ticket ever made is 1, then 2, and so on. int number() const returns a ticket's number; static int issued() returns how many have been made.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Ticket {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Ticket {
public:
    Ticket() : num(++count) { }
    int number() const { return num; }
    static int issued() { return count; }
private:
    const int num;
    static int count;
};

int Ticket::count = 0;
`),
      tests: [
        { call: "    Ticket a, b;\n    cout << a.number() << b.number() << endl;" },
        { call: "    cout << Ticket::issued() << endl;\n    Ticket a;\n    cout << Ticket::issued() << endl;" },
        { call: "    Ticket a;\n    { Ticket b; Ticket c; }\n    Ticket d;\n    cout << d.number() << \" \" << Ticket::issued() << endl;", hidden: true },
      ],
      points: 4,
      explanation: "A static counter is shared by all tickets; each constructor takes the next value. Each ticket keeps its own number in a normal (const) member.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 2.3 this, assignment and objects on the heap

const HEAP_TRACE = cpp(`
#include <iostream>
using namespace std;

class Timer {
public:
    Timer(int ms) : period(ms) { cout << "timer " << period << endl; }
    ~Timer() { cout << "timer gone" << endl; }
    void setPeriod(int ms) { period = ms; }
    int get() const { return period; }
private:
    int period;
};

int main() {
    Timer* t = new Timer(500);
    t->setPeriod(250);
    cout << t->get() << endl;
    delete t;
    t = nullptr;
    return 0;
}`);

const lesson3: Paired = {
  lesson: {
    title: "2.3 this, assignment and objects on the heap",
    blocks: [
      md(
        "## Assigning one object to another",
        "",
        "`b = a;` copies every data member of `a` into `b`, one by one. Deck 2 calls this **memberwise assignment**. Afterwards `a` and `b` are still two separate objects: changing one doesn't change the other."
      ),
      md(
        "## The this pointer",
        "",
        "Inside a member function, **`this`** is a pointer to the object the function was called on. You rarely need to write it, with two exceptions:",
        "",
        "1. **A parameter with the same name as a member.** In `void setPin(int pin)`, plain `pin` means the parameter; `this->pin` is the member.",
        "2. **Chaining calls.** A set function that returns `*this` by reference lets you write several calls in one line:",
        "",
        "```cpp",
        "Uart& setBaud(int b) { baud = b; return *this; }",
        "Uart& setBits(int n) { bits = n; return *this; }",
        "",
        "serial.setBaud(9600).setBits(8);   // both change serial",
        "```"
      ),
      {
        kind: "example",
        lead: "Chained set functions, and `this->` telling a member apart from a parameter of the same name.",
        code: cpp(`
#include <iostream>
using namespace std;

class Uart {
public:
    Uart& setBaud(int baud) { this->baud = baud; return *this; }
    Uart& setBits(int bits) { this->bits = bits; return *this; }
    void print() const { cout << baud << " baud, " << bits << " bits" << endl; }
private:
    int baud = 0, bits = 0;
};

int main() {
    Uart serial;
    serial.setBaud(9600).setBits(8);
    serial.print();
    Uart copy;
    copy = serial;           // memberwise assignment
    copy.setBaud(115200);
    serial.print();          // serial didn't change
    copy.print();
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake: a parameter hides the member",
        code: cpp(`
#include <iostream>
using namespace std;

class Led {
public:
    void setPin(int pin) { pin = pin; }
    int getPin() const { return pin; }
private:
    int pin = 0;
};

int main() {
    Led status;
    status.setPin(13);
    cout << status.getPin() << endl;
    return 0;
}`),
        explain: "Inside setPin, both sides of pin = pin mean the parameter, so it assigns the parameter to itself. The member never changes. Write this->pin for the member.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Led {
public:
    void setPin(int pin) { this->pin = pin; }
    int getPin() const { return pin; }
private:
    int pin = 0;
};

int main() {
    Led status;
    status.setPin(13);
    cout << status.getPin() << endl;
    return 0;
}`),
      },
      md(
        "## Objects on the heap",
        "",
        "`new Timer(500)` makes a `Timer` on the **heap**, runs its constructor and returns its address. The object stays until you `delete` it, which runs its destructor. Reach its members through the pointer with the arrow: `t->setPeriod(250)` means `(*t).setPeriod(250)`.",
        "",
        "Step through to see where the pointer and the object each live."
      ),
      {
        kind: "trace",
        title: "A Timer made with new",
        code: HEAP_TRACE,
        steps: [
          { line: 15, also: 6, note: "new makes the Timer on the heap and runs its constructor. t, on the stack, holds only its address.", stack: [sv("t", "Timer*", "0x7a0", "new")], heap: [hv("0x7a0", "Timer", "period = 500", "new")], arrows: [{ from: "t", to: "0x7a0" }], output: "timer 500\n" },
          { line: 16, also: 8, note: "t->setPeriod follows the pointer and calls setPeriod on that object.", stack: [sv("t", "Timer*", "0x7a0")], heap: [hv("0x7a0", "Timer", "period = 250", "changed")], arrows: [{ from: "t", to: "0x7a0" }], output: "timer 500\n" },
          { line: 17, also: 9, note: "Reading through the pointer works the same way.", stack: [sv("t", "Timer*", "0x7a0")], heap: [hv("0x7a0", "Timer", "period = 250")], arrows: [{ from: "t", to: "0x7a0" }], output: "timer 500\n250\n" },
          { line: 18, also: 7, note: "delete runs the destructor and frees the object. t still holds the old address: it dangles.", stack: [sv("t", "Timer*", "0x7a0")], heap: [hv("0x7a0", "Timer", "freed", "gone")], arrows: [{ from: "t", to: "0x7a0", dangling: true }], output: "timer 500\n250\ntimer gone\n" },
          { line: 19, note: "Set t to nullptr, so it can't be followed by mistake.", stack: [sv("t", "Timer*", "nullptr", "changed")], heap: [], arrows: [], output: "timer 500\n250\ntimer gone\n" },
        ],
      },
      md(
        "## References to objects",
        "",
        "A function that takes a `Timer&` works on the caller's own object, without copying it. Take a **`const Timer&`** when the function only reads: no copy, and no way to change it by accident.",
        "",
        "```cpp",
        "void show(const Timer& t) { cout << t.get() << endl; }  // get() must be const",
        "void reset(Timer& t) { t.setPeriod(1000); }",
        "```",
        "",
        "Finally, **struct versus class**: they differ only in default access (public for `struct`, private for `class`). Use `struct` for plain bundles of data, `class` for anything with rules."
      ),
      {
        kind: "try",
        title: "Try it: a chained motor setup",
        task: "Make `setSpeed` and `setDir` return `Motor&` so the calls in `main` can be chained. `setSpeed` keeps values from 0 to 255 (others become 255 if larger, 0 if smaller).",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Motor {
public:
    void setSpeed(int speed) { }
    void setDir(char dir) { }
    void print() const { cout << dir << speed << endl; }
private:
    int speed = 0;
    char dir = 'F';
};

int main() {
    Motor m;
    m.setSpeed(300);
    m.setDir('R');
    m.print();
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Motor {
public:
    Motor& setSpeed(int speed) {
        if (speed > 255) speed = 255;
        if (speed < 0) speed = 0;
        this->speed = speed;
        return *this;
    }
    Motor& setDir(char dir) { this->dir = dir; return *this; }
    void print() const { cout << dir << speed << endl; }
private:
    int speed = 0;
    char dir = 'F';
};

int main() {
    Motor m;
    m.setSpeed(300).setDir('R');
    m.print();
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- `b = a;` copies each member (**memberwise assignment**); the objects stay separate.",
        "- **`this`** points to the object a member function was called on. Use `this->x` when a parameter hides member `x`, and `return *this;` to chain calls.",
        "- `new Type(…)` makes an object on the heap; reach it with `->`; `delete` runs the destructor. Then set the pointer to `nullptr`.",
        "- Pass objects by `const&` to read them without a copy."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Box {
public:
    void set(int v) { this->v = v; }
    int get() const { return v; }
private:
    int v = 0;
};

int main() {
    Box a, b;
    a.set(5);
    b = a;
    a.set(9);
    cout << a.get() << b.get() << endl;
    return 0;
}`),
      options: ["95", "99", "55", "90"],
      hints: ["b = a copies the value at that moment.", "Changing a later doesn't touch b."],
      explanation: "b gets a copy of 5. a is then set to 9; b keeps 5.",
    },
    {
      kind: "choice",
      prompt: "Inside a member function, what is this?",
      options: ["A pointer to the object the function was called on", "A copy of the object", "The class itself", "A reference to the first object ever made"],
      answer: 0,
      hints: ["Which object is a.set(5) working on?"],
      explanation: "this holds the address of the object the call was made on.",
    },
    {
      kind: "blanks",
      prompt: "Complete the set functions so the calls can be chained.",
      code: cpp(`
${TOP}

class Pwm {
public:
    [___] setDuty(int d) { duty = d; return [___]; }
    Pwm& setFreq(int f) { freq = f; return *this; }
    void print() const { cout << freq << " Hz " << duty << "%" << endl; }
private:
    int duty = 0, freq = 0;
};

int main() {
    Pwm out;
    out.setDuty(25).setFreq(1000);
    out.print();
    return 0;
}`),
      answers: [["Pwm&"], ["*this"]],
      hints: ["Return the same object, by reference.", "this is a pointer; the object is *this."],
      explanation: "Pwm& setDuty(int d) { …; return *this; } returns the object itself, so .setFreq runs on it too.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Probe {
public:
    Probe(int n) : id(n) { cout << "on " << id << endl; }
    ~Probe() { cout << "off " << id << endl; }
private:
    int id;
};

int main() {
    Probe* p = new Probe(1);
    Probe q(2);
    delete p;
    return 0;
}`),
      options: ["on 1\non 2\noff 1\noff 2", "on 1\non 2\noff 2\noff 1", "on 1\non 2\noff 2", "on 1\noff 1\non 2\noff 2"],
      hints: ["delete runs the heap object's destructor at that line.", "q is destroyed when main ends."],
      explanation: "Both are made; delete p destroys the heap one right away; q is destroyed at the end of main.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Acc {
public:
    Acc& add(int x) { total += x; return *this; }
    int get() const { return total; }
private:
    int total = 0;
};

int main() {
    Acc a;
    a.add(2).add(3).add(5);
    Acc b = a;
    b.add(10);
    cout << a.get() << " " << b.get() << endl;
    return 0;
}`),
      options: ["10 20", "20 20", "2 12", "10 10"],
      explanation: "Chaining adds 2, 3 and 5 to a: 10. b starts as a copy (10) and adds 10: 20. a stays 10.",
    },
    {
      kind: "compileLine",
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
int main() {
    Led* p = new Led(4);
    cout << p.getPin() << endl;
    delete p;
}`),
      options: [5, 11, 12, 13],
      explanation: "p is a pointer, so its members are reached with p->getPin(), not p.getPin() (line 12).",
    },
    {
      kind: "mistake",
      prompt: "The program should print 7, but one line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Gear {
public:
    void setTeeth(int teeth) { teeth = teeth; }
    int get() const { return teeth; }
private:
    int teeth = 0;
};
int main() {
    Gear g; g.setTeeth(7); cout << g.get() << endl;
}`),
      wrongLine: 5,
      fixed: "void setTeeth(int teeth) { this->teeth = teeth; }",
      explanation: "The parameter hides the member, so teeth = teeth changes nothing. this->teeth names the member.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Dial {
public:
    Dial& turn(int n) { pos = (pos + n) % 10; return *this; }
    int get() const { return pos; }
private:
    int pos = 0;
};

int main() {
    Dial* d = new Dial;
    d->turn(7).turn(6);
    cout << d->get() << endl;
    delete d;
    return 0;
}`),
      explanation: "0 + 7 = 7; 7 + 6 = 13, and 13 % 10 = 3.",
    },
    {
      kind: "choice",
      prompt: "Why pass a large object to a function as const Sensor& instead of Sensor?",
      options: [
        "It avoids copying the object and stops the function from changing it",
        "It makes the function static",
        "It lets the function delete the object",
        "It makes a deep copy of the object",
      ],
      answer: 0,
      explanation: "A reference avoids the copy; const prevents changes. The function can then only call const member functions.",
    },
    {
      kind: "write",
      prompt: "Write a class Rgb with Rgb& red(int v), Rgb& green(int v), Rgb& blue(int v) (each value clamped to 0..255 and the function returns the object so calls chain) and void print() const printing r,g,b, e.g. 255,0,30. A new Rgb is 0,0,0.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Rgb {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Rgb {
public:
    Rgb& red(int v)   { r = clamp(v); return *this; }
    Rgb& green(int v) { g = clamp(v); return *this; }
    Rgb& blue(int v)  { b = clamp(v); return *this; }
    void print() const { cout << r << "," << g << "," << b << endl; }
private:
    static int clamp(int v) { return v < 0 ? 0 : (v > 255 ? 255 : v); }
    int r = 0, g = 0, b = 0;
};
`),
      tests: [
        { call: "    Rgb c;\n    c.red(255).blue(30);\n    c.print();" },
        { call: "    Rgb c;\n    c.print();" },
        { call: "    Rgb c;\n    c.green(400).red(-9).blue(12);\n    c.print();", hidden: true },
        { call: "    Rgb a;\n    a.red(1);\n    Rgb b = a;\n    b.green(2);\n    a.print();\n    b.print();", hidden: true },
      ],
      points: 4,
      explanation: "Each setter clamps its value and returns *this by reference so the next call works on the same object.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 2.4 MCU Lab: a temperature sensor driver

const SENSOR_CLASS = `class TempSensor {
public:
    TempSensor(int ch);
    ~TempSensor();
    TempSensor& setLimit(int c);
    int getLimit() const;
    bool tooHot(int celsius) const;
    static int howMany();
private:
    const int channel;
    int limit;
    static int count;
};

int TempSensor::count = 0;

TempSensor::TempSensor(int ch) : channel(ch), limit(30) { count++; }
TempSensor::~TempSensor() { count--; }

TempSensor& TempSensor::setLimit(int c) {
    if (c >= 0 && c <= 100) limit = c;
    return *this;
}

int TempSensor::getLimit() const { return limit; }
bool TempSensor::tooHot(int celsius) const { return celsius > limit; }
int TempSensor::howMany() { return count; }`;

const DEMO = `#include <iostream>
using namespace std;

${LED_CLASS}

${SENSOR_CLASS}

int main() {
    Led alarm(2), ok(4);
    TempSensor room(0), cpu(1);
    cpu.setLimit(70);
    cout << "#SEG " << TempSensor::howMany() << endl;

    int roomReadings[4] = { 24, 27, 29, 31 };
    for (int i = 0; i < 4; i++) {
        cout << "room " << roomReadings[i] << " C" << endl;
        if (room.tooHot(roomReadings[i])) alarm.on();
    }
    if (!cpu.tooHot(65)) ok.on();
    return 0;
}`;

const step = (cls: string, main: string) => `#include <iostream>\nusing namespace std;\n\n${cls}\n\nint main() {\n${main}\n    return 0;\n}`;

const S1 = `class TempSensor {
public:
    TempSensor(int ch);
    int getChannel() const;
    int getLimit() const;
private:
    const int channel;
    int limit;
};

TempSensor::TempSensor(int ch) : channel(ch), limit(30) { }
int TempSensor::getChannel() const { return channel; }
int TempSensor::getLimit() const { return limit; }`;

const S2 = `class TempSensor {
public:
    TempSensor(int ch);
    ~TempSensor();
    int getChannel() const;
    int getLimit() const;
    static int howMany();
private:
    const int channel;
    int limit;
    static int count;
};

int TempSensor::count = 0;

TempSensor::TempSensor(int ch) : channel(ch), limit(30) { count++; }
TempSensor::~TempSensor() { count--; }
int TempSensor::getChannel() const { return channel; }
int TempSensor::getLimit() const { return limit; }
int TempSensor::howMany() { return count; }`;

const S3 = `class TempSensor {
public:
    TempSensor(int ch);
    ~TempSensor();
    TempSensor& setLimit(int c);
    int getChannel() const;
    int getLimit() const;
    static int howMany();
private:
    const int channel;
    int limit;
    static int count;
};

int TempSensor::count = 0;

TempSensor::TempSensor(int ch) : channel(ch), limit(30) { count++; }
TempSensor::~TempSensor() { count--; }

TempSensor& TempSensor::setLimit(int c) {
    if (c >= 0 && c <= 100) limit = c;
    return *this;
}

int TempSensor::getChannel() const { return channel; }
int TempSensor::getLimit() const { return limit; }
int TempSensor::howMany() { return count; }`;

const S4 = S3.replace("    int getChannel() const;\n", "    int getChannel() const;\n    bool tooHot(int celsius) const;\n")
  .replace("int TempSensor::howMany() { return count; }", "bool TempSensor::tooHot(int celsius) const { return celsius > limit; }\nint TempSensor::howMany() { return count; }");

const M1 = `    TempSensor room(0);
    cout << "channel " << room.getChannel() << ", limit " << room.getLimit() << endl;`;
const M2 = `    TempSensor room(0), cpu(1);
    cout << "#SEG " << TempSensor::howMany() << endl;`;
const M3 = `    TempSensor room(0), cpu(1);
    cout << "#SEG " << TempSensor::howMany() << endl;
    cpu.setLimit(70).setLimit(500);
    cout << "cpu limit " << cpu.getLimit() << endl;`;
const M4 = `    Led alarm(2);
    TempSensor room(0), cpu(1);
    cout << "#SEG " << TempSensor::howMany() << endl;
    cpu.setLimit(70).setLimit(500);
    cout << "cpu limit " << cpu.getLimit() << endl;
    if (room.tooHot(33)) alarm.on();`;

const lesson4: Paired = {
  lesson: {
    title: "2.4 MCU Lab: a temperature sensor driver",
    blocks: [
      md(
        "## A driver with a proper interface",
        "",
        "This lab's driver reads temperature sensors and raises an alarm. It uses everything from this chapter:",
        "",
        "- the **interface** first, the bodies outside with `TempSensor::`;",
        "- a **`const`** channel that is fixed for life, and `const` get functions;",
        "- a **`static`** count of sensors, shown on the display;",
        "- a **chainable** `setLimit` that refuses silly limits.",
        "",
        "Run the finished version first. The room sensor's limit is 30 °C, so the last reading lights the red alarm LED. The display shows how many sensors exist."
      ),
      { kind: "board", title: "Two sensors and an alarm", starterCode: DEMO, leds: LEDS, segment: true },
      md("## Build it yourself", "", "The `Led` class from Chapter 1 is not in the editor yet: it comes back in the last step."),
      {
        kind: "guided",
        title: "MCU Lab: the TempSensor driver",
        intro: "Build the driver step by step, interface first. Do one step, press **✓ Check step**, and the next one opens.",
        starterCode: step("// step 1: the TempSensor class goes here", "    // step 1: make a TempSensor on channel 0 and print its channel and limit"),
        steps: [
          {
            title: "Interface first, bodies outside",
            instructions: "Write the class with only **prototypes** inside: a constructor `TempSensor(int ch)`, and `int getChannel() const` and `int getLimit() const`. The private members are `const int channel` and `int limit`.\n\nWrite the bodies **after** the class, each with `TempSensor::`. The constructor sets `channel` from `ch` and `limit` to 30 in its initializer list.\n\nIn `main`: make `TempSensor room(0);` and print `channel 0, limit 30` using the get functions.",
            hints: ["TempSensor::TempSensor(int ch) : channel(ch), limit(30) { }", "int TempSensor::getLimit() const { return limit; }"],
            codeChecks: [
              { pattern: "TempSensor::TempSensor\\s*\\(", message: "Write the constructor's body outside the class, as TempSensor::TempSensor(…)" },
              { pattern: "const\\s+int\\s+channel", message: "Make channel a const int" },
            ],
            solution: step(S1, M1),
          },
          {
            title: "Count the sensors",
            instructions: "Add a private `static int count`, defined outside as `int TempSensor::count = 0;`. The constructor adds 1, and a new destructor `~TempSensor()` takes 1 off. Add `static int howMany()` returning it.\n\nReplace `main`'s body: make `TempSensor room(0), cpu(1);` and print `#SEG ` followed by `TempSensor::howMany()`. The display should show 2.",
            hints: ["int TempSensor::count = 0;", "cout << \"#SEG \" << TempSensor::howMany() << endl;"],
            codeChecks: [{ pattern: "static\\s+int\\s+count", message: "Declare count as a static int" }],
            solution: step(S2, M2),
          },
          {
            title: "A chainable setLimit",
            instructions: "Add `TempSensor& setLimit(int c)`. It stores `c` only if it is from 0 to 100, and returns `*this` either way.\n\nAt the end of `main`, chain two calls: `cpu.setLimit(70).setLimit(500);` (the second is refused), then print `cpu limit ` and the limit.",
            hints: ["return *this; lets the next call in the chain work on the same sensor.", "500 is over 100, so the limit stays 70."],
            codeChecks: [{ pattern: "return\\s+\\*\\s*this", message: "setLimit should return *this" }],
            solution: step(S3, M3),
          },
          {
            title: "Raise the alarm",
            instructions: "Add `bool tooHot(int celsius) const`: true when `celsius` is over the limit.\n\nBring back the `Led` class: put it **above** `TempSensor` (copy it from Chapter 1's lab, with `on()`, `off()`, `toggle()` and `isOn()`). At the start of `main`, make `Led alarm(2);`; at the end, light it if `room.tooHot(33)`.",
            hints: ["bool TempSensor::tooHot(int celsius) const { return celsius > limit; }", "if (room.tooHot(33)) alarm.on();"],
            codeChecks: [{ pattern: "class\\s+Led", message: "Add the Led class above TempSensor" }],
            solution: step(`${LED_CLASS}\n\n${S4}`, M4),
          },
        ],
      },
      md("## On the board", "", "Use the finished driver for a **greenhouse** with two sensors: `soil` on channel 2 with a limit of 25, and `air` on channel 3 with a limit of 35, set in one chained line each. Go through the readings; light **yellow** (pin 3) if any soil reading is too hot and **red** (pin 2) if any air reading is. If neither is, light **green** (pin 4). Finally print `checked <n> readings`."),
      {
        kind: "board",
        title: "Your turn: the greenhouse",
        starterCode: `#include <iostream>\nusing namespace std;\n\n${LED_CLASS}\n\n${SENSOR_CLASS}\n\nint main() {\n    Led red(2), yellow(3), green(4);\n    int soilReadings[3] = { 21, 24, 26 };\n    int airReadings[3] = { 30, 33, 34 };\n    // make the sensors, check the readings, light the LEDs\n    return 0;\n}`,
        solution: `#include <iostream>\nusing namespace std;\n\n${LED_CLASS}\n\n${SENSOR_CLASS}\n\nint main() {\n    Led red(2), yellow(3), green(4);\n    int soilReadings[3] = { 21, 24, 26 };\n    int airReadings[3] = { 30, 33, 34 };\n    TempSensor soil(2), air(3);\n    soil.setLimit(25);\n    air.setLimit(35);\n    bool soilHot = false, airHot = false;\n    for (int i = 0; i < 3; i++) {\n        if (soil.tooHot(soilReadings[i])) soilHot = true;\n        if (air.tooHot(airReadings[i])) airHot = true;\n    }\n    if (soilHot) yellow.on();\n    if (airHot) red.on();\n    if (!soilHot && !airHot) green.on();\n    cout << "checked 6 readings" << endl;\n    return 0;\n}`,
        leds: LEDS,
      },
      md(
        "## Summary",
        "",
        "- Write a driver's **interface** first; users of `TempSensor` need nothing else.",
        "- **`const`** members and functions document what can't change, and the compiler holds you to it.",
        "- A **`static`** member tracks something about the whole class, such as how many sensors exist.",
        "- Returning `*this` makes configuration read like one sentence: `cpu.setLimit(70)`."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

${SENSOR_CLASS}

int main() {
    TempSensor a(0);
    a.setLimit(40).setLimit(-5);
    cout << a.getLimit() << " " << a.tooHot(40) << endl;
    return 0;
}`),
      options: ["40 0", "-5 1", "40 1", "30 0"],
      hints: ["-5 is outside 0..100, so it is refused.", "tooHot uses >, not >=."],
      explanation: "The limit becomes 40; -5 is refused. 40 is not over 40, so tooHot gives 0.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

${SENSOR_CLASS}

int main() {
    TempSensor a(0);
    {
        TempSensor b(1), c(2);
        cout << "#SEG " << TempSensor::howMany() << endl;
    }
    cout << "#SEG " << TempSensor::howMany() << endl;
    return 0;
}`),
      options: ["#SEG 3\n#SEG 1", "#SEG 3\n#SEG 3", "#SEG 2\n#SEG 0", "#SEG 1\n#SEG 1"],
      hints: ["The destructor takes 1 off the count."],
      explanation: "Three sensors exist in the block; b and c are destroyed when it ends, leaving 1.",
    },
    {
      kind: "choice",
      prompt: "Why is TempSensor's channel a const int?",
      options: [
        "A sensor is wired to one channel for life, and const makes the compiler enforce that",
        "const members are faster to read",
        "Static functions can only read const members",
        "So the channel can be changed with setLimit",
      ],
      answer: 0,
      hints: ["Can anything change a const member after construction?"],
      explanation: "const records a fact (the wiring doesn't change) and the compiler rejects any attempt to change it.",
    },
    {
      kind: "blanks",
      prompt: "Complete the body of setLimit written outside the class.",
      code: cpp(`
${TOP}

class TempSensor {
public:
    TempSensor& setLimit(int c);
    int getLimit() const { return limit; }
private:
    int limit = 30;
};

TempSensor& [___](int c) {
    if (c >= 0 && c <= 100) limit = c;
    return [___];
}

int main() {
    TempSensor s;
    s.setLimit(50).setLimit(60);
    cout << s.getLimit() << endl;
    return 0;
}`),
      answers: [["TempSensor::setLimit"], ["*this"]],
      hints: ["The name needs the class in front.", "Return the object itself."],
      explanation: "TempSensor& TempSensor::setLimit(int c) { …; return *this; }",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

${LED_CLASS}

${SENSOR_CLASS}

int main() {
    Led alarm(2);
    TempSensor s(0);
    s.setLimit(28);
    int r[5] = { 26, 29, 27, 30, 25 };
    int hot = 0;
    for (int i = 0; i < 5; i++) {
        if (s.tooHot(r[i])) { hot++; alarm.toggle(); }
    }
    cout << hot << endl;
    return 0;
}`),
      options: ["#LED 2 ON\n#LED 2 OFF\n2", "#LED 2 ON\n#LED 2 ON\n2", "2", "#LED 2 ON\n#LED 2 OFF\n#LED 2 ON\n3"],
      explanation: "29 and 30 are over 28: two hot readings, so the alarm toggles on, then off.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class TempSensor {
public:
    TempSensor(int ch) : channel(ch) { }
    void setChannel(int ch) { channel = ch; }
    int getChannel() const { return channel; }
private:
    const int channel;
};
int main() { TempSensor s(3); cout << s.getChannel(); }`),
      options: [5, 6, 7, 9],
      explanation: "channel is const, so setChannel (line 6) can't assign it.",
    },
    {
      kind: "choice",
      prompt: "In main, how do you read the number of sensors when no sensor object is at hand?",
      options: ["TempSensor::howMany()", "TempSensor.howMany()", "howMany()", "this->howMany()"],
      answer: 0,
      explanation: "A static member function is called through the class name with ::.",
    },
    {
      kind: "write",
      prompt: "Write a class Relay for a relay on a pin. Relay(int pin) starts it open. Relay& close() prints #LED <pin> ON, Relay& open() prints #LED <pin> OFF (both return the object), int switches() const returns how many times its state actually changed (closing a closed relay changes nothing and prints nothing), and static int closedNow() returns how many relays are closed right now.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Relay {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Relay {
public:
    Relay(int p) : pin(p) { }
    Relay& close() {
        if (!closed) { closed = true; changes++; closedCount++; cout << "#LED " << pin << " ON" << endl; }
        return *this;
    }
    Relay& open() {
        if (closed) { closed = false; changes++; closedCount--; cout << "#LED " << pin << " OFF" << endl; }
        return *this;
    }
    int switches() const { return changes; }
    static int closedNow() { return closedCount; }
private:
    const int pin;
    bool closed = false;
    int changes = 0;
    static int closedCount;
};

int Relay::closedCount = 0;
`),
      tests: [
        { call: "    Relay r(3);\n    r.close().open().close();\n    cout << r.switches() << endl;" },
        { call: "    Relay a(2), b(4);\n    a.close();\n    b.close().close();\n    cout << Relay::closedNow() << endl;" },
        { call: "    Relay r(13);\n    r.open();\n    r.close().close().open();\n    cout << r.switches() << \" \" << Relay::closedNow() << endl;", hidden: true },
      ],
      points: 5,
      explanation: "Each function changes state only when needed, counting real changes per object and keeping a static count of closed relays; both return *this.",
    },
    {
      kind: "multi",
      prompt: "Which of TempSensor's member functions should be const? Choose all that apply.",
      options: ["getLimit()", "tooHot(int)", "setLimit(int)", "getChannel()"],
      answer: [0, 1, 3],
      explanation: "getLimit, tooHot and getChannel only read the object. setLimit changes it.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

${SENSOR_CLASS}

int main() {
    TempSensor* list[3];
    for (int i = 0; i < 3; i++) list[i] = new TempSensor(i);
    delete list[1];
    cout << TempSensor::howMany();
    delete list[0];
    delete list[2];
    cout << TempSensor::howMany() << endl;
    return 0;
}`),
      explanation: "Three sensors are made on the heap. After deleting one, 2 remain; after the other two, 0. The output is 20.",
    },
  ],
};

export const CPP_BAB2: CppChapter = {
  chapterTitle: "Chapter 2: Interface and Implementation",
  slides: {
    title: "2.0 Lecture slides: Interface and Implementation",
    file: "2_Classes Interface and Implementation.pdf",
    outline: [
      "The lecture deck for this chapter, as presented in class. The lessons after it go through the same material one idea at a time, with animations you can step through and code you can run.",
      "",
      "**In this deck**",
      "",
      "- Splitting a class into a header file and an implementation file",
      "- Accessor and mutator (get/set) functions",
      "- `const` objects, member functions and data",
      "- `static` class members",
      "- Memberwise assignment and the `this` pointer",
      "- Dynamic memory with `new` and `delete`; object references and pointers",
      "- `struct` versus `class`",
    ].join("\n"),
  },
  lessons: [lesson1, lesson2, lesson3, lesson4],
};

export const CPP_TEST_BAB2: CppChapterTest = {
  title: "Unit Test — Chapter 2: Interface and Implementation",
  timeLimitMinutes: 45,
  maxAttempts: 2,
  questions: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Score {
public:
    Score(int v);
    void add(int v);
    int get() const;
private:
    int value;
};

Score::Score(int v) : value(0) { add(v); }
void Score::add(int v) { if (v > 0) value += v; }
int Score::get() const { return value; }

int main() {
    Score s(-4);
    s.add(6);
    s.add(-1);
    s.add(3);
    cout << s.get() << endl;
    return 0;
}`),
      options: ["9", "4", "8", "5"],
      explanation: "Negative values are ignored, including -4 in the constructor. 6 + 3 = 9.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Clock {
public:
    Clock(int h) : hour(h) { }
    int getHour() { return hour; }
private:
    int hour;
};
void show(const Clock& c) { cout << c.getHour() << endl; }
int main() { Clock c(9); show(c); }`),
      options: [5, 6, 10, 11],
      explanation: "c is a const reference in show, so only const member functions can be called on it. getHour isn't const, so line 10 fails.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Node {
public:
    Node() { alive++; total++; }
    ~Node() { alive--; }
    static void report() { cout << alive << "/" << total << " "; }
private:
    static int alive, total;
};

int Node::alive = 0;
int Node::total = 0;

int main() {
    Node a;
    Node* b = new Node;
    { Node c; Node::report(); }
    delete b;
    Node::report();
    cout << endl;
    return 0;
}`),
      options: ["3/3 1/3 ", "3/3 1/1 ", "3/3 2/3 ", "2/2 1/3 "],
      explanation: "a, b and c exist together: 3 alive of 3 made. c is destroyed at its block's end and b by delete, leaving 1 alive; total never goes down.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Builder {
public:
    Builder& add(int d) { value = value * 10 + d; return *this; }
    int get() const { return value; }
private:
    int value = 0;
};

int main() {
    Builder b;
    b.add(4).add(0).add(7);
    cout << b.get() << endl;
    return 0;
}`),
      explanation: "Each add shifts the number one digit left and adds d: 4, then 40, then 407.",
    },
    {
      kind: "mistake",
      prompt: "This should print 5, the number of Item objects made. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Item {
public:
    Item() { made++; }
    static int count() { return made; }
private:
    static int made;
};
int Item::made = 1;
int main() { Item list[5]; cout << Item::count() << endl; }`),
      wrongLine: 10,
      fixed: "int Item::made = 0;",
      explanation: "The count must start at 0. Starting at 1, five objects give 6.",
    },
    {
      kind: "choice",
      prompt: "A Sensor class's header is included by three .cpp files. Where should the bodies of Sensor's member functions be?",
      options: [
        "In Sensor.cpp, compiled once",
        "In Sensor.h, below the class",
        "Copied into each of the three .cpp files",
        "In main.cpp only",
      ],
      answer: 0,
      explanation: "The header holds the interface; the bodies live in one .cpp file. (Short bodies written inside the class are the exception.)",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Cell {
public:
    Cell(int v) : v(v) { }
    void set(int v) { v = v; }
    int get() const { return v; }
private:
    int v;
};

int main() {
    Cell c(3);
    c.set(8);
    cout << c.get() << endl;
    return 0;
}`),
      options: ["3", "8", "0", COMPILE],
      explanation: "In the initializer list, v(v) sets the member from the parameter, so c starts at 3. In set, both sides of v = v are the parameter, so the member stays 3.",
    },
    {
      kind: "blanks",
      prompt: "Complete the code: a const data member and its initialization.",
      code: cpp(`
${TOP}

class Uart {
public:
    Uart(int port) [___] port(port) { }
    int getPort() [___] { return port; }
private:
    const int port;
};

int main() {
    const Uart u(2);
    cout << u.getPort() << endl;
    return 0;
}`),
      answers: [[":"], ["const"]],
      explanation: "A const member is set in the initializer list (after a colon); getPort must be const to be called on the const u.",
    },
    {
      kind: "multi",
      prompt: "Timer* t = new Timer(100); Which are correct ways to call its start() member? Choose all that apply.",
      options: ["t->start();", "(*t).start();", "t.start();", "*t.start();"],
      answer: [0, 1],
      explanation: "t->start() and (*t).start() are the same. t.start() treats the pointer as an object, and *t.start() means *(t.start()) because . binds tighter than *.",
    },
    {
      kind: "write",
      prompt: "Write a class Account with a constructor Account(int start), Account& deposit(int x), Account& withdraw(int x) (refused if x is more than the balance), int balance() const, and static int count() returning how many Account objects currently exist. Deposits and withdrawals of 0 or less are ignored.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Account {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Account {
public:
    Account(int start) : money(start) { live++; }
    ~Account() { live--; }
    Account& deposit(int x) { if (x > 0) money += x; return *this; }
    Account& withdraw(int x) { if (x > 0 && x <= money) money -= x; return *this; }
    int balance() const { return money; }
    static int count() { return live; }
private:
    int money;
    static int live;
};

int Account::live = 0;
`),
      tests: [
        { call: "    Account a(100);\n    a.deposit(50).withdraw(30);\n    cout << a.balance() << endl;" },
        { call: "    Account a(10);\n    a.withdraw(20).deposit(-5);\n    cout << a.balance() << endl;" },
        { call: "    Account a(1);\n    { Account b(2), c(3); cout << Account::count(); }\n    cout << Account::count() << endl;", hidden: true },
        { call: "    Account* p = new Account(5);\n    p->deposit(5).withdraw(10).withdraw(1);\n    cout << p->balance() << \" \" << Account::count();\n    delete p;\n    cout << Account::count() << endl;", hidden: true },
      ],
      points: 5,
      explanation: "Validate in each changer and return *this; a static counter goes up in the constructor and down in the destructor.",
    },
    {
      kind: "fix",
      prompt: "The class Meter below has three bugs. Fix it so add accumulates positive readings, average() returns their average as an int (0 if there are none), and both get functions work on a const Meter.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Meter {
public:
    void add(int r);
    int count();
    int average();
private:
    int sum = 0, n = 0;
};

void Meter::add(int r) { if (r > 0) sum += r; n++; }
int Meter::count() { return n; }
int Meter::average() { return sum / n; }
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Meter {
public:
    void add(int r);
    int count() const;
    int average() const;
private:
    int sum = 0, n = 0;
};

void Meter::add(int r) { if (r > 0) { sum += r; n++; } }
int Meter::count() const { return n; }
int Meter::average() const { return n == 0 ? 0 : sum / n; }
`),
      tests: [
        { call: "    Meter m;\n    m.add(4);\n    m.add(-2);\n    m.add(8);\n    cout << m.count() << \" \" << m.average() << endl;" },
        { call: "    const Meter m;\n    cout << m.count() << \" \" << m.average() << endl;" },
        { call: "    Meter m;\n    m.add(0);\n    m.add(5);\n    const Meter& r = m;\n    cout << r.average() << endl;", hidden: true },
      ],
      points: 4,
      explanation: "Braces so n only counts positive readings; const on both getters (prototype and body); and a guard against dividing by zero.",
    },
  ],
};
