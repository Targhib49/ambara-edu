/**
 * Chapter 5: Inheritance — follows lecture deck 5. Virtual functions wait for
 * Chapters 6–7. MCU Lab: a family of device drivers built on a Device base.
 */
import { cpp, md } from "./cpp-build";
import { COMPILE, type CppChapter, type CppChapterTest } from "./cpp-quiz";
import { LEDS, TOP, sv, type Paired } from "./cpp-common";

// ---------------------------------------------------------------------------
// 5.1 Base and derived classes

const lesson1: Paired = {
  lesson: {
    title: "5.1 Base and derived classes",
    blocks: [
      md(
        "## is-a",
        "",
        "Composition (Chapter 3) builds a class that **has** other objects. **Inheritance** builds a class that **is** a more specific kind of another: a `Car` is a `Vehicle`, a `Servo` is a `Motor`.",
        "",
        "```cpp",
        "class Vehicle {                 // base class",
        "public:",
        "    void start();",
        "    int getSpeed() const;",
        "};",
        "",
        "class Car : public Vehicle {    // derived class: a Car is a Vehicle",
        "public:",
        "    void openBoot();             // what a Car adds",
        "};",
        "```",
        "",
        "A `Car` object **contains a whole `Vehicle`** and gets every member of `Vehicle` without writing it again. It can add members of its own, and it can **redefine** a base member function with the same name to do something different.",
        "",
        "| Ask | Relationship | Use |",
        "|---|---|---|",
        "| Is a `Car` a `Vehicle`? Yes. | *is-a* | inheritance |",
        "| Does a `Car` have an `Engine`? Yes. | *has-a* | composition |",
        "",
        "> **On a microcontroller.** Every driver for a pin-connected part (LED, buzzer, relay) needs a pin number and a way to set it high or low. Write that once in a `Device` base class; each driver inherits it."
      ),
      {
        kind: "example",
        lead: "`Car` inherits `start()` and `getSpeed()` from `Vehicle`, adds `openBoot()`, and **redefines** `describe()`. Inside its own `describe()` it can still call the base version as `Vehicle::describe()`.",
        code: cpp(`
#include <iostream>
using namespace std;

class Vehicle {
public:
    void start() { speed = 10; }
    int getSpeed() const { return speed; }
    void describe() const { cout << "a vehicle at " << speed << " km/h" << endl; }
protected:
    int speed = 0;
};

class Car : public Vehicle {
public:
    void openBoot() { cout << "boot open" << endl; }
    void describe() const {
        cout << "a car, ";
        Vehicle::describe();
    }
};

int main() {
    Car myvi;
    myvi.start();             // inherited
    myvi.openBoot();          // Car's own
    myvi.describe();          // Car's version
    cout << myvi.getSpeed() << endl;
    return 0;
}`),
      },
      md(
        "## protected",
        "",
        "A derived class **can't** use its base class's `private` members: private means private to that class alone. **`protected`** sits in between:",
        "",
        "| Member is… | the class itself | derived classes | everyone else |",
        "|---|---|---|---|",
        "| `public` | ✓ | ✓ | ✓ |",
        "| `protected` | ✓ | ✓ | ✗ |",
        "| `private` | ✓ | ✗ | ✗ |",
        "",
        "Above, `Vehicle::speed` is `protected`, so `Car`'s functions could change it directly, but `main` can't. Deck 5 warns that protected data ties derived classes to the base's details; protected **functions** (helpers for derived classes) are usually the better choice."
      ),
      {
        kind: "mistake",
        title: "Mistake: using the base's private data",
        code: cpp(`
#include <iostream>
using namespace std;

class Sensor {
public:
    int read() const { return raw; }
private:
    int raw = 512;
};

class LightSensor : public Sensor {
public:
    int percent() const { return raw * 100 / 1023; }
};

int main() {
    LightSensor ls;
    cout << ls.percent() << "%" << endl;
    return 0;
}`),
        explain: "raw is private to Sensor, so even a derived class can't use it. Either go through the public read(), or make raw protected. Going through read() keeps LightSensor independent of how Sensor stores its value.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Sensor {
public:
    int read() const { return raw; }
private:
    int raw = 512;
};

class LightSensor : public Sensor {
public:
    int percent() const { return read() * 100 / 1023; }
};

int main() {
    LightSensor ls;
    cout << ls.percent() << "%" << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: a savings account",
        task: "Make `Savings` inherit publicly from `Account`. Add `void addInterest(int percent)` that adds that percentage of the balance, using `deposit()` and `balance()` from the base class.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Account {
public:
    void deposit(int x) { if (x > 0) money += x; }
    int balance() const { return money; }
private:
    int money = 0;
};

class Savings {
    // inherit, and add addInterest
};

int main() {
    Savings s;
    // s.deposit(2000);
    // s.addInterest(5);
    // cout << s.balance() << endl;
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Account {
public:
    void deposit(int x) { if (x > 0) money += x; }
    int balance() const { return money; }
private:
    int money = 0;
};

class Savings : public Account {
public:
    void addInterest(int percent) { deposit(balance() * percent / 100); }
};

int main() {
    Savings s;
    s.deposit(2000);
    s.addInterest(5);
    cout << s.balance() << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- `class Derived : public Base` means *a Derived is a Base*: it gets all of Base's members.",
        "- A derived class can **add** members and **redefine** base functions; call the base version as `Base::f()`.",
        "- Derived classes can use `public` and `protected` base members, never `private` ones.",
        "- *is-a* → inheritance; *has-a* → composition."
      ),
    ],
  },
  warmup: [
    {
      kind: "choice",
      prompt: "Which pair is best modelled with inheritance?",
      options: ["A Servo is a Motor", "A Robot has a Motor", "A Garage has a Car", "A Phone has a Screen"],
      answer: 0,
      hints: ["Inheritance is is-a; composition is has-a."],
      explanation: "A Servo is a (more specific) Motor. The others are has-a relationships.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Animal {
public:
    void speak() const { cout << "..." << endl; }
    void breathe() const { cout << "breathing" << endl; }
};

class Cat : public Animal {
public:
    void speak() const { cout << "meow" << endl; }
};

int main() {
    Cat c;
    c.speak();
    c.breathe();
    return 0;
}`),
      options: ["meow\nbreathing", "...\nbreathing", "meow\n...\nbreathing", COMPILE],
      hints: ["Cat redefines speak but not breathe."],
      explanation: "Cat's own speak runs; breathe is inherited from Animal.",
    },
    {
      kind: "blanks",
      prompt: "Make Servo a public derived class of Motor.",
      code: cpp(`
${TOP}

class Motor {
public:
    void run() { cout << "running" << endl; }
};

class Servo [___] [___] Motor {
public:
    void turn(int deg) { cout << "turn " << deg << endl; }
};

int main() {
    Servo s;
    s.run();
    s.turn(90);
    return 0;
}`),
      answers: [[":"], ["public"]],
      hints: ["The base class follows a colon and an access word."],
      explanation: "class Servo : public Motor { … };",
    },
    {
      kind: "choice",
      prompt: "A base class member is protected. Who can use it?",
      options: [
        "The base class and classes derived from it",
        "Only the base class",
        "Everyone",
        "Only main",
      ],
      answer: 0,
      hints: ["protected sits between public and private."],
      explanation: "protected members are open to derived classes but closed to other code.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Base {
public:
    void hello() const { cout << "base "; }
    void both() const { hello(); cout << "done" << endl; }
};

class Derived : public Base {
public:
    void hello() const { cout << "derived "; Base::hello(); }
};

int main() {
    Derived d;
    d.hello();
    cout << endl;
    d.both();
    return 0;
}`),
      options: ["derived base \nbase done", "derived base \nderived base done", "derived \nbase done", "base \nbase done"],
      explanation: "d.hello() runs Derived's version, which also calls Base::hello. both() is Base's function: the hello() it calls is Base's (redefining isn't virtual; that's Chapter 6).",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Shape {
public:
    int area() const { return w * h; }
protected:
    int w = 2;
private:
    int h = 3;
};
class Square : public Shape {
public:
    void grow() { w++; h++; }
};
int main() { Square s; s.grow(); cout << s.area(); }`),
      options: [5, 13, 15, 9],
      explanation: "w is protected, so Square may change it, but h is private to Shape. Line 13 can't use h.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Counter {
public:
    void add() { n++; }
    int get() const { return n; }
protected:
    int n = 0;
};

class StepCounter : public Counter {
public:
    void addMany(int k) { for (int i = 0; i < k; i++) add(); n += 100; }
};

int main() {
    StepCounter s;
    s.add();
    s.addMany(3);
    cout << s.get() << endl;
    return 0;
}`),
      explanation: "add once (1), then three more (4), then n += 100 is allowed because n is protected: 104.",
    },
    {
      kind: "multi",
      prompt: "Which are true for class Car : public Vehicle? Choose all that apply.",
      options: [
        "A Car object contains a Vehicle part",
        "Car can use Vehicle's public and protected members",
        "Car can use Vehicle's private members",
        "Every Vehicle is a Car",
      ],
      answer: [0, 1],
      explanation: "A Car is a Vehicle (not the other way round), contains a Vehicle part, and can't use its private members.",
    },
    {
      kind: "mistake",
      prompt: "The program should print 150. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Account {
public:
    void deposit(int x) { money += x; } int balance() const { return money; }
private: int money = 0; };
class Bonus : public Account {
public:
    void depositWithBonus(int x) { deposit(x); deposit(x); }
};
int main() { Bonus b; b.depositWithBonus(100); cout << b.balance() << endl; }`),
      wrongLine: 9,
      fixed: "void depositWithBonus(int x) { deposit(x); deposit(x / 2); }",
      explanation: "The bonus should be half the deposit, but the second call deposits the full amount again (200).",
    },
    {
      kind: "write",
      prompt: "The class Light (on(), off(), bool isOn() const) is given. Write a class Dimmable that publicly inherits from Light and adds int level() const and void setLevel(int p) (0–100, clamped). Setting a level above 0 switches the light on; setting 0 switches it off. A new Dimmable is at level 0.",
      starter: cpp(`
#include <iostream>
using namespace std;

class Light {
public:
    void on() { lit = true; }
    void off() { lit = false; }
    bool isOn() const { return lit; }
private:
    bool lit = false;
};

class Dimmable {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Light {
public:
    void on() { lit = true; }
    void off() { lit = false; }
    bool isOn() const { return lit; }
private:
    bool lit = false;
};

class Dimmable : public Light {
public:
    int level() const { return pct; }
    void setLevel(int p) {
        pct = p < 0 ? 0 : (p > 100 ? 100 : p);
        if (pct > 0) on(); else off();
    }
private:
    int pct = 0;
};
`),
      tests: [
        { call: "    Dimmable d;\n    d.setLevel(40);\n    cout << d.level() << \" \" << d.isOn() << endl;" },
        { call: "    Dimmable d;\n    d.setLevel(150);\n    d.setLevel(0);\n    cout << d.level() << \" \" << d.isOn() << endl;" },
        { call: "    Dimmable d;\n    d.on();\n    cout << d.isOn() << d.level();\n    d.setLevel(-5);\n    cout << d.isOn() << d.level() << endl;", hidden: true },
      ],
      points: 4,
      explanation: "Dimmable : public Light adds a level and uses the inherited on() and off().",
    },
  ],
};

// ---------------------------------------------------------------------------
// 5.2 Constructors, destructors and kinds of inheritance

const CTOR_TRACE = cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    Device(int p) : pin(p) { cout << "Device " << pin << endl; }
    ~Device() { cout << "~Device" << endl; }
protected:
    int pin;
};

class Buzzer : public Device {
public:
    Buzzer(int p, int hz) : Device(p), freq(hz) { cout << "Buzzer " << freq << endl; }
    ~Buzzer() { cout << "~Buzzer" << endl; }
private:
    int freq;
};

int main() {
    Buzzer b(8, 440);
    cout << "beep" << endl;
    return 0;
}`);

const c1 = "Device 8\n";
const c2 = c1 + "Buzzer 440\n";
const c3 = c2 + "beep\n";
const c4 = c3 + "~Buzzer\n";
const c5 = c4 + "~Device\n";

const lesson2: Paired = {
  lesson: {
    title: "5.2 Constructors, destructors and kinds of inheritance",
    blocks: [
      md(
        "## The base part is built first",
        "",
        "A derived object contains a base object, and the derived constructor may use it, so the **base part is constructed first**. Pass the base constructor its arguments at the start of the derived class's **member initializer list**:",
        "",
        "```cpp",
        "Buzzer(int p, int hz) : Device(p), freq(hz) { … }",
        "```",
        "",
        "If you don't mention the base, C++ calls its **default** constructor, and if there is none, it doesn't compile. Destruction runs the other way: the derived destructor first, then the base one.",
        "",
        "Constructors are **not inherited**: every class writes its own."
      ),
      {
        kind: "trace",
        title: "Base first on the way in, last on the way out",
        code: CTOR_TRACE,
        steps: [
          { line: 21, also: 14, note: "Making b calls Buzzer's constructor, whose initializer list starts with Device(p).", stack: [sv("b.Device part", "Device", "pin = 8", "new")], output: c1 },
          { line: 21, also: 14, note: "With the base part built, freq is set and Buzzer's body runs.", stack: [sv("b.Device part", "Device", "pin = 8"), sv("b", "Buzzer", "freq = 440", "new")], output: c2 },
          { line: 22, note: "b is used.", stack: [sv("b.Device part", "Device", "pin = 8"), sv("b", "Buzzer", "freq = 440")], output: c3 },
          { line: 24, also: 15, note: "main ends. The derived destructor runs first…", stack: [sv("b.Device part", "Device", "pin = 8"), sv("b", "Buzzer", "destroyed", "gone")], output: c4 },
          { line: 24, also: 7, note: "…then the base part's destructor.", stack: [sv("b.Device part", "Device", "destroyed", "gone"), sv("b", "Buzzer", "destroyed", "gone")], output: c5 },
        ],
      },
      {
        kind: "mistake",
        title: "Mistake: not building the base",
        code: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    Device(int p) : pin(p) { }
    int getPin() const { return pin; }
private:
    int pin;
};

class Relay : public Device {
public:
    Relay(int p) { }
};

int main() {
    Relay r(7);
    cout << r.getPin() << endl;
    return 0;
}`),
        explain: "Relay's constructor doesn't say how to build its Device part, so C++ looks for Device(), which doesn't exist. Pass the pin on in the initializer list.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    Device(int p) : pin(p) { }
    int getPin() const { return pin; }
private:
    int pin;
};

class Relay : public Device {
public:
    Relay(int p) : Device(p) { }
};

int main() {
    Relay r(7);
    cout << r.getPin() << endl;
    return 0;
}`),
      },
      md(
        "## public, protected and private inheritance",
        "",
        "The word after the colon sets the **most open** access an inherited member can have in the derived class:",
        "",
        "| Base member | `: public Base` | `: protected Base` | `: private Base` |",
        "|---|---|---|---|",
        "| `public` | stays public | becomes protected | becomes private |",
        "| `protected` | stays protected | stays protected | becomes private |",
        "| `private` | not accessible | not accessible | not accessible |",
        "",
        "Only **public** inheritance means *is-a*: the outside world can still use a `Car` as a `Vehicle`. With private inheritance, `Vehicle`'s functions are available inside `Car` but hidden from its users: it is a way to *implement* a class with another, closer to has-a. In this course, and nearly always, use `public`."
      ),
      {
        kind: "example",
        lead: "With `private` inheritance, `Stack` uses `List`'s functions inside, but its users only see `push` and `pop`: they can't call `addFront` or `size` on a `Stack`.",
        code: cpp(`
#include <iostream>
using namespace std;

class List {
public:
    void addFront(int v) { data[count++] = v; }
    int removeFront() { return data[--count]; }
    int size() const { return count; }
private:
    int data[10];
    int count = 0;
};

class Stack : private List {
public:
    void push(int v) { addFront(v); }
    int pop() { return removeFront(); }
    bool empty() const { return size() == 0; }
};

int main() {
    Stack s;
    s.push(1); s.push(2); s.push(3);
    while (!s.empty()) cout << s.pop() << " ";
    cout << endl;
    // s.addFront(4);   would not compile: addFront is private in Stack
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: pass the arguments up",
        task: "`Servo` is a `Motor`. Write `Servo`'s constructor so it builds the `Motor` part with the pin and stores the angle (clamped to 0–180). `describe()` is already written.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Motor {
public:
    Motor(int p) : pin(p) { cout << "motor on pin " << pin << endl; }
    int getPin() const { return pin; }
private:
    int pin;
};

class Servo : public Motor {
public:
    Servo(int p, int a) : Motor(0), angle(0) { }
    void describe() const { cout << "servo on pin " << getPin() << " at " << angle << endl; }
private:
    int angle;
};

int main() {
    Servo arm(9, 200);
    arm.describe();
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Motor {
public:
    Motor(int p) : pin(p) { cout << "motor on pin " << pin << endl; }
    int getPin() const { return pin; }
private:
    int pin;
};

class Servo : public Motor {
public:
    Servo(int p, int a) : Motor(p), angle(a < 0 ? 0 : (a > 180 ? 180 : a)) { }
    void describe() const { cout << "servo on pin " << getPin() << " at " << angle << endl; }
private:
    int angle;
};

int main() {
    Servo arm(9, 200);
    arm.describe();
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- The **base part is constructed first**; give it arguments in the derived initializer list: `Derived(…) : Base(…), member(…) { }`.",
        "- Destructors run in reverse: derived, then base. Constructors are not inherited.",
        "- `public` inheritance keeps access as it is and means *is-a*; `protected` and `private` inheritance narrow it."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class A {
public:
    A() { cout << "A"; }
    ~A() { cout << "a"; }
};

class B : public A {
public:
    B() { cout << "B"; }
    ~B() { cout << "b"; }
};

int main() {
    { B x; }
    cout << endl;
    return 0;
}`),
      options: ["ABba", "BAab", "ABab", "BAba"],
      hints: ["The base part is built first.", "Destruction is the reverse."],
      explanation: "A then B on construction; b then a on destruction.",
    },
    {
      kind: "blanks",
      prompt: "Build the base part with the pin.",
      code: cpp(`
${TOP}

class Device {
public:
    Device(int p) : pin(p) { }
    int getPin() const { return pin; }
private:
    int pin;
};

class Fan : public Device {
public:
    Fan(int p, int s) : [___]([___]), speed(s) { }
    void print() const { cout << getPin() << ":" << speed << endl; }
private:
    int speed;
};

int main() {
    Fan f(5, 2);
    f.print();
    return 0;
}`),
      answers: [["Device"], ["p"]],
      hints: ["Name the base class in the initializer list."],
      explanation: "Fan(int p, int s) : Device(p), speed(s) { }",
    },
    {
      kind: "choice",
      prompt: "class Stack : private List. Can main call a public List function on a Stack object?",
      options: [
        "No: with private inheritance, List's public members become private in Stack",
        "Yes: public members stay public",
        "Only if Stack is const",
        "Only through a pointer",
      ],
      answer: 0,
      hints: ["Look at the private-inheritance column of the table."],
      explanation: "Private inheritance makes every inherited member private in the derived class.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Base {
public:
    Base(int x) : v(x) { }
private:
    int v;
};
class Child : public Base {
public:
    Child() { }
};
int main() { Child c; }`),
      options: [5, 9, 11, 13],
      hints: ["How is Child's Base part built?"],
      explanation: "Child() (line 11) doesn't pass anything to Base, and Base has no default constructor.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class P {
public:
    P(int n) { cout << "P" << n; }
    ~P() { cout << "p"; }
};

class M {
public:
    M() { cout << "M"; }
    ~M() { cout << "m"; }
};

class C : public P {
public:
    C() : P(7) { cout << "C"; }
    ~C() { cout << "c"; }
private:
    M part;
};

int main() {
    { C x; }
    cout << endl;
    return 0;
}`),
      options: ["P7MCcmp", "MP7Ccpm", "P7CMcmp", "P7MCpmc"],
      explanation: "Base first (P7), then members (M), then C's body. Destruction reverses it: c, m, p.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class List {
public:
    void add(int v) { last = v; }
    int size() const { return 1; }
private:
    int last = 0;
};
class Queue : private List {
public:
    void push(int v) { add(v); }
};
int main() { Queue q; q.push(3); cout << q.size(); }`),
      options: [5, 10, 12, 14],
      explanation: "With private inheritance, size() is private in Queue, so main can't call it (line 14).",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Base {
public:
    Base(int v) : value(v * 2) { }
protected:
    int value;
};

class Derived : public Base {
public:
    Derived(int v) : Base(v + 1), extra(value + 3) { }
    int get() const { return value + extra; }
private:
    int extra;
};

int main() {
    Derived d(4);
    cout << d.get() << endl;
    return 0;
}`),
      explanation: "Base(5) sets value to 10 first. extra is then 10 + 3 = 13. get gives 23.",
    },
    {
      kind: "choice",
      prompt: "Base has public member f(). Under class D : protected Base, what is f() in D?",
      options: ["protected", "public", "private", "not accessible"],
      answer: 0,
      explanation: "Protected inheritance turns public base members into protected ones.",
    },
    {
      kind: "mistake",
      prompt: "The program should print 12. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Box {
public:
    Box(int s) : side(s) { } int perimeter() const { return 4 * side; }
private: int side; };
class Cube : public Box {
public:
    Cube(int s) : Box(1) { }
};
int main() { Cube c(3); cout << c.perimeter() << endl; }`),
      wrongLine: 9,
      fixed: "Cube(int s) : Box(s) { }",
      explanation: "The base part is built with side 1 instead of the given side. Pass s on to Box.",
    },
    {
      kind: "write",
      prompt: "The class Person (Person(string n), string name() const) is given. Write a class Student that publicly inherits from Person, with a constructor Student(string n, string id) and string id() const. Its constructor prints new student <name> (<id>) and its destructor prints bye <name>.",
      starter: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Person {
public:
    Person(string n) : nm(n) { }
    string name() const { return nm; }
private:
    string nm;
};

class Student {
    // write the class here
};
`),
      solution: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Person {
public:
    Person(string n) : nm(n) { }
    string name() const { return nm; }
private:
    string nm;
};

class Student : public Person {
public:
    Student(string n, string id) : Person(n), sid(id) { cout << "new student " << name() << " (" << sid << ")" << endl; }
    ~Student() { cout << "bye " << name() << endl; }
    string id() const { return sid; }
private:
    string sid;
};
`),
      tests: [
        { call: "    Student s(\"Mei\", \"U2401\");\n    cout << s.id() << endl;" },
        { call: "    Student a(\"Ali\", \"A1\");\n    Student b(\"Bo\", \"B2\");", hidden: true },
      ],
      points: 4,
      explanation: "Pass the name up to Person in the initializer list, keep the id in Student, and use the inherited name() in both messages.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 5.3 Multilevel and multiple inheritance

const DIAMOND_TRACE = cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    Device() { cout << "Device" << endl; }
    int id = 0;
};

class Input : virtual public Device {
public:
    Input() { cout << "Input" << endl; }
};

class Output : virtual public Device {
public:
    Output() { cout << "Output" << endl; }
};

class Port : public Input, public Output {
public:
    Port() { cout << "Port" << endl; }
};

int main() {
    Port p;
    p.id = 7;
    cout << "id " << p.id << endl;
    return 0;
}`);

const lesson3: Paired = {
  lesson: {
    title: "5.3 Multilevel and multiple inheritance",
    blocks: [
      md(
        "## Multilevel: a chain",
        "",
        "A derived class can itself be a base: `Device` → `Led` → `RgbLed`. An `RgbLed` is an `Led`, which is a `Device`, and it inherits from both. Constructors run from the top of the chain down; destructors from the bottom up."
      ),
      md(
        "## Multiple: two bases at once",
        "",
        "A class can inherit from **more than one** base: `class Port : public Input, public Output`. A `Port` is both. Its base parts are built in the order they are **listed after the colon**.",
        "",
        "If both bases have a member with the same name, using it is **ambiguous**; say which one with `Input::reset()`."
      ),
      {
        kind: "example",
        lead: "A `SmartPlug` is both a `Switch` and a `Meter`. Both have `name()`, so the plug must say which one it means.",
        code: cpp(`
#include <iostream>
using namespace std;

class Switch {
public:
    Switch() { cout << "Switch ready" << endl; }
    void toggle() { on = !on; }
    bool isOn() const { return on; }
    const char* name() const { return "switch"; }
private:
    bool on = false;
};

class Meter {
public:
    Meter() { cout << "Meter ready" << endl; }
    void add(int watts) { total += watts; }
    int watts() const { return total; }
    const char* name() const { return "meter"; }
private:
    int total = 0;
};

class SmartPlug : public Switch, public Meter {
public:
    void report() const {
        cout << Switch::name() << " " << isOn() << ", " << Meter::name() << " " << watts() << " W" << endl;
    }
};

int main() {
    SmartPlug plug;
    plug.toggle();
    plug.add(60);
    plug.report();
    return 0;
}`),
      },
      md(
        "## The diamond",
        "",
        "If `Input` and `Output` both inherit from `Device`, and `Port` inherits from both, a `Port` would contain **two** `Device` parts, one through each path. Then `p.id` is ambiguous (which `Device`'s id?), and the `Device` constructor runs twice. This shape is the **diamond problem**.",
        "",
        "The fix is **virtual inheritance**: `class Input : virtual public Device`. Every path that inherits `Device` virtually shares **one** `Device` part. Step through: `Device` is built once, first, and `p.id` is no longer ambiguous."
      ),
      {
        kind: "trace",
        title: "Virtual inheritance: one Device part",
        code: DIAMOND_TRACE,
        steps: [
          { line: 25, also: 6, note: "Making a Port builds the single shared Device part first (virtual bases come before everything else).", stack: [sv("p.Device part", "Device", "id = 0", "new")], output: "Device\n" },
          { line: 25, also: 12, note: "Then the bases in the order they are listed: Input…", stack: [sv("p.Device part", "Device", "id = 0"), sv("p.Input part", "Input", "shares Device", "new")], output: "Device\nInput\n" },
          { line: 25, also: 17, note: "…then Output, which shares the same Device part instead of making another.", stack: [sv("p.Device part", "Device", "id = 0"), sv("p.Input part", "Input", "shares Device"), sv("p.Output part", "Output", "shares Device", "new")], output: "Device\nInput\nOutput\n" },
          { line: 25, also: 22, note: "Last, Port's own constructor body.", stack: [sv("p.Device part", "Device", "id = 0"), sv("p.Input part", "Input", "shares Device"), sv("p.Output part", "Output", "shares Device"), sv("p", "Port", "", "new")], output: "Device\nInput\nOutput\nPort\n" },
          { line: 26, note: "There is only one id, so p.id is not ambiguous.", stack: [sv("p.Device part", "Device", "id = 7", "changed"), sv("p.Input part", "Input", "shares Device"), sv("p.Output part", "Output", "shares Device"), sv("p", "Port", "")], output: "Device\nInput\nOutput\nPort\n" },
          { line: 27, note: "Reading p.id reads the one shared Device part.", stack: [sv("p.Device part", "Device", "id = 7"), sv("p.Input part", "Input", "shares Device"), sv("p.Output part", "Output", "shares Device"), sv("p", "Port", "")], output: "Device\nInput\nOutput\nPort\nid 7\n" },
        ],
      },
      {
        kind: "mistake",
        title: "Mistake: a diamond without virtual",
        code: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    int id = 0;
};

class Input : public Device { };
class Output : public Device { };
class Port : public Input, public Output { };

int main() {
    Port p;
    p.id = 7;
    cout << p.id << endl;
    return 0;
}`),
        explain: "Without virtual, a Port has two Device parts, one through Input and one through Output, so p.id could mean either. Inherit Device virtually so there is only one.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    int id = 0;
};

class Input : virtual public Device { };
class Output : virtual public Device { };
class Port : public Input, public Output { };

int main() {
    Port p;
    p.id = 7;
    cout << p.id << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: an amphibious vehicle",
        task: "Make `Amphibian` inherit from both `Car` and `Boat`, and write `void report() const` that prints `land <wheels>, water <propellers>`. Then make `main` print the report for `Amphibian a;`.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Car {
public:
    int wheels() const { return 4; }
};

class Boat {
public:
    int propellers() const { return 1; }
};

class Amphibian {
};

int main() {
    Amphibian a;
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Car {
public:
    int wheels() const { return 4; }
};

class Boat {
public:
    int propellers() const { return 1; }
};

class Amphibian : public Car, public Boat {
public:
    void report() const { cout << "land " << wheels() << ", water " << propellers() << endl; }
};

int main() {
    Amphibian a;
    a.report();
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- **Multilevel**: a chain of bases; constructors run top-down, destructors bottom-up.",
        "- **Multiple**: `class C : public A, public B`; bases are built in the listed order. Resolve name clashes with `A::name()`.",
        "- **Diamond**: two bases share a base, giving two copies. `virtual public` inheritance gives one shared copy, built first."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class A { public: A() { cout << "A"; } };
class B : public A { public: B() { cout << "B"; } };
class C : public B { public: C() { cout << "C"; } };

int main() {
    C x;
    cout << endl;
    return 0;
}`),
      options: ["ABC", "CBA", "C", "AC"],
      hints: ["Constructors run from the top of the chain down."],
      explanation: "C's base B is built first, and B's base A before that: A, B, C.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class X { public: X() { cout << "X"; } };
class Y { public: Y() { cout << "Y"; } };
class Z : public Y, public X { public: Z() { cout << "Z"; } };

int main() {
    Z z;
    cout << endl;
    return 0;
}`),
      options: ["YXZ", "XYZ", "ZYX", "ZXY"],
      hints: ["Bases are built in the order they are listed after the colon."],
      explanation: "Z lists Y first, then X, so Y, X, then Z's body.",
    },
    {
      kind: "choice",
      prompt: "In the diamond Device ← Input, Output ← Port, what does virtual inheritance change?",
      options: [
        "A Port has one shared Device part instead of two",
        "Port's functions become virtual",
        "Device can no longer be constructed",
        "Input and Output can't have members",
      ],
      answer: 0,
      hints: ["How many Device parts would a Port have without it?"],
      explanation: "With virtual inheritance both paths share one Device part.",
    },
    {
      kind: "blanks",
      prompt: "Fix the diamond so p.id has one meaning.",
      code: cpp(`
${TOP}

class Device { public: int id = 0; };
class Input : [___] public Device { };
class Output : [___] public Device { };
class Port : public Input, public Output { };

int main() {
    Port p;
    p.id = 3;
    cout << p.id << endl;
    return 0;
}`),
      answers: [["virtual"], ["virtual"]],
      hints: ["Both paths must inherit Device the same special way."],
      explanation: "Both Input and Output inherit Device virtually, so Port has a single Device.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class D { public: D() { cout << "D"; } };
class L : virtual public D { public: L() { cout << "L"; } };
class R : virtual public D { public: R() { cout << "R"; } };
class J : public L, public R { public: J() { cout << "J"; } };

int main() {
    J j;
    cout << endl;
    return 0;
}`),
      options: ["DLRJ", "DLDRJ", "LDRDJ", "LRDJ"],
      explanation: "The virtual base D is built once, first; then L, R and J.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class D { public: D() { cout << "D"; } };
class L : public D { public: L() { cout << "L"; } };
class R : public D { public: R() { cout << "R"; } };
class J : public L, public R { public: J() { cout << "J"; } };

int main() {
    J j;
    cout << endl;
    return 0;
}`),
      options: ["DLDRJ", "DLRJ", "LRDJ", "DDLRJ"],
      explanation: "Without virtual, L and R each build their own D: D L, then D R, then J.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Wifi { public: void reset() { } };
class Ble  { public: void reset() { } };
class Radio : public Wifi, public Ble { };
int main() {
    Radio r;
    r.Wifi::reset();
    r.reset();
    return 0;
}`),
      options: [5, 7, 8, 9],
      explanation: "Both bases have reset, so r.reset() on line 9 is ambiguous. Line 8 names which one and compiles.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Base {
public:
    Base(int v) : v(v) { }
    int get() const { return v; }
private:
    int v;
};

class Mid : public Base {
public:
    Mid(int v) : Base(v * 3) { }
};

class Top : public Mid {
public:
    Top(int v) : Mid(v + 2) { }
    int twice() const { return 2 * get(); }
};

int main() {
    Top t(1);
    cout << t.twice() << endl;
    return 0;
}`),
      explanation: "Top(1) passes 3 to Mid, which passes 9 to Base. twice gives 18.",
    },
    {
      kind: "multi",
      prompt: "Which statements are true? Choose all that apply.",
      options: [
        "With class C : public A, public B, A's constructor runs before B's",
        "A name found in two bases must be qualified, e.g. A::f()",
        "Virtual inheritance makes member functions virtual",
        "In a multilevel chain, the most derived class's destructor runs first",
      ],
      answer: [0, 1, 3],
      explanation: "Virtual inheritance is about sharing a base part; it has nothing to do with virtual functions (Chapter 6).",
    },
    {
      kind: "write",
      prompt: "Write classes Clock (int hour() const, a constructor Clock(int h)), Alarm (void set(int h), bool ringsAt(int h) const) and AlarmClock, which inherits from both. AlarmClock(int now, int alarm) sets both, and bool ringingNow() const says whether the alarm rings at the clock's current hour.",
      starter: cpp(`
#include <iostream>
using namespace std;

// write Clock, Alarm and AlarmClock here
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Clock {
public:
    Clock(int h) : h(h) { }
    int hour() const { return h; }
private:
    int h;
};

class Alarm {
public:
    void set(int h) { at = h; }
    bool ringsAt(int h) const { return h == at; }
private:
    int at = -1;
};

class AlarmClock : public Clock, public Alarm {
public:
    AlarmClock(int now, int alarm) : Clock(now) { set(alarm); }
    bool ringingNow() const { return ringsAt(hour()); }
};
`),
      tests: [
        { call: "    AlarmClock a(7, 7), b(6, 7);\n    cout << a.ringingNow() << b.ringingNow() << endl;" },
        { call: "    AlarmClock a(9, 6);\n    a.set(9);\n    cout << a.hour() << \" \" << a.ringingNow() << endl;", hidden: true },
      ],
      points: 4,
      explanation: "AlarmClock builds its Clock part in the initializer list and its Alarm part with set; ringingNow uses one function from each base.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 5.4 MCU Lab: a family of drivers

const DEVICE_CLASS = `class Device {
public:
    Device(int pin, string name) : pin(pin), name(name) { cout << name << " on pin " << pin << endl; }
    int getPin() const { return pin; }
    string getName() const { return name; }
protected:
    void write(bool high) { cout << "#LED " << pin << (high ? " ON" : " OFF") << endl; }
private:
    int pin;
    string name;
};`;

const LED_D = `class Led : public Device {
public:
    Led(int pin) : Device(pin, "led") { }
    void on() { write(true); lit = true; }
    void off() { write(false); lit = false; }
    bool isOn() const { return lit; }
private:
    bool lit = false;
};`;

const BUZZER_D = `class Buzzer : public Device {
public:
    Buzzer(int pin) : Device(pin, "buzzer") { }
    void beep(int times) {
        for (int i = 0; i < times; i++) { write(true); write(false); }
    }
};`;

const STATUS_D = `class StatusLed : public Led {
public:
    StatusLed(int pin) : Led(pin) { }
    void blink(int n) {
        for (int i = 0; i < n; i++) { on(); off(); }
    }
    void showCode(int code) {
        cout << "#SEG " << code << endl;
        blink(code);
    }
};`;

const ALL = `${DEVICE_CLASS}\n\n${LED_D}\n\n${BUZZER_D}\n\n${STATUS_D}`;

const HEAD = "#include <iostream>\n#include <string>\nusing namespace std;";

const DEMO = `${HEAD}

${ALL}

int main() {
    Led power(4);
    Buzzer horn(13);       // the blue LED stands in for the buzzer
    StatusLed status(2);
    power.on();
    status.showCode(3);
    horn.beep(2);
    return 0;
}`;

const step = (cls: string, main: string) => `${HEAD}\n\n${cls}\n\nint main() {\n${main}\n    return 0;\n}`;

const lesson4: Paired = {
  lesson: {
    title: "5.4 MCU Lab: a family of drivers",
    blocks: [
      md(
        "## One base, many drivers",
        "",
        "Every part on the board is wired to a pin and is driven by setting that pin high or low. That shared part goes in a **`Device` base class**; each driver inherits it:",
        "",
        "```text",
        "            Device            pin, name, write(high)",
        "           /      \\",
        "        Led       Buzzer      on/off,  beep(n)",
        "         |",
        "     StatusLed                blink(n), showCode(c)",
        "```",
        "",
        "- `Device::write` is **protected**: drivers use it, `main` can't flip a pin behind a driver's back.",
        "- `Led` and `Buzzer` pass their pin and name up to `Device` in their initializer lists.",
        "- `StatusLed` is **multilevel**: it is an `Led`, so it reuses `on()` and `off()` to blink an error code.",
        "",
        "The board has no buzzer, so the blue LED on pin 13 stands in for one. Run it."
      ),
      { kind: "board", title: "Three drivers, one base", starterCode: DEMO, leds: LEDS, segment: true },
      md("## Build it yourself"),
      {
        kind: "guided",
        title: "MCU Lab: the Device family",
        intro: "Build the base class, then the drivers on top of it. Do one step, press **✓ Check step**, and the next one opens.",
        starterCode: step("// step 1: the Device class goes here", "    // step 1: make Device d(4, \"test\");"),
        steps: [
          {
            title: "The Device base",
            instructions: "Write `class Device` with private `int pin` and `string name`, a constructor `Device(int pin, string name)` that stores both and prints `<name> on pin <pin>`, and `getPin()` and `getName()`.\n\nAdd a **protected** `void write(bool high)` that prints `#LED <pin> ON` or `#LED <pin> OFF`.\n\nIn `main`: `Device d(4, \"test\");`.",
            hints: ["protected:\n    void write(bool high) { cout << \"#LED \" << pin << (high ? \" ON\" : \" OFF\") << endl; }"],
            codeChecks: [{ pattern: "protected\\s*:", message: "Put write in a protected section" }],
            solution: step(DEVICE_CLASS, "    Device d(4, \"test\");"),
          },
          {
            title: "Led is a Device",
            instructions: "Write `class Led : public Device`. Its constructor `Led(int pin)` builds the `Device` part with the pin and the name `\"led\"`. Add `on()` and `off()` (they call `write` and keep a private `bool lit`) and `isOn()`.\n\nReplace `main`'s body: `Led power(4);` then `power.on();`.",
            hints: ["Led(int pin) : Device(pin, \"led\") { }", "void on() { write(true); lit = true; }"],
            codeChecks: [{ pattern: "class\\s+Led\\s*:\\s*public\\s+Device", message: "Make Led inherit publicly from Device" }],
            solution: step(`${DEVICE_CLASS}\n\n${LED_D}`, "    Led power(4);\n    power.on();"),
          },
          {
            title: "Buzzer is a Device too",
            instructions: "Write `class Buzzer : public Device` with constructor `Buzzer(int pin)` (name `\"buzzer\"`) and `void beep(int times)`, which writes high then low `times` times.\n\nAt the end of `main`: `Buzzer horn(13);` and `horn.beep(2);`.",
            hints: ["Buzzer(int pin) : Device(pin, \"buzzer\") { }", "for (int i = 0; i < times; i++) { write(true); write(false); }"],
            solution: step(`${DEVICE_CLASS}\n\n${LED_D}\n\n${BUZZER_D}`, "    Led power(4);\n    power.on();\n    Buzzer horn(13);\n    horn.beep(2);"),
          },
          {
            title: "StatusLed is an Led",
            instructions: "Write `class StatusLed : public Led` (multilevel). Its constructor passes the pin to `Led`. Add `void blink(int n)` (n times `on()` then `off()`) and `void showCode(int code)`, which prints `#SEG <code>` and blinks `code` times.\n\nAt the end of `main`: `StatusLed status(2);` and `status.showCode(3);`.",
            hints: ["StatusLed(int pin) : Led(pin) { }", "StatusLed can call on() and off(): they are public members of Led."],
            codeChecks: [{ pattern: "class\\s+StatusLed\\s*:\\s*public\\s+Led", message: "Make StatusLed inherit publicly from Led" }],
            solution: step(ALL, "    Led power(4);\n    power.on();\n    Buzzer horn(13);\n    horn.beep(2);\n    StatusLed status(2);\n    status.showCode(3);"),
          },
        ],
      },
      md("## On the board", "", "Add a **new driver** without touching the others: `class Relay : public Device` with name `\"relay\"`, `close()` (writes high) and `open()` (writes low). Then write the alarm sequence: a `Relay pump(3)` closes, `StatusLed status(2)` shows code 2, a `Buzzer horn(13)` beeps 3 times, the pump opens, and the program prints `alarm handled`."),
      {
        kind: "board",
        title: "Your turn: add a relay driver",
        starterCode: `${HEAD}\n\n${ALL}\n\n// write class Relay here\n\nint main() {\n    // the alarm sequence\n    return 0;\n}`,
        solution: `${HEAD}\n\n${ALL}\n\nclass Relay : public Device {\npublic:\n    Relay(int pin) : Device(pin, "relay") { }\n    void close() { write(true); }\n    void open() { write(false); }\n};\n\nint main() {\n    Relay pump(3);\n    StatusLed status(2);\n    Buzzer horn(13);\n    pump.close();\n    status.showCode(2);\n    horn.beep(3);\n    pump.open();\n    cout << "alarm handled" << endl;\n    return 0;\n}`,
        leds: LEDS,
        segment: true,
      },
      md(
        "## Summary",
        "",
        "- Put what every driver shares (a pin, writing it) in a **base class**; each driver inherits it.",
        "- A **protected** helper is open to drivers and closed to the rest of the program.",
        "- New hardware means a new derived class; the base and the other drivers don't change.",
        "- Chapter 6 lets one loop drive a mixed list of devices through `Device` pointers: that needs **virtual functions**."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: `${HEAD}

${DEVICE_CLASS}

${LED_D}

int main() {
    Led a(3);
    a.on();
    cout << a.getName() << " " << a.isOn() << endl;
    return 0;
}`,
      options: ["led on pin 3\n#LED 3 ON\nled 1", "#LED 3 ON\nled 1", "led on pin 3\n#LED 3 ON\nled 0", "led on pin 3\nled 1"],
      hints: ["The Device constructor prints when the Led is made.", "getName is inherited from Device."],
      explanation: "Making a prints from Device's constructor; on() writes high; getName gives led and isOn gives 1.",
    },
    {
      kind: "choice",
      prompt: "Why is Device::write protected rather than public?",
      options: [
        "Drivers need it, but code outside the drivers shouldn't set pins directly",
        "Protected functions are faster",
        "Public functions can't print",
        "So that Device can't use it",
      ],
      answer: 0,
      hints: ["Who can call a protected function?"],
      explanation: "Derived classes may call it; main can't bypass a driver and flip its pin.",
    },
    {
      kind: "blanks",
      prompt: "Complete the Fan driver.",
      code: `${HEAD}

${DEVICE_CLASS}

class Fan : public [___] {
public:
    Fan(int pin) : Device(pin, [___]) { }
    void spin() { write(true); }
};

int main() {
    Fan f(4);
    f.spin();
    return 0;
}`,
      answers: [["Device"], ["\"fan\""]],
      hints: ["What is the base class?", "Pass a name for the Device part."],
      explanation: "class Fan : public Device, with Device(pin, \"fan\") in the initializer list.",
    },
    {
      kind: "compileLine",
      code: `${HEAD}
class Device {
public:
    Device(int p) : pin(p) { }
protected:
    void write(bool h) { cout << "#LED " << pin << (h ? " ON" : " OFF") << endl; }
private:
    int pin;
};
class Led : public Device {
public:
    Led(int p) : Device(p) { }
};
int main() { Led a(2); a.write(true); }`,
      options: [5, 7, 13, 16],
      hints: ["Who may call a protected function?"],
      explanation: "write is protected, so main can't call it on line 16. Led would need a public on() that calls write.",
    },
  ],
  check: [
    {
      kind: "output",
      code: `${HEAD}

${ALL}

int main() {
    StatusLed s(13);
    s.showCode(2);
    cout << s.isOn() << endl;
    return 0;
}`,
      options: [
        "led on pin 13\n#SEG 2\n#LED 13 ON\n#LED 13 OFF\n#LED 13 ON\n#LED 13 OFF\n0",
        "#SEG 2\n#LED 13 ON\n#LED 13 OFF\n#LED 13 ON\n#LED 13 OFF\n0",
        "led on pin 13\n#SEG 2\n#LED 13 ON\n#LED 13 ON\n1",
        "led on pin 13\n#LED 13 ON\n#LED 13 OFF\n#LED 13 ON\n#LED 13 OFF\n#SEG 2\n0",
      ],
      explanation: "The Device constructor prints first. showCode prints the code, then blinks twice; the LED ends off.",
    },
    {
      kind: "output",
      code: `${HEAD}

${DEVICE_CLASS}

${LED_D}

${BUZZER_D}

int main() {
    Buzzer b(13);
    Led l(4);
    cout << b.getPin() + l.getPin() << endl;
    return 0;
}`,
      options: ["buzzer on pin 13\nled on pin 4\n17", "17", "led on pin 4\nbuzzer on pin 13\n17", "buzzer on pin 13\nled on pin 4\n134"],
      explanation: "Each constructor prints through Device first, in the order the objects are made. Then 13 + 4 = 17.",
    },
    {
      kind: "choice",
      prompt: "A new Motor driver is added as class Motor : public Device. What must change in Led and Buzzer?",
      options: ["Nothing", "They must inherit from Motor", "They must be made friends of Motor", "Device's write must become public"],
      answer: 0,
      explanation: "Each driver depends only on Device. Adding a sibling class changes nothing in the others.",
    },
    {
      kind: "write",
      prompt: "The Device and Led classes are given. Write a class Rgb that has three Led members (red, green, blue) on pins given to its constructor, and void show(char c): 'r', 'g' or 'b' lights that colour and switches the other two off; any other character switches all three off. Switch off before switching on.",
      starter: `${HEAD}

${DEVICE_CLASS}

${LED_D}

class Rgb {
    // write the class here
};
`,
      solution: `${HEAD}

${DEVICE_CLASS}

${LED_D}

class Rgb {
public:
    Rgb(int r, int g, int b) : red(r), green(g), blue(b) { }
    void show(char c) {
        red.off(); green.off(); blue.off();
        if (c == 'r') red.on();
        else if (c == 'g') green.on();
        else if (c == 'b') blue.on();
    }
private:
    Led red, green, blue;
};
`,
      tests: [
        { call: "    Rgb x(2, 4, 13);\n    x.show('g');" },
        { call: "    Rgb x(2, 3, 4);\n    x.show('r');\n    x.show('?');", hidden: true },
      ],
      points: 4,
      explanation: "Rgb has three Leds (composition), each built with its pin; the Leds themselves are Devices (inheritance).",
    },
    {
      kind: "multi",
      prompt: "In the Device family, which relationships are inheritance? Choose all that apply.",
      options: ["Led and Device", "StatusLed and Led", "Rgb and its three Leds", "Buzzer and Device"],
      answer: [0, 1, 3],
      explanation: "Led, Buzzer and StatusLed are kinds of devices (is-a). Rgb has three Leds: composition.",
    },
    {
      kind: "output",
      code: `${HEAD}

class Device {
public:
    Device(int p) : pin(p) { cout << "D" << pin; }
    ~Device() { cout << "d" << pin; }
protected:
    int pin;
};

class Led : public Device {
public:
    Led(int p) : Device(p) { cout << "L"; }
    ~Led() { cout << "l"; }
};

int main() {
    { Led a(2); Led b(3); }
    cout << endl;
    return 0;
}`,
      options: ["D2LD3Lld3ld2", "D2LD3Lld2ld3", "LD2LD3ld3ld2", "D2D3LLlld3d2"],
      explanation: "Each Led builds its Device part first (D2 L, D3 L). At the block end b goes first: l d3, then a: l d2.",
    },
  ],
};

export const CPP_BAB5: CppChapter = {
  chapterTitle: "Chapter 5: Inheritance",
  slides: {
    title: "5.0 Lecture slides: Inheritance",
    file: "5_Inheritance.pdf",
    outline: [
      "The lecture deck for this chapter, as presented in class. The lessons after it go through the same material one idea at a time, with animations you can step through and code you can run.",
      "",
      "**In this deck**",
      "",
      "- Base and derived classes; inheritance versus composition",
      "- Public, protected and private inheritance",
      "- Constructors of derived and base classes",
      "- `protected` data members",
      "- Multilevel and multiple inheritance",
      "- The diamond problem and virtual inheritance",
    ].join("\n"),
  },
  lessons: [lesson1, lesson2, lesson3, lesson4],
};

export const CPP_TEST_BAB5: CppChapterTest = {
  title: "Unit Test — Chapter 5: Inheritance",
  timeLimitMinutes: 45,
  maxAttempts: 2,
  questions: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class A {
public:
    A(int x) { cout << "A" << x; }
    ~A() { cout << "a"; }
};

class B : public A {
public:
    B() : A(1), m(2) { cout << "B"; }
    ~B() { cout << "b"; }
private:
    A m;
};

int main() {
    { B obj; }
    cout << endl;
    return 0;
}`),
      options: ["A1A2Bbaa", "A2A1Bbaa", "A1BA2baa", "A1A2Baab"],
      explanation: "Base part first (A1), then the member m (A2), then B. Destruction: b, then m's a, then the base's a.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Sensor {
public:
    int read() const { return raw; }
protected:
    int scale = 2;
private:
    int raw = 10;
};
class Smart : public Sensor {
public:
    int scaled() const { return read() * scale; }
    int rawTwice() const { return raw * 2; }
};
int main() { Smart s; cout << s.scaled(); }`),
      options: [5, 13, 14, 16],
      explanation: "scale is protected (fine) and read() is public (fine), but raw is private to Sensor (line 14).",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Shape {
public:
    Shape(int w, int h) : w(w), h(h) { }
    int area() const { return w * h; }
protected:
    int w, h;
};

class Square : public Shape {
public:
    Square(int s) : Shape(s, s) { }
    void grow() { w++; h++; }
};

int main() {
    Square sq(3);
    sq.grow();
    sq.grow();
    cout << sq.area() << endl;
    return 0;
}`),
      explanation: "The square grows from 3×3 to 5×5: area 25.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Base {
public:
    void who() const { cout << "base" << endl; }
    void call() const { who(); }
};

class Derived : public Base {
public:
    void who() const { cout << "derived" << endl; }
};

int main() {
    Derived d;
    d.who();
    d.call();
    return 0;
}`),
      options: ["derived\nbase", "derived\nderived", "base\nbase", "base\nderived"],
      explanation: "d.who() runs Derived's version. call() is Base's function, and without virtual, the who() inside it is Base's.",
    },
    {
      kind: "choice",
      prompt: "class Stack : private Vector. What does this say?",
      options: [
        "Stack is implemented using Vector, but users of Stack can't use it as a Vector",
        "A Stack is a Vector, usable anywhere a Vector is",
        "Vector's private members become public in Stack",
        "Stack can't call any of Vector's functions",
      ],
      answer: 0,
      explanation: "Private inheritance reuses the implementation and hides it; it is not is-a.",
    },
    {
      kind: "mistake",
      prompt: "The program should print 20. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Tank {
public:
    Tank(int c) : capacity(c) { } int get() const { return capacity; }
private: int capacity; };
class BigTank : public Tank {
public:
    BigTank(int c) : Tank(c) { }
};
int main() { BigTank t(10); cout << t.get() << endl; }`),
      wrongLine: 9,
      fixed: "BigTank(int c) : Tank(c * 2) { }",
      explanation: "A big tank holds double: the base part should be built with c * 2.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Top { public: Top() { cout << "T"; } };
class Left : virtual public Top { public: Left() { cout << "L"; } };
class Right : public Top { public: Right() { cout << "R"; } };
class Bottom : public Left, public Right { public: Bottom() { cout << "B"; } };

int main() {
    Bottom b;
    cout << endl;
    return 0;
}`),
      options: ["TLTRB", "TLRB", "LTRTB", "TTLRB"],
      explanation: "Only Left inherits Top virtually. The virtual Top is built first, then Left; Right has its own, non-virtual Top: T R; then B.",
    },
    {
      kind: "blanks",
      prompt: "Complete the multiple inheritance and resolve the clash.",
      code: cpp(`
${TOP}

class Gps { public: int id() const { return 1; } };
class Gsm { public: int id() const { return 2; } };

class Tracker : public Gps, [___] Gsm {
public:
    int both() const { return Gps::id() * 10 + [___]id(); }
};

int main() {
    Tracker t;
    cout << t.both() << endl;
    return 0;
}`),
      answers: [["public"], ["Gsm::"]],
      explanation: "Each base gets its own access word; Gsm::id() names the second id.",
    },
    {
      kind: "multi",
      prompt: "Which are true about constructors and inheritance? Choose all that apply.",
      options: [
        "A derived class does not inherit its base's constructors",
        "The base part is constructed before the derived part",
        "If the base has no default constructor, the derived class must call one of its constructors",
        "The base destructor runs before the derived destructor",
      ],
      answer: [0, 1, 2],
      explanation: "Destruction is the reverse of construction: the derived destructor runs first.",
    },
    {
      kind: "write",
      prompt: "Write a class Employee (Employee(string name, int salary), string name() const, int pay() const) and a class Manager that publicly inherits from it, with Manager(string name, int salary, int bonus). Manager redefines pay() to return the salary plus the bonus, using Employee::pay().",
      starter: cpp(`
#include <iostream>
#include <string>
using namespace std;

// write Employee and Manager here
`),
      solution: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Employee {
public:
    Employee(string name, int salary) : nm(name), salary(salary) { }
    string name() const { return nm; }
    int pay() const { return salary; }
private:
    string nm;
    int salary;
};

class Manager : public Employee {
public:
    Manager(string name, int salary, int bonus) : Employee(name, salary), bonus(bonus) { }
    int pay() const { return Employee::pay() + bonus; }
private:
    int bonus;
};
`),
      tests: [
        { call: "    Employee e(\"Siti\", 3000);\n    Manager m(\"Raj\", 5000, 800);\n    cout << e.pay() << \" \" << m.pay() << \" \" << m.name() << endl;" },
        { call: "    Manager m(\"Lee\", 4200, 0);\n    cout << m.pay() << \" \" << m.Employee::pay() << endl;", hidden: true },
      ],
      points: 5,
      explanation: "Manager passes the name and salary to Employee and keeps its own bonus; its pay() calls the base version and adds the bonus.",
    },
    {
      kind: "write",
      prompt: "Write a three-level chain: Shape (Shape(string name), string name() const), Rectangle : public Shape (Rectangle(int w, int h), named \"rectangle\", int area() const) and Square : public Rectangle (Square(int s), named \"square\"). To let Square give a different name, Rectangle also needs a protected constructor Rectangle(string name, int w, int h).",
      starter: cpp(`
#include <iostream>
#include <string>
using namespace std;

// write Shape, Rectangle and Square here
`),
      solution: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Shape {
public:
    Shape(string name) : nm(name) { }
    string name() const { return nm; }
private:
    string nm;
};

class Rectangle : public Shape {
public:
    Rectangle(int w, int h) : Shape("rectangle"), w(w), h(h) { }
    int area() const { return w * h; }
protected:
    Rectangle(string name, int w, int h) : Shape(name), w(w), h(h) { }
private:
    int w, h;
};

class Square : public Rectangle {
public:
    Square(int s) : Rectangle("square", s, s) { }
};
`),
      tests: [
        { call: "    Rectangle r(3, 4);\n    Square s(5);\n    cout << r.name() << \" \" << r.area() << \", \" << s.name() << \" \" << s.area() << endl;" },
        { call: "    Square s(1);\n    Shape& sh = s;\n    cout << sh.name() << endl;", hidden: true },
      ],
      points: 5,
      explanation: "Each level passes arguments up; the protected constructor lets Square (and only derived classes) choose the name.",
    },
  ],
};
