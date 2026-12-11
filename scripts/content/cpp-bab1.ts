/**
 * Chapter 1: Classes and Objects — follows lecture deck 1 (Introduction to
 * Classes). MCU Lab: the Led class.
 */
import { cpp, md } from "./cpp-build";
import { COMPILE, type CppChapter, type CppChapterTest } from "./cpp-quiz";
import { LEDS, LED_CLASS, TOP, sv, type Paired } from "./cpp-common";

// ---------------------------------------------------------------------------
// 1.1 Classes, objects and access

const lesson1: Paired = {
  lesson: {
    title: "1.1 Classes, objects and access",
    blocks: [
      md(
        "## From functions to objects",
        "",
        "In **procedural** code, data and the functions that change it live apart: a `pinNumber` variable here, a `switchOn(int pin)` function there, and nothing stops any line of the program from changing the pin by mistake.",
        "",
        "**Object-oriented** code puts them together. A **class** describes a kind of thing: the **data members** it holds and the **member functions** that work on them. An **object** is one thing of that kind, made from the class.",
        "",
        "```cpp",
        "class Led {              // the class: a blueprint",
        "public:",
        "    void on();           // member functions: what it can do",
        "    void off();",
        "private:",
        "    int pin;             // data members: what it knows",
        "    bool lit;",
        "};",
        "",
        "Led power;               // an object: one actual LED",
        "```",
        "",
        "> **On a microcontroller.** Firmware is full of things that have state and actions: an LED, a button, a motor, a serial port. A class per kind of device keeps each device's data next to the code that drives it."
      ),
      md(
        "## public and private",
        "",
        "Members after **`public:`** can be used from anywhere. Members after **`private:`** can only be used by the class's own member functions. In a `class`, members are private until you say otherwise; in a `struct`, they are public.",
        "",
        "Keeping data private is called **encapsulation**: the only way to change an object is through its public functions, so the class can check every change."
      ),
      {
        kind: "example",
        lead: "A class with a private counter. `main` can only change it through `press()` and read it through `count()`. The **dot operator** calls a member function on one object.",
        code: cpp(`
#include <iostream>
using namespace std;

class Button {
public:
    void press() { presses++; }
    int count() { return presses; }
private:
    int presses = 0;
};

int main() {
    Button start, stop;
    start.press();
    start.press();
    stop.press();
    cout << "start: " << start.count() << endl;
    cout << "stop: " << stop.count() << endl;
    return 0;
}`),
      },
      md("Each object has **its own copy** of the data members: `start` and `stop` count separately. The member functions are shared; inside them, `presses` means the presses of whichever object the function was called on."),
      {
        kind: "mistake",
        title: "Mistake: reaching into private data",
        code: cpp(`
#include <iostream>
using namespace std;

class Button {
public:
    void press() { presses++; }
private:
    int presses = 0;
};

int main() {
    Button start;
    start.presses = 5;
    cout << "set" << endl;
    return 0;
}`),
        explain: "presses is private, so only Button's own member functions may use it. That is the point: nothing outside can set a button to an impossible count.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Button {
public:
    void press() { presses++; }
    int count() { return presses; }
private:
    int presses = 0;
};

int main() {
    Button start;
    for (int i = 0; i < 5; i++) start.press();
    cout << start.count() << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: a fan with a speed",
        task: "Complete the class `Fan`: `faster()` adds 1 to the speed but never above 3, and `speed()` returns it. `main` already calls `faster()` four times, so the speed must print 3.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Fan {
public:
    void faster() {
        // add 1, but never go above 3
    }
    int speed() { return level; }
private:
    int level = 0;
};

int main() {
    Fan fan;
    for (int i = 0; i < 4; i++) fan.faster();
    cout << "speed " << fan.speed() << endl;
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Fan {
public:
    void faster() {
        if (level < 3) level++;
    }
    int speed() { return level; }
private:
    int level = 0;
};

int main() {
    Fan fan;
    for (int i = 0; i < 4; i++) fan.faster();
    cout << "speed " << fan.speed() << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- A **class** groups data members and member functions; an **object** is one instance of it.",
        "- **`public`** members are usable anywhere; **`private`** ones only inside the class.",
        "- Each object has its **own data**; member functions are shared.",
        "- Call a member function with the **dot**: `start.press()`."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Counter {
public:
    void add() { n++; }
    int get() { return n; }
private:
    int n = 0;
};

int main() {
    Counter a, b;
    a.add(); a.add(); b.add();
    cout << a.get() << b.get() << endl;
    return 0;
}`),
      options: ["21", "33", "12", "30"],
      hints: ["a and b each have their own n.", "a.add() runs twice, b.add() once."],
      explanation: "Each object has its own n: a counts 2, b counts 1. They print with no space: 21.",
    },
    {
      kind: "choice",
      prompt: "In a class, which members can main() use directly?",
      options: ["Only the public ones", "Only the private ones", "All of them", "None of them"],
      answer: 0,
      hints: ["private means: only the class's own member functions."],
      explanation: "Code outside the class, such as main, can only use public members.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Motor {
public:
    void start() { running = true; }
private:
    bool running = false;
};
int main() {
    Motor m;
    m.start();
    cout << m.running << endl;
}`),
      options: [5, 7, 11, 12],
      hints: ["Which member is private, and where is it used from outside the class?"],
      explanation: "Line 12 reads m.running from main, but running is private.",
    },
    {
      kind: "blanks",
      prompt: "Complete the class so main can call setLevel but can't touch level directly.",
      code: cpp(`
${TOP}

class Dimmer {
[___]:
    void setLevel(int v) { level = v; }
    int getLevel() { return level; }
[___]:
    int level = 0;
};

int main() {
    Dimmer d;
    d.setLevel(7);
    cout << d.getLevel() << endl;
    return 0;
}`),
      answers: [["public"], ["private"]],
      hints: ["The functions are used by main.", "The data should be hidden."],
      explanation: "The functions go under public: so main can call them; level goes under private:.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Tank {
public:
    void fill(int litres) { if (level + litres <= 10) level += litres; }
    int get() { return level; }
private:
    int level = 0;
};

int main() {
    Tank t;
    t.fill(6);
    t.fill(6);
    t.fill(3);
    cout << t.get() << endl;
    return 0;
}`),
      options: ["9", "15", "12", "6"],
      explanation: "6 fits (6). Another 6 would make 12, over 10, so it's refused. 3 fits: 9.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

struct Point {
    int x = 0, y = 0;
    void move(int dx, int dy) { x += dx; y += dy; }
};

int main() {
    Point p;
    p.move(2, 3);
    p.move(-1, 4);
    cout << p.x << "," << p.y << endl;
    return 0;
}`),
      explanation: "A struct's members are public, so main can read x and y. After both moves: x = 1, y = 7.",
    },
    {
      kind: "choice",
      prompt: "What is the difference between class and struct in C++?",
      options: [
        "Members of a class are private by default; members of a struct are public by default",
        "A struct can't have member functions",
        "A class can't have data members",
        "Objects of a struct can't be copied",
      ],
      answer: 0,
      explanation: "They are almost the same. The only difference is the default access: private for class, public for struct.",
    },
    {
      kind: "mistake",
      prompt: "This program should print 2, but one line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Counter {
public:
    void add() { n++; } int get() { return n; }
private:
    int n = 0;
};
int main() {
    Counter a, b; a.add();
    b.add(); cout << b.get() << endl;
}`),
      wrongLine: 11,
      fixed: "a.add(); cout << a.get() << endl;",
      explanation: "Adding to two different objects gives each of them 1. To reach 2, the same object, a, must count twice and be the one printed.",
    },
    {
      kind: "multi",
      prompt: "Why keep a class's data private? Choose all that apply.",
      options: [
        "The class can check every change, so an object can't get an impossible value",
        "The class can change how it stores data without breaking code that uses it",
        "Private data runs faster",
        "Private data takes less memory",
      ],
      answer: [0, 1],
      explanation: "Encapsulation protects the object's state and hides how it is stored. It has no effect on speed or memory.",
    },
    {
      kind: "write",
      prompt: "Write a class Thermostat with public member functions void set(int t) and int get(). set stores t, but only if it is between 5 and 30 (inclusive); otherwise the old value stays. A new thermostat holds 20.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Thermostat {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Thermostat {
public:
    void set(int t) {
        if (t >= 5 && t <= 30) target = t;
    }
    int get() { return target; }
private:
    int target = 20;
};
`),
      tests: [
        { call: "    Thermostat t;\n    cout << t.get() << endl;" },
        { call: "    Thermostat t;\n    t.set(24);\n    cout << t.get() << endl;" },
        { call: "    Thermostat t;\n    t.set(40);\n    t.set(4);\n    cout << t.get() << endl;", hidden: true },
        { call: "    Thermostat t;\n    t.set(5);\n    cout << t.get() << \" \";\n    t.set(30);\n    cout << t.get() << endl;", hidden: true },
      ],
      explanation: "Keep target private with a starting value of 20, and let set check the range before storing.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Light {
public:
    void on() { lit = true; }
    bool isOn() { return lit; }
private:
    bool lit = false;
};

int main() {
    Light a, b;
    Light c = a;
    a.on();
    cout << a.isOn() << b.isOn() << c.isOn() << endl;
    return 0;
}`),
      options: ["100", "111", "101", "110"],
      explanation: "c is a copy of a made while a was still off. Switching a on afterwards changes only a, so only a prints 1.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 1.2 Constructors and destructors

const CTOR_TRACE = cpp(`
#include <iostream>
using namespace std;

class Led {
public:
    Led(int p) : pin(p) { cout << "Led " << pin << " ready" << endl; }
    ~Led() { cout << "Led " << pin << " off" << endl; }
private:
    int pin;
};

int main() {
    Led power(1);
    {
        Led status(2);
        cout << "in the block" << endl;
    }
    Led error(3);
    return 0;
}`);

const o1 = "Led 1 ready\n";
const o2 = o1 + "Led 2 ready\n";
const o3 = o2 + "in the block\n";
const o4 = o3 + "Led 2 off\n";
const o5 = o4 + "Led 3 ready\n";
const o6 = o5 + "Led 3 off\n";
const o7 = o6 + "Led 1 off\n";

const lesson2: Paired = {
  lesson: {
    title: "1.2 Constructors and destructors",
    blocks: [
      md(
        "## Starting in a good state",
        "",
        "A **constructor** is a member function with the class's own name and no return type. It runs **automatically** when an object is created, so an object never exists half set up. A **destructor**, `~ClassName()`, runs automatically when the object is destroyed.",
        "",
        "```cpp",
        "class Led {",
        "public:",
        "    Led(int p) : pin(p) { }      // constructor, with a member initializer list",
        "    ~Led() { }                   // destructor",
        "private:",
        "    int pin;",
        "};",
        "```",
        "",
        "`: pin(p)` is a **member initializer list**: it sets `pin` before the constructor's body runs. Use it for every data member; it is the only way to set `const` and reference members.",
        "",
        "> **On a microcontroller.** A constructor is where a driver configures its hardware (set the pin as an output), and a destructor is where it releases it (switch the LED off). With both automatic, the hardware can't be left half configured."
      ),
      md("## When do they run?", "", "Step through the program. A local object is constructed when its line runs, and destroyed when its **block ends**, in the **reverse** order of construction."),
      {
        kind: "trace",
        title: "Constructors and destructors run by themselves",
        code: CTOR_TRACE,
        steps: [
          { line: 13, also: 6, note: "power is created, so its constructor runs at once.", stack: [sv("power", "Led", "pin = 1", "new")], output: o1 },
          { line: 15, also: 6, note: "A new block. status is created inside it.", stack: [sv("power", "Led", "pin = 1"), sv("status", "Led", "pin = 2", "new")], output: o2 },
          { line: 16, note: "Still inside the block: both objects exist.", stack: [sv("power", "Led", "pin = 1"), sv("status", "Led", "pin = 2")], output: o3 },
          { line: 17, also: 7, note: "The block ends, so status is destroyed and its destructor runs. power lives on.", stack: [sv("power", "Led", "pin = 1"), sv("status", "Led", "destroyed", "gone")], output: o4 },
          { line: 18, also: 6, note: "error is created.", stack: [sv("power", "Led", "pin = 1"), sv("error", "Led", "pin = 3", "new")], output: o5 },
          { line: 20, also: 7, note: "main ends. Objects are destroyed in reverse order of creation: error first.", stack: [sv("power", "Led", "pin = 1"), sv("error", "Led", "destroyed", "gone")], output: o6 },
          { line: 20, also: 7, note: "Then power, the first one created, is destroyed last.", stack: [sv("power", "Led", "destroyed", "gone"), sv("error", "Led", "destroyed", "gone")], output: o7 },
        ],
      },
      {
        kind: "example",
        lead: "**Overloaded constructors and default arguments** (deck 1). A class can have several constructors with different parameters; a default argument lets one constructor stand in for two.",
        code: cpp(`
#include <iostream>
using namespace std;

class Timer {
public:
    Timer() : ms(1000) { }                       // default constructor
    Timer(int seconds, int extraMs = 0)          // extraMs is optional
        : ms(seconds * 1000 + extraMs) { }
    int period() const { return ms; }
private:
    int ms;
};

int main() {
    Timer a;            // Timer()
    Timer b(2);         // Timer(2, 0)
    Timer c(2, 500);    // Timer(2, 500)
    cout << a.period() << " " << b.period() << " " << c.period() << endl;
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake: no default constructor",
        code: cpp(`
#include <iostream>
using namespace std;

class Led {
public:
    Led(int p) : pin(p) { }
    int getPin() { return pin; }
private:
    int pin;
};

int main() {
    Led spare;
    cout << spare.getPin() << endl;
    return 0;
}`),
        explain: "Once a class has any constructor of its own, C++ no longer writes a default one for it. Led spare; asks for a constructor with no arguments, and there is none.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Led {
public:
    Led(int p = 13) : pin(p) { }
    int getPin() { return pin; }
private:
    int pin;
};

int main() {
    Led spare;
    cout << spare.getPin() << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: announce construction",
        task: "Give `Motor` a constructor that takes a name and prints `<name> ready`, and a destructor that prints `<name> stopped`. With the `main` given, the program must print the target output.",
        starterCode: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Motor {
public:
    Motor(string n) : name(n) {
        // print "<name> ready"
    }
    ~Motor() {
        // print "<name> stopped"
    }
private:
    string name;
};

int main() {
    Motor left("left");
    Motor right("right");
    cout << "driving" << endl;
    return 0;
}`),
        solution: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Motor {
public:
    Motor(string n) : name(n) { cout << name << " ready" << endl; }
    ~Motor() { cout << name << " stopped" << endl; }
private:
    string name;
};

int main() {
    Motor left("left");
    Motor right("right");
    cout << "driving" << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- A **constructor** has the class's name and no return type; it runs when the object is created.",
        "- Set members in the **member initializer list**: `Led(int p) : pin(p) { }`.",
        "- Constructors can be **overloaded** and can have **default arguments**. Writing any constructor removes the automatic default one.",
        "- The **destructor** `~Led()` runs when the object is destroyed: at the end of its block, in **reverse** order of construction."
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
    Box(int n) : id(n) { cout << "make " << id << endl; }
    ~Box() { cout << "drop " << id << endl; }
private:
    int id;
};

int main() {
    Box a(1);
    Box b(2);
    return 0;
}`),
      options: ["make 1\nmake 2\ndrop 2\ndrop 1", "make 1\nmake 2\ndrop 1\ndrop 2", "make 1\ndrop 1\nmake 2\ndrop 2", "make 2\nmake 1\ndrop 1\ndrop 2"],
      hints: ["Both objects live until main ends.", "Destruction happens in reverse order of construction."],
      explanation: "a then b are made. At the end of main they are destroyed in reverse: b first, then a.",
    },
    {
      kind: "choice",
      prompt: "What is special about a constructor?",
      options: [
        "It has the class's name, no return type, and runs automatically when an object is created",
        "It must be called by hand after the object is declared",
        "It returns the new object",
        "A class can have only one",
      ],
      answer: 0,
      hints: ["Do you ever write a.Box() yourself?"],
      explanation: "A constructor is named after the class, has no return type (not even void) and runs by itself on creation. A class may have several.",
    },
    {
      kind: "blanks",
      prompt: "Complete the constructor's member initializer list so the speed prints 3.",
      code: cpp(`
${TOP}

class Fan {
public:
    Fan(int s) [___] speed([___]) { }
    int get() { return speed; }
private:
    int speed;
};

int main() {
    Fan f(3);
    cout << f.get() << endl;
    return 0;
}`),
      answers: [[":"], ["s"]],
      hints: ["A member initializer list starts with a colon.", "Initialize the member speed from the parameter."],
      explanation: "Fan(int s) : speed(s) { } sets speed from the parameter before the body runs.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Tone {
public:
    Tone(int hz = 440) : f(hz) { }
    int get() { return f; }
private:
    int f;
};

int main() {
    Tone a, b(880);
    cout << a.get() << " " << b.get() << endl;
    return 0;
}`),
      options: ["440 880", "0 880", "880 880", COMPILE],
      hints: ["a gives no argument, so the default is used."],
      explanation: "The default argument makes Tone() mean Tone(440), so a holds 440 and b holds 880.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class T {
public:
    T(int n) : id(n) { cout << "+" << id; }
    ~T() { cout << "-" << id; }
private:
    int id;
};

int main() {
    T a(1);
    {
        T b(2);
        T c(3);
    }
    T d(4);
    cout << endl;
    return 0;
}`),
      options: ["+1+2+3-3-2+4\n-4-1", "+1+2+3-2-3+4\n-4-1", "+1+2+3+4\n-4-3-2-1", "+1+2+3-3-2+4-4-1"],
      explanation: "b and c are destroyed when their block ends, c first. d is made after. endl is printed before main's end destroys d, then a.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Servo {
public:
    Servo(int pin, int angle) : p(pin), a(angle) { }
private:
    int p, a;
};
int main() {
    Servo arm(9, 90);
    Servo wrist(10);
    return 0;
}`),
      options: [5, 10, 11, 12],
      explanation: "The only constructor needs two arguments. Line 11 gives one, and there is no default for angle.",
    },
    {
      kind: "mistake",
      prompt: "The timer should print 1500, but one line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Timer {
public:
    Timer(int s, int extra = 0) : ms(s + extra) { }
    int get() { return ms; }
private:
    int ms;
};
int main() {
    Timer t(1, 500); cout << t.get() << endl;
}`),
      wrongLine: 5,
      fixed: "Timer(int s, int extra = 0) : ms(s * 1000 + extra) { }",
      explanation: "s is in seconds, so it must be multiplied by 1000 before the extra milliseconds are added.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Step {
public:
    Step() : n(1) { }
    Step(int x) : n(x * 10) { }
    int get() { return n; }
private:
    int n;
};

int main() {
    Step a, b(4);
    cout << a.get() + b.get() << endl;
    return 0;
}`),
      explanation: "a uses the default constructor (1), b the int one (40). 1 + 40 = 41.",
    },
    {
      kind: "choice",
      prompt: "Which of these can only be set in a member initializer list, not by assignment in the constructor's body?",
      options: ["A const data member", "An int data member", "A bool data member", "A static local variable"],
      answer: 0,
      explanation: "A const member can't be assigned after it exists; it has to be initialized, and the initializer list is where members are initialized.",
    },
    {
      kind: "write",
      prompt: "Write a class Buzzer whose constructor takes a pin number and prints buzzer on pin <pin> ready, and whose destructor prints buzzer on pin <pin> released. Give it a default pin of 8.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Buzzer {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Buzzer {
public:
    Buzzer(int p = 8) : pin(p) { cout << "buzzer on pin " << pin << " ready" << endl; }
    ~Buzzer() { cout << "buzzer on pin " << pin << " released" << endl; }
private:
    int pin;
};
`),
      tests: [
        { call: "    Buzzer b(5);" },
        { call: "    Buzzer b;" },
        { call: "    Buzzer a(3);\n    Buzzer b(4);", hidden: true },
      ],
      explanation: "A constructor with a default argument and a destructor; both print. Note the order in the last test: b is released before a.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 1.3 The Time class and arrays of objects

const lesson3: Paired = {
  lesson: {
    title: "1.3 The Time class and arrays of objects",
    blocks: [
      md(
        "## Case study: Time",
        "",
        "Deck 1 ends with a `Time` class: hour, minute and second kept private, a `setTime` that **refuses invalid values**, and functions that print the time in two formats. It shows why encapsulation matters: no other code can make a `Time` say 25:61."
      ),
      {
        kind: "example",
        lead: "A `Time` class in the style of the deck. `setfill('0')` and `setw(2)` (from `<iomanip>`) print 9 as `09`.",
        code: cpp(`
#include <iostream>
#include <iomanip>
using namespace std;

class Time {
public:
    Time(int h = 0, int m = 0, int s = 0) { setTime(h, m, s); }
    void setTime(int h, int m, int s) {
        hour = (h >= 0 && h < 24) ? h : 0;
        minute = (m >= 0 && m < 60) ? m : 0;
        second = (s >= 0 && s < 60) ? s : 0;
    }
    void printUniversal() const {
        cout << setfill('0') << setw(2) << hour << ":" << setw(2) << minute << ":" << setw(2) << second << endl;
    }
    void printStandard() const {
        cout << ((hour == 0 || hour == 12) ? 12 : hour % 12) << ":" << setfill('0') << setw(2) << minute
             << ":" << setw(2) << second << (hour < 12 ? " AM" : " PM") << endl;
    }
private:
    int hour, minute, second;
};

int main() {
    Time t(13, 27, 6);
    t.printUniversal();
    t.printStandard();
    t.setTime(99, 99, 99);   // invalid: every part falls back to 0
    t.printUniversal();
    return 0;
}`),
      },
      md(
        "## Arrays of objects",
        "",
        "An array of objects makes one object per element, and each one is **constructed**. `Led leds[4];` needs a constructor that can run with no arguments. To give each element its own arguments, use an initializer list:",
        "",
        "```cpp",
        "Led leds[3] = { Led(2), Led(3), Led(4) };",
        "```"
      ),
      {
        kind: "example",
        lead: "Four sensors in an array, each constructed with its own channel. A loop reads them all, just like a loop over an array of `int`.",
        code: cpp(`
#include <iostream>
using namespace std;

class Sensor {
public:
    Sensor(int ch = 0) : channel(ch) { }
    int read() const { return 100 + channel * 7; }   // a pretend reading
    int getChannel() const { return channel; }
private:
    int channel;
};

int main() {
    Sensor s[4] = { Sensor(0), Sensor(1), Sensor(2), Sensor(3) };
    int total = 0;
    for (int i = 0; i < 4; i++) {
        cout << "ch" << s[i].getChannel() << " = " << s[i].read() << endl;
        total += s[i].read();
    }
    cout << "total " << total << endl;
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake: skipping validation in the constructor",
        code: cpp(`
#include <iostream>
using namespace std;

class Time {
public:
    Time(int h, int m) : hour(h), minute(m) { }
    void setTime(int h, int m) {
        hour = (h >= 0 && h < 24) ? h : 0;
        minute = (m >= 0 && m < 60) ? m : 0;
    }
    void print() const { cout << hour << ":" << minute << endl; }
private:
    int hour, minute;
};

int main() {
    Time t(25, 70);
    t.print();
    return 0;
}`),
        explain: "setTime checks its values, but the constructor sets the members directly, so an invalid time gets in the moment the object is made. Let the constructor call setTime, as the deck's Time does.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Time {
public:
    Time(int h, int m) { setTime(h, m); }
    void setTime(int h, int m) {
        hour = (h >= 0 && h < 24) ? h : 0;
        minute = (m >= 0 && m < 60) ? m : 0;
    }
    void print() const { cout << hour << ":" << minute << endl; }
private:
    int hour, minute;
};

int main() {
    Time t(25, 70);
    t.print();
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: an alarm list",
        task: "Make an array of three `Time` objects for alarms at 6:30, 12:00 and 18:45, then print each one with `print()`.",
        starterCode: cpp(`
#include <iostream>
#include <iomanip>
using namespace std;

class Time {
public:
    Time(int h = 0, int m = 0) : hour(h), minute(m) { }
    void print() const { cout << setfill('0') << setw(2) << hour << ":" << setw(2) << minute << endl; }
private:
    int hour, minute;
};

int main() {
    // an array of three alarms, then print them
    return 0;
}`),
        solution: cpp(`
#include <iostream>
#include <iomanip>
using namespace std;

class Time {
public:
    Time(int h = 0, int m = 0) : hour(h), minute(m) { }
    void print() const { cout << setfill('0') << setw(2) << hour << ":" << setw(2) << minute << endl; }
private:
    int hour, minute;
};

int main() {
    Time alarms[3] = { Time(6, 30), Time(12, 0), Time(18, 45) };
    for (int i = 0; i < 3; i++) alarms[i].print();
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- A good class **validates** every value it stores, including in its constructor (call the setter).",
        "- An **array of objects** constructs every element; `Type a[n];` needs a constructor with no arguments.",
        "- Give each element its own arguments with `{ Type(…), Type(…) }`."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Time {
public:
    Time(int h = 0) { set(h); }
    void set(int h) { hour = (h >= 0 && h < 24) ? h : 0; }
    int get() const { return hour; }
private:
    int hour;
};

int main() {
    Time a(9), b(30);
    cout << a.get() << " " << b.get() << endl;
    return 0;
}`),
      options: ["9 0", "9 30", "9 6", "0 0"],
      hints: ["The constructor calls set, which checks the hour.", "30 is not a valid hour."],
      explanation: "9 is valid. 30 isn't, so set stores 0.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Dot {
public:
    Dot() { cout << "*"; }
};

int main() {
    Dot row[4];
    cout << endl;
    return 0;
}`),
      options: ["****", "*", "(no output)", COMPILE],
      hints: ["Every element of an array of objects is constructed."],
      explanation: "The array has 4 Dot objects, and each one's constructor prints a star.",
    },
    {
      kind: "blanks",
      prompt: "Fill in the array so each LED gets its own pin, 2, 3 and 4.",
      code: cpp(`
${TOP}

class Led {
public:
    Led(int p) : pin(p) { }
    int getPin() const { return pin; }
private:
    int pin;
};

int main() {
    Led leds[3] = { Led(2), [___], Led(4) };
    for (int i = 0; i < 3; i++) cout << leds[i].[___]() << " ";
    cout << endl;
    return 0;
}`),
      answers: [["Led(3)"], ["getPin"]],
      hints: ["Each element is built with Led(pin).", "pin is private: which function returns it?"],
      explanation: "The middle element is Led(3), and the pin is read with getPin().",
    },
    {
      kind: "choice",
      prompt: "Why does the deck's Time constructor call setTime instead of assigning the members itself?",
      options: [
        "So the same validation runs whether a time is set at construction or later",
        "Because constructors can't assign data members",
        "Because setTime is faster",
        "So the members become const",
      ],
      answer: 0,
      hints: ["Where is the range check written?"],
      explanation: "Reusing setTime means every way of setting a time goes through one check.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
#include <iostream>
#include <iomanip>
using namespace std;

class Time {
public:
    Time(int h, int m) : hour(h), minute(m) { }
    void print() const { cout << setfill('0') << setw(2) << hour << ":" << setw(2) << minute << endl; }
private:
    int hour, minute;
};

int main() {
    Time t(7, 5);
    t.print();
    return 0;
}`),
      options: ["07:05", "7:5", "7:05", "07:5"],
      explanation: "setw(2) with setfill('0') pads both numbers to two digits: 07:05.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Cell {
public:
    Cell(int v = 1) : value(v) { }
    int get() const { return value; }
private:
    int value;
};

int main() {
    Cell c[4] = { Cell(5), Cell(6) };
    int sum = 0;
    for (int i = 0; i < 4; i++) sum += c[i].get();
    cout << sum << endl;
    return 0;
}`),
      options: ["13", "11", "4", "22"],
      explanation: "The first two are 5 and 6. The other two aren't listed, so they use the default constructor: 1 each. 5 + 6 + 1 + 1 = 13.",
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
int main() {
    Led one(13);
    Led bank[4];
    return 0;
}`),
      options: [5, 10, 11, 12],
      explanation: "Led bank[4]; constructs four Leds with no arguments, but Led has no constructor without arguments.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Time {
public:
    Time(int h, int m) { set(h, m); }
    void set(int h, int m) {
        hour = (h >= 0 && h < 24) ? h : 0;
        minute = (m >= 0 && m < 60) ? m : 0;
    }
    int minutes() const { return hour * 60 + minute; }
private:
    int hour, minute;
};

int main() {
    Time t(2, 75);
    cout << t.minutes() << endl;
    return 0;
}`),
      explanation: "75 minutes is invalid, so minute becomes 0. 2 hours is 120 minutes.",
    },
    {
      kind: "write",
      prompt: "Write a class Clock with a constructor Clock(int h, int m) and member functions void tick() (adds one minute, rolling 59 → 0 into the next hour and 23:59 → 00:00) and void print() const, which prints the time as hh:mm with leading zeros. <iomanip> is included.",
      starter: cpp(`
#include <iostream>
#include <iomanip>
using namespace std;

class Clock {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
#include <iomanip>
using namespace std;

class Clock {
public:
    Clock(int h, int m) : hour(h), minute(m) { }
    void tick() {
        minute++;
        if (minute == 60) { minute = 0; hour = (hour + 1) % 24; }
    }
    void print() const { cout << setfill('0') << setw(2) << hour << ":" << setw(2) << minute << endl; }
private:
    int hour, minute;
};
`),
      tests: [
        { call: "    Clock c(9, 5);\n    c.print();" },
        { call: "    Clock c(9, 59);\n    c.tick();\n    c.print();" },
        { call: "    Clock c(23, 59);\n    c.tick();\n    c.print();", hidden: true },
        { call: "    Clock c(0, 0);\n    for (int i = 0; i < 125; i++) c.tick();\n    c.print();", hidden: true },
      ],
      points: 4,
      explanation: "tick adds a minute and carries into the hour at 60; the hour wraps with % 24. print pads with setfill('0') and setw(2).",
    },
    {
      kind: "choice",
      prompt: "A class Led has only the constructor Led(int pin). Which declaration compiles?",
      options: ["Led bank[2] = { Led(2), Led(3) };", "Led bank[2];", "Led bank[2] = { Led(2) };", "Led bank[] = {};"],
      answer: 0,
      explanation: "Every element must be constructed with a pin. Only the first gives both elements one; the others leave elements needing a constructor without arguments.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 1.4 MCU Lab: the Led class

const DEMO = `#include <iostream>
using namespace std;

${LED_CLASS}

int main() {
    Led red(2), yellow(3), green(4);
    cout << "traffic light ready" << endl;
    red.on();
    red.off();
    green.on();
    green.off();
    yellow.on();
    yellow.off();
    red.on();
    cout << "cycle done" << endl;
    return 0;
}`;

const ledStep = (cls: string, main: string) => `#include <iostream>\nusing namespace std;\n\n${cls}\n\nint main() {\n${main}\n    return 0;\n}`;

const LED_V1 = `class Led {
public:
    Led(int p) : pin(p) {}
    void on()  { cout << "#LED " << pin << " ON" << endl; }
    void off() { cout << "#LED " << pin << " OFF" << endl; }
private:
    int pin;
};`;

const LED_V2 = `class Led {
public:
    Led(int p) : pin(p), lit(false) {}
    void on()  { lit = true;  cout << "#LED " << pin << " ON" << endl; }
    void off() { lit = false; cout << "#LED " << pin << " OFF" << endl; }
    bool isOn() const { return lit; }
private:
    int pin;
    bool lit;
};`;

const LED_V3 = `class Led {
public:
    Led(int p) : pin(p), lit(false) {}
    void on()  { lit = true;  cout << "#LED " << pin << " ON" << endl; }
    void off() { lit = false; cout << "#LED " << pin << " OFF" << endl; }
    void toggle() { if (lit) off(); else on(); }
    bool isOn() const { return lit; }
private:
    int pin;
    bool lit;
};`;

const LED_V4 = `class Led {
public:
    Led(int p) : pin(p), lit(false) {}
    ~Led() { if (lit) off(); }
    void on()  { lit = true;  cout << "#LED " << pin << " ON" << endl; }
    void off() { lit = false; cout << "#LED " << pin << " OFF" << endl; }
    void toggle() { if (lit) off(); else on(); }
    bool isOn() const { return lit; }
private:
    int pin;
    bool lit;
};`;

const lesson4: Paired = {
  lesson: {
    title: "1.4 MCU Lab: the Led class",
    blocks: [
      md(
        "## The MCU Lab",
        "",
        "Every chapter of this course ends with a piece of one running project: firmware for a small **microcontroller board** with four LEDs (pins 2, 3, 4 and 13) and a 7-segment display. The board is simulated: your program really compiles and runs, and any line it prints that starts with `#LED` or `#SEG` drives the board.",
        "",
        "- `#LED 13 ON` lights the LED on pin 13; `#LED 13 OFF` switches it off.",
        "- `#SEG 7` shows 7 on the display.",
        "- Every other line appears in the serial monitor.",
        "",
        "In this chapter you write the first driver class: **`Led`**. Press **Run** to see a finished one running a traffic light."
      ),
      { kind: "board", title: "A traffic light from three Led objects", starterCode: DEMO, leds: LEDS, segment: false },
      md("## Build it yourself", "", "Build the `Led` class step by step. Each step is checked by running your program. Your code is saved as you go."),
      {
        kind: "guided",
        title: "MCU Lab: the Led class",
        intro: "Write a class that drives one LED. Do one step, press **✓ Check step**, and the next step opens.",
        starterCode: ledStep("// step 1: the Led class goes here", "    // step 1: make an Led on pin 13 and switch it on, then off"),
        steps: [
          {
            title: "A constructor, on() and off()",
            instructions: "Write `class Led` with a private `int pin`, a constructor `Led(int p)` that sets it in a member initializer list, and member functions `on()` and `off()` that print `#LED <pin> ON` and `#LED <pin> OFF`.\n\nIn `main`, make `Led status(13);` and call `on()` then `off()`.",
            hints: ["Led(int p) : pin(p) {}", "void on() { cout << \"#LED \" << pin << \" ON\" << endl; }"],
            codeChecks: [{ pattern: "Led\\s*\\(\\s*int\\s+\\w+\\s*\\)\\s*:\\s*pin\\s*\\(", message: "Set pin in the constructor's member initializer list" }],
            solution: ledStep(LED_V1, "    Led status(13);\n    status.on();\n    status.off();"),
          },
          {
            title: "Remember the state",
            instructions: "Add a private `bool lit` that the constructor sets to `false`, `on()` sets to `true` and `off()` sets to `false`. Add `bool isOn() const` that returns it.\n\nAt the end of `main`, print `lit: ` followed by `status.isOn()` (it prints 0 or 1).",
            hints: ["Led(int p) : pin(p), lit(false) {}", "cout << \"lit: \" << status.isOn() << endl;"],
            solution: ledStep(LED_V2, "    Led status(13);\n    status.on();\n    status.off();\n    cout << \"lit: \" << status.isOn() << endl;"),
          },
          {
            title: "toggle()",
            instructions: "Add `void toggle()`: if the LED is on, switch it off, otherwise switch it on. Reuse `on()` and `off()` instead of printing again.\n\nReplace `main`'s body: make `Led status(13);`, call `toggle()` three times, then print `lit: ` and `isOn()`.",
            hints: ["void toggle() { if (lit) off(); else on(); }"],
            codeChecks: [{ pattern: "void\\s+toggle\\s*\\(\\s*\\)", message: "Write the member function toggle()" }],
            solution: ledStep(LED_V3, "    Led status(13);\n    status.toggle();\n    status.toggle();\n    status.toggle();\n    cout << \"lit: \" << status.isOn() << endl;"),
          },
          {
            title: "Switch off when destroyed",
            instructions: "Firmware should never leave an LED on by accident. Add a destructor that switches the LED off **if it is still on**.\n\nAdd a second LED to `main`: after the toggles and the print, make `Led warn(2);` and switch it on. When `main` ends, both destructors run: `warn` first, then `status`.",
            hints: ["~Led() { if (lit) off(); }", "Destructors run in reverse order of construction."],
            codeChecks: [{ pattern: "~\\s*Led\\s*\\(", message: "Write the destructor ~Led()" }],
            solution: ledStep(LED_V4, "    Led status(13);\n    status.toggle();\n    status.toggle();\n    status.toggle();\n    cout << \"lit: \" << status.isOn() << endl;\n    Led warn(2);\n    warn.on();"),
          },
        ],
      },
      md("## On the board", "", "Use the finished `Led` class to blink the green LED (pin 4) **three times** (on, off, on, off, on, off), then light the blue one (pin 13) and print `done`. Press **Run** until the message under the board says the output matches."),
      {
        kind: "board",
        title: "Your turn: blink three times",
        starterCode: `#include <iostream>\nusing namespace std;\n\n${LED_CLASS}\n\nint main() {\n    Led green(4), blue(13);\n    // blink green three times, then light blue and print done\n    return 0;\n}`,
        solution: `#include <iostream>\nusing namespace std;\n\n${LED_CLASS}\n\nint main() {\n    Led green(4), blue(13);\n    for (int i = 0; i < 3; i++) {\n        green.on();\n        green.off();\n    }\n    blue.on();\n    cout << "done" << endl;\n    return 0;\n}`,
        leds: LEDS,
      },
      md(
        "## Summary",
        "",
        "- A **driver class** keeps a device's data (its pin, whether it is lit) private, next to the functions that drive it.",
        "- The **constructor** sets the device up; the **destructor** makes it safe when the object goes away.",
        "- One class, many objects: `Led red(2), green(4);` drive two different pins."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

${LED_CLASS}

int main() {
    Led a(2);
    a.toggle();
    a.toggle();
    cout << a.isOn() << endl;
    return 0;
}`),
      options: ["#LED 2 ON\n#LED 2 OFF\n0", "#LED 2 ON\n#LED 2 ON\n1", "0", "#LED 2 ON\n#LED 2 OFF\n1"],
      hints: ["A new Led starts off.", "toggle switches it on, then off again."],
      explanation: "The first toggle switches on, the second off, and isOn() prints 0.",
    },
    {
      kind: "choice",
      prompt: "Why does the Led class keep pin private?",
      options: [
        "So no code outside the class can change which pin an existing LED drives",
        "Because the board can't read public members",
        "Because private members are stored in flash memory",
        "So the constructor can be skipped",
      ],
      answer: 0,
      hints: ["Who could set pin if it were public?"],
      explanation: "With pin private, it is set once by the constructor and can't be changed by mistake later.",
    },
    {
      kind: "blanks",
      prompt: "Complete toggle() so it reuses on() and off().",
      code: cpp(`
${TOP}

class Led {
public:
    Led(int p) : pin(p), lit(false) {}
    void on()  { lit = true;  cout << "#LED " << pin << " ON" << endl; }
    void off() { lit = false; cout << "#LED " << pin << " OFF" << endl; }
    void toggle() { if ([___]) off(); else [___](); }
private:
    int pin;
    bool lit;
};

int main() {
    Led a(3);
    a.toggle();
    a.toggle();
    return 0;
}`),
      answers: [["lit", "lit == true"], ["on"]],
      hints: ["toggle switches off when the LED is currently lit.", "Otherwise it switches on."],
      explanation: "if (lit) off(); else on(); flips the state using the existing functions.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Led {
public:
    Led(int p) : pin(p) { cout << "#LED " << pin << " ON" << endl; }
    ~Led() { cout << "#LED " << pin << " OFF" << endl; }
private:
    int pin;
};

int main() {
    Led a(2);
    Led b(4);
    return 0;
}`),
      options: ["#LED 2 ON\n#LED 4 ON\n#LED 4 OFF\n#LED 2 OFF", "#LED 2 ON\n#LED 4 ON\n#LED 2 OFF\n#LED 4 OFF", "#LED 2 ON\n#LED 2 OFF\n#LED 4 ON\n#LED 4 OFF", "#LED 2 ON\n#LED 4 ON"],
      hints: ["The destructors run when main ends.", "Reverse order of construction."],
      explanation: "Both switch on as they are made; at the end b is destroyed first, then a.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

${LED_CLASS}

int main() {
    Led leds[2] = { Led(3), Led(13) };
    for (int i = 0; i < 2; i++) leds[i].on();
    leds[0].toggle();
    cout << leds[0].isOn() << leds[1].isOn() << endl;
    return 0;
}`),
      options: ["#LED 3 ON\n#LED 13 ON\n#LED 3 OFF\n01", "#LED 3 ON\n#LED 13 ON\n#LED 3 OFF\n11", "#LED 3 ON\n#LED 13 ON\n01", "#LED 3 ON\n#LED 13 ON\n#LED 13 OFF\n10"],
      explanation: "Both LEDs switch on; toggling leds[0] (pin 3) switches it off. isOn gives 0 for pin 3 and 1 for pin 13.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Led {
public:
    Led(int p) : pin(p) {}
    void on() { cout << "#LED " << pin << " ON" << endl; }
private:
    int pin;
};
int main() {
    Led a(4);
    a.pin = 13;
    a.on();
}`),
      options: [5, 6, 12, 13],
      explanation: "pin is private, so main can't assign it on line 13.",
    },
    {
      kind: "write",
      prompt: "Write a class Blinker with a constructor Blinker(int pin) and a member function void blink(int times) that prints #LED <pin> ON then #LED <pin> OFF, times times.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Blinker {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Blinker {
public:
    Blinker(int p) : pin(p) {}
    void blink(int times) {
        for (int i = 0; i < times; i++) {
            cout << "#LED " << pin << " ON" << endl;
            cout << "#LED " << pin << " OFF" << endl;
        }
    }
private:
    int pin;
};
`),
      tests: [
        { call: "    Blinker b(13);\n    b.blink(2);" },
        { call: "    Blinker b(4);\n    b.blink(1);" },
        { call: "    Blinker a(2), b(3);\n    a.blink(1);\n    b.blink(3);", hidden: true },
      ],
      explanation: "Store the pin in the constructor; blink loops times times, printing ON then OFF each round.",
    },
    {
      kind: "write",
      prompt: "Write a class Switch that counts how many times it was pressed. Its constructor takes a pin and prints switch on pin <pin>. void press() adds one press. When it is destroyed it prints pin <pin> pressed <n> times.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Switch {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Switch {
public:
    Switch(int p) : pin(p), presses(0) { cout << "switch on pin " << pin << endl; }
    ~Switch() { cout << "pin " << pin << " pressed " << presses << " times" << endl; }
    void press() { presses++; }
private:
    int pin;
    int presses;
};
`),
      tests: [
        { call: "    Switch s(7);\n    s.press();\n    s.press();" },
        { call: "    Switch s(5);" },
        { call: "    Switch a(1), b(2);\n    a.press();\n    b.press();\n    b.press();", hidden: true },
      ],
      points: 4,
      explanation: "The constructor initializes the count to 0 and prints; press adds one; the destructor reports. With two switches, b reports first.",
    },
    {
      kind: "choice",
      prompt: "The Led destructor switches the LED off if it is lit. When does that run for an Led declared inside a loop body?",
      options: ["At the end of every pass through the loop body", "Only when main ends", "Never: destructors only run for objects made with new", "Only if off() was never called"],
      answer: 0,
      explanation: "An object declared in the loop body is created and destroyed on every pass, so its destructor runs at the end of each one.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Led {
public:
    Led(int p) : pin(p) { }
    ~Led() { cout << "off " << pin << endl; }
private:
    int pin;
};

int main() {
    for (int i = 1; i <= 2; i++) {
        Led temp(i);
        cout << "use " << i << endl;
    }
    return 0;
}`),
      options: ["use 1\noff 1\nuse 2\noff 2", "use 1\nuse 2\noff 2\noff 1", "use 1\nuse 2\noff 1\noff 2", "off 1\nuse 1\noff 2\nuse 2"],
      explanation: "temp is created and destroyed on each pass, so its destructor runs right after each use.",
    },
  ],
};

export const CPP_BAB1: CppChapter = {
  chapterTitle: "Chapter 1: Classes and Objects",
  slides: {
    title: "1.0 Lecture slides: Introduction to Classes",
    file: "1_Intro to Classes.pdf",
    outline: [
      "The lecture deck for this chapter, as presented in class. The lessons after it go through the same material one idea at a time, with animations you can step through and code you can run.",
      "",
      "**In this deck**",
      "",
      "- Procedural versus object-oriented programming",
      "- Defining a class: members, access specifiers, member functions",
      "- Declaring objects and accessing their members",
      "- Constructors (default, with parameters, default arguments, overloaded, `explicit`) and destructors",
      "- Member initializer lists",
      "- Case study: the `Time` class, and an array of class objects",
    ].join("\n"),
  },
  lessons: [lesson1, lesson2, lesson3, lesson4],
};

export const CPP_TEST_BAB1: CppChapterTest = {
  title: "Unit Test — Chapter 1: Classes and Objects",
  timeLimitMinutes: 45,
  maxAttempts: 2,
  questions: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Gauge {
public:
    void add(int v) { if (v > 0) total += v; }
    int get() { return total; }
private:
    int total = 0;
};

int main() {
    Gauge g, h;
    g.add(4); g.add(-2); h.add(3); g.add(1);
    cout << g.get() << " " << h.get() << endl;
    return 0;
}`),
      options: ["5 3", "3 3", "8 0", "6 3"],
      explanation: "g ignores -2, so it holds 4 + 1 = 5. h holds 3.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class A {
public:
    A(char c) : ch(c) { cout << ch; }
    ~A() { cout << (char)(ch - 32); }
private:
    char ch;
};

int main() {
    A x('a');
    {
        A y('b');
    }
    A z('c');
    cout << " ";
    return 0;
}`),
      options: ["abBc CA", "abcCBA ", "abBc AC", "aBbc CA"],
      explanation: "a prints, b prints and is destroyed at once (B), c prints, then a space. At the end z is destroyed (C), then x (A).",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Pump {
public:
    Pump(int r) : rate(r) { }
    int getRate() { return rate; }
private:
    int rate;
};
int main() {
    Pump p(3);
    Pump q;
    cout << p.getRate() << endl;
}`),
      options: [5, 11, 12, 13],
      explanation: "Line 12 asks for a Pump with no arguments, but the only constructor needs a rate.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Acc {
public:
    Acc(int start = 10) : v(start) { }
    void twice() { v *= 2; }
    int get() const { return v; }
private:
    int v;
};

int main() {
    Acc a, b(3);
    a.twice();
    b.twice(); b.twice();
    cout << a.get() - b.get() << endl;
    return 0;
}`),
      explanation: "a starts at 10 (the default) and doubles to 20. b starts at 3 and doubles twice to 12. 20 - 12 = 8.",
    },
    {
      kind: "mistake",
      prompt: "This program should print 3 (three valid readings), but one line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Log {
public:
    void add(int v) { if (v > 0 && v < 100) count++; }
    int get() { return count; }
private:
    int count = 0;
};
int main() {
    Log g; g.add(10); g.add(50); g.add(-4); g.add(100); cout << g.get() << endl;
}`),
      wrongLine: 5,
      fixed: "    void add(int v) { if (v >= 0 && v <= 100) count++; }",
      explanation: "Readings from 0 to 100 inclusive are valid, but the test uses > and <, so 100 is rejected and only 2 are counted. Use >= and <=.",
    },
    {
      kind: "choice",
      prompt: "Which statement about destructors is true?",
      options: [
        "A destructor takes no parameters and can't be overloaded",
        "A destructor must be called by hand",
        "A class can have several destructors with different parameters",
        "A destructor returns bool to say if it worked",
      ],
      answer: 0,
      explanation: "Each class has exactly one destructor, ~Name(), with no parameters and no return type, and it runs automatically.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Item {
public:
    Item() { cout << "d"; }
    Item(int) { cout << "i"; }
};

int main() {
    Item a[3] = { Item(1) };
    Item b(2);
    cout << endl;
    return 0;
}`),
      options: ["iddi", "iiii", "iii", "di"],
      explanation: "a[0] uses Item(int) (i), a[1] and a[2] the default constructor (d d), then b uses Item(int) (i).",
    },
    {
      kind: "blanks",
      prompt: "Complete the class so the program prints 12:30.",
      code: cpp(`
${TOP}

class Time {
public:
    Time(int h, int m) [___] hour(h), minute(m) { }
    void print() [___] { cout << hour << ":" << minute << endl; }
private:
    int hour, minute;
};

int main() {
    const Time lunch(12, 30);
    lunch.print();
    return 0;
}`),
      answers: [[":"], ["const"]],
      explanation: "The initializer list starts with a colon. lunch is a const object, so print must be a const member function to be called on it.",
    },
    {
      kind: "multi",
      prompt: "A class Led has only Led(int pin = 13). Which declarations compile? Choose all that apply.",
      options: ["Led a;", "Led b(2);", "Led c[3];", "Led d(2, 3);"],
      answer: [0, 1, 2],
      explanation: "The default argument means Led() works, so a and the array compile, and so does Led(2). There is no constructor taking two arguments.",
    },
    {
      kind: "write",
      prompt: "Write a class Battery with a constructor Battery(int percent) (values above 100 become 100, below 0 become 0), void use(int amount) (never goes below 0), int level() const, and bool low() const (true below 20).",
      starter: cpp(`
#include <iostream>
using namespace std;

class Battery {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Battery {
public:
    Battery(int percent) {
        if (percent > 100) percent = 100;
        if (percent < 0) percent = 0;
        p = percent;
    }
    void use(int amount) {
        p -= amount;
        if (p < 0) p = 0;
    }
    int level() const { return p; }
    bool low() const { return p < 20; }
private:
    int p;
};
`),
      tests: [
        { call: "    Battery b(80);\n    b.use(30);\n    cout << b.level() << \" \" << b.low() << endl;" },
        { call: "    Battery b(150);\n    cout << b.level() << endl;" },
        { call: "    Battery b(25);\n    b.use(10);\n    cout << b.level() << \" \" << b.low() << endl;", hidden: true },
        { call: "    Battery b(-5);\n    b.use(3);\n    cout << b.level() << \" \" << b.low() << endl;", hidden: true },
      ],
      points: 5,
      explanation: "Clamp the value in the constructor and in use, and compare with 20 in low.",
    },
    {
      kind: "write",
      prompt: "Write a class Stopwatch with void start(int t), void stop(int t) and int elapsed() const (stop time minus start time, or 0 before stop is called). A stop before any start is ignored.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Stopwatch {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Stopwatch {
public:
    void start(int t) { begin = t; started = true; stopped = false; }
    void stop(int t) {
        if (!started) return;
        end = t;
        stopped = true;
    }
    int elapsed() const { return stopped ? end - begin : 0; }
private:
    int begin = 0, end = 0;
    bool started = false, stopped = false;
};
`),
      tests: [
        { call: "    Stopwatch w;\n    w.start(5);\n    w.stop(12);\n    cout << w.elapsed() << endl;" },
        { call: "    Stopwatch w;\n    w.start(5);\n    cout << w.elapsed() << endl;" },
        { call: "    Stopwatch w;\n    w.stop(9);\n    cout << w.elapsed() << endl;", hidden: true },
        { call: "    Stopwatch w;\n    w.start(1);\n    w.stop(4);\n    w.start(10);\n    w.stop(30);\n    cout << w.elapsed() << endl;", hidden: true },
      ],
      points: 5,
      explanation: "Keep the times and two flags private; elapsed only reports once a stop followed a start.",
    },
  ],
};
