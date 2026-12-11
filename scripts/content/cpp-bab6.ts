/**
 * Chapter 6: Polymorphism I — virtual functions. No lecture deck: our own
 * material (week 4 of KIE1008). MCU Lab: one main loop drives a mixed list of
 * devices through Device pointers.
 */
import { cpp, md } from "./cpp-build";
import { COMPILE, type CppChapter, type CppChapterTest } from "./cpp-quiz";
import { LEDS, TOP, hv, sv, type Paired } from "./cpp-common";

// ---------------------------------------------------------------------------
// 6.1 Base-class pointers

const UPCAST_TRACE = cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    Device(int p) : pin(p) { }
    void describe() const { cout << "device on " << pin << endl; }
protected:
    int pin;
};

class Led : public Device {
public:
    Led(int p) : Device(p) { }
    void describe() const { cout << "LED on " << pin << endl; }
};

int main() {
    Led* led = new Led(13);
    Device* dev = led;
    led->describe();
    dev->describe();
    delete led;
    return 0;
}`);

const lesson1: Paired = {
  lesson: {
    title: "6.1 Base-class pointers",
    blocks: [
      md(
        "## A Led is a Device, so a Device pointer can point at it",
        "",
        "Public inheritance means *is-a*, and C++ takes that literally: wherever a `Device` is expected, a `Led` will do. In particular, a **`Device*` can hold the address of a `Led`**, and a `Device&` can refer to one. Going from derived to base like this is called **upcasting**, and it needs no cast:",
        "",
        "```cpp",
        "Led status(13);",
        "Device* d = &status;    // fine: a Led is a Device",
        "Device& r = status;     // fine too",
        "```",
        "",
        "Why want that? Because then **one** array of `Device*` can hold LEDs, buzzers and relays together, and **one** function taking a `Device&` works for all of them.",
        "",
        "But through a `Device*` you only see the `Device` part: you can call `Device`'s members, not `Led`'s extras. And there's a catch, which the next step shows."
      ),
      {
        kind: "trace",
        title: "Two pointers to one Led",
        code: UPCAST_TRACE,
        steps: [
          { line: 21, also: 15, note: "A Led is made on the heap. led points at it.", stack: [sv("led", "Led*", "0x4c0", "new")], heap: [hv("0x4c0", "Led", "pin = 13", "new")], arrows: [{ from: "led", to: "0x4c0" }], output: "" },
          { line: 22, note: "dev gets the same address. It's a Device*, so it treats the object as a Device.", stack: [sv("led", "Led*", "0x4c0"), sv("dev", "Device*", "0x4c0", "new")], heap: [hv("0x4c0", "Led", "pin = 13")], arrows: [{ from: "led", to: "0x4c0" }, { from: "dev", to: "0x4c0" }], output: "" },
          { line: 23, also: 16, note: "Through a Led*, describe() means Led::describe.", stack: [sv("led", "Led*", "0x4c0"), sv("dev", "Device*", "0x4c0")], heap: [hv("0x4c0", "Led", "pin = 13")], arrows: [{ from: "led", to: "0x4c0" }, { from: "dev", to: "0x4c0" }], output: "LED on 13\n" },
          { line: 24, also: 8, note: "Same object, but through a Device* the compiler picks Device::describe: it goes by the pointer's type, because describe isn't virtual.", stack: [sv("led", "Led*", "0x4c0"), sv("dev", "Device*", "0x4c0")], heap: [hv("0x4c0", "Led", "pin = 13")], arrows: [{ from: "led", to: "0x4c0" }, { from: "dev", to: "0x4c0" }], output: "LED on 13\ndevice on 13\n" },
          { line: 25, note: "The Led is deleted through led, its real type.", stack: [sv("led", "Led*", "0x4c0"), sv("dev", "Device*", "0x4c0")], heap: [hv("0x4c0", "Led", "freed", "gone")], arrows: [{ from: "led", to: "0x4c0", dangling: true }, { from: "dev", to: "0x4c0", dangling: true }], output: "LED on 13\ndevice on 13\n" },
        ],
      },
      md(
        "## Static binding",
        "",
        "For an ordinary member function, the compiler decides **which function to call** from the **type of the pointer or reference**, while compiling. That is **static binding** (or early binding). It never looks at what the pointer actually points to.",
        "",
        "So `dev->describe()` calls `Device::describe` even though the object is a `Led`. Chapter 5 showed the same thing from the inside: a base function calling `who()` got the base version. **Virtual functions** (next lesson) change exactly this."
      ),
      {
        kind: "mistake",
        title: "Mistake: downcasting without asking",
        code: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    void reset() { cout << "reset" << endl; }
};

class Led : public Device {
public:
    void on() { cout << "on" << endl; }
};

int main() {
    Device* d = new Led;
    d->reset();
    d->on();
    delete d;
    return 0;
}`),
        explain: "A Device* only knows the Device part, so it has no on(). The compiler won't go from a base pointer to a derived one (downcasting) on its own. Keep a Led* when you need Led's own functions, or, better, make the call work for every device with a virtual function (next lesson).",
        fix: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    void reset() { cout << "reset" << endl; }
};

class Led : public Device {
public:
    void on() { cout << "on" << endl; }
};

int main() {
    Led* l = new Led;
    Device* d = l;
    d->reset();
    l->on();
    delete l;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: one function for every device",
        task: "Write `void report(const Device& d)` that prints `pin <n>` using `d.getPin()`. Call it with the `Led` and with the `Buzzer`: both are `Device`s, so both fit.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    Device(int p) : pin(p) { }
    int getPin() const { return pin; }
private:
    int pin;
};

class Led : public Device { public: Led(int p) : Device(p) { } };
class Buzzer : public Device { public: Buzzer(int p) : Device(p) { } };

// write report here

int main() {
    Led a(4);
    Buzzer b(13);
    // report(a);
    // report(b);
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    Device(int p) : pin(p) { }
    int getPin() const { return pin; }
private:
    int pin;
};

class Led : public Device { public: Led(int p) : Device(p) { } };
class Buzzer : public Device { public: Buzzer(int p) : Device(p) { } };

void report(const Device& d) { cout << "pin " << d.getPin() << endl; }

int main() {
    Led a(4);
    Buzzer b(13);
    report(a);
    report(b);
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- A `Base*` or `Base&` can refer to a derived object (**upcasting**), with no cast.",
        "- Through it you can only use the **base class's members**.",
        "- For non-virtual functions the **pointer's type** picks the function, at compile time: **static binding**."
      ),
    ],
  },
  warmup: [
    {
      kind: "choice",
      prompt: "class Led : public Device. Which line compiles?",
      options: ["Device* d = new Led;", "Led* l = new Device;", "Led& r = *(new Device);", "Led l = Device();"],
      answer: 0,
      hints: ["Every Led is a Device, but not every Device is a Led."],
      explanation: "A Device pointer may point at a Led (upcasting). The other direction needs a cast.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Shape {
public:
    void name() const { cout << "shape" << endl; }
};

class Circle : public Shape {
public:
    void name() const { cout << "circle" << endl; }
};

int main() {
    Circle c;
    Shape* p = &c;
    p->name();
    c.name();
    return 0;
}`),
      options: ["shape\ncircle", "circle\ncircle", "shape\nshape", "circle\nshape"],
      hints: ["name is not virtual.", "Through a Shape*, the compiler picks Shape's name."],
      explanation: "Without virtual, p->name() follows the pointer's type (Shape). c.name() uses Circle's.",
    },
    {
      kind: "blanks",
      prompt: "Make one function accept any Device without copying it.",
      code: cpp(`
${TOP}

class Device {
public:
    Device(int p) : pin(p) { }
    int getPin() const { return pin; }
private:
    int pin;
};

class Relay : public Device { public: Relay(int p) : Device(p) { } };

void show([___] Device[___] d) { cout << d.getPin() << endl; }

int main() {
    Relay r(7);
    show(r);
    return 0;
}`),
      answers: [["const"], ["&"]],
      hints: ["The function only reads the device.", "Pass it by reference."],
      explanation: "void show(const Device& d) refers to the Relay itself, read-only.",
    },
    {
      kind: "choice",
      prompt: "What decides which function d->f() calls, when f is not virtual and d is a Device*?",
      options: [
        "The type of d (Device*), at compile time",
        "The type of the object d points at, at run time",
        "Whichever class was defined last",
        "It is chosen at random",
      ],
      answer: 0,
      hints: ["This is called static binding."],
      explanation: "Static binding uses the declared type of the pointer or reference.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class A {
public:
    void f() const { cout << "A"; }
    void g() const { f(); }
};

class B : public A {
public:
    void f() const { cout << "B"; }
};

int main() {
    B b;
    A& r = b;
    b.f(); r.f(); b.g(); r.g();
    cout << endl;
    return 0;
}`),
      options: ["BAAA", "BBBB", "BABA", "BABB"],
      explanation: "Only b.f() uses B's f. r.f() goes by the reference's type (A), and g, A's own function, always calls A::f.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Device { public: void reset() { } };
class Motor : public Device { public: void spin() { } };
int main() {
    Motor m;
    Device* d = &m;
    d->reset();
    d->spin();
    return 0;
}`),
      options: [5, 7, 8, 9],
      explanation: "d is a Device*, and Device has no spin(). Line 9 fails even though d points at a Motor.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Device {
public:
    Device(int p) : pin(p) { }
    int getPin() const { return pin; }
private:
    int pin;
};

class Led : public Device { public: Led(int p) : Device(p) { } };

int total(Device* list[], int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) sum += list[i]->getPin();
    return sum;
}

int main() {
    Led a(2), b(3), c(13);
    Device* all[3] = { &a, &b, &c };
    cout << total(all, 3) << endl;
    return 0;
}`),
      explanation: "The array holds Led addresses as Device pointers. 2 + 3 + 13 = 18.",
    },
    {
      kind: "multi",
      prompt: "Device* d = new Led; Which statements are true? Choose all that apply.",
      options: [
        "d can call Device's public member functions",
        "d can call Led's own extra member functions directly",
        "The object d points at really is a Led",
        "For a non-virtual function, d->f() calls Device::f",
      ],
      answer: [0, 2, 3],
      explanation: "The object is a Led, but through a Device* only Device's members are visible, and non-virtual calls bind to Device's versions.",
    },
    {
      kind: "mistake",
      prompt: "The program should print 3 (three devices). One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Device { };
class Led : public Device { };
class Fan : public Device { };
int count(Device* list[], int n) { int c = 0; for (int i = 0; i < n; i++) if (list[i]) c++; return c; }
int main() {
    Led a; Fan b; Led c;
    Device* all[3] = { &a, &b, nullptr };
    cout << count(all, 3) << endl;
}`),
      wrongLine: 9,
      fixed: "Device* all[3] = { &a, &b, &c };",
      explanation: "The third slot holds nullptr instead of &c, so only two devices are counted.",
    },
    {
      kind: "write",
      prompt: "The classes Device (int getPin() const) and two derived classes are given. Write int highest(Device* list[], int n) returning the highest pin number among the n devices (n ≥ 1).",
      starter: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    Device(int p) : pin(p) { }
    int getPin() const { return pin; }
private:
    int pin;
};

class Led : public Device { public: Led(int p) : Device(p) { } };
class Relay : public Device { public: Relay(int p) : Device(p) { } };

int highest(Device* list[], int n) {
    return 0;
}
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    Device(int p) : pin(p) { }
    int getPin() const { return pin; }
private:
    int pin;
};

class Led : public Device { public: Led(int p) : Device(p) { } };
class Relay : public Device { public: Relay(int p) : Device(p) { } };

int highest(Device* list[], int n) {
    int best = list[0]->getPin();
    for (int i = 1; i < n; i++)
        if (list[i]->getPin() > best) best = list[i]->getPin();
    return best;
}
`),
      tests: [
        { call: "    Led a(2), b(13);\n    Relay r(7);\n    Device* all[3] = { &a, &r, &b };\n    cout << highest(all, 3) << endl;" },
        { call: "    Relay r(5);\n    Device* one[1] = { &r };\n    cout << highest(one, 1) << endl;", hidden: true },
      ],
      explanation: "Every element is used through the Device interface, whatever its real type.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 6.2 Virtual functions and dynamic binding

const VTABLE_TRACE = cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    virtual void update() { cout << "device" << endl; }
    virtual ~Device() { }
};

class Led : public Device {
public:
    void update() override { cout << "led blinks" << endl; }
};

class Buzzer : public Device {
public:
    void update() override { cout << "buzzer beeps" << endl; }
};

int main() {
    Device* d = new Led;
    d->update();
    delete d;
    d = new Buzzer;
    d->update();
    delete d;
    return 0;
}`);

const VT_LED = hv("Led vtable", "vtable", "update → Led::update");
const VT_BUZ = hv("Buzzer vtable", "vtable", "update → Buzzer::update");

const lesson2: Paired = {
  lesson: {
    title: "6.2 Virtual functions and dynamic binding",
    blocks: [
      md(
        "## virtual: let the object decide",
        "",
        "Mark a base-class member function **`virtual`**, and a call through a base pointer or reference runs the version that belongs to the **object's real type**, chosen **while the program runs**. This is **dynamic binding** (late binding), and it is what *polymorphism* means: one call, many behaviours.",
        "",
        "```cpp",
        "class Device {",
        "public:",
        "    virtual void update() { … }     // virtual in the base",
        "};",
        "class Led : public Device {",
        "public:",
        "    void update() override { … }    // overrides Device::update",
        "};",
        "",
        "Device* d = new Led;",
        "d->update();                       // Led::update, because *d is a Led",
        "```",
        "",
        "- A function with the same signature in a derived class **overrides** the virtual one, and is virtual too, whether or not it says so.",
        "- Write **`override`** on it anyway: the compiler then checks that it really overrides something (a typo in the name or a missing `const` becomes an error instead of a silent new function).",
        "- Virtual only matters for calls **through a pointer or reference**. On an object itself (`led.update()`), its own type is known anyway."
      ),
      md(
        "## How it works: the vtable",
        "",
        "For each class with virtual functions, the compiler builds a **virtual function table** (**vtable**): one entry per virtual function, holding the address of the version for that class. Every object of such a class carries a hidden pointer, the **vptr**, to its class's vtable.",
        "",
        "A virtual call `d->update()` then does three hops: follow `d` to the object, follow the object's vptr to its vtable, and call the function listed there. Step through it. (The `virtual ~Device()` line is explained in Chapter 7.)"
      ),
      {
        kind: "trace",
        title: "A virtual call goes through the vtable",
        code: VTABLE_TRACE,
        steps: [
          { line: 21, note: "A Led is made. Its hidden vptr is set to the Led vtable.", stack: [sv("d", "Device*", "0x5a0", "new")], heap: [hv("0x5a0", "Led", "vptr", "new"), VT_LED], arrows: [{ from: "d", to: "0x5a0" }, { from: "0x5a0", to: "Led vtable" }], output: "" },
          { line: 22, also: 12, note: "d->update(): follow d to the object, its vptr to the Led vtable, and call the update listed there: Led::update.", stack: [sv("d", "Device*", "0x5a0")], heap: [hv("0x5a0", "Led", "vptr", "changed"), hv("Led vtable", "vtable", "update → Led::update", "changed")], arrows: [{ from: "d", to: "0x5a0" }, { from: "0x5a0", to: "Led vtable" }], output: "led blinks\n" },
          { line: 23, note: "The Led is deleted.", stack: [sv("d", "Device*", "0x5a0")], heap: [hv("0x5a0", "Led", "freed", "gone"), VT_LED], arrows: [{ from: "d", to: "0x5a0", dangling: true }], output: "led blinks\n" },
          { line: 24, note: "The same pointer now holds a Buzzer, whose vptr points at the Buzzer vtable.", stack: [sv("d", "Device*", "0x7e0", "changed")], heap: [hv("0x7e0", "Buzzer", "vptr", "new"), VT_BUZ], arrows: [{ from: "d", to: "0x7e0" }, { from: "0x7e0", to: "Buzzer vtable" }], output: "led blinks\n" },
          { line: 25, also: 17, note: "The very same line of code, d->update(), now finds Buzzer::update.", stack: [sv("d", "Device*", "0x7e0")], heap: [hv("0x7e0", "Buzzer", "vptr", "changed"), hv("Buzzer vtable", "vtable", "update → Buzzer::update", "changed")], arrows: [{ from: "d", to: "0x7e0" }, { from: "0x7e0", to: "Buzzer vtable" }], output: "led blinks\nbuzzer beeps\n" },
          { line: 26, note: "Deleted.", stack: [sv("d", "Device*", "0x7e0")], heap: [hv("0x7e0", "Buzzer", "freed", "gone"), VT_BUZ], arrows: [{ from: "d", to: "0x7e0", dangling: true }], output: "led blinks\nbuzzer beeps\n" },
        ],
      },
      {
        kind: "mistake",
        title: "Mistake: an override that doesn't override",
        code: cpp(`
#include <iostream>
using namespace std;

class Sensor {
public:
    virtual int read() const { return 0; }
};

class Thermometer : public Sensor {
public:
    int read() { return 25; }
};

int main() {
    Thermometer t;
    Sensor& s = t;
    cout << s.read() << endl;
    return 0;
}`),
        explain: "Thermometer::read is missing const, so its signature differs and it doesn't override Sensor::read: it's a separate function. Through a Sensor&, the base version runs and prints 0. Writing override would have turned this into a compile error. Add const (and override).",
        fix: cpp(`
#include <iostream>
using namespace std;

class Sensor {
public:
    virtual int read() const { return 0; }
};

class Thermometer : public Sensor {
public:
    int read() const override { return 25; }
};

int main() {
    Thermometer t;
    Sensor& s = t;
    cout << s.read() << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: make it polymorphic",
        task: "The loop prints `shape` three times. Make `area()` virtual (and mark the overrides `override`) so each shape reports its own area.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Shape {
public:
    double area() const { return 0; }
};

class Square : public Shape {
public:
    Square(double s) : s(s) { }
    double area() const { return s * s; }
private:
    double s;
};

class Circle : public Shape {
public:
    Circle(double r) : r(r) { }
    double area() const { return 3.14 * r * r; }
private:
    double r;
};

int main() {
    Square a(2);
    Circle b(1);
    Square c(3);
    Shape* all[3] = { &a, &b, &c };
    for (int i = 0; i < 3; i++) cout << all[i]->area() << endl;
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Shape {
public:
    virtual double area() const { return 0; }
};

class Square : public Shape {
public:
    Square(double s) : s(s) { }
    double area() const override { return s * s; }
private:
    double s;
};

class Circle : public Shape {
public:
    Circle(double r) : r(r) { }
    double area() const override { return 3.14 * r * r; }
private:
    double r;
};

int main() {
    Square a(2);
    Circle b(1);
    Square c(3);
    Shape* all[3] = { &a, &b, &c };
    for (int i = 0; i < 3; i++) cout << all[i]->area() << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- `virtual` in the base: calls through a base pointer or reference run the **object's** version, chosen at run time (**dynamic binding**).",
        "- An override must match the signature exactly, `const` included. Mark it **`override`** so the compiler checks.",
        "- Each class with virtual functions has a **vtable**; each object has a hidden **vptr** to it. A virtual call costs two extra memory reads."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Animal {
public:
    virtual void speak() const { cout << "..." << endl; }
};

class Dog : public Animal {
public:
    void speak() const override { cout << "woof" << endl; }
};

int main() {
    Dog d;
    Animal& a = d;
    a.speak();
    return 0;
}`),
      options: ["woof", "...", "woof\n...", COMPILE],
      hints: ["speak is virtual.", "The object a refers to is a Dog."],
      explanation: "speak is virtual, so the call through Animal& runs the Dog's version.",
    },
    {
      kind: "choice",
      prompt: "What is dynamic binding?",
      options: [
        "Choosing which virtual function to run from the object's real type, while the program runs",
        "Choosing a function from the pointer's type, while compiling",
        "Allocating objects with new",
        "Linking two source files together",
      ],
      answer: 0,
      hints: ["dynamic = at run time."],
      explanation: "With virtual functions the choice is made at run time, from the actual object.",
    },
    {
      kind: "blanks",
      prompt: "Make the call through the base pointer run Relay's version.",
      code: cpp(`
${TOP}

class Device {
public:
    [___] void update() { cout << "device" << endl; }
};

class Relay : public Device {
public:
    void update() [___] { cout << "relay clicks" << endl; }
};

int main() {
    Relay r;
    Device* d = &r;
    d->update();
    return 0;
}`),
      answers: [["virtual"], ["override"]],
      hints: ["Mark the base version so calls are bound at run time.", "Ask the compiler to check that it overrides."],
      explanation: "virtual in the base, override in the derived class.",
    },
    {
      kind: "choice",
      prompt: "What does each object of a class with virtual functions carry, to make virtual calls work?",
      options: ["A hidden pointer (vptr) to its class's vtable", "A copy of every virtual function", "The name of its class as a string", "Nothing extra"],
      answer: 0,
      hints: ["The table is per class; the pointer is per object."],
      explanation: "Each object holds a vptr; the vtable itself is shared by every object of the class.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class A {
public:
    virtual void f() const { cout << "A"; }
    void g() const { f(); }
};

class B : public A {
public:
    void f() const override { cout << "B"; }
};

int main() {
    B b;
    A a;
    A& r = b;
    a.g(); b.g(); r.f(); r.g();
    cout << endl;
    return 0;
}`),
      options: ["ABBB", "AAAA", "AABB", "ABAB"],
      explanation: "f is virtual, so even inside A's g the call goes to the object's own f. a is an A; the rest are the B.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Sensor {
public:
    virtual int read() const { return 0; }
};
class Light : public Sensor {
public:
    int read() const override { return 70; }
    int reed() const override { return 1; }
};
int main() { Light l; cout << l.read(); }`),
      options: [5, 9, 10, 12],
      explanation: "reed (a typo) overrides nothing, and override makes that an error on line 10.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Sensor {
public:
    virtual int read() const { return 1; }
};

class Pot : public Sensor {
public:
    int read() { return 2; }
};

int main() {
    Pot p;
    Sensor* s = &p;
    cout << s->read() << p.read() << endl;
    return 0;
}`),
      options: ["12", "22", "11", "21"],
      explanation: "Pot::read lacks const, so it doesn't override. s->read() runs Sensor's (1); p.read() finds Pot's own (2).",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Coin {
public:
    virtual int value() const { return 1; }
};

class Ten : public Coin {
public:
    int value() const override { return 10; }
};

class Fifty : public Coin {
public:
    int value() const override { return 50; }
};

int main() {
    Coin c; Ten t; Fifty f;
    Coin* purse[5] = { &t, &f, &c, &t, &f };
    int sum = 0;
    for (int i = 0; i < 5; i++) sum += purse[i]->value();
    cout << sum << endl;
    return 0;
}`),
      explanation: "10 + 50 + 1 + 10 + 50 = 121.",
    },
    {
      kind: "multi",
      prompt: "Which statements about override are true? Choose all that apply.",
      options: [
        "It makes the compiler check that the function really overrides a virtual one",
        "A function can override without the keyword, if the signature matches",
        "It makes a non-virtual base function virtual",
        "A missing const in the override is caught when override is written",
      ],
      answer: [0, 1, 3],
      explanation: "override is a check only; it can't make the base function virtual.",
    },
    {
      kind: "write",
      prompt: "Write a base class Sensor with a virtual int read() const returning 0 and a non-virtual string describe() const returning \"<name>: <read()>\" where name comes from a virtual string name() const (\"sensor\" in the base). Then write Light (name \"light\", read 70) and Sound (name \"sound\", read 35), overriding name and read.",
      starter: cpp(`
#include <iostream>
#include <string>
using namespace std;

// write Sensor, Light and Sound here
`),
      solution: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Sensor {
public:
    virtual int read() const { return 0; }
    virtual string name() const { return "sensor"; }
    string describe() const { return name() + ": " + to_string(read()); }
};

class Light : public Sensor {
public:
    int read() const override { return 70; }
    string name() const override { return "light"; }
};

class Sound : public Sensor {
public:
    int read() const override { return 35; }
    string name() const override { return "sound"; }
};
`),
      tests: [
        { call: "    Light l; Sound s; Sensor x;\n    Sensor* all[3] = { &l, &s, &x };\n    for (int i = 0; i < 3; i++) cout << all[i]->describe() << endl;" },
        { call: "    Sound s;\n    const Sensor& r = s;\n    cout << r.describe() << endl;", hidden: true },
      ],
      points: 4,
      explanation: "describe is written once in the base; because name and read are virtual, it uses each object's own versions.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 6.3 Polymorphism at work

const lesson3: Paired = {
  lesson: {
    title: "6.3 Polymorphism at work",
    blocks: [
      md(
        "## One loop, any mix",
        "",
        "The payoff: code written against the **base class** works for every derived class, including ones written later. A loop over `Device*` doesn't change when you add a `Relay` class.",
        "",
        "```cpp",
        "for (int i = 0; i < n; i++)",
        "    devices[i]->update();     // each device does its own thing",
        "```",
        "",
        "Without virtual functions you would need a type code and a `switch` in every such loop, and each new device would mean editing all of them."
      ),
      {
        kind: "example",
        lead: "A payroll over a mixed array. The base class's `slip()` is written once and calls the virtual `pay()`.",
        code: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Employee {
public:
    Employee(string n) : name(n) { }
    virtual int pay() const { return 0; }
    void slip() const { cout << name << ": RM" << pay() << endl; }
    virtual ~Employee() { }
private:
    string name;
};

class Salaried : public Employee {
public:
    Salaried(string n, int monthly) : Employee(n), monthly(monthly) { }
    int pay() const override { return monthly; }
private:
    int monthly;
};

class Hourly : public Employee {
public:
    Hourly(string n, int rate, int hours) : Employee(n), rate(rate), hours(hours) { }
    int pay() const override { return rate * hours + (hours > 160 ? (hours - 160) * rate / 2 : 0); }
private:
    int rate, hours;
};

int main() {
    Salaried a("Nur", 4200);
    Hourly b("Kumar", 20, 170);
    Hourly c("Tan", 18, 120);
    Employee* staff[3] = { &a, &b, &c };
    int total = 0;
    for (int i = 0; i < 3; i++) {
        staff[i]->slip();
        total += staff[i]->pay();
    }
    cout << "total RM" << total << endl;
    return 0;
}`),
      },
      md(
        "## Calling the base version, and final",
        "",
        "An override can still call the version it replaces: `Device::update()`. That's how a derived class **extends** behaviour instead of replacing it.",
        "",
        "**`final`** on a virtual function stops any further class from overriding it; on a class (`class Led final : public Device`) it stops anyone deriving from it."
      ),
      {
        kind: "example",
        lead: "`LoggedLed::update` first does what a `Led` does, then adds a log line. `final` closes the chain.",
        code: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    virtual void update() { cout << "tick" << endl; }
    virtual ~Device() { }
};

class Led : public Device {
public:
    void update() override { Device::update(); cout << "led toggles" << endl; }
};

class LoggedLed final : public Led {
public:
    void update() override { Led::update(); cout << "log: led updated" << endl; }
};

int main() {
    LoggedLed l;
    Device& d = l;
    d.update();
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake: slicing",
        code: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    virtual void update() const { cout << "device" << endl; }
};

class Led : public Device {
public:
    void update() const override { cout << "led blinks" << endl; }
};

void run(Device d) { d.update(); }

int main() {
    Led l;
    run(l);
    return 0;
}`),
        explain: "run takes a Device by value, so the call copies only the Device part of the Led into d: the object is sliced. d really is a plain Device, and its update runs. Polymorphism needs a pointer or reference: take const Device&.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    virtual void update() const { cout << "device" << endl; }
};

class Led : public Device {
public:
    void update() const override { cout << "led blinks" << endl; }
};

void run(const Device& d) { d.update(); }

int main() {
    Led l;
    run(l);
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: a new kind of employee",
        task: "Add a class `Intern` that is an `Employee` paid a fixed RM800, and put one (named Aiman) in the array. The loop doesn't change.",
        starterCode: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Employee {
public:
    Employee(string n) : name(n) { }
    virtual int pay() const { return 0; }
    void slip() const { cout << name << ": RM" << pay() << endl; }
    virtual ~Employee() { }
private:
    string name;
};

class Salaried : public Employee {
public:
    Salaried(string n, int m) : Employee(n), monthly(m) { }
    int pay() const override { return monthly; }
private:
    int monthly;
};

int main() {
    Salaried a("Nur", 4200);
    Employee* staff[1] = { &a };
    for (int i = 0; i < 1; i++) staff[i]->slip();
    return 0;
}`),
        solution: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Employee {
public:
    Employee(string n) : name(n) { }
    virtual int pay() const { return 0; }
    void slip() const { cout << name << ": RM" << pay() << endl; }
    virtual ~Employee() { }
private:
    string name;
};

class Salaried : public Employee {
public:
    Salaried(string n, int m) : Employee(n), monthly(m) { }
    int pay() const override { return monthly; }
private:
    int monthly;
};

class Intern : public Employee {
public:
    Intern(string n) : Employee(n) { }
    int pay() const override { return 800; }
};

int main() {
    Salaried a("Nur", 4200);
    Intern b("Aiman");
    Employee* staff[2] = { &a, &b };
    for (int i = 0; i < 2; i++) staff[i]->slip();
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- Write loops and functions against the **base class**; new derived classes then work with no changes.",
        "- An override can **extend** the base version by calling `Base::f()`.",
        "- **`final`** stops further overriding or deriving.",
        "- Passing a derived object **by value** as a base **slices** it: only the base part is copied. Use pointers or references."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Base {
public:
    virtual void hi() const { cout << "base "; }
};

class Kid : public Base {
public:
    void hi() const override { Base::hi(); cout << "kid "; }
};

int main() {
    Kid k;
    const Base& b = k;
    b.hi();
    cout << endl;
    return 0;
}`),
      options: ["base kid ", "kid ", "base ", "kid base "],
      hints: ["The override runs, and it calls the base version first."],
      explanation: "Kid's hi runs, which prints base (via Base::hi) and then kid.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Base {
public:
    virtual void hi() const { cout << "base" << endl; }
};

class Kid : public Base {
public:
    void hi() const override { cout << "kid" << endl; }
};

void byValue(Base b) { b.hi(); }
void byRef(const Base& b) { b.hi(); }

int main() {
    Kid k;
    byValue(k);
    byRef(k);
    return 0;
}`),
      options: ["base\nkid", "kid\nkid", "base\nbase", "kid\nbase"],
      hints: ["Passing by value copies only the Base part."],
      explanation: "byValue slices the Kid into a plain Base; byRef refers to the Kid itself.",
    },
    {
      kind: "choice",
      prompt: "What does final do on a virtual function?",
      options: [
        "No class further down may override it",
        "It makes the function run last",
        "It makes the function non-virtual everywhere",
        "It deletes the object after the call",
      ],
      answer: 0,
      hints: ["final means: this is the last version."],
      explanation: "A final function can't be overridden again in a derived class.",
    },
    {
      kind: "blanks",
      prompt: "Extend the base version instead of replacing it.",
      code: cpp(`
${TOP}

class Device {
public:
    virtual void start() { cout << "power on" << endl; }
};

class Motor : public Device {
public:
    void start() override {
        [___]start();
        cout << "spin up" << endl;
    }
};

int main() {
    Motor m;
    Device& d = m;
    d.start();
    return 0;
}`),
      answers: [["Device::"]],
      hints: ["Name the base class to call its version."],
      explanation: "Device::start() runs the base version; then Motor adds its own step.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class A {
public:
    virtual int v() const { return 1; }
};

class B : public A {
public:
    int v() const override { return A::v() + 10; }
};

class C : public B {
public:
    int v() const override { return B::v() * 2; }
};

int main() {
    C c;
    B b;
    A* list[3] = { &c, &b, &c };
    int sum = 0;
    for (int i = 0; i < 3; i++) sum += list[i]->v();
    cout << sum << endl;
    return 0;
}`),
      options: ["55", "33", "45", "3"],
      explanation: "A C gives (1 + 10) × 2 = 22, a B gives 11. 22 + 11 + 22 = 55.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Device {
public:
    virtual void update() { }
};
class Led final : public Device {
public:
    void update() override { }
};
class RgbLed : public Led { };
int main() { Led l; l.update(); }`),
      options: [5, 7, 9, 11],
      explanation: "Led is final, so RgbLed can't derive from it (line 11).",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Shape {
public:
    virtual int corners() const { return 0; }
};

class Tri : public Shape {
public:
    int corners() const override { return 3; }
};

int main() {
    Tri t;
    Shape copies[2] = { t, t };
    Shape* ptrs[2] = { &t, &t };
    cout << copies[0].corners() << ptrs[0]->corners() << endl;
    return 0;
}`),
      options: ["03", "33", "00", "30"],
      explanation: "The array of Shape objects holds sliced copies, plain Shapes (0). The pointers still reach the Tri (3).",
    },
    {
      kind: "mistake",
      prompt: "The program should print led blinks. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Device {
public:
    virtual void update() const { cout << "device" << endl; }
};
class Led : public Device {
public:
    void update() const override { cout << "led blinks" << endl; }
};
void tick(Device d) { d.update(); }
int main() { Led l; tick(l); }`),
      wrongLine: 11,
      fixed: "void tick(const Device& d) { d.update(); }",
      explanation: "Taking Device by value slices the Led. Take it by reference so the virtual call reaches Led::update.",
    },
    {
      kind: "multi",
      prompt: "A program loops over Device* devices[] calling devices[i]->update(). A Relay class is added. What must change? Choose all that apply.",
      options: [
        "Write class Relay : public Device with its own update() override",
        "Put Relay objects in the array",
        "Add a case for Relay inside the loop",
        "Change Device::update's signature",
      ],
      answer: [0, 1],
      explanation: "The loop and the base class stay the same: that is the point of polymorphism.",
    },
    {
      kind: "write",
      prompt: "Write classes Shape (virtual double area() const returning 0, virtual string name() const returning \"shape\", and a virtual destructor), Rect (Rect(double w, double h), name \"rect\") and Circle (Circle(double r), name \"circle\", area 3.14·r²). Then write double totalArea(Shape* list[], int n).",
      starter: cpp(`
#include <iostream>
#include <string>
using namespace std;

// write Shape, Rect, Circle and totalArea here
`),
      solution: cpp(`
#include <iostream>
#include <string>
using namespace std;

class Shape {
public:
    virtual double area() const { return 0; }
    virtual string name() const { return "shape"; }
    virtual ~Shape() { }
};

class Rect : public Shape {
public:
    Rect(double w, double h) : w(w), h(h) { }
    double area() const override { return w * h; }
    string name() const override { return "rect"; }
private:
    double w, h;
};

class Circle : public Shape {
public:
    Circle(double r) : r(r) { }
    double area() const override { return 3.14 * r * r; }
    string name() const override { return "circle"; }
private:
    double r;
};

double totalArea(Shape* list[], int n) {
    double sum = 0;
    for (int i = 0; i < n; i++) sum += list[i]->area();
    return sum;
}
`),
      tests: [
        { call: "    Rect a(2, 3);\n    Circle b(1);\n    Shape* all[2] = { &a, &b };\n    cout << totalArea(all, 2) << endl;" },
        { call: "    Rect a(1, 1);\n    Circle b(2);\n    Shape s;\n    Shape* all[3] = { &a, &b, &s };\n    for (int i = 0; i < 3; i++) cout << all[i]->name() << \" \";\n    cout << totalArea(all, 3) << endl;", hidden: true },
      ],
      points: 4,
      explanation: "Each class overrides area and name; totalArea works on Shape pointers only.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 6.4 MCU Lab: the main loop

const DEVICES = `class Device {
public:
    Device(int pin) : pin(pin) { }
    virtual void update(int tick) { }
    virtual ~Device() { }
protected:
    void write(bool high) { cout << "#LED " << pin << (high ? " ON" : " OFF") << endl; }
    int pin;
};

class Blinker : public Device {
public:
    Blinker(int pin, int every) : Device(pin), every(every) { }
    void update(int tick) override {
        if (tick % every == 0) { lit = !lit; write(lit); }
    }
private:
    int every;
    bool lit = false;
};

class Heartbeat : public Device {
public:
    Heartbeat(int pin) : Device(pin) { }
    void update(int tick) override { write(tick % 4 == 0); }
};

class TickDisplay : public Device {
public:
    TickDisplay() : Device(-1) { }
    void update(int tick) override { cout << "#SEG " << tick % 10 << endl; }
};`;

const HEAD = "#include <iostream>\nusing namespace std;";

const DEMO = `${HEAD}

${DEVICES}

int main() {
    Blinker fast(2, 1), slow(4, 3);
    Heartbeat pulse(13);
    TickDisplay display;
    Device* devices[4] = { &fast, &slow, &pulse, &display };

    for (int tick = 0; tick < 6; tick++)          // the main loop
        for (int i = 0; i < 4; i++)
            devices[i]->update(tick);
    return 0;
}`;

const step = (cls: string, main: string) => `${HEAD}\n\n${cls}\n\nint main() {\n${main}\n    return 0;\n}`;

const D1 = `class Device {
public:
    Device(int pin) : pin(pin) { }
    virtual void update(int tick) { }
    virtual ~Device() { }
protected:
    void write(bool high) { cout << "#LED " << pin << (high ? " ON" : " OFF") << endl; }
    int pin;
};

class Blinker : public Device {
public:
    Blinker(int pin, int every) : Device(pin), every(every) { }
    void update(int tick) override {
        if (tick % every == 0) { lit = !lit; write(lit); }
    }
private:
    int every;
    bool lit = false;
};`;

const D2 = `${D1}

class Heartbeat : public Device {
public:
    Heartbeat(int pin) : Device(pin) { }
    void update(int tick) override { write(tick % 4 == 0); }
};`;

const loop = (n: number, items: string) => `    Device* devices[${n}] = { ${items} };\n    for (int tick = 0; tick < 6; tick++)\n        for (int i = 0; i < ${n}; i++)\n            devices[i]->update(tick);`;

const lesson4: Paired = {
  lesson: {
    title: "6.4 MCU Lab: the main loop",
    blocks: [
      md(
        "## Firmware is one big loop",
        "",
        "A microcontroller program usually ends in a **main loop** that runs forever: on every tick, give each part of the system a chance to do its work. Each device decides for itself what that means: a blinker toggles every few ticks, a heartbeat LED pulses, a display shows the tick.",
        "",
        "```cpp",
        "for (int tick = 0; ; tick++)          // forever, on a real board",
        "    for (int i = 0; i < n; i++)",
        "        devices[i]->update(tick);",
        "```",
        "",
        "`update` is **virtual**, so the loop never needs to know which kinds of device exist. On a real board this loop runs thousands of times a second; here it runs six ticks. Watch the board."
      ),
      { kind: "board", title: "Four devices, one loop", starterCode: DEMO, leds: LEDS, segment: true },
      md("## Build it yourself"),
      {
        kind: "guided",
        title: "MCU Lab: a polymorphic main loop",
        intro: "Build the device classes and the loop. Do one step, press **✓ Check step**, and the next one opens.",
        starterCode: step("// step 1: Device and Blinker go here", "    // step 1: a Blinker on pin 2 that toggles every tick, updated for ticks 0 to 5"),
        steps: [
          {
            title: "A virtual update",
            instructions: "Write the base `class Device` with a constructor taking the pin, a **virtual** `void update(int tick)` that does nothing, a virtual destructor `virtual ~Device() { }`, and a protected `write(bool high)` that prints `#LED <pin> ON` or `OFF` (keep `pin` protected too).\n\nWrite `class Blinker : public Device` with `Blinker(int pin, int every)`. Its `update(int tick) override` toggles a private `bool lit` and writes it whenever `tick % every == 0`.\n\nIn `main`, put a `Blinker fast(2, 1)` in an array `Device* devices[1]` and run the loop for ticks 0 to 5, calling `devices[i]->update(tick)`.",
            hints: ["virtual void update(int tick) { }", "if (tick % every == 0) { lit = !lit; write(lit); }"],
            codeChecks: [
              { pattern: "virtual\\s+void\\s+update", message: "Make Device::update virtual" },
              { pattern: "override", message: "Mark Blinker::update with override" },
            ],
            solution: step(D1, `    Blinker fast(2, 1);\n${loop(1, "&fast")}`),
          },
          {
            title: "A second blinker",
            instructions: "Add `Blinker slow(4, 3);` to the array (now two devices). Nothing else changes: the loop already handles it.",
            hints: ["Device* devices[2] = { &fast, &slow };"],
            solution: step(D1, `    Blinker fast(2, 1), slow(4, 3);\n${loop(2, "&fast, &slow")}`),
          },
          {
            title: "A new kind of device",
            instructions: "Write `class Heartbeat : public Device` whose `update` writes **high on every fourth tick** (`tick % 4 == 0`) and low otherwise. Add a `Heartbeat pulse(13)` as the third device.",
            hints: ["void update(int tick) override { write(tick % 4 == 0); }"],
            codeChecks: [{ pattern: "class\\s+Heartbeat\\s*:\\s*public\\s+Device", message: "Make Heartbeat inherit publicly from Device" }],
            solution: step(D2, `    Blinker fast(2, 1), slow(4, 3);\n    Heartbeat pulse(13);\n${loop(3, "&fast, &slow, &pulse")}`),
          },
          {
            title: "A device without a pin",
            instructions: "Not every device is an LED. Write `class TickDisplay : public Device` with a constructor that passes `-1` as the pin (it has none), whose `update` prints `#SEG ` and `tick % 10`. Add one as the fourth device.",
            hints: ["TickDisplay() : Device(-1) { }", "void update(int tick) override { cout << \"#SEG \" << tick % 10 << endl; }"],
            codeChecks: [{ pattern: "class\\s+TickDisplay", message: "Write the TickDisplay class" }],
            solution: DEMO.replace("    for (int tick = 0; tick < 6; tick++)          // the main loop\n", "    for (int tick = 0; tick < 6; tick++)\n"),
          },
        ],
      },
      md("## On the board", "", "Add a **`Sequencer`** device: it owns no pin of its own but is given three pins, and on each tick lights the next one in turn (tick 0 → first pin, tick 1 → second, tick 2 → third, tick 3 → first again…), switching the previous one off first. Run a `Sequencer` on pins 2, 3 and 4 together with `Heartbeat pulse(13)` for 6 ticks, then print `done`. Write `#LED` lines directly (or give `Sequencer` a helper)."),
      {
        kind: "board",
        title: "Your turn: a running light",
        starterCode: `${HEAD}\n\n${DEVICES}\n\n// write class Sequencer here\n\nint main() {\n    // a Sequencer on 2, 3, 4 and a Heartbeat on 13, six ticks, then done\n    return 0;\n}`,
        solution: `${HEAD}\n\n${DEVICES}\n\nclass Sequencer : public Device {\npublic:\n    Sequencer(int a, int b, int c) : Device(-1) { pins[0] = a; pins[1] = b; pins[2] = c; }\n    void update(int tick) override {\n        if (tick > 0) cout << "#LED " << pins[(tick - 1) % 3] << " OFF" << endl;\n        cout << "#LED " << pins[tick % 3] << " ON" << endl;\n    }\nprivate:\n    int pins[3];\n};\n\nint main() {\n    Sequencer run(2, 3, 4);\n    Heartbeat pulse(13);\n    Device* devices[2] = { &run, &pulse };\n    for (int tick = 0; tick < 6; tick++)\n        for (int i = 0; i < 2; i++)\n            devices[i]->update(tick);\n    cout << "done" << endl;\n    return 0;\n}`,
        leds: LEDS,
        segment: true,
      },
      md(
        "## Summary",
        "",
        "- A firmware **main loop** calls `update(tick)` on every device; `update` is **virtual**, so each device behaves its own way.",
        "- Adding a kind of device means writing one class. The loop never changes.",
        "- A virtual call costs a vptr per object and two memory reads per call: cheap even on a small MCU, but not free (Chapter 7 looks at the cost)."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: `${HEAD}

${DEVICES}

int main() {
    Blinker b(3, 2);
    Device* d = &b;
    for (int tick = 0; tick < 4; tick++) d->update(tick);
    return 0;
}`,
      options: ["#LED 3 ON\n#LED 3 OFF", "#LED 3 ON\n#LED 3 OFF\n#LED 3 ON\n#LED 3 OFF", "#LED 3 ON", "(no output)"],
      hints: ["It toggles only when tick % 2 == 0.", "Ticks 0 and 2."],
      explanation: "The blinker toggles on ticks 0 (on) and 2 (off).",
    },
    {
      kind: "choice",
      prompt: "Why is Device::update virtual in the main loop?",
      options: [
        "So devices[i]->update(tick) runs each device's own update, whatever its class",
        "So the loop runs faster",
        "So Device can't be instantiated",
        "So the array can hold more devices",
      ],
      answer: 0,
      hints: ["The array holds Device pointers."],
      explanation: "Through a Device*, only a virtual function reaches the derived class's version.",
    },
    {
      kind: "output",
      code: `${HEAD}

${DEVICES}

int main() {
    Heartbeat h(13);
    for (int tick = 3; tick <= 5; tick++) h.update(tick);
    return 0;
}`,
      options: ["#LED 13 OFF\n#LED 13 ON\n#LED 13 OFF", "#LED 13 ON\n#LED 13 OFF\n#LED 13 ON", "#LED 13 ON", "#LED 13 OFF\n#LED 13 OFF\n#LED 13 OFF"],
      hints: ["It writes high only when tick % 4 == 0."],
      explanation: "Tick 3 off, tick 4 on, tick 5 off.",
    },
    {
      kind: "blanks",
      prompt: "Complete the main loop.",
      code: `${HEAD}

${DEVICES}

int main() {
    Blinker a(2, 1);
    TickDisplay t;
    [___] devices[2] = { &a, &t };
    for (int tick = 0; tick < 2; tick++)
        for (int i = 0; i < 2; i++)
            devices[i][___]update(tick);
    return 0;
}`,
      answers: [["Device*"], ["->"]],
      hints: ["An array of base-class pointers.", "Call through a pointer."],
      explanation: "Device* devices[2], and each call is devices[i]->update(tick).",
    },
  ],
  check: [
    {
      kind: "output",
      code: `${HEAD}

${DEVICES}

int main() {
    Blinker a(2, 2);
    TickDisplay t;
    Device* devices[2] = { &t, &a };
    for (int tick = 1; tick <= 3; tick++)
        for (int i = 0; i < 2; i++)
            devices[i]->update(tick);
    return 0;
}`,
      options: ["#SEG 1\n#SEG 2\n#LED 2 ON\n#SEG 3", "#SEG 1\n#LED 2 ON\n#SEG 2\n#SEG 3", "#SEG 1\n#SEG 2\n#SEG 3\n#LED 2 ON", "#LED 2 ON\n#SEG 1\n#SEG 2\n#SEG 3"],
      explanation: "The display comes first in the array, so on each tick it prints before the blinker. The blinker only toggles on tick 2.",
    },
    {
      kind: "compileLine",
      code: `${HEAD}
class Device {
public:
    virtual void update(int tick) { }
};
class Fan : public Device {
public:
    void update() override { cout << "spin" << endl; }
};
int main() { Fan f; Device* d = &f; d->update(1); }`,
      options: [5, 7, 9, 10],
      explanation: "Fan's update takes no tick, so it doesn't match Device::update(int) and override fails on line 9.",
    },
    {
      kind: "write",
      prompt: "The Device base (virtual update(int tick), protected write and pin) is given. Write class Pwm : public Device with Pwm(int pin, int duty) where duty is 0–4: in each group of 4 ticks it is high for the first duty ticks (tick % 4 < duty) and low for the rest. It writes only when its state changes (the first update always writes).",
      starter: `${HEAD}

class Device {
public:
    Device(int pin) : pin(pin) { }
    virtual void update(int tick) { }
    virtual ~Device() { }
protected:
    void write(bool high) { cout << "#LED " << pin << (high ? " ON" : " OFF") << endl; }
    int pin;
};

class Pwm : public Device {
    // write the class here
};
`,
      solution: `${HEAD}

class Device {
public:
    Device(int pin) : pin(pin) { }
    virtual void update(int tick) { }
    virtual ~Device() { }
protected:
    void write(bool high) { cout << "#LED " << pin << (high ? " ON" : " OFF") << endl; }
    int pin;
};

class Pwm : public Device {
public:
    Pwm(int pin, int duty) : Device(pin), duty(duty) { }
    void update(int tick) override {
        bool high = tick % 4 < duty;
        if (first || high != state) { write(high); state = high; first = false; }
    }
private:
    int duty;
    bool state = false, first = true;
};
`,
      tests: [
        { call: "    Pwm p(3, 2);\n    Device* d = &p;\n    for (int t = 0; t < 8; t++) d->update(t);" },
        { call: "    Pwm p(4, 0);\n    for (int t = 0; t < 5; t++) p.update(t);", hidden: true },
        { call: "    Pwm a(2, 4), b(13, 1);\n    Device* all[2] = { &a, &b };\n    for (int t = 0; t < 6; t++) for (int i = 0; i < 2; i++) all[i]->update(t);", hidden: true },
      ],
      points: 5,
      explanation: "update works out the level for this tick and writes only on a change (or the very first time).",
    },
    {
      kind: "choice",
      prompt: "A Device array holds Blinker objects by value: Device devices[2] = { Blinker(2, 1), Blinker(4, 1) };. What happens in the main loop?",
      options: [
        "The elements are sliced to plain Devices, so the empty Device::update runs and nothing blinks",
        "Each Blinker blinks as usual",
        "It doesn't compile",
        "Only the first Blinker blinks",
      ],
      answer: 0,
      explanation: "An array of Device objects can only hold Devices; the Blinker parts are sliced off when copied in.",
    },
    {
      kind: "multi",
      prompt: "Which are costs of making update virtual on a small MCU? Choose all that apply.",
      options: [
        "Each object holds a hidden vptr",
        "Each class with virtual functions needs a vtable in memory",
        "A virtual call reads the vptr and the vtable before jumping",
        "Every function in the program becomes slower",
      ],
      answer: [0, 1, 2],
      explanation: "Only virtual calls pay the extra reads; other functions are unaffected.",
    },
    {
      kind: "output",
      code: `${HEAD}

class Device {
public:
    virtual void update(int tick) { cout << "d" << tick; }
    void run(int n) { for (int t = 0; t < n; t++) update(t); }
};

class Led : public Device {
public:
    void update(int tick) override { cout << "L" << tick; }
};

int main() {
    Led l;
    Device d;
    l.run(2);
    d.run(2);
    cout << endl;
    return 0;
}`,
      options: ["L0L1d0d1", "d0d1d0d1", "L0L1L0L1", "d0d1L0L1"],
      explanation: "run is Device's function, but update is virtual: called on l it reaches Led::update.",
    },
  ],
};

export const CPP_BAB6: CppChapter = {
  chapterTitle: "Chapter 6: Polymorphism I — Virtual Functions",
  lessons: [lesson1, lesson2, lesson3, lesson4],
};

export const CPP_TEST_BAB6: CppChapterTest = {
  title: "Unit Test — Chapter 6: Polymorphism I — Virtual Functions",
  timeLimitMinutes: 45,
  maxAttempts: 2,
  questions: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class A {
public:
    void f() const { cout << "Af "; }
    virtual void g() const { cout << "Ag "; }
};

class B : public A {
public:
    void f() const { cout << "Bf "; }
    void g() const override { cout << "Bg "; }
};

int main() {
    B b;
    A* p = &b;
    p->f(); p->g(); b.f(); b.g();
    cout << endl;
    return 0;
}`),
      options: ["Af Bg Bf Bg ", "Bf Bg Bf Bg ", "Af Ag Bf Bg ", "Af Bg Af Bg "],
      explanation: "f isn't virtual: through A* it is A's. g is virtual: the B's. Calls on b itself use B's versions.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Shape {
public:
    virtual double area() const { return 0; }
};
class Sq : public Shape {
public:
    Sq(double s) : s(s) { }
    double area() override { return s * s; }
private:
    double s;
};
int main() { Sq q(2); cout << q.area(); }`),
      options: [5, 9, 10, 14],
      explanation: "area() without const has a different signature from Shape's, so override fails on line 10.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Op {
public:
    virtual int apply(int x) const { return x; }
};

class Add : public Op {
public:
    Add(int n) : n(n) { }
    int apply(int x) const override { return x + n; }
private:
    int n;
};

class Twice : public Op {
public:
    int apply(int x) const override { return 2 * x; }
};

int main() {
    Add a(3);
    Twice t;
    Op o;
    const Op* steps[4] = { &a, &t, &o, &a };
    int x = 1;
    for (int i = 0; i < 4; i++) x = steps[i]->apply(x);
    cout << x << endl;
    return 0;
}`),
      explanation: "1 + 3 = 4, doubled to 8, unchanged by the base Op, then + 3 = 11.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Pet {
public:
    virtual const char* sound() const { return "?"; }
};

class Cat : public Pet {
public:
    const char* sound() const override { return "meow"; }
};

void a(Pet p) { cout << p.sound() << " "; }
void b(const Pet& p) { cout << p.sound() << " "; }
void c(const Pet* p) { cout << p->sound() << " "; }

int main() {
    Cat cat;
    a(cat); b(cat); c(&cat);
    cout << endl;
    return 0;
}`),
      options: ["? meow meow ", "meow meow meow ", "? ? meow ", "? meow ? "],
      explanation: "a takes the Pet by value, which slices the Cat. b and c keep the Cat.",
    },
    {
      kind: "choice",
      prompt: "Which call uses dynamic binding?",
      options: [
        "ptr->update(), where ptr is a Device* and update is virtual",
        "led.update(), where led is an Led object",
        "ptr->reset(), where reset is not virtual",
        "Device::update() written inside Led",
      ],
      answer: 0,
      explanation: "Only a virtual call through a pointer or reference is bound at run time. A qualified call such as Device::update() is always static.",
    },
    {
      kind: "mistake",
      prompt: "The program should print 25. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Sensor {
public:
    int read() const { return 0; }
};
class Temp : public Sensor {
public:
    int read() const { return 25; }
};
int main() { Temp t; const Sensor& s = t; cout << s.read() << endl; }`),
      wrongLine: 5,
      fixed: "virtual int read() const { return 0; }",
      explanation: "read isn't virtual in the base, so the call through Sensor& binds to Sensor::read.",
    },
    {
      kind: "multi",
      prompt: "Which statements are true? Choose all that apply.",
      options: [
        "An override is virtual even without the virtual keyword",
        "Polymorphism needs a pointer or a reference",
        "A virtual function can't call the base version",
        "A class marked final can't be used as a base class",
      ],
      answer: [0, 1, 3],
      explanation: "An override may call the base version with Base::f().",
    },
    {
      kind: "blanks",
      prompt: "Complete the code so the loop prints each vehicle's own wheel count.",
      code: cpp(`
${TOP}

class Vehicle {
public:
    [___] int wheels() const { return 0; }
};

class Bike : public Vehicle {
public:
    int wheels() const [___] { return 2; }
};

class Car : public Vehicle {
public:
    int wheels() const override { return 4; }
};

int main() {
    Bike b; Car c;
    Vehicle* all[2] = { &b, &c };
    for (int i = 0; i < 2; i++) cout << all[i]->wheels() << " ";
    cout << endl;
    return 0;
}`),
      answers: [["virtual"], ["override"]],
      explanation: "virtual in the base and override in Bike, as Car already does.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Base {
public:
    Base() { cout << "B"; }
    virtual void hello() const { cout << "base"; }
    void greet() const { cout << "["; hello(); cout << "]"; }
};

class Kid : public Base {
public:
    Kid() { cout << "K"; }
    void hello() const override { cout << "kid"; }
};

int main() {
    Kid k;
    k.greet();
    cout << endl;
    return 0;
}`),
      options: ["BK[kid]", "BK[base]", "K[kid]", "BK[basekid]"],
      explanation: "The constructors print B then K. greet is Base's function, but hello is virtual, so the Kid's hello runs.",
    },
    {
      kind: "write",
      prompt: "Write a base class Account (Account(int balance), virtual int fee() const returning 0, void monthEnd() which subtracts fee() from the balance, int balance() const, virtual destructor) and two kinds: Basic (fee 5) and Premium (fee 0 when the balance is at least 1000, otherwise 20).",
      starter: cpp(`
#include <iostream>
using namespace std;

// write Account, Basic and Premium here
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Account {
public:
    Account(int b) : money(b) { }
    virtual int fee() const { return 0; }
    void monthEnd() { money -= fee(); }
    int balance() const { return money; }
    virtual ~Account() { }
private:
    int money;
};

class Basic : public Account {
public:
    Basic(int b) : Account(b) { }
    int fee() const override { return 5; }
};

class Premium : public Account {
public:
    Premium(int b) : Account(b) { }
    int fee() const override { return balance() >= 1000 ? 0 : 20; }
};
`),
      tests: [
        { call: "    Basic a(100);\n    Premium b(1500), c(900);\n    Account* all[3] = { &a, &b, &c };\n    for (int i = 0; i < 3; i++) { all[i]->monthEnd(); cout << all[i]->balance() << \" \"; }\n    cout << endl;" },
        { call: "    Premium p(1010);\n    for (int i = 0; i < 3; i++) p.monthEnd();\n    Account plain(50);\n    plain.monthEnd();\n    cout << p.balance() << \" \" << plain.balance() << endl;", hidden: true },
      ],
      points: 5,
      explanation: "monthEnd is written once in the base and calls the virtual fee(), so each kind charges its own fee.",
    },
    {
      kind: "write",
      prompt: "Write a base class Filter with virtual int process(int x) and a virtual destructor, plus Clamp (Clamp(int lo, int hi), keeps x within lo..hi), Scale (Scale(int k), multiplies by k) and Offset (Offset(int d), adds d). Then write int run(Filter* chain[], int n, int x) that passes x through the filters in order.",
      starter: cpp(`
#include <iostream>
using namespace std;

// write Filter, Clamp, Scale, Offset and run here
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Filter {
public:
    virtual int process(int x) { return x; }
    virtual ~Filter() { }
};

class Clamp : public Filter {
public:
    Clamp(int lo, int hi) : lo(lo), hi(hi) { }
    int process(int x) override { return x < lo ? lo : (x > hi ? hi : x); }
private:
    int lo, hi;
};

class Scale : public Filter {
public:
    Scale(int k) : k(k) { }
    int process(int x) override { return x * k; }
private:
    int k;
};

class Offset : public Filter {
public:
    Offset(int d) : d(d) { }
    int process(int x) override { return x + d; }
private:
    int d;
};

int run(Filter* chain[], int n, int x) {
    for (int i = 0; i < n; i++) x = chain[i]->process(x);
    return x;
}
`),
      tests: [
        { call: "    Offset o(-512);\n    Scale s(2);\n    Clamp c(-100, 100);\n    Filter* chain[3] = { &o, &s, &c };\n    cout << run(chain, 3, 540) << \" \" << run(chain, 3, 600) << endl;" },
        { call: "    Clamp c(0, 10);\n    Offset o(5);\n    Filter* chain[2] = { &c, &o };\n    cout << run(chain, 2, -3) << \" \" << run(chain, 0, 7) << endl;", hidden: true },
      ],
      points: 5,
      explanation: "Each filter overrides process; run only knows about Filter pointers.",
    },
  ],
};
