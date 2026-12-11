/**
 * Chapter 7: Polymorphism II — abstract classes. No lecture deck: our own
 * material (week 5 of KIE1008). MCU Lab: an abstract Peripheral driver
 * interface with several sensors behind it.
 */
import { cpp, md } from "./cpp-build";
import { COMPILE, type CppChapter, type CppChapterTest } from "./cpp-quiz";
import { LEDS, TOP, hv, sv, type Paired } from "./cpp-common";

// ---------------------------------------------------------------------------
// 7.1 Abstract classes and pure virtual functions

const lesson1: Paired = {
  lesson: {
    title: "7.1 Abstract classes and pure virtual functions",
    blocks: [
      md(
        "## A base class that is only a promise",
        "",
        "In Chapter 6, `Device::update()` did nothing and `Shape::area()` returned 0. Those bodies were placeholders: there is no such thing as a plain shape with an area. C++ lets you say so directly with a **pure virtual function**:",
        "",
        "```cpp",
        "class Shape {",
        "public:",
        "    virtual double area() const = 0;   // pure virtual: no body here",
        "    virtual ~Shape() { }",
        "};",
        "```",
        "",
        "- A class with at least one pure virtual function is **abstract**: you **can't make objects** of it. `Shape s;` doesn't compile.",
        "- You **can** still have `Shape*` pointers and `Shape&` references, which is all polymorphism needs.",
        "- A derived class must **override every pure virtual function** to become **concrete** (instantiable). If it leaves one out, it is abstract too.",
        "",
        "An abstract class is a **contract**: *every shape can tell you its area*. The compiler makes sure every concrete shape keeps it.",
        "",
        "> **On a microcontroller.** Driver frameworks define an abstract `Sensor` with `init()` and `read()`. The application is written once against it, and each chip's driver fills in the details."
      ),
      {
        kind: "example",
        lead: "`Shape` is abstract. `Rect` and `Circle` override `area()` and are concrete. `describe()` is an ordinary function in the abstract class that uses the pure virtual one.",
        code: cpp(`
#include <iostream>
using namespace std;

class Shape {
public:
    virtual double area() const = 0;
    virtual const char* name() const = 0;
    void describe() const { cout << name() << " with area " << area() << endl; }
    virtual ~Shape() { }
};

class Rect : public Shape {
public:
    Rect(double w, double h) : w(w), h(h) { }
    double area() const override { return w * h; }
    const char* name() const override { return "rect"; }
private:
    double w, h;
};

class Circle : public Shape {
public:
    Circle(double r) : r(r) { }
    double area() const override { return 3.14 * r * r; }
    const char* name() const override { return "circle"; }
private:
    double r;
};

int main() {
    Rect a(2, 5);
    Circle b(2);
    Shape* all[2] = { &a, &b };
    for (int i = 0; i < 2; i++) all[i]->describe();
    // Shape s;   would not compile: Shape is abstract
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake: forgetting one pure virtual function",
        code: cpp(`
#include <iostream>
using namespace std;

class Sensor {
public:
    virtual bool init() = 0;
    virtual int read() = 0;
    virtual ~Sensor() { }
};

class Light : public Sensor {
public:
    int read() override { return 70; }
};

int main() {
    Light l;
    cout << l.read() << endl;
    return 0;
}`),
        explain: "Light overrides read() but not init(), so it still has a pure virtual function and is abstract: it can't be instantiated. Every pure virtual function needs an override before objects can be made.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Sensor {
public:
    virtual bool init() = 0;
    virtual int read() = 0;
    virtual ~Sensor() { }
};

class Light : public Sensor {
public:
    bool init() override { return true; }
    int read() override { return 70; }
};

int main() {
    Light l;
    cout << l.read() << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: make it abstract",
        task: "Turn `Animal::sound()` into a pure virtual function (Animal makes no sound of its own), and add a `Cow` that says `moo`. Put a `Cow` in the array as the third animal.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Animal {
public:
    virtual const char* sound() const { return "..."; }
    virtual ~Animal() { }
};

class Dog : public Animal {
public:
    const char* sound() const override { return "woof"; }
};

class Cat : public Animal {
public:
    const char* sound() const override { return "meow"; }
};

int main() {
    Dog d; Cat c;
    Animal* all[2] = { &d, &c };
    for (int i = 0; i < 2; i++) cout << all[i]->sound() << endl;
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Animal {
public:
    virtual const char* sound() const = 0;
    virtual ~Animal() { }
};

class Dog : public Animal {
public:
    const char* sound() const override { return "woof"; }
};

class Cat : public Animal {
public:
    const char* sound() const override { return "meow"; }
};

class Cow : public Animal {
public:
    const char* sound() const override { return "moo"; }
};

int main() {
    Dog d; Cat c; Cow w;
    Animal* all[3] = { &d, &c, &w };
    for (int i = 0; i < 3; i++) cout << all[i]->sound() << endl;
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- `virtual T f() = 0;` declares a **pure virtual** function: no body, must be overridden.",
        "- A class with a pure virtual function is **abstract**: no objects, but pointers and references are fine.",
        "- A derived class is **concrete** only once it overrides **every** pure virtual function.",
        "- An abstract class can still have data, constructors and ordinary functions that call the pure virtual ones."
      ),
    ],
  },
  warmup: [
    {
      kind: "choice",
      prompt: "class Shape { public: virtual double area() const = 0; }; Which line compiles?",
      options: ["Shape* p = nullptr;", "Shape s;", "Shape* p = new Shape;", "Shape list[3];"],
      answer: 0,
      hints: ["You can't make objects of an abstract class.", "Pointers are fine."],
      explanation: "Shape is abstract, so no Shape objects can be made, but a Shape pointer can exist.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Coin {
public:
    virtual int cents() const = 0;
    int twice() const { return 2 * cents(); }
    virtual ~Coin() { }
};

class Twenty : public Coin {
public:
    int cents() const override { return 20; }
};

int main() {
    Twenty t;
    const Coin& c = t;
    cout << c.twice() << endl;
    return 0;
}`),
      options: ["40", "0", "20", COMPILE],
      hints: ["twice is an ordinary function of the abstract class.", "It calls the virtual cents()."],
      explanation: "twice calls cents(), which is Twenty's: 2 × 20 = 40.",
    },
    {
      kind: "blanks",
      prompt: "Make speed() a pure virtual function.",
      code: cpp(`
${TOP}

class Motor {
public:
    [___] int speed() const [___];
    virtual ~Motor() { }
};

class Fan : public Motor {
public:
    int speed() const override { return 1200; }
};

int main() {
    Fan f;
    Motor& m = f;
    cout << m.speed() << endl;
    return 0;
}`),
      answers: [["virtual"], ["= 0", "=0"]],
      hints: ["It must be virtual…", "…and end with the pure specifier."],
      explanation: "virtual int speed() const = 0; has no body and makes Motor abstract.",
    },
    {
      kind: "choice",
      prompt: "A class derived from an abstract class overrides only some of its pure virtual functions. What is it?",
      options: ["Still abstract", "Concrete", "A compile error at once", "Automatically final"],
      answer: 0,
      hints: ["Does it still have a pure virtual function?"],
      explanation: "Any remaining pure virtual function keeps the derived class abstract. The error comes only when you try to make an object.",
    },
  ],
  check: [
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Sensor {
public:
    virtual int read() const = 0;
    virtual ~Sensor() { }
};
class Temp : public Sensor {
public:
    int read() const override { return 25; }
};
int main() { Temp t; Sensor* p = &t; Sensor s; }`),
      options: [5, 10, 12, 8],
      explanation: "Temp and the pointer are fine; Sensor s; on line 12 tries to make an object of an abstract class.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Op {
public:
    virtual int apply(int x) const = 0;
    int twiceApplied(int x) const { return apply(apply(x)); }
    virtual ~Op() { }
};

class Inc : public Op {
public:
    int apply(int x) const override { return x + 1; }
};

class Sq : public Op {
public:
    int apply(int x) const override { return x * x; }
};

int main() {
    Inc i; Sq s;
    cout << i.twiceApplied(3) << " " << s.twiceApplied(3) << endl;
    return 0;
}`),
      options: ["5 81", "4 9", "5 9", "8 81"],
      explanation: "Inc applied twice: 3 → 4 → 5. Sq applied twice: 3 → 9 → 81.",
    },
    {
      kind: "multi",
      prompt: "Which are true about an abstract class? Choose all that apply.",
      options: [
        "It can have data members and a constructor",
        "It can have ordinary (non-virtual) member functions",
        "You can make objects of it if you give the constructor arguments",
        "References to it can refer to objects of concrete derived classes",
      ],
      answer: [0, 1, 3],
      explanation: "An abstract class can hold data and ordinary functions, but no object of it can ever be made.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Item {
public:
    Item(int qty) : qty(qty) { }
    virtual int unitPrice() const = 0;
    int total() const { return qty * unitPrice(); }
    virtual ~Item() { }
private:
    int qty;
};

class Pen : public Item {
public:
    Pen(int q) : Item(q) { }
    int unitPrice() const override { return 2; }
};

class Book : public Item {
public:
    Book(int q) : Item(q) { }
    int unitPrice() const override { return 15; }
};

int main() {
    Pen p(4); Book b(3);
    Item* cart[2] = { &p, &b };
    int sum = 0;
    for (int i = 0; i < 2; i++) sum += cart[i]->total();
    cout << sum << endl;
    return 0;
}`),
      explanation: "4 pens at 2 = 8, 3 books at 15 = 45. 8 + 45 = 53.",
    },
    {
      kind: "mistake",
      prompt: "The program should print 3. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Shape {
public:
    virtual int sides() const = 0; virtual ~Shape() { }
};
class Tri : public Shape {
public:
    int sides() const override { return 3; }
};
int main() { Tri t; Shape s = t; cout << s.sides() << endl; }`),
      wrongLine: 11,
      fixed: "int main() { Tri t; Shape& s = t; cout << s.sides() << endl; }",
      explanation: "Shape s = t; tries to make a Shape object (a sliced copy), which an abstract class can't have. Use a reference.",
    },
    {
      kind: "write",
      prompt: "Write an abstract class Payment with pure virtual int fee(int amount) const and const char* method() const, an ordinary void pay(int amount) const printing <method>: <amount> + <fee>, and a virtual destructor. Then write Card (fee 2% of the amount, rounded down; method \"card\") and Cash (fee 0; method \"cash\").",
      starter: cpp(`
#include <iostream>
using namespace std;

// write Payment, Card and Cash here
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Payment {
public:
    virtual int fee(int amount) const = 0;
    virtual const char* method() const = 0;
    void pay(int amount) const { cout << method() << ": " << amount << " + " << fee(amount) << endl; }
    virtual ~Payment() { }
};

class Card : public Payment {
public:
    int fee(int amount) const override { return amount * 2 / 100; }
    const char* method() const override { return "card"; }
};

class Cash : public Payment {
public:
    int fee(int) const override { return 0; }
    const char* method() const override { return "cash"; }
};
`),
      tests: [
        { call: "    Card c; Cash m;\n    const Payment* all[2] = { &c, &m };\n    for (int i = 0; i < 2; i++) all[i]->pay(250);" },
        { call: "    Card c;\n    c.pay(49);\n    c.pay(1000);", hidden: true },
      ],
      points: 4,
      explanation: "Payment is abstract; pay is written once and uses the two pure virtual functions, which Card and Cash override.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 7.2 Virtual destructors

const DTOR_TRACE = cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    Device() { cout << "Device on" << endl; }
    ~Device() { cout << "Device off" << endl; }
};

class Logger : public Device {
public:
    Logger() : buffer(new int[64]) { cout << "Logger: 64 slots" << endl; }
    ~Logger() { delete[] buffer; cout << "Logger: freed" << endl; }
private:
    int* buffer;
};

int main() {
    Device* d = new Logger;
    delete d;
    return 0;
}`);

const lesson2: Paired = {
  lesson: {
    title: "7.2 Virtual destructors",
    blocks: [
      md(
        "## delete through a base pointer",
        "",
        "Polymorphic objects usually live on the heap and are handled through base pointers, so they are also **deleted** through base pointers: `delete d;` where `d` is a `Device*`.",
        "",
        "`delete` runs the destructor first. If `Device`'s destructor is **not virtual**, the call is bound statically, to `~Device()`, and the derived class's destructor **never runs**. Anything it should release (heap memory, a pin, a file) is leaked. Formally, the C++ standard calls this **undefined behaviour**: anything may happen. In practice, step through and see what this compiler does."
      ),
      {
        kind: "trace",
        title: "Without a virtual destructor, ~Logger never runs",
        code: DTOR_TRACE,
        steps: [
          { line: 19, also: 6, note: "new Logger builds the Device part first.", stack: [sv("d", "Device*", "0x6b0", "new")], heap: [hv("0x6b0", "Logger", "Device part", "new")], arrows: [{ from: "d", to: "0x6b0" }], output: "Device on\n" },
          { line: 19, also: 12, note: "Then Logger's constructor, which allocates a buffer on the heap.", stack: [sv("d", "Device*", "0x6b0")], heap: [hv("0x6b0", "Logger", "buffer → 0x9c0", "changed"), hv("0x9c0", "int[64]", "log buffer", "new")], arrows: [{ from: "d", to: "0x6b0" }, { from: "0x6b0", to: "0x9c0" }], output: "Device on\nLogger: 64 slots\n" },
          { line: 20, also: 7, note: "delete d: d is a Device* and ~Device isn't virtual, so only ~Device runs. ~Logger is skipped.", stack: [sv("d", "Device*", "0x6b0")], heap: [hv("0x6b0", "Logger", "freed", "gone"), hv("0x9c0", "int[64]", "leaked!", "changed")], arrows: [{ from: "d", to: "0x6b0", dangling: true }], output: "Device on\nLogger: 64 slots\nDevice off\n" },
          { line: 21, note: "The program ends with the buffer still allocated and nothing pointing at it: a leak.", stack: [sv("d", "Device*", "0x6b0")], heap: [hv("0x9c0", "int[64]", "leaked!", "changed")], arrows: [], output: "Device on\nLogger: 64 slots\nDevice off\n" },
        ],
      },
      md(
        "## The rule",
        "",
        "> **If a class has any virtual function, give it a virtual destructor.**",
        "",
        "```cpp",
        "class Device {",
        "public:",
        "    virtual ~Device() { }      // now delete through a Device* runs ~Logger, then ~Device",
        "};",
        "```",
        "",
        "Derived destructors are then virtual automatically. That is why every base class in Chapter 6 had a `virtual ~Device() { }`, even an empty one.",
        "",
        "## Virtual calls in constructors",
        "",
        "One more surprise. While a base constructor runs, the derived part **doesn't exist yet**, so a virtual call inside a base constructor (or destructor) runs the **base** version, never the derived one. Don't rely on virtual calls there."
      ),
      {
        kind: "mistake",
        title: "Mistake: a non-virtual destructor in a polymorphic base",
        code: cpp(`
#include <iostream>
using namespace std;

class Sensor {
public:
    virtual int read() const { return 0; }
    ~Sensor() { cout << "sensor closed" << endl; }
};

class Camera : public Sensor {
public:
    int read() const override { return 1; }
    ~Camera() { cout << "camera powered down" << endl; }
};

int main() {
    Sensor* s = new Camera;
    cout << s->read() << endl;
    delete s;
    return 0;
}`),
        explain: "Sensor has virtual functions but a non-virtual destructor, so delete s runs only ~Sensor: the camera is never powered down. Make the base destructor virtual.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Sensor {
public:
    virtual int read() const { return 0; }
    virtual ~Sensor() { cout << "sensor closed" << endl; }
};

class Camera : public Sensor {
public:
    int read() const override { return 1; }
    ~Camera() { cout << "camera powered down" << endl; }
};

int main() {
    Sensor* s = new Camera;
    cout << s->read() << endl;
    delete s;
    return 0;
}`),
      },
      {
        kind: "example",
        lead: "A virtual call in a base constructor runs the base version: the `Led` part doesn't exist yet.",
        code: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    Device() { cout << "built as " << kind() << endl; }
    virtual const char* kind() const { return "device"; }
    virtual ~Device() { }
};

class Led : public Device {
public:
    Led() { cout << "now a " << kind() << endl; }
    const char* kind() const override { return "led"; }
};

int main() {
    Led l;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: clean up a mixed list",
        task: "The program makes three devices with `new` and never deletes them. Delete them all through the `Device*` array, and fix `Device` so each one's own destructor runs.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    virtual void update() = 0;
    ~Device() { }
};

class Led : public Device {
public:
    void update() override { cout << "led" << endl; }
    ~Led() { cout << "led released" << endl; }
};

class Fan : public Device {
public:
    void update() override { cout << "fan" << endl; }
    ~Fan() { cout << "fan released" << endl; }
};

int main() {
    Device* all[3] = { new Led, new Fan, new Led };
    for (int i = 0; i < 3; i++) all[i]->update();
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Device {
public:
    virtual void update() = 0;
    virtual ~Device() { }
};

class Led : public Device {
public:
    void update() override { cout << "led" << endl; }
    ~Led() { cout << "led released" << endl; }
};

class Fan : public Device {
public:
    void update() override { cout << "fan" << endl; }
    ~Fan() { cout << "fan released" << endl; }
};

int main() {
    Device* all[3] = { new Led, new Fan, new Led };
    for (int i = 0; i < 3; i++) all[i]->update();
    for (int i = 0; i < 3; i++) delete all[i];
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- Deleting a derived object through a base pointer whose destructor isn't virtual is **undefined behaviour**; in practice the derived destructor is skipped and its resources leak.",
        "- **Any class with a virtual function needs a virtual destructor.**",
        "- Inside a base constructor or destructor, virtual calls run the **base** version."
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
    virtual ~Base() { cout << "~Base "; }
};

class Kid : public Base {
public:
    ~Kid() { cout << "~Kid "; }
};

int main() {
    Base* p = new Kid;
    delete p;
    cout << endl;
    return 0;
}`),
      options: ["~Kid ~Base ", "~Base ", "~Base ~Kid ", "~Kid "],
      hints: ["The base destructor is virtual.", "Derived destructor first, then base."],
      explanation: "With a virtual destructor, delete runs ~Kid and then ~Base.",
    },
    {
      kind: "choice",
      prompt: "When should a class have a virtual destructor?",
      options: [
        "Whenever it has any virtual function (it will be used through base pointers)",
        "Only when it allocates memory",
        "Never: destructors can't be virtual",
        "Only when it is abstract",
      ],
      answer: 0,
      hints: ["What happens when a derived object is deleted through a base pointer?"],
      explanation: "A polymorphic base may be deleted through a base pointer; a virtual destructor makes that run the right destructors.",
    },
    {
      kind: "blanks",
      prompt: "Make deleting through the base pointer safe.",
      code: cpp(`
${TOP}

class Port {
public:
    virtual void send(int b) = 0;
    [___] ~Port() { cout << "port closed" << endl; }
};

class Uart : public Port {
public:
    void send(int b) override { cout << "tx " << b << endl; }
    ~Uart() { cout << "uart off" << endl; }
};

int main() {
    Port* p = new Uart;
    p->send(65);
    [___] p;
    return 0;
}`),
      answers: [["virtual"], ["delete"]],
      hints: ["The destructor needs the same keyword as send.", "Free the object."],
      explanation: "virtual ~Port() makes delete p run ~Uart and then ~Port.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class A {
public:
    A() { who(); }
    virtual void who() const { cout << "A"; }
    virtual ~A() { }
};

class B : public A {
public:
    B() { who(); }
    void who() const override { cout << "B"; }
};

int main() {
    B b;
    cout << endl;
    return 0;
}`),
      options: ["AB", "BB", "B", "AA"],
      hints: ["While A's constructor runs, the B part doesn't exist yet."],
      explanation: "In A's constructor the object is still only an A, so A::who runs. In B's constructor, B::who runs.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Res {
public:
    Res(const char* n) : name(n) { cout << "+" << name << " "; }
    ~Res() { cout << "-" << name << " "; }
private:
    const char* name;
};

class Base {
public:
    virtual ~Base() { cout << "~Base "; }
private:
    Res r{"b"};
};

class Kid : public Base {
public:
    ~Kid() { cout << "~Kid "; }
private:
    Res k{"k"};
};

int main() {
    Base* p = new Kid;
    delete p;
    cout << endl;
    return 0;
}`),
      options: ["+b +k ~Kid -k ~Base -b ", "+b +k ~Kid ~Base -k -b ", "+k +b ~Kid -k ~Base -b ", "+b +k ~Base -b "],
      explanation: "Construction: Base's member b, then Kid's member k. Destruction through the virtual destructor: ~Kid's body, Kid's member k, ~Base's body, Base's member b.",
    },
    {
      kind: "choice",
      prompt: "class Base { public: virtual void f(); ~Base(); }; Base* p = new Derived; delete p; What does the C++ standard say about this?",
      options: [
        "It is undefined behaviour, because Base's destructor isn't virtual",
        "It is fine: ~Derived and ~Base both run",
        "It doesn't compile",
        "Only ~Derived runs",
      ],
      answer: 0,
      explanation: "Deleting through a base pointer requires a virtual destructor; without one the behaviour is undefined (in practice ~Derived is usually skipped).",
    },
    {
      kind: "mistake",
      prompt: "The program should print motor stopped. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Device {
public:
    virtual void run() = 0; ~Device() { }
};
class Motor : public Device {
public:
    void run() override { } ~Motor() { cout << "motor stopped" << endl; }
};
int main() { Device* d = new Motor; d->run(); delete d; }`),
      wrongLine: 5,
      fixed: "virtual void run() = 0; virtual ~Device() { }",
      explanation: "Device's destructor isn't virtual, so delete d never reaches ~Motor.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Shape {
public:
    Shape() { cout << "new " << name() << ", "; }
    virtual const char* name() const { return "shape"; }
    void show() const { cout << name() << endl; }
    virtual ~Shape() { }
};

class Star : public Shape {
public:
    const char* name() const override { return "star"; }
};

int main() {
    Star s;
    s.show();
    return 0;
}`),
      options: ["new shape, star", "new star, star", "new shape, shape", "new star, shape"],
      explanation: "During Shape's constructor the object is still a Shape, so name() gives shape. Afterwards, show() reaches Star::name.",
    },
    {
      kind: "multi",
      prompt: "Which statements are true? Choose all that apply.",
      options: [
        "A destructor can be virtual",
        "A constructor can be virtual",
        "If the base destructor is virtual, derived destructors are virtual too",
        "A pure virtual destructor still needs a body",
      ],
      answer: [0, 2, 3],
      explanation: "Constructors can't be virtual. A pure virtual destructor (virtual ~B() = 0;) still needs a body, since every derived destructor calls it.",
    },
    {
      kind: "write",
      prompt: "Write an abstract class Buffer (pure virtual int capacity() const, virtual destructor printing buffer gone) and a class IntBuffer : public Buffer with IntBuffer(int n), which allocates an int array of n with new, int capacity() const, and a destructor that frees it and prints freed <n>. Code like Buffer* b = new IntBuffer(8); delete b; must run both destructors.",
      starter: cpp(`
#include <iostream>
using namespace std;

// write Buffer and IntBuffer here
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Buffer {
public:
    virtual int capacity() const = 0;
    virtual ~Buffer() { cout << "buffer gone" << endl; }
};

class IntBuffer : public Buffer {
public:
    IntBuffer(int n) : n(n), data(new int[n]) { }
    int capacity() const override { return n; }
    ~IntBuffer() { delete[] data; cout << "freed " << n << endl; }
private:
    int n;
    int* data;
};
`),
      tests: [
        { call: "    Buffer* b = new IntBuffer(8);\n    cout << b->capacity() << endl;\n    delete b;" },
        { call: "    Buffer* all[2] = { new IntBuffer(1), new IntBuffer(32) };\n    for (int i = 0; i < 2; i++) delete all[i];", hidden: true },
      ],
      points: 4,
      explanation: "The virtual destructor in Buffer makes delete through a Buffer* run ~IntBuffer (free and report) and then ~Buffer.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 7.3 Interfaces and what polymorphism costs

const lesson3: Paired = {
  lesson: {
    title: "7.3 Interfaces and what polymorphism costs",
    blocks: [
      md(
        "## Interface classes",
        "",
        "An abstract class with **only** pure virtual functions (and a virtual destructor) is called an **interface**: it says *what* can be done and nothing about *how*. A class can implement several interfaces by inheriting from each, since none of them brings data along (so there is no diamond trouble).",
        "",
        "```cpp",
        "class Readable { public: virtual int read() = 0;        virtual ~Readable() { } };",
        "class Writable { public: virtual void write(int v) = 0; virtual ~Writable() { } };",
        "",
        "class Eeprom : public Readable, public Writable { … };   // can do both",
        "class Thermometer : public Readable { … };              // read only",
        "```",
        "",
        "Functions then ask for exactly what they need: a logger takes a `Readable&`, and works with an EEPROM, a thermometer, or anything readable written next year."
      ),
      {
        kind: "example",
        lead: "Two interfaces. `copyAll` only needs something readable and something writable.",
        code: cpp(`
#include <iostream>
using namespace std;

class Readable {
public:
    virtual int read() = 0;
    virtual ~Readable() { }
};

class Writable {
public:
    virtual void write(int v) = 0;
    virtual ~Writable() { }
};

class Counter : public Readable {
public:
    int read() override { return n++; }
private:
    int n = 10;
};

class Eeprom : public Readable, public Writable {
public:
    int read() override { return cells[pos++ % 4]; }
    void write(int v) override { cells[pos++ % 4] = v; }
    void rewind() { pos = 0; }
private:
    int cells[4] = { 0, 0, 0, 0 };
    int pos = 0;
};

void copyAll(Readable& from, Writable& to, int n) {
    for (int i = 0; i < n; i++) to.write(from.read());
}

int main() {
    Counter c;
    Eeprom rom;
    copyAll(c, rom, 4);
    rom.rewind();
    for (int i = 0; i < 4; i++) cout << rom.read() << " ";
    cout << endl;
    return 0;
}`),
      },
      md(
        "## Asking what an object really is: dynamic_cast",
        "",
        "Sometimes you hold a `Readable*` and need to know whether it is also `Writable`. **`dynamic_cast`** checks at run time: it returns a valid pointer if the object really is of the target type, and `nullptr` if not. It only works on polymorphic classes (with at least one virtual function).",
        "",
        "```cpp",
        "if (Writable* w = dynamic_cast<Writable*>(r)) w->write(0);",
        "```",
        "",
        "Use it sparingly: needing it often means a virtual function is missing from the interface."
      ),
      {
        kind: "example",
        lead: "Only the devices that really are `Writable` get cleared.",
        code: cpp(`
#include <iostream>
using namespace std;

class Readable { public: virtual int read() = 0; virtual ~Readable() { } };
class Writable { public: virtual void write(int v) = 0; virtual ~Writable() { } };

class Sensor : public Readable {
public:
    int read() override { return 42; }
};

class Register : public Readable, public Writable {
public:
    int read() override { return value; }
    void write(int v) override { value = v; }
private:
    int value = 7;
};

int main() {
    Sensor s;
    Register r;
    Readable* all[2] = { &s, &r };
    for (int i = 0; i < 2; i++) {
        if (Writable* w = dynamic_cast<Writable*>(all[i])) w->write(0);
        cout << all[i]->read() << endl;
    }
    return 0;
}`),
      },
      md(
        "## What it costs on a small MCU",
        "",
        "Virtual functions are not free, and on a microcontroller with 2 KB of RAM it is worth knowing the bill:",
        "",
        "| Cost | Where | Typical size |",
        "|---|---|---|",
        "| a **vptr** in every object | RAM | one pointer: 2–4 bytes on an MCU, 8 on a PC |",
        "| a **vtable** per class | flash | one pointer per virtual function |",
        "| a virtual **call** | time | two extra memory reads, and the compiler can't inline it |",
        "",
        "The example shows the vptr on this (64-bit) machine: the same two `int`s, with and without a virtual function.",
        "",
        "For a handful of drivers this is nothing. In a tight interrupt routine called 100 000 times a second, or for thousands of tiny objects, embedded programmers sometimes avoid virtual functions (C++ **templates** can choose the function at compile time instead; that comes in a later course). Measure before worrying."
      ),
      {
        kind: "example",
        lead: "`sizeof` shows the hidden vptr.",
        code: cpp(`
#include <iostream>
using namespace std;

class Plain {
    int a, b;
public:
    int sum() const { return a + b; }
};

class Virtual {
    int a, b;
public:
    virtual int sum() const { return a + b; }
};

int main() {
    cout << "plain:   " << sizeof(Plain) << " bytes" << endl;
    cout << "virtual: " << sizeof(Virtual) << " bytes" << endl;
    return 0;
}`),
      },
      {
        kind: "mistake",
        title: "Mistake: dynamic_cast on a class with no virtual functions",
        code: cpp(`
#include <iostream>
using namespace std;

class Device { };
class Led : public Device { };

int main() {
    Led l;
    Device* d = &l;
    Led* back = dynamic_cast<Led*>(d);
    cout << (back != nullptr) << endl;
    return 0;
}`),
        explain: "dynamic_cast needs run-time type information, which only polymorphic classes (with a virtual function) carry. Device has none, so the downcast doesn't compile. Giving Device a virtual destructor is enough.",
        fix: cpp(`
#include <iostream>
using namespace std;

class Device { public: virtual ~Device() { } };
class Led : public Device { };

int main() {
    Led l;
    Device* d = &l;
    Led* back = dynamic_cast<Led*>(d);
    cout << (back != nullptr) << endl;
    return 0;
}`),
      },
      {
        kind: "try",
        title: "Try it: a printable interface",
        task: "Write an interface `Printable` with `virtual void print() const = 0;` and a virtual destructor. Make both `Temp` and `Clock` implement it, then print both through the `Printable*` array in `main`.",
        starterCode: cpp(`
#include <iostream>
using namespace std;

class Temp {
public:
    Temp(int c) : c(c) { }
private:
    int c;
};

class Clock {
public:
    Clock(int h, int m) : h(h), m(m) { }
private:
    int h, m;
};

int main() {
    Temp t(28);
    Clock k(9, 45);
    // Printable* all[2] = { &t, &k };
    // for (int i = 0; i < 2; i++) all[i]->print();
    return 0;
}`),
        solution: cpp(`
#include <iostream>
using namespace std;

class Printable {
public:
    virtual void print() const = 0;
    virtual ~Printable() { }
};

class Temp : public Printable {
public:
    Temp(int c) : c(c) { }
    void print() const override { cout << c << " C" << endl; }
private:
    int c;
};

class Clock : public Printable {
public:
    Clock(int h, int m) : h(h), m(m) { }
    void print() const override { cout << h << ":" << m << endl; }
private:
    int h, m;
};

int main() {
    Temp t(28);
    Clock k(9, 45);
    Printable* all[2] = { &t, &k };
    for (int i = 0; i < 2; i++) all[i]->print();
    return 0;
}`),
      },
      md(
        "## Summary",
        "",
        "- An **interface** is an abstract class of pure virtual functions only; a class can implement several.",
        "- `dynamic_cast<T*>(p)` checks the real type at run time and gives `nullptr` if it doesn't match; it needs a polymorphic class.",
        "- Polymorphism costs a **vptr per object**, a **vtable per class** and two reads per call: usually worth it, but know it on tiny MCUs."
      ),
    ],
  },
  warmup: [
    {
      kind: "choice",
      prompt: "What is an interface class in C++?",
      options: [
        "An abstract class with only pure virtual functions (and a virtual destructor)",
        "Any class with a header file",
        "A class with only public data",
        "A class marked final",
      ],
      answer: 0,
      hints: ["It says what can be done, not how."],
      explanation: "An interface declares only pure virtual functions; implementations come from derived classes.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Shape { public: virtual ~Shape() { } };
class Circle : public Shape { };
class Square : public Shape { };

int main() {
    Circle c;
    Square s;
    Shape* all[2] = { &c, &s };
    for (int i = 0; i < 2; i++)
        cout << (dynamic_cast<Circle*>(all[i]) != nullptr);
    cout << endl;
    return 0;
}`),
      options: ["10", "11", "01", "00"],
      hints: ["dynamic_cast gives nullptr when the object isn't a Circle."],
      explanation: "The first object is a Circle (1); the second is a Square, so the cast gives nullptr (0).",
    },
    {
      kind: "blanks",
      prompt: "Make Fram implement both interfaces.",
      code: cpp(`
${TOP}

class Readable { public: virtual int read() = 0; virtual ~Readable() { } };
class Writable { public: virtual void write(int v) = 0; virtual ~Writable() { } };

class Fram : public Readable, [___] [___] {
public:
    int read() override { return v; }
    void write(int x) override { v = x; }
private:
    int v = 0;
};

int main() {
    Fram f;
    f.write(9);
    cout << f.read() << endl;
    return 0;
}`),
      answers: [["public"], ["Writable"]],
      hints: ["List the second base after a comma, with its access."],
      explanation: "class Fram : public Readable, public Writable { … };",
    },
    {
      kind: "choice",
      prompt: "Which cost does a class pay per object for having a virtual function?",
      options: ["A hidden vptr", "A copy of the vtable", "A copy of every member function", "Nothing"],
      answer: 0,
      hints: ["The table is shared by the class."],
      explanation: "Each object stores one vptr; the vtable is one per class.",
    },
  ],
  check: [
    {
      kind: "output",
      code: cpp(`
${TOP}

class Readable { public: virtual int read() = 0; virtual ~Readable() { } };
class Writable { public: virtual void write(int v) = 0; virtual ~Writable() { } };

class Cell : public Readable, public Writable {
public:
    int read() override { return v; }
    void write(int x) override { v += x; }
private:
    int v = 1;
};

class Fixed : public Readable {
public:
    int read() override { return 5; }
};

int main() {
    Cell c; Fixed f;
    Readable* all[3] = { &c, &f, &c };
    int sum = 0;
    for (int i = 0; i < 3; i++) {
        if (Writable* w = dynamic_cast<Writable*>(all[i])) w->write(10);
        sum += all[i]->read();
    }
    cout << sum << endl;
    return 0;
}`),
      options: ["37", "27", "17", "16"],
      explanation: "First Cell: 1 + 10 = 11. Fixed reads 5 (it isn't Writable). Cell again: 11 + 10 = 21. 11 + 5 + 21 = 37.",
    },
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Base { };
class Kid : public Base { };
int main() {
    Kid k;
    Base* b = &k;
    Kid* again = dynamic_cast<Kid*>(b);
    return 0;
}`),
      options: [4, 5, 7, 8],
      explanation: "Base isn't polymorphic (no virtual function), so dynamic_cast from Base* fails on line 8.",
    },
    {
      kind: "multi",
      prompt: "Which are true about using virtual functions on a microcontroller? Choose all that apply.",
      options: [
        "Every object of a polymorphic class carries a vptr in RAM",
        "The vtables are stored once per class, usually in flash",
        "A virtual call usually can't be inlined",
        "Virtual functions can't be used on microcontrollers",
      ],
      answer: [0, 1, 2],
      explanation: "They work on MCUs; you just pay a pointer per object, a table per class and an indirect call.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Plain { int a; char c; };
class Poly { int a; char c; public: virtual ~Poly() { } };

int main() {
    cout << (sizeof(Poly) > sizeof(Plain)) << endl;
    return 0;
}`),
      explanation: "The polymorphic class has a hidden vptr, so it is bigger: the comparison prints 1.",
    },
    {
      kind: "choice",
      prompt: "Your code is full of if (dynamic_cast<Led*>(d)) … else if (dynamic_cast<Fan*>(d)) …. What does that usually suggest?",
      options: [
        "A virtual function is missing from the base class",
        "The classes need more data members",
        "dynamic_cast should be replaced by static_cast",
        "The base class should not have a virtual destructor",
      ],
      answer: 0,
      explanation: "Asking each object its type and branching is what virtual functions do for you. Add a virtual function and let each class answer.",
    },
    {
      kind: "write",
      prompt: "Write two interfaces, Switchable (virtual void on() = 0, virtual void off() = 0) and Measurable (virtual int value() const = 0), each with a virtual destructor. Then write Heater : public Switchable, public Measurable: on/off set its state, and value() is 60 when on and 20 when off. Finally write int countOn(Measurable* list[], int n, int threshold) counting the items whose value is above threshold.",
      starter: cpp(`
#include <iostream>
using namespace std;

// write Switchable, Measurable, Heater and countOn here
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Switchable {
public:
    virtual void on() = 0;
    virtual void off() = 0;
    virtual ~Switchable() { }
};

class Measurable {
public:
    virtual int value() const = 0;
    virtual ~Measurable() { }
};

class Heater : public Switchable, public Measurable {
public:
    void on() override { lit = true; }
    void off() override { lit = false; }
    int value() const override { return lit ? 60 : 20; }
private:
    bool lit = false;
};

int countOn(Measurable* list[], int n, int threshold) {
    int c = 0;
    for (int i = 0; i < n; i++) if (list[i]->value() > threshold) c++;
    return c;
}
`),
      tests: [
        { call: "    Heater a, b, c;\n    a.on(); c.on();\n    Measurable* all[3] = { &a, &b, &c };\n    cout << countOn(all, 3, 30) << endl;" },
        { call: "    Heater h;\n    Switchable& s = h;\n    s.on(); s.off(); s.on();\n    Measurable* one[1] = { &h };\n    cout << h.value() << \" \" << countOn(one, 1, 60) << endl;", hidden: true },
      ],
      points: 4,
      explanation: "Heater implements both interfaces; countOn needs only the Measurable part.",
    },
  ],
};

// ---------------------------------------------------------------------------
// 7.4 MCU Lab: a peripheral driver interface

const PERIPHERALS = `class Peripheral {
public:
    virtual ~Peripheral() { }
    virtual bool init() = 0;
    virtual int read() = 0;
    virtual const char* name() const = 0;
    virtual int limit() const { return 100; }
};

class TempSensor : public Peripheral {
public:
    bool init() override { cout << "temp: ADC channel 0" << endl; return true; }
    int read() override { return samples[next++ % 4]; }
    const char* name() const override { return "temp"; }
    int limit() const override { return 30; }
    ~TempSensor() { cout << "temp released" << endl; }
private:
    int samples[4] = { 24, 29, 33, 31 };
    int next = 0;
};

class Button : public Peripheral {
public:
    bool init() override { cout << "button: pull-up on pin 7" << endl; return true; }
    int read() override { return pressed[next++ % 4]; }
    const char* name() const override { return "button"; }
    int limit() const override { return 0; }
    ~Button() { cout << "button released" << endl; }
private:
    int pressed[4] = { 0, 1, 0, 0 };
    int next = 0;
};`;

const MONITOR = `int main() {
    Peripheral* parts[2] = { new TempSensor, new Button };
    for (int i = 0; i < 2; i++) parts[i]->init();

    for (int poll = 0; poll < 4; poll++) {
        int alarms = 0;
        for (int i = 0; i < 2; i++) {
            int v = parts[i]->read();
            cout << parts[i]->name() << " " << v << endl;
            if (v > parts[i]->limit()) alarms++;
        }
        cout << "#SEG " << alarms << endl;
        cout << "#LED 2 " << (alarms > 0 ? "ON" : "OFF") << endl;
    }

    for (int i = 0; i < 2; i++) delete parts[i];
    return 0;
}`;

const HEAD = "#include <iostream>\nusing namespace std;";

const DEMO = `${HEAD}\n\n${PERIPHERALS}\n\n${MONITOR}`;

const P1 = `class Peripheral {
public:
    virtual ~Peripheral() { }
    virtual bool init() = 0;
    virtual int read() = 0;
    virtual const char* name() const = 0;
};

class TempSensor : public Peripheral {
public:
    bool init() override { cout << "temp: ADC channel 0" << endl; return true; }
    int read() override { return samples[next++ % 4]; }
    const char* name() const override { return "temp"; }
private:
    int samples[4] = { 24, 29, 33, 31 };
    int next = 0;
};`;

const P2 = `${P1}

class Button : public Peripheral {
public:
    bool init() override { cout << "button: pull-up on pin 7" << endl; return true; }
    int read() override { return pressed[next++ % 4]; }
    const char* name() const override { return "button"; }
private:
    int pressed[4] = { 0, 1, 0, 0 };
    int next = 0;
};`;

const P3 = P2.replace("    virtual const char* name() const = 0;\n};", "    virtual const char* name() const = 0;\n    virtual int limit() const { return 100; }\n};")
  .replace("    const char* name() const override { return \"temp\"; }\n", "    const char* name() const override { return \"temp\"; }\n    int limit() const override { return 30; }\n")
  .replace("    const char* name() const override { return \"button\"; }\n", "    const char* name() const override { return \"button\"; }\n    int limit() const override { return 0; }\n");

const M1 = `    Peripheral* p = new TempSensor;
    p->init();
    for (int poll = 0; poll < 4; poll++) cout << p->name() << " " << p->read() << endl;
    delete p;`;

const M2 = `    Peripheral* parts[2] = { new TempSensor, new Button };
    for (int i = 0; i < 2; i++) parts[i]->init();
    for (int poll = 0; poll < 4; poll++)
        for (int i = 0; i < 2; i++)
            cout << parts[i]->name() << " " << parts[i]->read() << endl;
    for (int i = 0; i < 2; i++) delete parts[i];`;

const M3 = MONITOR.replace(/^int main\(\) \{\n/, "").replace(/\n    return 0;\n\}$/, "");

const step = (cls: string, main: string) => `${HEAD}\n\n${cls}\n\nint main() {\n${main}\n    return 0;\n}`;

const lesson4: Paired = {
  lesson: {
    title: "7.4 MCU Lab: a peripheral driver interface",
    blocks: [
      md(
        "## Write the application once",
        "",
        "A monitoring board polls its sensors, decides whether anything is out of range, and raises an alarm. The **application** shouldn't care whether a reading came from a temperature chip on the ADC or a button on a GPIO pin. So it talks only to an **abstract driver interface**:",
        "",
        "```cpp",
        "class Peripheral {",
        "public:",
        "    virtual ~Peripheral() { }              // drivers are deleted through Peripheral*",
        "    virtual bool init() = 0;               // every driver must say how to start",
        "    virtual int read() = 0;                // …and how to read",
        "    virtual const char* name() const = 0;",
        "    virtual int limit() const { return 100; }   // a default the drivers may override",
        "};",
        "```",
        "",
        "- Three **pure virtual** functions: no driver can forget them.",
        "- `limit()` is **virtual with a default**: drivers override it only if they need to.",
        "- The **virtual destructor** releases each driver properly when the monitor shuts down.",
        "",
        "Run it. The display shows how many readings are over their limit on each poll; the red LED lights while any are. The readings are simulated, but on a real board only the drivers would change."
      ),
      { kind: "board", title: "A sensor monitor", starterCode: DEMO, leds: LEDS, segment: true },
      md("## Build it yourself"),
      {
        kind: "guided",
        title: "MCU Lab: the Peripheral interface",
        intro: "Build the interface, two drivers and the monitor. Do one step, press **✓ Check step**, and the next one opens.",
        starterCode: step("// step 1: Peripheral and TempSensor go here", "    // step 1: make a TempSensor with new, init it, read it 4 times, delete it"),
        steps: [
          {
            title: "The interface and one driver",
            instructions: "Write the abstract `class Peripheral` with a virtual destructor and three **pure virtual** functions: `bool init()`, `int read()` and `const char* name() const`.\n\nWrite `class TempSensor : public Peripheral`. `init()` prints `temp: ADC channel 0` and returns true; `read()` returns the next of the samples `{ 24, 29, 33, 31 }` (keep an index, wrap with `% 4`); `name()` returns `\"temp\"`.\n\nIn `main`: `Peripheral* p = new TempSensor;`, call `init()`, then print `name()`, a space and `read()` four times, then `delete p;`.",
            hints: ["virtual int read() = 0;", "int read() override { return samples[next++ % 4]; }"],
            codeChecks: [
              { pattern: "virtual\\s+int\\s+read\\s*\\(\\s*\\)\\s*=\\s*0", message: "Make read() pure virtual: = 0" },
              { pattern: "virtual\\s*~\\s*Peripheral", message: "Give Peripheral a virtual destructor" },
            ],
            solution: step(P1, M1),
          },
          {
            title: "A second driver",
            instructions: "Write `class Button : public Peripheral`: `init()` prints `button: pull-up on pin 7`, `read()` returns the next of `{ 0, 1, 0, 0 }` (1 means pressed), `name()` returns `\"button\"`.\n\nReplace `main`'s body: an array `Peripheral* parts[2] = { new TempSensor, new Button };`, init both, then 4 polls that print each part's name and reading, then delete both.",
            hints: ["for (int i = 0; i < 2; i++) parts[i]->init();", "for (int i = 0; i < 2; i++) delete parts[i];"],
            codeChecks: [{ pattern: "class\\s+Button\\s*:\\s*public\\s+Peripheral", message: "Make Button implement Peripheral" }],
            solution: step(P2, M2),
          },
          {
            title: "Limits and the alarm",
            instructions: "Add `virtual int limit() const { return 100; }` to `Peripheral` (**not** pure: it has a default). `TempSensor` overrides it with 30, `Button` with 0.\n\nIn each poll, count the parts whose reading is **over** their limit. After the parts, print `#SEG <count>` and `#LED 2 ON` if the count is above 0, else `#LED 2 OFF`.",
            hints: ["if (v > parts[i]->limit()) alarms++;", "cout << \"#LED 2 \" << (alarms > 0 ? \"ON\" : \"OFF\") << endl;"],
            codeChecks: [{ pattern: "virtual\\s+int\\s+limit\\s*\\(\\s*\\)\\s*const\\s*\\{", message: "Give limit() a default body in Peripheral" }],
            solution: step(P3, M3),
          },
          {
            title: "Release the drivers",
            instructions: "Give `TempSensor` a destructor printing `temp released` and `Button` one printing `button released`. Because `~Peripheral` is virtual, the `delete` loop at the end of `main` now runs each driver's own destructor. Run it and look at the last two lines.",
            hints: ["~TempSensor() { cout << \"temp released\" << endl; }"],
            codeChecks: [{ pattern: "~\\s*TempSensor", message: "Write TempSensor's destructor" }],
            solution: DEMO,
          },
        ],
      },
      md("## On the board", "", "Add a third driver, **`Knob`** (a potentiometer): `init()` prints `knob: ADC channel 3`, `read()` returns the next of `{ 10, 55, 80, 95 }`, `name()` is `\"knob\"`, and it **doesn't** override `limit()` (so its limit is the default 100). Run the monitor with all three parts. Then also light the **yellow** LED (pin 3) on any poll where the knob reads above 90, and print `monitor stopped` after deleting the parts."),
      {
        kind: "board",
        title: "Your turn: add a knob",
        starterCode: `${DEMO.replace(MONITOR, "// write class Knob here\n\n" + MONITOR)}`,
        solution: `${HEAD}\n\n${PERIPHERALS}\n\nclass Knob : public Peripheral {\npublic:\n    bool init() override { cout << "knob: ADC channel 3" << endl; return true; }\n    int read() override { return turns[next++ % 4]; }\n    const char* name() const override { return "knob"; }\nprivate:\n    int turns[4] = { 10, 55, 80, 95 };\n    int next = 0;\n};\n\nint main() {\n    Peripheral* parts[3] = { new TempSensor, new Button, new Knob };\n    for (int i = 0; i < 3; i++) parts[i]->init();\n\n    for (int poll = 0; poll < 4; poll++) {\n        int alarms = 0;\n        bool knobHigh = false;\n        for (int i = 0; i < 3; i++) {\n            int v = parts[i]->read();\n            cout << parts[i]->name() << " " << v << endl;\n            if (v > parts[i]->limit()) alarms++;\n            if (i == 2 && v > 90) knobHigh = true;\n        }\n        cout << "#SEG " << alarms << endl;\n        cout << "#LED 2 " << (alarms > 0 ? "ON" : "OFF") << endl;\n        cout << "#LED 3 " << (knobHigh ? "ON" : "OFF") << endl;\n    }\n\n    for (int i = 0; i < 3; i++) delete parts[i];\n    cout << "monitor stopped" << endl;\n    return 0;\n}`,
        leds: LEDS,
        segment: true,
      },
      md(
        "## Summary",
        "",
        "- An abstract **driver interface** lets the application be written once for every sensor.",
        "- **Pure virtual** for what every driver must provide; **virtual with a default** for what most share.",
        "- A **virtual destructor** lets the application delete drivers through `Peripheral*` safely.",
        "- A new sensor is one new class; the monitor loop doesn't change."
      ),
    ],
  },
  warmup: [
    {
      kind: "output",
      code: `${HEAD}

${PERIPHERALS}

int main() {
    Peripheral* p = new Button;
    int presses = 0;
    for (int i = 0; i < 6; i++) presses += p->read();
    cout << presses << " " << p->limit() << endl;
    delete p;
    return 0;
}`,
      options: ["2 0\nbutton released", "1 0\nbutton released", "2 100\nbutton released", "2 0"],
      hints: ["The pattern 0 1 0 0 repeats.", "Six reads cover it one and a half times."],
      explanation: "Reads: 0 1 0 0 0 1, so 2 presses. Button's limit is 0. delete runs ~Button (virtual destructor).",
    },
    {
      kind: "choice",
      prompt: "Why is limit() virtual with a default body instead of pure virtual?",
      options: [
        "Most drivers can use the default, and only those that need another limit override it",
        "Pure virtual functions can't return int",
        "So Peripheral can be instantiated",
        "So limit() runs faster",
      ],
      answer: 0,
      hints: ["Does every driver have to say its limit?"],
      explanation: "A default avoids repeating limit() in drivers that don't care, while still allowing an override.",
    },
    {
      kind: "compileLine",
      code: `${HEAD}
class Peripheral {
public:
    virtual ~Peripheral() { }
    virtual bool init() = 0;
    virtual int read() = 0;
};
class Led : public Peripheral {
public:
    bool init() override { return true; }
};
int main() { Peripheral* p = new Led; delete p; }`,
      options: [6, 9, 11, 13],
      hints: ["Which pure virtual function has Led not overridden?"],
      explanation: "Led doesn't override read(), so it is still abstract and new Led on line 13 fails.",
    },
    {
      kind: "blanks",
      prompt: "Complete the interface.",
      code: `${HEAD}

class Peripheral {
public:
    [___] ~Peripheral() { }
    virtual int read() [___];
};

class Dial : public Peripheral {
public:
    int read() override { return 7; }
};

int main() {
    Peripheral* p = new Dial;
    cout << p->read() << endl;
    delete p;
    return 0;
}`,
      answers: [["virtual"], ["= 0", "=0"]],
      hints: ["Drivers are deleted through Peripheral*.", "read has no body in the interface."],
      explanation: "virtual ~Peripheral() { } and virtual int read() = 0;",
    },
  ],
  check: [
    {
      kind: "output",
      code: `${HEAD}

${PERIPHERALS}

int main() {
    Peripheral* t = new TempSensor;
    int over = 0;
    for (int i = 0; i < 5; i++) if (t->read() > t->limit()) over++;
    cout << over << endl;
    delete t;
    return 0;
}`,
      options: ["2\ntemp released", "3\ntemp released", "2", "1\ntemp released"],
      explanation: "Five reads: 24 29 33 31 24. Over 30: 33 and 31, so 2. Then the virtual destructor prints temp released.",
    },
    {
      kind: "choice",
      prompt: "In the monitor, Peripheral's destructor is changed to non-virtual. What changes at the end of main?",
      options: [
        "temp released and button released are no longer printed (formally, undefined behaviour)",
        "Nothing",
        "The program doesn't compile",
        "Each driver's destructor runs twice",
      ],
      answer: 0,
      explanation: "delete through Peripheral* would bind statically to ~Peripheral, skipping the drivers' destructors.",
    },
    {
      kind: "write",
      prompt: "The Peripheral interface is given. Write a driver Counter: init() prints counter ready and returns true, read() returns 1, 2, 3, … on successive calls, name() is \"counter\", and limit() is 3. Its destructor prints counter released.",
      starter: `${HEAD}

class Peripheral {
public:
    virtual ~Peripheral() { }
    virtual bool init() = 0;
    virtual int read() = 0;
    virtual const char* name() const = 0;
    virtual int limit() const { return 100; }
};

class Counter : public Peripheral {
    // write the class here
};
`,
      solution: `${HEAD}

class Peripheral {
public:
    virtual ~Peripheral() { }
    virtual bool init() = 0;
    virtual int read() = 0;
    virtual const char* name() const = 0;
    virtual int limit() const { return 100; }
};

class Counter : public Peripheral {
public:
    bool init() override { cout << "counter ready" << endl; return true; }
    int read() override { return ++n; }
    const char* name() const override { return "counter"; }
    int limit() const override { return 3; }
    ~Counter() { cout << "counter released" << endl; }
private:
    int n = 0;
};
`,
      tests: [
        { call: "    Peripheral* p = new Counter;\n    p->init();\n    for (int i = 0; i < 5; i++) cout << p->read() << (p->read() > p->limit() ? \"!\" : \"\") << \" \";\n    cout << endl;\n    delete p;" },
        { call: "    Counter c;\n    cout << c.name() << \" \" << c.limit() << endl;", hidden: true },
      ],
      points: 4,
      explanation: "Override all three pure virtual functions and limit; the destructor runs through the virtual ~Peripheral.",
    },
    {
      kind: "multi",
      prompt: "A new HumiditySensor driver is added to the monitor. What must change? Choose all that apply.",
      options: [
        "Write class HumiditySensor : public Peripheral overriding init, read and name",
        "Add it to the parts array (and its size)",
        "Change the poll loop's body",
        "Add a pure virtual function to Peripheral",
      ],
      answer: [0, 1],
      explanation: "The loop works on Peripheral* only, so it stays as it is.",
    },
    {
      kind: "output",
      code: `${HEAD}

class Peripheral {
public:
    Peripheral() { cout << "probe " << name() << endl; }
    virtual const char* name() const { return "unknown"; }
    virtual ~Peripheral() { cout << "release " << name() << endl; }
};

class Gps : public Peripheral {
public:
    const char* name() const override { return "gps"; }
};

int main() {
    Peripheral* p = new Gps;
    cout << p->name() << endl;
    delete p;
    return 0;
}`,
      options: ["probe unknown\ngps\nrelease unknown", "probe gps\ngps\nrelease gps", "probe unknown\ngps\nrelease gps", "probe gps\ngps\nrelease unknown"],
      explanation: "Virtual calls in the base constructor and destructor run the base version, because the Gps part doesn't exist yet (or any more). In between, name() reaches Gps.",
    },
    {
      kind: "write",
      prompt: "The Peripheral interface is given. Write a function int poll(Peripheral* parts[], int n) that reads every part once, prints <name>=<value> for each on one line separated by spaces (then a newline), and returns how many readings were over their limit.",
      starter: `${HEAD}

class Peripheral {
public:
    virtual ~Peripheral() { }
    virtual bool init() = 0;
    virtual int read() = 0;
    virtual const char* name() const = 0;
    virtual int limit() const { return 100; }
};

class Fixed : public Peripheral {
public:
    Fixed(const char* n, int v, int lim) : n(n), v(v), lim(lim) { }
    bool init() override { return true; }
    int read() override { return v; }
    const char* name() const override { return n; }
    int limit() const override { return lim; }
private:
    const char* n;
    int v, lim;
};

int poll(Peripheral* parts[], int n) {
    return 0;
}
`,
      solution: `${HEAD}

class Peripheral {
public:
    virtual ~Peripheral() { }
    virtual bool init() = 0;
    virtual int read() = 0;
    virtual const char* name() const = 0;
    virtual int limit() const { return 100; }
};

class Fixed : public Peripheral {
public:
    Fixed(const char* n, int v, int lim) : n(n), v(v), lim(lim) { }
    bool init() override { return true; }
    int read() override { return v; }
    const char* name() const override { return n; }
    int limit() const override { return lim; }
private:
    const char* n;
    int v, lim;
};

int poll(Peripheral* parts[], int n) {
    int over = 0;
    for (int i = 0; i < n; i++) {
        int v = parts[i]->read();
        if (i > 0) cout << " ";
        cout << parts[i]->name() << "=" << v;
        if (v > parts[i]->limit()) over++;
    }
    cout << endl;
    return over;
}
`,
      tests: [
        { call: "    Fixed a(\"temp\", 35, 30), b(\"hum\", 60, 80);\n    Peripheral* all[2] = { &a, &b };\n    cout << poll(all, 2) << endl;" },
        { call: "    Fixed a(\"x\", 1, 0), b(\"y\", 2, 1), c(\"z\", 0, 5);\n    Peripheral* all[3] = { &a, &b, &c };\n    cout << poll(all, 3) << endl;", hidden: true },
      ],
      points: 4,
      explanation: "poll uses only the interface: read, name and limit, each reaching the right driver through the vtable.",
    },
  ],
};

export const CPP_BAB7: CppChapter = {
  chapterTitle: "Chapter 7: Polymorphism II — Abstract Classes",
  lessons: [lesson1, lesson2, lesson3, lesson4],
};

export const CPP_TEST_BAB7: CppChapterTest = {
  title: "Unit Test — Chapter 7: Polymorphism II — Abstract Classes",
  timeLimitMinutes: 45,
  maxAttempts: 2,
  questions: [
    {
      kind: "compileLine",
      code: cpp(`
#include <iostream>
using namespace std;
class Shape {
public:
    virtual double area() const = 0;
    virtual double perimeter() const = 0;
    virtual ~Shape() { }
};
class Sq : public Shape {
public:
    double area() const override { return 4; }
};
int main() { Shape* p = nullptr; Sq q; }`),
      options: [5, 10, 11, 13],
      explanation: "Sq doesn't override perimeter(), so it is still abstract and Sq q; on line 13 fails. The null pointer is fine.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Base {
public:
    Base() { cout << "B"; }
    virtual ~Base() { cout << "b"; }
};

class Mid : public Base {
public:
    Mid() { cout << "M"; }
    ~Mid() { cout << "m"; }
};

class Leaf : public Mid {
public:
    Leaf() { cout << "L"; }
    ~Leaf() { cout << "l"; }
};

int main() {
    Base* p = new Leaf;
    delete p;
    cout << endl;
    return 0;
}`),
      options: ["BMLlmb", "BMLb", "LMBbml", "BMLbml"],
      explanation: "Construction goes down the chain; the virtual destructor makes delete start at Leaf and go back up.",
    },
    {
      kind: "typed",
      code: cpp(`
${TOP}

class Tax {
public:
    virtual int rate() const = 0;
    int on(int amount) const { return amount * rate() / 100; }
    virtual ~Tax() { }
};

class Sst : public Tax { public: int rate() const override { return 8; } };
class Zero : public Tax { public: int rate() const override { return 0; } };

int main() {
    Sst s; Zero z;
    const Tax* all[3] = { &s, &z, &s };
    int amounts[3] = { 100, 500, 250 };
    int sum = 0;
    for (int i = 0; i < 3; i++) sum += all[i]->on(amounts[i]);
    cout << sum << endl;
    return 0;
}`),
      explanation: "8% of 100 = 8, 0% of 500 = 0, 8% of 250 = 20. 8 + 0 + 20 = 28.",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class A {
public:
    A() { cout << id(); }
    virtual char id() const { return 'a'; }
    void show() const { cout << id(); }
    virtual ~A() { }
};

class B : public A {
public:
    B() { cout << id(); }
    char id() const override { return 'b'; }
};

int main() {
    B x;
    x.show();
    cout << endl;
    return 0;
}`),
      options: ["abb", "bbb", "aba", "ab"],
      explanation: "In A's constructor the object is only an A (a). In B's constructor and afterwards it is a B (b, b).",
    },
    {
      kind: "choice",
      prompt: "Which class can be instantiated?",
      options: [
        "A class that overrides every pure virtual function it inherited",
        "A class with one pure virtual function and a constructor",
        "An interface class",
        "A class whose destructor is pure virtual",
      ],
      answer: 0,
      explanation: "Only a concrete class, with no pure virtual functions left, can have objects.",
    },
    {
      kind: "mistake",
      prompt: "The program should print camera off. One line is wrong. Which one?",
      code: cpp(`
#include <iostream>
using namespace std;
class Sensor {
public:
    virtual int read() const = 0; ~Sensor() { }
};
class Camera : public Sensor {
public:
    int read() const override { return 0; } ~Camera() { cout << "camera off" << endl; }
};
int main() { Sensor* s = new Camera; delete s; }`),
      wrongLine: 5,
      fixed: "virtual int read() const = 0; virtual ~Sensor() { }",
      explanation: "Sensor's destructor must be virtual for delete s to reach ~Camera.",
    },
    {
      kind: "multi",
      prompt: "Which statements are true? Choose all that apply.",
      options: [
        "An abstract class can have a constructor",
        "dynamic_cast returns nullptr when the object isn't of the target type",
        "A pure virtual function can never have a body",
        "A class can implement two interfaces",
      ],
      answer: [0, 1, 3],
      explanation: "A pure virtual function may be given a body outside the class (a pure virtual destructor must have one).",
    },
    {
      kind: "output",
      code: cpp(`
${TOP}

class Device { public: virtual ~Device() { } };
class Led : public Device { };
class Rgb : public Led { };
class Fan : public Device { };

int main() {
    Rgb r; Led l; Fan f;
    Device* all[3] = { &r, &l, &f };
    for (int i = 0; i < 3; i++) cout << (dynamic_cast<Led*>(all[i]) != nullptr);
    cout << endl;
    return 0;
}`),
      options: ["110", "010", "100", "111"],
      explanation: "An Rgb is a Led, and so is l; a Fan is not.",
    },
    {
      kind: "blanks",
      prompt: "Make Shape abstract and safe to delete through a pointer.",
      code: cpp(`
${TOP}

class Shape {
public:
    virtual int sides() const [___];
    [___] ~Shape() { }
};

class Pent : public Shape {
public:
    int sides() const override { return 5; }
};

int main() {
    Shape* p = new Pent;
    cout << p->sides() << endl;
    delete p;
    return 0;
}`),
      answers: [["= 0", "=0"], ["virtual"]],
      explanation: "sides() = 0 makes Shape abstract; a virtual destructor makes delete p run ~Pent first.",
    },
    {
      kind: "write",
      prompt: "Write an abstract class Notifier (pure virtual void send(const char* msg), pure virtual const char* channel() const, virtual destructor) and two implementations: Sms printing SMS: <msg> and Email printing EMAIL to <address>: <msg> (Email(const char* address)). Then write void broadcast(Notifier* list[], int n, const char* msg) that sends to all and prints sent via <n> channels at the end.",
      starter: cpp(`
#include <iostream>
using namespace std;

// write Notifier, Sms, Email and broadcast here
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Notifier {
public:
    virtual void send(const char* msg) = 0;
    virtual const char* channel() const = 0;
    virtual ~Notifier() { }
};

class Sms : public Notifier {
public:
    void send(const char* msg) override { cout << "SMS: " << msg << endl; }
    const char* channel() const override { return "sms"; }
};

class Email : public Notifier {
public:
    Email(const char* address) : address(address) { }
    void send(const char* msg) override { cout << "EMAIL to " << address << ": " << msg << endl; }
    const char* channel() const override { return "email"; }
private:
    const char* address;
};

void broadcast(Notifier* list[], int n, const char* msg) {
    for (int i = 0; i < n; i++) list[i]->send(msg);
    cout << "sent via " << n << " channels" << endl;
}
`),
      tests: [
        { call: "    Sms s;\n    Email e(\"lab@example.com\");\n    Notifier* all[2] = { &s, &e };\n    broadcast(all, 2, \"door open\");" },
        { call: "    Notifier* all[3] = { new Sms, new Email(\"a@b.c\"), new Sms };\n    broadcast(all, 3, \"hi\");\n    for (int i = 0; i < 3; i++) { cout << all[i]->channel() << \" \"; delete all[i]; }\n    cout << endl;", hidden: true },
      ],
      points: 5,
      explanation: "Notifier is an interface; broadcast only uses send through it, and the virtual destructor makes deleting through Notifier* safe.",
    },
    {
      kind: "write",
      prompt: "Write an abstract class Shape (pure virtual double area() const and const char* name() const, virtual destructor) with Rect(w, h) and Circle(r) (area 3.14·r²). Then write const Shape* largest(const Shape* list[], int n) returning the shape with the largest area (the first one if there is a tie).",
      starter: cpp(`
#include <iostream>
using namespace std;

// write Shape, Rect, Circle and largest here
`),
      solution: cpp(`
#include <iostream>
using namespace std;

class Shape {
public:
    virtual double area() const = 0;
    virtual const char* name() const = 0;
    virtual ~Shape() { }
};

class Rect : public Shape {
public:
    Rect(double w, double h) : w(w), h(h) { }
    double area() const override { return w * h; }
    const char* name() const override { return "rect"; }
private:
    double w, h;
};

class Circle : public Shape {
public:
    Circle(double r) : r(r) { }
    double area() const override { return 3.14 * r * r; }
    const char* name() const override { return "circle"; }
private:
    double r;
};

const Shape* largest(const Shape* list[], int n) {
    const Shape* best = list[0];
    for (int i = 1; i < n; i++)
        if (list[i]->area() > best->area()) best = list[i];
    return best;
}
`),
      tests: [
        { call: "    Rect a(3, 4);\n    Circle b(2);\n    const Shape* all[2] = { &a, &b };\n    const Shape* big = largest(all, 2);\n    cout << big->name() << \" \" << big->area() << endl;" },
        { call: "    Rect a(2, 2), b(1, 4);\n    Circle c(1);\n    const Shape* all[3] = { &c, &a, &b };\n    cout << (largest(all, 3) == &a) << endl;", hidden: true },
      ],
      points: 5,
      explanation: "Compare areas through the abstract interface and keep the first strictly larger one.",
    },
  ],
};
