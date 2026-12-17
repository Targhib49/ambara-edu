/**
 * Front End Development with React and Next.js — Chapter 4: JavaScript Essentials
 * (the pilot, Dec 2026). Five lessons for learners who can already program in
 * another language, each with a Warm-up and a Check, then the Unit Test and
 * the Challenge Test. Built by scripts/setup-fullstack-chapter.ts 4.
 *
 * Conventions:
 *   - every program prints with console.log, the way Node prints (the app's
 *     runner prints the same; the build checks it);
 *   - no input: values are written into the program;
 *   - no Error stacks or %o in output (they differ between Node and browsers);
 *   - error questions ask for the error's name only: messages differ by browser.
 */
import { ERROR, GUIDED_TAIL, js, md, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const SCRATCH_NOTE = "The box below runs JavaScript in your browser. Press **Run ▶** (or Ctrl/⌘ + Enter) and the output appears underneath, the way Node prints it.";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Values, Variables and Types",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "JavaScript is the one language every browser runs, and with Node it runs on servers too. Everything later in this course (React, Next.js, Prisma) is JavaScript or TypeScript. You already know how to program, so this chapter moves fast and spends its time on what JavaScript does **differently**.",
      "",
      "**You will learn:**",
      "- `let` and `const`, and why `var` is avoided",
      "- the basic types, and `typeof`",
      "- template literals",
      "- `===` versus `==`, and which values count as false"
    ),
    md(
      "## Printing",
      "",
      "`console.log` prints its arguments separated by spaces. Strings print as they are; numbers, booleans and `null`/`undefined` print as written."
    ),
    { kind: "example", code: js(`
console.log("Hello, world");
console.log("Total:", 3 + 4);
console.log(true, null, undefined);
`) },
    md(
      "## `let` and `const`",
      "",
      "`const` makes a name that can never point at something else. `let` makes one you may reassign. Use `const` by default and `let` only when the value really changes. Older code uses `var`; it ignores blocks `{ }` and causes surprises, so we won't write it."
    ),
    { kind: "example", code: js(`
const name = "Rina";
let score = 10;
score = score + 5;
console.log(name, score);
`) },
    { kind: "crash", lead: "Reassigning a `const` is an error that stops the program:", code: js(`
const limit = 3;
console.log("limit is", limit);
limit = 4;
console.log("never printed");
`) },
    md(
      "## Types and `typeof`",
      "",
      "JavaScript has one number type (`number`, both integers and decimals), `string`, `boolean`, `undefined` (\"no value yet\"), `null` (\"deliberately empty\"), plus objects, arrays and functions. `typeof` tells you the type as a string. Two famous oddities: `typeof null` is `\"object\"`, and arrays are `\"object\"` too."
    ),
    { kind: "example", code: js(`
console.log(typeof 42, typeof 4.5);
console.log(typeof "hi", typeof true);
console.log(typeof undefined, typeof null);
console.log(typeof [1, 2], typeof function () {});
`) },
    md(
      "## Template literals",
      "",
      "Strings in backticks can hold `${expression}` slots. This is how you'll build most strings."
    ),
    { kind: "example", code: js(`
const item = "coffee";
const price = 18000;
const qty = 2;
console.log(\`\${qty} × \${item} = Rp\${price * qty}\`);
`) },
    md(
      "## `+` with strings",
      "",
      "If either side of `+` is a string, `+` joins text. Other arithmetic operators turn strings into numbers. This is why you convert input with `Number(...)` before adding."
    ),
    { kind: "example", code: js(`
console.log("5" + 3);
console.log("5" - 3);
console.log("5" * "2");
console.log(Number("5") + 3);
`) },
    md(
      "## `===` and `==`",
      "",
      "`===` is true only when type **and** value match. `==` converts types first, with rules nobody remembers. Always use `===` and `!==`."
    ),
    { kind: "example", code: js(`
console.log(1 === 1, 1 === "1");
console.log(1 == "1", 0 == "");
console.log(null == undefined, null === undefined);
`) },
    md(
      "## Truthy and falsy",
      "",
      "In an `if`, these six values count as false: `false`, `0`, `\"\"` (empty string), `null`, `undefined` and `NaN`. Everything else counts as true, including `\"0\"`, `[]` and `{}`."
    ),
    { kind: "example", code: js(`
const values = [0, "", "0", [], null, "hi"];
for (const v of values) {
  if (v) {
    console.log(JSON.stringify(v), "is truthy");
  } else {
    console.log(JSON.stringify(v), "is falsy");
  }
}
`) },
    {
      kind: "mistake",
      title: "Adding text that looks like numbers",
      code: js(`
const a = "20";
const b = "22";
console.log(a + b);
`),
      explain: "Both values are strings, so `+` joins them. Convert them first.",
      fix: js(`
const a = "20";
const b = "22";
console.log(Number(a) + Number(b));
`),
    },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A receipt line",
      intro: GUIDED_TAIL,
      starterCode: js(`
const item = "Notebook";
const price = 12500;
const qty = 3;
`) + "\n",
      steps: [
        {
          title: "Compute the total",
          instructions: "Make a `const total` that is `price * qty`, and print it: **37500**.",
          codeChecks: [{ pattern: "const\\s+total\\s*=", message: "Store the total in const total." }],
          hints: ["const total = price * qty;", "console.log(total);"],
          solution: js(`
const item = "Notebook";
const price = 12500;
const qty = 3;
const total = price * qty;
console.log(total);
`),
        },
        {
          title: "Print a receipt line",
          instructions: "Replace the print with a template literal so it prints: **3 × Notebook = Rp37500**.",
          codeChecks: [{ pattern: "`[^`]*\\$\\{[^`]*`", message: "Use a template literal with ${...} slots." }],
          hints: ["Backticks: `...`", "`${qty} × ${item} = Rp${total}`"],
          solution: js(`
const item = "Notebook";
const price = 12500;
const qty = 3;
const total = price * qty;
console.log(\`\${qty} × \${item} = Rp\${total}\`);
`),
        },
        {
          title: "Free delivery?",
          instructions: "Below it, print **free delivery: true** when the total is at least 30000 (and false otherwise). Use a comparison, not an `if`.",
          codeChecks: [{ pattern: ">=\\s*30000", message: "Compare the total with >= 30000." }],
          hints: ["total >= 30000 is already true or false.", "console.log(\"free delivery:\", total >= 30000);"],
          solution: js(`
const item = "Notebook";
const price = 12500;
const qty = 3;
const total = price * qty;
console.log(\`\${qty} × \${item} = Rp\${total}\`);
console.log("free delivery:", total >= 30000);
`),
        },
      ],
    },
    md("## Try it yourself", "", SCRATCH_NOTE),
    {
      kind: "try",
      title: "Seconds to minutes",
      task: "`seconds` holds 754. Print it as minutes and seconds, like the target. `Math.floor` rounds down and `%` gives the remainder.",
      starterCode: js(`
const seconds = 754;
`) + "\n",
      solution: js(`
const seconds = 754;
const minutes = Math.floor(seconds / 60);
console.log(\`\${minutes} min \${seconds % 60} s\`);
`),
    },
    md(
      "## Summary",
      "",
      "- `const` by default, `let` when the value changes, never `var`.",
      "- `typeof` gives a type name; `typeof null` and arrays are `\"object\"`.",
      "- Build strings with template literals: `` `${a} and ${b}` ``.",
      "- `+` joins as soon as one side is a string; convert with `Number(...)`.",
      "- Compare with `===` and `!==`.",
      "- Falsy: `false`, `0`, `\"\"`, `null`, `undefined`, `NaN`. Everything else is truthy."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "output",
      code: js(`
let count = 2;
count = count * 5;
console.log(count);
`),
      options: ["2", "10", "25", ERROR],
      explanation: "count starts at 2, then becomes 2 * 5.",
      hints: ["let may be reassigned.", "2 * 5 = 10."],
    },
    {
      kind: "output",
      code: js(`
console.log("3" + 4);
`),
      options: ["7", "34", "\"34\"", ERROR],
      explanation: "One side is a string, so + joins text: \"3\" + \"4\". console.log prints a string without quotes.",
      hints: ["Is either side a string?", "String + anything joins text."],
    },
    {
      kind: "typed",
      code: js(`
console.log(typeof null);
`),
      explanation: "A long-standing quirk: typeof null is \"object\".",
      hints: ["It's one of the two famous oddities from the lesson.", "Not \"null\"."],
    },
    {
      kind: "choice",
      prompt: "Which comparison is true?",
      options: ["1 === \"1\"", "0 === \"\"", "null === undefined", "\"a\" === \"a\""],
      answer: 3,
      explanation: "=== needs the same type and value. Only the two equal strings qualify.",
      hints: ["=== never converts types.", "Look for the same type on both sides."],
    },
    {
      kind: "error",
      code: js(`
const total = 10;
total = 20;
console.log(total);
`),
      options: ["TypeError", "ReferenceError", "SyntaxError", "RangeError"],
      explanation: "Assigning to a const throws a TypeError (\"Assignment to constant variable\").",
      hints: ["What happens when you reassign a const?", "It is not a missing name (ReferenceError)."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const a = "10";
console.log(a - 4, a + 4);
`),
      options: ["6 104", "6 14", "104 104", "6 6"],
      explanation: "- turns the string into a number (6); + joins text (\"104\").",
    },
    {
      kind: "output",
      code: js(`
const x = 0;
if (x) {
  console.log("yes");
} else {
  console.log("no");
}
`),
      options: ["yes", "no", "yes\nno", "(no output)"],
      explanation: "0 is falsy, so the else branch runs.",
    },
    {
      kind: "output",
      code: js(`
const list = [];
console.log(list ? "has value" : "empty");
`),
      options: ["has value", "empty", ERROR],
      explanation: "An empty array is still an object, and every object is truthy.",
    },
    {
      kind: "typed",
      code: js(`
const n = 7;
console.log(\`\${n} squared is \${n * n}\`);
`),
      explanation: "Each ${...} slot is replaced by the value of its expression.",
    },
    {
      kind: "multi",
      prompt: "Which of these values are falsy?",
      options: ["\"0\"", "0", "\"\"", "[]"],
      answer: [1, 2],
      explanation: "The number 0 and the empty string are falsy. \"0\" is a non-empty string and [] is an object: both truthy.",
    },
    {
      kind: "mistake",
      code: js(`
const width = "8";
const height = "5";
const area = width + height;
console.log(area);
`),
      wrongLine: 3,
      fixed: "const area = width * height;",
      explanation: "Line 3 uses +, which joins the two strings into \"85\". For an area you multiply (or convert with Number first).",
    },
    {
      kind: "vars",
      code: js(`
let a = 3;
let b = a;
a = a + 4;
b = b * 2;
`),
      vars: ["a", "b"],
      explanation: "b copies the number 3; changing a later doesn't change b. a = 7, b = 6.",
    },
    {
      kind: "write",
      prompt: "Write `describe(name, age)` that returns a string like `Rina is 21 years old`. Use a template literal.",
      starter: js(`
function describe(name, age) {
  // your code
}
`) + "\n",
      solution: js(`
function describe(name, age) {
  return \`\${name} is \${age} years old\`;
}
`),
      tests: [{ call: 'console.log(describe("Rina", 21));' }, { call: 'console.log(describe("Budi", 34));' }, { call: 'console.log(describe("Ana", 1));', hidden: true }],
      explanation: "Return the template literal; the tests print what you return.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Functions",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Functions are everywhere in modern JavaScript: React components are functions, event handlers are functions, and `map`/`filter` take functions as arguments. JavaScript has two ways to write them and treats them as ordinary values.",
      "",
      "**You will learn:**",
      "- function declarations and arrow functions",
      "- default parameters, and what a missing argument becomes",
      "- functions as values (passed in, returned)",
      "- closures: a function that remembers where it was made"
    ),
    md("## Declarations"),
    { kind: "example", code: js(`
function add(a, b) {
  return a + b;
}
console.log(add(2, 3));
`) },
    md(
      "## Arrow functions",
      "",
      "An arrow function is a shorter way to write a function value. With a single expression after `=>`, that expression is returned without writing `return`. With braces `{ }`, you need `return` as usual."
    ),
    { kind: "example", code: js(`
const square = (n) => n * n;
const greet = (name) => {
  const text = "Hi, " + name;
  return text;
};
console.log(square(6), greet("Dewi"));
`) },
    {
      kind: "mistake",
      title: "Braces without return",
      code: js(`
const double = (n) => { n * 2 };
console.log(double(4));
`),
      explain: "With braces, the arrow function has a body and returns nothing unless you write `return`. Calling it gives `undefined`.",
      fix: js(`
const double = (n) => n * 2;
console.log(double(4));
`),
    },
    md(
      "## Missing arguments and defaults",
      "",
      "JavaScript doesn't complain when you pass fewer arguments: the missing ones are `undefined`. A default value (`= ...`) is used when an argument is missing."
    ),
    { kind: "example", code: js(`
function hello(name, greeting = "Hello") {
  return \`\${greeting}, \${name}\`;
}
console.log(hello("Sari"));
console.log(hello("Sari", "Good morning"));
console.log(hello());
`) },
    md(
      "## Functions are values",
      "",
      "You can store a function in a variable, pass it to another function, or return it. A function passed in to be called later is a *callback*."
    ),
    { kind: "example", code: js(`
function applyTwice(fn, value) {
  return fn(fn(value));
}
const addThree = (x) => x + 3;
console.log(applyTwice(addThree, 10));
console.log(applyTwice((s) => s + "!", "go"));
`) },
    md(
      "## Closures",
      "",
      "A function made inside another function keeps access to the variables around it, even after the outer function has returned. Each call of the outer function makes a fresh set of variables."
    ),
    { kind: "example", code: js(`
function makeCounter() {
  let count = 0;
  return () => {
    count = count + 1;
    return count;
  };
}
const a = makeCounter();
const b = makeCounter();
console.log(a(), a(), a());
console.log(b());
`) },
    md(
      "## Scope",
      "",
      "`let` and `const` live inside the nearest `{ }` block. Using a name outside its block is a `ReferenceError`."
    ),
    { kind: "crash", code: js(`
if (true) {
  const secret = 42;
  console.log("inside:", secret);
}
console.log("outside:", secret);
`) },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Price helpers",
      intro: GUIDED_TAIL,
      starterCode: js(`
const prices = [12000, 8000, 25000];
`) + "\n",
      steps: [
        {
          title: "An arrow function",
          instructions: "Write an arrow function `withTax(price)` that returns the price plus 11%, i.e. `price * 1.11`. Print `withTax(10000)`: **11100.000000000002**. (Decimals are binary fractions, so the last digit wobbles; that's normal.)",
          codeChecks: [{ pattern: "const\\s+withTax\\s*=\\s*\\(?\\s*price\\s*\\)?\\s*=>", message: "Write withTax as an arrow function: const withTax = (price) => ..." }],
          hints: ["const withTax = (price) => price * 1.11;", "console.log(withTax(10000));"],
          solution: js(`
const prices = [12000, 8000, 25000];
const withTax = (price) => price * 1.11;
console.log(withTax(10000));
`),
        },
        {
          title: "Round it",
          instructions: "Change `withTax` to round the result with `Math.round(...)`. Now it prints **11100**.",
          codeChecks: [{ pattern: "Math\\.round\\(", message: "Use Math.round." }],
          hints: ["Wrap the multiplication: Math.round(price * 1.11)"],
          solution: js(`
const prices = [12000, 8000, 25000];
const withTax = (price) => Math.round(price * 1.11);
console.log(withTax(10000));
`),
        },
        {
          title: "A function as an argument",
          instructions: "Write `function applyAll(fn, list)` that prints `fn(item)` for each item with a `for...of` loop. Replace the print with `applyAll(withTax, prices);`, which prints **13320**, **8880** and **27750** on three lines.",
          codeChecks: [
            { pattern: "function\\s+applyAll\\s*\\(\\s*fn\\s*,\\s*list\\s*\\)", message: "Declare function applyAll(fn, list)." },
            { pattern: "for\\s*\\(\\s*const\\s+\\w+\\s+of\\s+list\\s*\\)", message: "Loop with for (const item of list)." },
          ],
          hints: ["for (const item of list) { console.log(fn(item)); }", "Call applyAll(withTax, prices);"],
          solution: js(`
const prices = [12000, 8000, 25000];
const withTax = (price) => Math.round(price * 1.11);
function applyAll(fn, list) {
  for (const item of list) {
    console.log(fn(item));
  }
}
applyAll(withTax, prices);
`),
        },
      ],
    },
    md("## Try it yourself", "", SCRATCH_NOTE),
    {
      kind: "try",
      title: "A greeter factory",
      task: "Write `makeGreeter(greeting)` that returns a function taking a name. Use it to print the two target lines.",
      starterCode: js(`
// const hi = makeGreeter("Hi");
// const yo = makeGreeter("Yo");
`) + "\n",
      solution: js(`
const makeGreeter = (greeting) => (name) => \`\${greeting}, \${name}!\`;
const hi = makeGreeter("Hi");
const yo = makeGreeter("Yo");
console.log(hi("Ana"));
console.log(yo("Budi"));
`),
    },
    md(
      "## Summary",
      "",
      "- `function name(a, b) { return ...; }` or `const name = (a, b) => ...`.",
      "- An arrow with braces needs `return`; without braces it returns its expression.",
      "- Missing arguments are `undefined`; defaults fill them in.",
      "- Functions are values: pass them in (callbacks) and return them.",
      "- A closure remembers the variables where it was made, one set per call."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "output",
      code: js(`
const triple = (n) => n * 3;
console.log(triple(4));
`),
      options: ["12", "7", "43", "undefined"],
      explanation: "No braces, so the arrow returns n * 3 = 12.",
      hints: ["An arrow without braces returns its expression.", "4 * 3"],
    },
    {
      kind: "output",
      code: js(`
const half = (n) => { n / 2 };
console.log(half(10));
`),
      options: ["5", "undefined", "10", ERROR],
      explanation: "With braces and no return, the function returns undefined.",
      hints: ["Look at the braces.", "Is there a return?"],
    },
    {
      kind: "output",
      code: js(`
function greet(name = "friend") {
  return "Hi " + name;
}
console.log(greet());
`),
      options: ["Hi friend", "Hi undefined", "Hi ", ERROR],
      explanation: "The argument is missing, so the default \"friend\" is used.",
      hints: ["What happens when an argument is missing?", "The default kicks in."],
    },
    {
      kind: "blanks",
      prompt: "Complete the arrow function so it prints 25.",
      code: "const sq = (n) [___] n * n;\nconsole.log(sq(5));",
      answers: [["=>"]],
      explanation: "An arrow function is written with =>.",
      hints: ["It's the arrow itself.", "= then >"],
    },
    {
      kind: "error",
      code: js(`
function area(w, h) {
  const result = w * h;
}
area(2, 3);
console.log(result);
`),
      options: ["ReferenceError", "TypeError", "SyntaxError", "RangeError"],
      explanation: "result only exists inside the function, so outside it is an unknown name: ReferenceError.",
      hints: ["Where does result live?", "Using a name that doesn't exist here…"],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
function f(a, b) {
  return a + b;
}
console.log(f(1));
`),
      options: ["1", "NaN", "undefined", ERROR],
      explanation: "b is undefined, and 1 + undefined is NaN. No error is thrown.",
    },
    {
      kind: "output",
      code: js(`
function makeAdder(x) {
  return (y) => x + y;
}
const add5 = makeAdder(5);
console.log(add5(2), add5(10));
`),
      options: ["7 15", "5 5", "7 10", "undefined undefined"],
      explanation: "add5 remembers x = 5 (a closure), so it returns 5 + y.",
    },
    {
      kind: "output",
      code: js(`
function counter() {
  let n = 0;
  return () => ++n;
}
const c1 = counter();
const c2 = counter();
c1();
c1();
console.log(c1(), c2());
`),
      options: ["3 1", "1 1", "3 3", "2 1"],
      explanation: "Each call of counter makes its own n. c1 has been called three times; c2 once.",
    },
    {
      kind: "output",
      code: js(`
const run = (fn) => fn(fn(2));
console.log(run((x) => x * 10));
`),
      options: ["200", "20", "2", "100"],
      explanation: "fn(2) is 20, then fn(20) is 200.",
    },
    {
      kind: "typed",
      code: js(`
const label = (n, unit = "kg") => \`\${n}\${unit}\`;
console.log(label(5), label(3, "g"));
`),
      explanation: "The first call uses the default \"kg\"; the second passes \"g\". console.log separates them with a space.",
    },
    {
      kind: "mistake",
      code: js(`
const prices = [10, 20, 30];
const total = (list) => {
  let sum = 0;
  for (const p of list) sum += p;
  sum;
};
console.log(total(prices));
`),
      wrongLine: 5,
      fixed: "  return sum;",
      explanation: "The arrow function has braces, so it needs return sum; on line 5. As written it returns undefined.",
    },
    {
      kind: "order",
      prompt: "Put the lines in order so the program prints 9 27.",
      lines: ["const makeMultiplier = (k) => (n) => n * k;", "const triple = makeMultiplier(3);", "const nine = triple(3);", "console.log(nine, triple(nine));"],
      explanation: "makeMultiplier must exist before triple is made from it, and triple before it is used. A const can't be used above its own line.",
    },
    {
      kind: "write",
      prompt: "Write an arrow function `clamp(n, min, max)` that returns n, but no lower than min and no higher than max.",
      starter: js(`
const clamp = (n, min, max) => {
  // your code
};
`) + "\n",
      solution: js(`
const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
`),
      tests: [{ call: "console.log(clamp(5, 0, 10));" }, { call: "console.log(clamp(-3, 0, 10));" }, { call: "console.log(clamp(42, 0, 10));" }, { call: "console.log(clamp(10, 0, 10));", hidden: true }],
      explanation: "Math.max(min, n) lifts n up to min; Math.min(max, …) caps it at max.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. Arrays and Objects",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Nearly all data in a web app is arrays of objects: a list of users, the rows from a database, the JSON from an API. You'll write and read them constantly.",
      "",
      "**You will learn:**",
      "- arrays: indexes, `length`, `push`, `includes`, `slice`",
      "- objects: properties, dot and bracket access, adding fields",
      "- destructuring and the spread `...`",
      "- references: why two names can share one array"
    ),
    md("## Arrays"),
    { kind: "example", code: js(`
const fruits = ["apple", "banana"];
fruits.push("cherry");
console.log(fruits);
console.log(fruits.length, fruits[0], fruits[fruits.length - 1]);
console.log(fruits.includes("banana"), fruits.indexOf("kiwi"));
console.log(fruits.slice(1));
`) },
    md(
      "Reading past the end is not an error: you just get `undefined`.",
      "",
      "## Objects",
      "",
      "An object groups named values (*properties*). Read them with a dot, or with brackets when the name is in a variable. Assigning a new property adds it."
    ),
    { kind: "example", code: js(`
const user = { name: "Rina", age: 21 };
console.log(user.name, user["age"]);
user.city = "Bandung";
const field = "age";
console.log(user[field]);
console.log(user);
console.log(user.email);
`) },
    md(
      "Note how `console.log` prints a whole object: keys without quotes, strings in single quotes.",
      "",
      "## Arrays of objects"
    ),
    { kind: "example", code: js(`
const students = [
  { name: "Ana", score: 82 },
  { name: "Budi", score: 67 },
];
for (const s of students) {
  console.log(\`\${s.name}: \${s.score}\`);
}
`) },
    md(
      "## Destructuring",
      "",
      "Destructuring pulls values out into variables in one line. You'll see it in every React component."
    ),
    { kind: "example", code: js(`
const point = { x: 3, y: 4 };
const { x, y } = point;
const [first, second] = ["gold", "silver", "bronze"];
console.log(x, y, first, second);
`) },
    md(
      "## Spread `...`",
      "",
      "`...` spreads an array or object out into a new one. It is the usual way to make a copy with changes, without touching the original."
    ),
    { kind: "example", code: js(`
const base = [1, 2];
const more = [...base, 3];
const user = { name: "Rina", age: 21 };
const older = { ...user, age: 22 };
console.log(base, more);
console.log(user, older);
`) },
    md(
      "## References",
      "",
      "A variable holds a *reference* to an array or object, not a copy. Assigning it to another name shares the same one, so a change through one name shows through the other. `const` only stops reassignment: the contents can still change."
    ),
    {
      kind: "mistake",
      title: "A copy that isn't a copy",
      code: js(`
const original = [1, 2, 3];
const copy = original;
copy.push(4);
console.log(original);
`),
      explain: "`copy` and `original` are the same array, so pushing to one changes both.",
      fix: js(`
const original = [1, 2, 3];
const copy = [...original];
copy.push(4);
console.log(original);
`),
    },
    md(
      "Comparing objects with `===` compares references too: two objects with the same contents are not `===`."
    ),
    { kind: "example", code: js(`
const a = { n: 1 };
const b = { n: 1 };
const c = a;
console.log(a === b, a === c);
`) },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A shopping cart",
      intro: GUIDED_TAIL,
      starterCode: js(`
const cart = [
  { name: "Pen", price: 3000, qty: 2 },
  { name: "Ruler", price: 5000, qty: 1 },
];
`) + "\n",
      steps: [
        {
          title: "Add an item",
          instructions: "Push `{ name: \"Glue\", price: 4500, qty: 3 }` onto the cart, then print `cart.length`: **3**.",
          codeChecks: [{ pattern: "cart\\.push\\(", message: "Add the item with cart.push(...)." }],
          hints: ['cart.push({ name: "Glue", price: 4500, qty: 3 });', "console.log(cart.length);"],
          solution: js(`
const cart = [
  { name: "Pen", price: 3000, qty: 2 },
  { name: "Ruler", price: 5000, qty: 1 },
];
cart.push({ name: "Glue", price: 4500, qty: 3 });
console.log(cart.length);
`),
        },
        {
          title: "Print each line",
          instructions: "Replace the print with a `for...of` loop that destructures each item and prints lines like **Pen x2 = 6000** (price × qty).",
          codeChecks: [{ pattern: "const\\s*\\{[^}]*\\}\\s*(=|of)", message: "Destructure the item: const { name, price, qty } = item (or in the loop head)." }],
          hints: ["for (const { name, price, qty } of cart) { ... }", "console.log(`${name} x${qty} = ${price * qty}`);"],
          solution: js(`
const cart = [
  { name: "Pen", price: 3000, qty: 2 },
  { name: "Ruler", price: 5000, qty: 1 },
];
cart.push({ name: "Glue", price: 4500, qty: 3 });
for (const { name, price, qty } of cart) {
  console.log(\`\${name} x\${qty} = \${price * qty}\`);
}
`),
        },
        {
          title: "A discounted copy",
          instructions: "After the loop, make `const sale` as a copy of the **first** item with `price: 2500`, using spread. Print `sale` and then `cart[0].price`, to show the original is unchanged.",
          codeChecks: [{ pattern: "\\{\\s*\\.\\.\\.cart\\[0\\]", message: "Copy with spread: { ...cart[0], price: 2500 }." }],
          hints: ["const sale = { ...cart[0], price: 2500 };", "console.log(sale); console.log(cart[0].price);"],
          solution: js(`
const cart = [
  { name: "Pen", price: 3000, qty: 2 },
  { name: "Ruler", price: 5000, qty: 1 },
];
cart.push({ name: "Glue", price: 4500, qty: 3 });
for (const { name, price, qty } of cart) {
  console.log(\`\${name} x\${qty} = \${price * qty}\`);
}
const sale = { ...cart[0], price: 2500 };
console.log(sale);
console.log(cart[0].price);
`),
        },
      ],
    },
    md("## Try it yourself", "", SCRATCH_NOTE),
    {
      kind: "try",
      title: "Count the words",
      task: "Count how many times each word appears in `words`, in an object, and print the object.",
      starterCode: js(`
const words = ["red", "blue", "red", "green", "red", "blue"];
const counts = {};
`) + "\n",
      solution: js(`
const words = ["red", "blue", "red", "green", "red", "blue"];
const counts = {};
for (const w of words) {
  counts[w] = (counts[w] || 0) + 1;
}
console.log(counts);
`),
    },
    md(
      "## Summary",
      "",
      "- Arrays: `arr[i]`, `length`, `push`, `includes`, `indexOf`, `slice`. Past the end is `undefined`.",
      "- Objects: `obj.key`, `obj[name]`; assigning adds a property; a missing one is `undefined`.",
      "- Destructuring: `const { a, b } = obj`, `const [x, y] = arr`.",
      "- Spread makes new arrays/objects: `[...arr, x]`, `{ ...obj, key: v }`.",
      "- Variables hold references: assigning shares, spread copies. `===` compares references."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "output",
      code: js(`
const nums = [4, 8, 15];
console.log(nums[1], nums.length);
`),
      options: ["8 3", "4 3", "8 2", "15 3"],
      explanation: "Indexes start at 0, so nums[1] is 8. There are 3 items.",
      hints: ["The first item is index 0.", "length counts the items."],
    },
    {
      kind: "output",
      code: js(`
const pet = { name: "Milo", kind: "cat" };
console.log(pet.age);
`),
      options: ["undefined", "null", "0", ERROR],
      explanation: "A property that doesn't exist reads as undefined; it isn't an error.",
      hints: ["Is there an age property?", "Missing properties don't throw."],
    },
    {
      kind: "output",
      code: js(`
const a = [1, 2];
const b = a;
b.push(3);
console.log(a);
`),
      options: ["[ 1, 2, 3 ]", "[ 1, 2 ]", "[ 3 ]", ERROR],
      explanation: "a and b are the same array, so pushing through b shows in a.",
      hints: ["Does const b = a copy the array?", "No: both names point at one array."],
    },
    {
      kind: "blanks",
      prompt: "Fill in the destructuring so the program prints Rina 21.",
      code: "const user = { name: \"Rina\", age: 21 };\nconst { [___], age } = user;\nconsole.log(name, age);",
      answers: [["name"]],
      explanation: "Destructuring picks properties by name: { name, age }.",
      hints: ["Which property is printed first?", "Use the property's own name."],
    },
    {
      kind: "typed",
      code: js(`
const colors = ["red", "green", "blue"];
console.log(colors.includes("green"), colors.indexOf("pink"));
`),
      explanation: "includes gives true; indexOf gives -1 when the item isn't there.",
      hints: ["includes answers true or false.", "indexOf of a missing item is -1."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const box = { w: 2, h: 3 };
const key = "h";
console.log(box[key] * box.w);
`),
      options: ["6", "4", "NaN", ERROR],
      explanation: "box[key] is box.h = 3, times box.w = 2.",
    },
    {
      kind: "output",
      code: js(`
const x = { n: 1 };
const y = { n: 1 };
console.log(x === y, x.n === y.n);
`),
      options: ["false true", "true true", "false false", "true false"],
      explanation: "Two separate objects are never ===, but their n values are equal numbers.",
    },
    {
      kind: "output",
      code: js(`
const user = { name: "Ana", role: "student" };
const admin = { ...user, role: "admin" };
console.log(user.role, admin.role);
`),
      options: ["student admin", "admin admin", "student student", ERROR],
      explanation: "Spread made a new object; the later role overrides only in admin.",
    },
    {
      kind: "output",
      code: js(`
const list = [10, 20, 30, 40];
console.log(list.slice(1, 3));
`),
      options: ["[ 20, 30 ]", "[ 20, 30, 40 ]", "[ 10, 20, 30 ]", "[ 20 ]"],
      explanation: "slice(1, 3) takes indexes 1 and 2: the end is not included.",
    },
    {
      kind: "output",
      code: js(`
const settings = { theme: "dark" };
settings.size = 14;
console.log(settings);
`),
      options: ["{ theme: 'dark', size: 14 }", "{ theme: 'dark' }", "{ size: 14 }", ERROR],
      explanation: "const stops reassigning settings, not adding properties. Node prints strings in single quotes.",
    },
    {
      kind: "vars",
      code: js(`
const [a, b, c] = [5, 6];
const { x = 9, y } = { y: 2 };
`),
      vars: ["a", "c", "x", "y"],
      explanation: "c has no value to take, so it is undefined. x is missing in the object, so its default 9 is used.",
    },
    {
      kind: "mistake",
      code: js(`
const scores = [70, 85, 90];
const backup = scores;
scores.push(100);
console.log(backup.length);
`),
      wrongLine: 2,
      fixed: "const backup = [...scores];",
      explanation: "The backup should keep the old 3 scores, but line 2 shares the same array. Copy it with spread.",
    },
    {
      kind: "write",
      prompt: "Write `oldest(people)`: given an array of objects with name and age, return the name of the oldest person.",
      starter: js(`
function oldest(people) {
  // your code
}
`) + "\n",
      solution: js(`
function oldest(people) {
  let best = people[0];
  for (const p of people) {
    if (p.age > best.age) best = p;
  }
  return best.name;
}
`),
      tests: [
        { call: 'console.log(oldest([{ name: "Ana", age: 20 }, { name: "Budi", age: 31 }, { name: "Citra", age: 25 }]));' },
        { call: 'console.log(oldest([{ name: "Dewi", age: 40 }]));' },
        { call: 'console.log(oldest([{ name: "Eko", age: 18 }, { name: "Fajar", age: 17 }]));', hidden: true },
      ],
      explanation: "Keep the oldest seen so far and compare each person's age with it.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. map, filter and reduce",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Most loops over arrays do one of three things: transform every item, keep some items, or combine them into one value. JavaScript has a method for each. They return new arrays and leave the original alone, which is exactly what React needs.",
      "",
      "**You will learn:**",
      "- `map`, `filter`, `reduce`",
      "- `find`, `some`, `every`",
      "- chaining them",
      "- `sort`, and its trap"
    ),
    md("## `map`: transform every item", "", "`map` calls your function on each item and collects what it returns, in a new array of the same length."),
    { kind: "example", code: js(`
const prices = [1000, 2500, 4000];
const doubled = prices.map((p) => p * 2);
const labels = prices.map((p, i) => \`#\${i + 1}: \${p}\`);
console.log(doubled);
console.log(labels);
console.log(prices);
`) },
    md("## `filter`: keep some", "", "`filter` keeps the items for which your function returns something truthy."),
    { kind: "example", code: js(`
const scores = [55, 92, 71, 40, 88];
console.log(scores.filter((s) => s >= 70));
const users = [
  { name: "Ana", active: true },
  { name: "Budi", active: false },
];
console.log(users.filter((u) => u.active));
`) },
    md(
      "## `reduce`: combine into one value",
      "",
      "`reduce(fn, start)` walks the array carrying an *accumulator*. Each call gets the accumulator so far and the next item, and returns the new accumulator. Always pass the start value."
    ),
    { kind: "example", code: js(`
const cart = [3000, 5000, 4500];
const total = cart.reduce((sum, price) => sum + price, 0);
console.log(total);

const words = ["a", "bb", "a", "ccc", "bb", "a"];
const counts = words.reduce((acc, w) => {
  acc[w] = (acc[w] || 0) + 1;
  return acc;
}, {});
console.log(counts);
`) },
    md("## `find`, `some`, `every`"),
    { kind: "example", code: js(`
const users = [
  { id: 1, name: "Ana", age: 17 },
  { id: 2, name: "Budi", age: 22 },
];
console.log(users.find((u) => u.id === 2));
console.log(users.find((u) => u.id === 9));
console.log(users.some((u) => u.age < 18), users.every((u) => u.age < 18));
`) },
    md("## Chaining", "", "Because each returns an array, you can chain them: filter, then map, then reduce."),
    { kind: "example", code: js(`
const orders = [
  { item: "tea", qty: 2, price: 8000 },
  { item: "cake", qty: 0, price: 15000 },
  { item: "coffee", qty: 1, price: 18000 },
];
const total = orders
  .filter((o) => o.qty > 0)
  .map((o) => o.qty * o.price)
  .reduce((sum, x) => sum + x, 0);
console.log(total);
`) },
    md(
      "## `sort` and its trap",
      "",
      "`sort` changes the array **in place**, and without a function it compares items as **strings**. For numbers, always pass `(a, b) => a - b`. To keep the original, sort a copy: `[...arr].sort(...)`."
    ),
    {
      kind: "mistake",
      title: "Sorting numbers as text",
      code: js(`
const nums = [10, 9, 100, 1];
console.log(nums.sort());
`),
      explain: "Without a compare function, `sort` compares `\"10\"`, `\"9\"`, `\"100\"`, `\"1\"` as text, so `\"100\"` comes before `\"9\"`.",
      fix: js(`
const nums = [10, 9, 100, 1];
console.log(nums.sort((a, b) => a - b));
`),
    },
    {
      kind: "mistake",
      title: "Forgetting to return in reduce",
      code: js(`
const total = [1, 2, 3].reduce((sum, n) => {
  sum + n;
}, 0);
console.log(total);
`),
      explain: "With braces, the callback must `return` the new accumulator. Here it returns `undefined`, so the next step adds to `undefined`.",
      fix: js(`
const total = [1, 2, 3].reduce((sum, n) => {
  return sum + n;
}, 0);
console.log(total);
`),
    },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Class report",
      intro: GUIDED_TAIL,
      starterCode: js(`
const students = [
  { name: "Ana", score: 82 },
  { name: "Budi", score: 58 },
  { name: "Citra", score: 91 },
  { name: "Dodi", score: 64 },
];
`) + "\n",
      steps: [
        {
          title: "Who passed?",
          instructions: "Use `filter` and `map` to print the names of students with a score of 65 or more: **[ 'Ana', 'Citra' ]**.",
          codeChecks: [
            { pattern: "\\.filter\\(", message: "Use filter." },
            { pattern: "\\.map\\(", message: "Use map." },
          ],
          hints: ["students.filter((s) => s.score >= 65)", "…then .map((s) => s.name)"],
          solution: js(`
const students = [
  { name: "Ana", score: 82 },
  { name: "Budi", score: 58 },
  { name: "Citra", score: 91 },
  { name: "Dodi", score: 64 },
];
console.log(students.filter((s) => s.score >= 65).map((s) => s.name));
`),
        },
        {
          title: "The average",
          instructions: "Below it, compute the average score with `reduce` and print **average: 73.75**.",
          codeChecks: [{ pattern: "\\.reduce\\(", message: "Add the scores up with reduce." }],
          hints: ["const sum = students.reduce((acc, s) => acc + s.score, 0);", "console.log(\"average:\", sum / students.length);"],
          solution: js(`
const students = [
  { name: "Ana", score: 82 },
  { name: "Budi", score: 58 },
  { name: "Citra", score: 91 },
  { name: "Dodi", score: 64 },
];
console.log(students.filter((s) => s.score >= 65).map((s) => s.name));
const sum = students.reduce((acc, s) => acc + s.score, 0);
console.log("average:", sum / students.length);
`),
        },
        {
          title: "Top of the class",
          instructions: "Print the name of the best student by sorting a **copy** by score, highest first: **top: Citra**. Then print `students[0].name` to show the original order is unchanged (**Ana**).",
          codeChecks: [{ pattern: "\\[\\s*\\.\\.\\.students\\s*\\]\\s*\\.sort\\(", message: "Sort a copy: [...students].sort(...)." }],
          hints: ["[...students].sort((a, b) => b.score - a.score)", "Take [0].name of the sorted copy."],
          solution: js(`
const students = [
  { name: "Ana", score: 82 },
  { name: "Budi", score: 58 },
  { name: "Citra", score: 91 },
  { name: "Dodi", score: 64 },
];
console.log(students.filter((s) => s.score >= 65).map((s) => s.name));
const sum = students.reduce((acc, s) => acc + s.score, 0);
console.log("average:", sum / students.length);
const ranked = [...students].sort((a, b) => b.score - a.score);
console.log("top:", ranked[0].name);
console.log(students[0].name);
`),
        },
      ],
    },
    md("## Try it yourself", "", SCRATCH_NOTE),
    {
      kind: "try",
      title: "Group by category",
      task: "Use `reduce` to group the product names by category, as in the target.",
      starterCode: js(`
const products = [
  { name: "Pen", category: "office" },
  { name: "Apple", category: "food" },
  { name: "Stapler", category: "office" },
  { name: "Bread", category: "food" },
];
`) + "\n",
      solution: js(`
const products = [
  { name: "Pen", category: "office" },
  { name: "Apple", category: "food" },
  { name: "Stapler", category: "office" },
  { name: "Bread", category: "food" },
];
const groups = products.reduce((acc, p) => {
  acc[p.category] = [...(acc[p.category] || []), p.name];
  return acc;
}, {});
console.log(groups);
`),
    },
    md(
      "## Summary",
      "",
      "- `map` transforms each item; `filter` keeps some; `reduce(fn, start)` combines into one value.",
      "- `find` gives the first match or `undefined`; `some`/`every` give true or false.",
      "- They return new arrays, so they chain and don't change the original.",
      "- `sort` changes the array and compares as text: use `[...arr].sort((a, b) => a - b)`."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "output",
      code: js(`
console.log([1, 2, 3].map((n) => n * 10));
`),
      options: ["[ 10, 20, 30 ]", "[ 1, 2, 3 ]", "60", "[ 10 ]"],
      explanation: "map applies the function to each item and returns the new array.",
      hints: ["map keeps the length.", "Each item times 10."],
    },
    {
      kind: "output",
      code: js(`
console.log([5, 12, 8, 20].filter((n) => n > 10));
`),
      options: ["[ 12, 20 ]", "[ 5, 8 ]", "[ false, true, false, true ]", "2"],
      explanation: "filter keeps the items for which the test is true.",
      hints: ["filter returns items, not true/false.", "Which numbers are above 10?"],
    },
    {
      kind: "output",
      code: js(`
console.log([2, 3, 4].reduce((acc, n) => acc * n, 1));
`),
      options: ["24", "9", "10", "1"],
      explanation: "1 × 2 × 3 × 4 = 24.",
      hints: ["Start at 1.", "Multiply each item in."],
    },
    {
      kind: "blanks",
      prompt: "Fill in the method so the program prints 15.",
      code: "const total = [4, 5, 6].[___]((sum, n) => sum + n, 0);\nconsole.log(total);",
      answers: [["reduce"]],
      explanation: "Combining an array into one value is reduce.",
      hints: ["The result is one number.", "It takes an accumulator and a start value."],
    },
    {
      kind: "output",
      code: js(`
const users = [{ id: 1 }, { id: 2 }];
console.log(users.find((u) => u.id === 3));
`),
      options: ["undefined", "null", "[]", ERROR],
      explanation: "find returns undefined when nothing matches.",
      hints: ["No user has id 3.", "find doesn't throw."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const nums = [3, 1, 2];
const sorted = nums.sort();
console.log(nums, sorted === nums);
`),
      options: ["[ 1, 2, 3 ] true", "[ 3, 1, 2 ] false", "[ 1, 2, 3 ] false", "[ 3, 1, 2 ] true"],
      explanation: "sort changes the array in place and returns that same array.",
    },
    {
      kind: "output",
      code: js(`
console.log([25, 100, 3].sort());
`),
      options: ["[ 100, 25, 3 ]", "[ 3, 25, 100 ]", "[ 100, 3, 25 ]", "[ 25, 100, 3 ]"],
      explanation: "Without a compare function the items are compared as text: \"100\" < \"25\" < \"3\".",
    },
    {
      kind: "output",
      code: js(`
const r = [1, 2, 3, 4]
  .filter((n) => n % 2 === 0)
  .map((n) => n * n);
console.log(r);
`),
      options: ["[ 4, 16 ]", "[ 1, 9 ]", "[ 1, 4, 9, 16 ]", "20"],
      explanation: "Keep the evens (2, 4), then square them.",
    },
    {
      kind: "output",
      code: js(`
const ages = [19, 25, 16];
console.log(ages.some((a) => a < 18), ages.every((a) => a < 18));
`),
      options: ["true false", "false true", "true true", "false false"],
      explanation: "One age is under 18 (some is true), but not all of them (every is false).",
    },
    {
      kind: "typed",
      code: js(`
const words = ["hi", "there", "you"];
console.log(words.map((w) => w.length).reduce((a, b) => a + b, 0));
`),
      explanation: "The lengths are 2, 5 and 3; their sum is 10.",
    },
    {
      kind: "mistake",
      code: js(`
const items = [{ price: 5 }, { price: 7 }];
const total = items.reduce((sum, it) => {
  sum + it.price;
}, 0);
console.log(total);
`),
      wrongLine: 3,
      fixed: "  return sum + it.price;",
      explanation: "The callback has braces but no return, so the accumulator becomes undefined. Line 3 needs return.",
    },
    {
      kind: "order",
      prompt: "Put the lines in order so the program prints [ 'ANA', 'CITRA' ].",
      lines: ['const names = ["ana", "budi", "citra"];', "const picked = names.filter((n) => n.length !== 4);", "const loud = picked.map((n) => n.toUpperCase());", "console.log(loud);"],
      explanation: "Define the names, filter out \"budi\", upper-case the rest, then print.",
    },
    {
      kind: "write",
      prompt: "Write `totalOf(cart)` that returns the total price of a cart: the sum of price × qty over its items. Use reduce.",
      starter: js(`
function totalOf(cart) {
  // your code
}
`) + "\n",
      solution: js(`
function totalOf(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}
`),
      tests: [
        { call: "console.log(totalOf([{ price: 3000, qty: 2 }, { price: 5000, qty: 1 }]));" },
        { call: "console.log(totalOf([]));" },
        { call: "console.log(totalOf([{ price: 1500, qty: 4 }, { price: 200, qty: 10 }, { price: 7, qty: 1 }]));", hidden: true },
      ],
      explanation: "Start the sum at 0 (an empty cart is 0) and add price × qty for each item.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const L5: LessonSource = {
  title: "5. Modern Syntax, JSON and Modules",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A handful of newer syntax shows up in every modern codebase, and JSON is how a browser and a server send data to each other. Modules are how a real project splits its code into files, which you'll do from Chapter 7 on.",
      "",
      "**You will learn:**",
      "- optional chaining `?.` and the `??` operator",
      "- rest parameters and the `...` in function calls",
      "- `JSON.stringify` and `JSON.parse`",
      "- `export` and `import`"
    ),
    md(
      "## Optional chaining `?.`",
      "",
      "Reading a property of `undefined` throws a `TypeError`. `?.` stops early and gives `undefined` instead, which is handy for data that may be missing."
    ),
    { kind: "crash", code: js(`
const user = { name: "Ana" };
console.log(user.address.city);
`) },
    { kind: "example", code: js(`
const user = { name: "Ana" };
console.log(user.address?.city);
console.log(user.getAge?.());
`) },
    md(
      "## `??`: a default for missing values",
      "",
      "`a ?? b` gives `b` only when `a` is `null` or `undefined`. The older `||` also replaces `0` and `\"\"`, which is often wrong."
    ),
    { kind: "example", code: js(`
const settings = { volume: 0, title: "" };
console.log(settings.volume || 50, settings.volume ?? 50);
console.log(settings.title || "Untitled", settings.title ?? "Untitled");
console.log(settings.missing ?? "default");
`) },
    md(
      "## Rest parameters and spread in calls",
      "",
      "`...name` as the **last parameter** collects the remaining arguments into an array. In a **call**, `...arr` spreads an array out into separate arguments."
    ),
    { kind: "example", code: js(`
function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1, 2, 3), sum());
const values = [4, 9, 2];
console.log(Math.max(...values));
const [head, ...tail] = values;
console.log(head, tail);
`) },
    md(
      "## JSON",
      "",
      "JSON is text that looks like JavaScript objects, with double-quoted keys. `JSON.stringify` turns a value into JSON text, and `JSON.parse` turns JSON text back into a value. That round trip makes a real copy (a *deep* copy) too."
    ),
    { kind: "example", code: js(`
const order = { id: 7, items: ["tea", "cake"], paid: false };
const text = JSON.stringify(order);
console.log(text);
console.log(typeof text);
const back = JSON.parse(text);
console.log(back.items[1], back === order);
`) },
    { kind: "crash", lead: "`JSON.parse` is strict: single quotes or a trailing comma make it throw a `SyntaxError`.", code: js(`
const ok = JSON.parse('{"a": 1}');
console.log(ok.a);
JSON.parse("{'a': 1}");
`) },
    md(
      "## Modules: `export` and `import`",
      "",
      "In a project, each file is a *module*. A file shares something with `export`; another file takes it with `import`. A file can have many *named* exports and one *default* export.",
      "",
      "```js",
      "// prices.js",
      "export const TAX = 0.11;",
      "export function withTax(p) {",
      "  return Math.round(p * (1 + TAX));",
      "}",
      "export default function formatRp(n) {",
      "  return \"Rp\" + n.toLocaleString(\"id-ID\");",
      "}",
      "```",
      "",
      "```js",
      "// app.js",
      "import formatRp, { withTax, TAX } from \"./prices.js\";",
      "import { withTax as addTax } from \"./prices.js\";",
      "",
      "console.log(formatRp(withTax(10000)));",
      "```",
      "",
      "- Named exports are imported **in braces**, by their exact name (rename with `as`).",
      "- The default export is imported **without braces**, under any name you like.",
      "- Packages are imported by name: `import { useState } from \"react\";`.",
      "",
      "The editors on this site run one file at a time, so in exercises everything stays in one file. From Chapter 7 you'll split real projects into modules on your own computer."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Reading an API response",
      intro: GUIDED_TAIL,
      starterCode: js(`
const response = '{"user": {"name": "Rina", "plan": null}, "posts": [{"title": "Hello"}, {"title": "Day 2"}]}';
`) + "\n",
      steps: [
        {
          title: "Parse it",
          instructions: "Turn the text into an object with `JSON.parse`, store it in `const data`, and print `data.user.name`: **Rina**.",
          codeChecks: [{ pattern: "JSON\\.parse\\(", message: "Use JSON.parse." }],
          hints: ["const data = JSON.parse(response);", "console.log(data.user.name);"],
          solution: js(`
const response = '{"user": {"name": "Rina", "plan": null}, "posts": [{"title": "Hello"}, {"title": "Day 2"}]}';
const data = JSON.parse(response);
console.log(data.user.name);
`),
        },
        {
          title: "A safe default",
          instructions: "The plan is `null`. Print **plan: free** using `??` with the default `\"free\"`.",
          codeChecks: [{ pattern: "\\?\\?", message: "Use ?? for the default." }],
          hints: ['data.user.plan ?? "free"'],
          solution: js(`
const response = '{"user": {"name": "Rina", "plan": null}, "posts": [{"title": "Hello"}, {"title": "Day 2"}]}';
const data = JSON.parse(response);
console.log(data.user.name);
console.log("plan:", data.user.plan ?? "free");
`),
        },
        {
          title: "Missing data",
          instructions: "There is no `data.user.address`. Print the city with optional chaining and `??`, so it prints **city: unknown** instead of throwing.",
          codeChecks: [{ pattern: "address\\?\\.", message: "Use optional chaining: data.user.address?.city" }],
          hints: ['data.user.address?.city ?? "unknown"'],
          solution: js(`
const response = '{"user": {"name": "Rina", "plan": null}, "posts": [{"title": "Hello"}, {"title": "Day 2"}]}';
const data = JSON.parse(response);
console.log(data.user.name);
console.log("plan:", data.user.plan ?? "free");
console.log("city:", data.user.address?.city ?? "unknown");
`),
        },
        {
          title: "Titles",
          instructions: "Finally print the post titles with `map`: **[ 'Hello', 'Day 2' ]**.",
          codeChecks: [{ pattern: "posts\\.map\\(", message: "Use data.posts.map(...)." }],
          hints: ["data.posts.map((p) => p.title)"],
          solution: js(`
const response = '{"user": {"name": "Rina", "plan": null}, "posts": [{"title": "Hello"}, {"title": "Day 2"}]}';
const data = JSON.parse(response);
console.log(data.user.name);
console.log("plan:", data.user.plan ?? "free");
console.log("city:", data.user.address?.city ?? "unknown");
console.log(data.posts.map((p) => p.title));
`),
        },
      ],
    },
    md("## Try it yourself", "", SCRATCH_NOTE),
    {
      kind: "try",
      title: "Average of any count",
      task: "Write `average(...nums)` with a rest parameter, returning 0 when no numbers are given. Print the two target lines.",
      starterCode: js(`
// console.log(average(2, 4, 9));
// console.log(average());
`) + "\n",
      solution: js(`
function average(...nums) {
  if (nums.length === 0) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}
console.log(average(2, 4, 9));
console.log(average());
`),
    },
    md(
      "## Summary",
      "",
      "- `a?.b` gives `undefined` instead of throwing when `a` is null or undefined.",
      "- `a ?? b` replaces only null and undefined; `||` also replaces `0` and `\"\"`.",
      "- `function f(...args)` collects arguments; `f(...arr)` spreads them.",
      "- `JSON.stringify` → text, `JSON.parse` → value. JSON needs double quotes.",
      "- `export` / `import`: named exports in braces, the default without."
    ),
  ],
};

const P5: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "output",
      code: js(`
const cfg = { retries: 0 };
console.log(cfg.retries ?? 3);
`),
      options: ["0", "3", "undefined", "null"],
      explanation: "?? only replaces null and undefined. 0 stays.",
      hints: ["Is 0 null or undefined?", "No, so ?? keeps it."],
    },
    {
      kind: "output",
      code: js(`
const cfg = { retries: 0 };
console.log(cfg.retries || 3);
`),
      options: ["3", "0", "undefined", ERROR],
      explanation: "|| replaces any falsy value, and 0 is falsy.",
      hints: ["|| looks at truthy/falsy.", "Is 0 falsy?"],
    },
    {
      kind: "output",
      code: js(`
const post = { author: null };
console.log(post.author?.name);
`),
      options: ["undefined", "null", ERROR, "(no output)"],
      explanation: "author is null, so ?. stops and gives undefined.",
      hints: ["?. stops when the left side is null.", "It gives undefined, not null."],
    },
    {
      kind: "typed",
      code: js(`
console.log(JSON.stringify({ a: 1, b: [true, "x"] }));
`),
      explanation: "JSON text uses double quotes and no spaces.",
      hints: ["Keys get double quotes.", "No spaces are added."],
    },
    {
      kind: "choice",
      prompt: "prices.js has `export default function formatRp(n) {...}` and `export const TAX = 0.11;`. Which import is correct?",
      options: [
        "import formatRp, { TAX } from \"./prices.js\";",
        "import { formatRp, TAX } from \"./prices.js\";",
        "import formatRp, TAX from \"./prices.js\";",
        "import { default, TAX } from \"./prices.js\";",
      ],
      answer: 0,
      explanation: "The default export comes without braces; named exports go in braces.",
      hints: ["Which one is the default export?", "Named exports need braces."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
function f(first, ...rest) {
  return rest.length;
}
console.log(f(1, 2, 3, 4));
`),
      options: ["3", "4", "1", "[ 2, 3, 4 ]"],
      explanation: "first takes 1; rest collects 2, 3, 4: three items.",
    },
    {
      kind: "output",
      code: js(`
const nums = [3, 8, 1];
console.log(Math.min(...nums), Math.min(nums));
`),
      options: ["1 NaN", "1 1", "NaN NaN", "3 1"],
      explanation: "Spread passes 3, 8, 1 as arguments. Passing the array itself gives one non-number argument, so NaN.",
    },
    {
      kind: "error",
      code: js(`
const data = JSON.parse('{"name": "Ana"}');
console.log(data.profile.age);
`),
      options: ["TypeError", "SyntaxError", "ReferenceError", "RangeError"],
      explanation: "data.profile is undefined, and reading .age of undefined is a TypeError.",
    },
    {
      kind: "error",
      code: js(`
const data = JSON.parse("{name: 'Ana'}");
console.log(data);
`),
      options: ["SyntaxError", "TypeError", "ReferenceError", "RangeError"],
      explanation: "JSON needs double-quoted keys and strings, so JSON.parse throws a SyntaxError.",
    },
    {
      kind: "output",
      code: js(`
const a = { tags: ["x"] };
const b = JSON.parse(JSON.stringify(a));
b.tags.push("y");
console.log(a.tags, b.tags);
`),
      options: ["[ 'x' ] [ 'x', 'y' ]", "[ 'x', 'y' ] [ 'x', 'y' ]", "[ 'x' ] [ 'x' ]", ERROR],
      explanation: "The JSON round trip makes a deep copy, so b.tags is a separate array.",
    },
    {
      kind: "multi",
      prompt: "utils.js has `export function slugify(s) {...}` and no default export. Which imports work?",
      options: [
        "import { slugify } from \"./utils.js\";",
        "import slugify from \"./utils.js\";",
        "import { slugify as toSlug } from \"./utils.js\";",
        "import { Slugify } from \"./utils.js\";",
      ],
      answer: [0, 2],
      explanation: "A named export is imported in braces by its exact name, optionally renamed with as. There's no default, and names are case-sensitive.",
    },
    {
      kind: "vars",
      code: js(`
const p = { name: "Ana", stats: { likes: 0 } };
const a = p.stats?.likes ?? 10;
const b = p.stats?.likes || 10;
const c = p.owner?.name ?? "none";
`),
      vars: ["a", "b", "c"],
      explanation: "likes is 0: ?? keeps it, || replaces it. owner is missing, so ?. gives undefined and ?? gives \"none\".",
    },
    {
      kind: "write",
      prompt: "Write `cityOf(json)`: given JSON text of a user, return their address's city, or \"unknown\" when the user has no address or no city.",
      starter: js(`
function cityOf(json) {
  // your code
}
`) + "\n",
      solution: js(`
function cityOf(json) {
  const user = JSON.parse(json);
  return user.address?.city ?? "unknown";
}
`),
      tests: [
        { call: `console.log(cityOf('{"name": "Ana", "address": {"city": "Bogor"}}'));` },
        { call: `console.log(cityOf('{"name": "Budi"}'));` },
        { call: `console.log(cityOf('{"name": "Citra", "address": {}}'));`, hidden: true },
      ],
      explanation: "Parse, then use ?. for the missing address and ?? for the default.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test (TRYOUT)

const UNIT: JsChapter["unitTest"] = [
  { kind: "output", code: js(`
let n = "4";
n = n * 2;
console.log(n, typeof n);
`), options: ["8 number", "44 string", "8 string", "44 number"], explanation: "* turns \"4\" into a number, so n becomes the number 8." },
  { kind: "output", code: js(`
console.log(10 + "1" - 1);
`), options: ["100", "10", "101", "NaN"], explanation: "10 + \"1\" is the string \"101\"; then - turns it into 101 - 1 = 100." },
  { kind: "output", code: js(`
console.log(null ?? "a", undefined || "b", 0 ?? "c");
`), options: ["a b 0", "a b c", "null b 0", "a undefined 0"], explanation: "?? replaces null; || replaces undefined; ?? keeps 0." },
  { kind: "choice", prompt: "Which declaration should you use for a value that is never reassigned?", options: ["const", "let", "var", "Any of them, they are the same"], answer: 0, explanation: "Use const by default; it documents and enforces that the name is never reassigned." },
  { kind: "typed", code: js(`
const city = "Medan";
console.log(\`Welcome to \${city.toUpperCase()}!\`);
`), explanation: "The slot holds any expression, here city.toUpperCase()." },
  { kind: "error", code: js(`
console.log(total);
const total = 5;
`), options: ["ReferenceError", "TypeError", "SyntaxError", "RangeError"], explanation: "A const can't be used before its line runs: ReferenceError." },
  { kind: "output", code: js(`
const sayHi = (name) => "Hi " + name;
console.log(sayHi("Ana"), sayHi());
`), options: ["Hi Ana Hi undefined", "Hi Ana Hi", "Hi Ana", ERROR], explanation: "A missing argument is undefined, and \"Hi \" + undefined is \"Hi undefined\"." },
  { kind: "output", code: js(`
function outer() {
  const msg = "hello";
  return () => msg.length;
}
console.log(outer()());
`), options: ["5", "hello", "undefined", ERROR], explanation: "outer() returns the inner function, which still sees msg (a closure); calling it gives 5." },
  { kind: "output", code: js(`
const list = ["a", "b", "c"];
console.log(list[3], list.length);
`), options: ["undefined 3", "c 3", "undefined 4", ERROR], explanation: "Index 3 is past the end: undefined, no error." },
  { kind: "output", code: js(`
const p = { name: "Ana" };
const q = p;
q.name = "Budi";
console.log(p.name);
`), options: ["Budi", "Ana", "undefined", ERROR], explanation: "p and q are the same object." },
  { kind: "output", code: js(`
const { a, b = 2 } = { a: 1, b: undefined };
console.log(a, b);
`), options: ["1 2", "1 undefined", "undefined 2", "1 null"], explanation: "A default is used when the value is undefined, even if the key exists." },
  { kind: "output", code: js(`
const base = { x: 1, y: 2 };
const moved = { ...base, x: 5 };
console.log(moved);
`), options: ["{ x: 5, y: 2 }", "{ x: 1, y: 2 }", "{ x: 1, y: 2, x: 5 }", "{ y: 2, x: 5 }"], explanation: "The later x overrides in the same position; Node prints { x: 5, y: 2 }." },
  { kind: "output", code: js(`
console.log([1, 2, 3, 4].map((n) => n % 2 === 0));
`), options: ["[ false, true, false, true ]", "[ 2, 4 ]", "[ 1, 3 ]", "2"], explanation: "map keeps every item and puts the function's result in its place: booleans here." },
  { kind: "output", code: js(`
const words = ["sun", "moon", "sky"];
console.log(words.filter((w) => w.length === 3).length);
`), options: ["2", "3", "[ 'sun', 'sky' ]", "1"], explanation: "Two words have three letters, and .length counts them." },
  { kind: "output", code: js(`
console.log([5, 1, 4].reduce((max, n) => (n > max ? n : max), 0));
`), options: ["5", "4", "10", "0"], explanation: "reduce keeps the larger value at each step." },
  { kind: "output", code: js(`
const nums = [3, 20, 100];
console.log([...nums].sort(), nums);
`), options: ["[ 100, 20, 3 ] [ 3, 20, 100 ]", "[ 3, 20, 100 ] [ 3, 20, 100 ]", "[ 100, 20, 3 ] [ 100, 20, 3 ]", "[ 3, 100, 20 ] [ 3, 20, 100 ]"], explanation: "sort compares as text (\"100\" < \"20\" < \"3\"), and it sorted a copy, so nums is unchanged." },
  { kind: "multi", prompt: "Which of these return a new array and leave the original unchanged?", options: ["map", "filter", "sort", "push"], answer: [0, 1], explanation: "map and filter build new arrays. sort and push change the array itself." },
  { kind: "output", code: js(`
const user = { profile: { name: "Ana" } };
console.log(user.profile?.name, user.settings?.theme);
`), options: ["Ana undefined", "Ana null", "Ana", ERROR], explanation: "profile exists; settings doesn't, so ?. gives undefined." },
  { kind: "output", code: js(`
const t = JSON.stringify({ n: 1 });
console.log(t.length, typeof JSON.parse(t).n);
`), options: ["7 number", "7 string", "5 number", "1 number"], explanation: "The text is {\"n\":1}, 7 characters; parsing gives back the number 1." },
  { kind: "mistake", code: js(`
const ids = [3, 7, 9];
const hasSeven = ids.includes("7");
console.log(hasSeven);
`), wrongLine: 2, fixed: "const hasSeven = ids.includes(7);", explanation: "includes uses strict equality, so the string \"7\" doesn't match the number 7." },
  { kind: "blanks", prompt: "Fill in the gap so the program prints [ 2, 4, 6 ].", code: "const r = [1, 2, 3].[___]((n) => n * 2);\nconsole.log(r);", answers: [["map"]], explanation: "Transforming every item is map." },
  { kind: "order", prompt: "Put the lines in order so the program prints 3.", lines: ["const people = [{ age: 15 }, { age: 30 }, { age: 21 }, { age: 40 }];", "const adults = people.filter((p) => p.age >= 18);", "console.log(adults.length);"], explanation: "Make the list, filter the adults, print how many." },
  { kind: "write", prompt: "Write `initials(fullName)` that returns the upper-case initials of a name, e.g. `initials(\"rina putri\")` is \"RP\". Words are separated by single spaces.", starter: js(`
function initials(fullName) {
  // your code
}
`) + "\n", solution: js(`
function initials(fullName) {
  return fullName.split(" ").map((w) => w[0].toUpperCase()).join("");
}
`), tests: [{ call: 'console.log(initials("rina putri"));' }, { call: 'console.log(initials("Ana"));' }, { call: 'console.log(initials("budi santoso wijaya"));', hidden: true }], explanation: "split into words, map each to its first letter upper-cased, join them back." },
  { kind: "write", prompt: "Write `countAbove(nums, limit)` that returns how many numbers are greater than limit.", starter: js(`
function countAbove(nums, limit) {
  // your code
}
`) + "\n", solution: js(`
function countAbove(nums, limit) {
  return nums.filter((n) => n > limit).length;
}
`), tests: [{ call: "console.log(countAbove([1, 5, 10, 15], 5));" }, { call: "console.log(countAbove([], 0));" }, { call: "console.log(countAbove([7, 7, 8], 7));", hidden: true }], explanation: "filter the larger numbers and count them." },
  { kind: "fix", prompt: "This function should return the names of the active users, but it doesn't. Fix it.", starter: js(`
function activeNames(users) {
  return users.filter((u) => u.active).map((u) => { u.name });
}
`) + "\n", solution: js(`
function activeNames(users) {
  return users.filter((u) => u.active).map((u) => u.name);
}
`), tests: [{ call: 'console.log(activeNames([{ name: "Ana", active: true }, { name: "Budi", active: false }]));' }, { call: 'console.log(activeNames([{ name: "Citra", active: true }, { name: "Dodi", active: true }]));', hidden: true }], explanation: "The map callback had braces and no return, so each name became undefined." },
];

// ───────────────────────────────────────────────────────────── Challenge Test (EXAM)

const CHALLENGE: JsChapter["challengeTest"] = [
  { kind: "output", code: js(`
console.log("2" * "3" + "4");
`), options: ["64", "10", "234", "NaN"], explanation: "\"2\" * \"3\" is the number 6; then 6 + \"4\" joins text: \"64\"." },
  { kind: "output", code: js(`
console.log([] + [], typeof ([] + []));
`), options: [" string", "[] object", "0 number", ERROR], explanation: "Arrays become strings for +; an empty array is \"\", so the result is the empty string. console.log prints it as nothing, then a space, then string." },
  { kind: "output", code: js(`
const fns = [];
for (let i = 0; i < 3; i++) {
  fns.push(() => i);
}
console.log(fns.map((f) => f()));
`), options: ["[ 0, 1, 2 ]", "[ 3, 3, 3 ]", "[ 2, 2, 2 ]", "[ undefined, undefined, undefined ]"], explanation: "let makes a fresh i for every loop turn, and each closure keeps its own." },
  { kind: "output", code: js(`
function make() {
  let total = 0;
  return {
    add: (n) => (total += n),
    get: () => total,
  };
}
const m = make();
m.add(5);
m.add(2);
console.log(m.get(), make().get());
`), options: ["7 0", "7 7", "2 0", "5 0"], explanation: "add and get share one total; a new make() has its own total of 0." },
  { kind: "output", code: js(`
const compose = (f, g) => (x) => f(g(x));
const inc = (n) => n + 1;
const dbl = (n) => n * 2;
console.log(compose(inc, dbl)(5), compose(dbl, inc)(5));
`), options: ["11 12", "12 11", "11 11", "12 12"], explanation: "compose(inc, dbl)(5) is inc(dbl(5)) = 11; the other way is dbl(inc(5)) = 12." },
  { kind: "output", code: js(`
const a = [1, [2, 3]];
const b = [...a];
b[1].push(4);
b[0] = 9;
console.log(a);
`), options: ["[ 1, [ 2, 3, 4 ] ]", "[ 9, [ 2, 3, 4 ] ]", "[ 1, [ 2, 3 ] ]", "[ 9, [ 2, 3 ] ]"], explanation: "Spread copies one level: b[0] is separate, but b[1] is the same inner array as a[1]." },
  { kind: "output", code: js(`
const counts = ["a", "b", "a"].reduce((acc, k) => ({ ...acc, [k]: (acc[k] ?? 0) + 1 }), {});
console.log(counts);
`), options: ["{ a: 2, b: 1 }", "{ a: 1, b: 1 }", "{ k: 3 }", "[ 2, 1 ]"], explanation: "Each step returns a new object with the key [k] increased; a is seen twice." },
  { kind: "output", code: js(`
const xs = [1, 2, 3, 4, 5, 6];
console.log(xs.filter((x) => x % 2).map((x) => x * x).reduce((s, x) => s + x, 0));
`), options: ["35", "56", "91", "9"], explanation: "x % 2 is truthy for odd numbers: 1, 3, 5 → squares 1, 9, 25 → sum 35." },
  { kind: "output", code: js(`
const users = [{ n: "b", age: 30 }, { n: "a", age: 25 }, { n: "c", age: 30 }];
const sorted = [...users].sort((x, y) => y.age - x.age);
console.log(sorted.map((u) => u.n).join(""));
`), options: ["bca", "cba", "abc", "acb"], explanation: "Sorted by age, highest first; sort keeps equal items in their original order (b before c), then a." },
  { kind: "output", code: js(`
console.log(["10", "10", "10"].map(Number), ["1", "2", "3"].map((s) => parseInt(s)));
`), options: ["[ 10, 10, 10 ] [ 1, 2, 3 ]", "[ '10', '10', '10' ] [ 1, 2, 3 ]", "[ 10, NaN, 2 ] [ 1, 2, 3 ]", ERROR], explanation: "map(Number) converts each string; the arrow calls parseInt with just the string." },
  { kind: "output", code: js(`
const o = { a: { b: null } };
console.log(o.a.b?.c, o.a?.b ?? "x", o.z?.y.w);
`), options: ["undefined x undefined", "null x undefined", "undefined null undefined", ERROR], explanation: "b is null so b?.c is undefined; o.a.b is null so ?? gives \"x\"; o.z is undefined so ?. stops the whole chain." },
  { kind: "output", code: js(`
function f(a, b = a * 2, ...rest) {
  return [a, b, rest.length];
}
console.log(f(3), f(1, 5, 6, 7));
`), options: ["[ 3, 6, 0 ] [ 1, 5, 2 ]", "[ 3, undefined, 0 ] [ 1, 5, 2 ]", "[ 3, 6, 0 ] [ 1, 5, 3 ]", "[ 3, 6 ] [ 1, 5, 2 ]"], explanation: "b's default can use a. rest collects whatever comes after b." },
  { kind: "output", code: js(`
const a = { n: 1 };
const list = [a, { n: 1 }];
console.log(list.indexOf(a), list.indexOf({ n: 1 }), list.findIndex((o) => o.n === 1));
`), options: ["0 -1 0", "0 1 0", "0 -1 1", "-1 -1 0"], explanation: "indexOf compares references: a is at 0, a new { n: 1 } is nowhere. findIndex tests contents: the first match is 0." },
  { kind: "error", code: js(`
const settings = Object.freeze({ dark: true });
const list = null;
console.log(settings.dark);
console.log(list.length);
`), options: ["TypeError", "ReferenceError", "RangeError", "SyntaxError"], explanation: "Reading .length of null is a TypeError." },
  { kind: "error", code: js(`
function depth(n) {
  return depth(n + 1);
}
depth(0);
`), options: ["RangeError", "TypeError", "ReferenceError", "SyntaxError"], explanation: "A function that never stops calling itself overflows the call stack: RangeError." },
  { kind: "multi", prompt: "Which of these are true in JavaScript?", options: ["typeof [] === \"object\"", "[1] === [1]", "NaN === NaN", "typeof null === \"object\""], answer: [0, 3], explanation: "Arrays and null both report \"object\". Two array literals are different references, and NaN is never equal to anything, itself included." },
  { kind: "vars", code: js(`
let x = 1;
const add = (n) => {
  x = x + n;
  return x;
};
const y = add(2) + add(3);
`), vars: ["x", "y"], explanation: "add(2) sets x to 3 and returns 3; add(3) sets x to 6 and returns 6. y = 9." },
  { kind: "mistake", code: js(`
const orders = [{ qty: 2 }, { qty: 0 }, { qty: 5 }];
const busy = orders.filter((o) => o.qty > 0);
const totalQty = busy.reduce((sum, o) => sum + o.qty);
console.log(totalQty);
`), wrongLine: 3, fixed: "const totalQty = busy.reduce((sum, o) => sum + o.qty, 0);", explanation: "Without a start value, reduce uses the first object as the sum, and object + number joins text. Pass 0." },
  { kind: "blanks", prompt: "Fill in the gaps so the program prints [ 'Ana', 'Citra' ].", code: "const people = [{ name: \"Ana\", age: 20 }, { name: \"Budi\", age: 15 }, { name: \"Citra\", age: 31 }];\nconsole.log(people.[___]((p) => p.age >= 18).[___]((p) => p.name));", answers: [["filter"], ["map"]], explanation: "Keep the adults, then take their names." },
  { kind: "order", prompt: "Put the lines in order so the program prints 2 1.", lines: ["const counter = () => {", "  let c = 0;", "  return () => ++c;", "};", "const a = counter();", "a();", "console.log(a(), counter()());"], explanation: "Define counter (a const, so it must come first), make one counter a, call it once, then print its second call and a fresh counter's first." },
  { kind: "write", prompt: "Write `groupBy(items, key)` that groups an array of objects into an object of arrays by the value of `key`. Keep the original order inside each group.", starter: js(`
function groupBy(items, key) {
  // your code
}
`) + "\n", solution: js(`
function groupBy(items, key) {
  return items.reduce((acc, item) => {
    const k = item[key];
    (acc[k] ??= []).push(item);
    return acc;
  }, {});
}
`), tests: [
    { call: 'console.log(groupBy([{ t: "a", n: 1 }, { t: "b", n: 2 }, { t: "a", n: 3 }], "t"));' },
    { call: 'console.log(groupBy([], "t"));' },
    { call: 'console.log(groupBy([{ c: "x" }, { c: "y" }, { c: "x" }, { c: "z" }], "c"));', hidden: true },
  ], explanation: "reduce into an object; create each group's array the first time its key appears." },
  { kind: "write", prompt: "Write `once(fn)`: it returns a function that calls fn the first time and returns its result, and on later calls returns that same first result without calling fn again.", starter: js(`
function once(fn) {
  // your code
}
`) + "\n", solution: js(`
function once(fn) {
  let done = false;
  let result;
  return (...args) => {
    if (!done) {
      done = true;
      result = fn(...args);
    }
    return result;
  };
}
`), tests: [
    { call: "let calls = 0;\nconst init = once((x) => { calls++; return x * 10; });\nconsole.log(init(2), init(5), calls);" },
    { call: "const hello = once(() => 'hi');\nconsole.log(hello(), hello());" },
    { call: "let n = 0;\nconst f = once(() => ++n);\nf(); f(); f();\nconsole.log(n, f());", hidden: true },
  ], explanation: "A closure keeps done and result between calls; rest and spread pass the arguments through." },
  { kind: "write", prompt: "Write `topN(scores, n)`: given an object mapping names to scores, return an array of the n best names, highest score first (ties: alphabetical).", starter: js(`
function topN(scores, n) {
  // your code
}
`) + "\n", solution: js(`
function topN(scores, n) {
  return Object.entries(scores)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, n)
    .map(([name]) => name);
}
`), tests: [
    { call: "console.log(topN({ ana: 80, budi: 95, citra: 88 }, 2));" },
    { call: "console.log(topN({ dodi: 70, eka: 70, fajar: 90 }, 3));" },
    { call: "console.log(topN({ gita: 1 }, 5));", hidden: true },
  ], explanation: "Object.entries gives [name, score] pairs; sort by score, then by name, slice the first n and keep the names." },
  { kind: "fix", prompt: "`applyDiscount` should return a new cart with every price 10% lower, leaving the original cart unchanged. It changes the original. Fix it.", starter: js(`
function applyDiscount(cart) {
  return cart.map((item) => {
    item.price = item.price * 0.9;
    return item;
  });
}
`) + "\n", solution: js(`
function applyDiscount(cart) {
  return cart.map((item) => ({ ...item, price: item.price * 0.9 }));
}
`), tests: [
    { call: "const cart = [{ name: 'tea', price: 10000 }];\nconst sale = applyDiscount(cart);\nconsole.log(sale[0].price, cart[0].price);" },
    { call: "const c = [{ price: 500 }, { price: 2000 }];\nconsole.log(applyDiscount(c).map((i) => i.price), c.map((i) => i.price));", hidden: true },
  ], explanation: "map gives a new array, but the items were the same objects. Spread each item into a new object." },
  { kind: "fix", prompt: "`safeTotal` should add up the `amount` of every payment, treating a missing amount as 0. It returns NaN instead. Fix it.", starter: js(`
function safeTotal(payments) {
  return payments.reduce((sum, p) => sum + p.amount, 0);
}
`) + "\n", solution: js(`
function safeTotal(payments) {
  return payments.reduce((sum, p) => sum + (p.amount ?? 0), 0);
}
`), tests: [
    { call: "console.log(safeTotal([{ amount: 5000 }, {}, { amount: 2500 }]));" },
    { call: "console.log(safeTotal([{ amount: 0 }, { amount: 1 }]));" },
    { call: "console.log(safeTotal([{}, {}]));", hidden: true },
  ], explanation: "A missing amount is undefined, and adding undefined gives NaN. Default it with ?? 0." },
];

export const FULLSTACK_CH4: JsChapter = {
  chapterTitle: "Chapter 4: JavaScript Essentials",
  lessons: [P1, P2, P3, P4, P5],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
