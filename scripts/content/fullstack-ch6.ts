/**
 * Front End Development with React and Next.js — Chapter 6: TypeScript
 * (Dec 2026). Four lessons, each with a Warm-up and a Check, then the Unit
 * Test and the Challenge Test. Built by scripts/setup-fullstack-chapter.ts 6.
 *
 * Every program is type-checked in strict mode by the real TypeScript
 * compiler, then run (types stripped) in Node and in the app's runner. Type
 * errors shown on the page are the compiler's own words. The site's editors
 * don't type-check, so lessons say so, and graded code is judged on output;
 * type knowledge is tested by typeMistake, choice and blanks questions.
 */
import { ERROR, GUIDED_TAIL, js, md, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const ts = js;
const EDITOR_NOTE =
  "The editors on this site **run** TypeScript (they strip the types first) but don't type-check it, so type errors won't stop your code here. In VS Code, or when you run `tsc`, they show up as red underlines. In this chapter's examples and questions, the type errors are exactly what TypeScript reports.";
const SCRATCH_NOTE = "The box below runs TypeScript in your browser. Press **Run ▶** (or Ctrl/⌘ + Enter) and the output appears underneath.";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Types and Annotations",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "TypeScript is JavaScript plus **types**: notes on what kind of value each variable, parameter and return holds. A checker reads them before your code runs and points out mistakes, such as calling a method that doesn't exist or passing a string where a number belongs. When the code runs, the types are stripped and it is plain JavaScript. Next.js, React and Prisma projects are almost always written in TypeScript.",
      "",
      "**You will learn:**",
      "- annotating variables, parameters and return values",
      "- type inference: when you don't need to write a type",
      "- arrays, tuples and function types",
      "- `any` versus `unknown`",
      "",
      EDITOR_NOTE
    ),
    md(
      "## Annotations",
      "",
      "Write a type after a colon. The basic types are the JavaScript ones, in lower case: `string`, `number`, `boolean`, `null`, `undefined`."
    ),
    { kind: "example", code: ts(`
const city: string = "Bandung";
let population: number = 2_500_000;
const isCapital: boolean = false;
population = population + 1000;
console.log(city, population, isCapital);
`) },
    {
      kind: "typeError",
      title: "A value of the wrong type",
      code: ts(`
let score: number = 80;
score = "ninety";
console.log(score);
`),
      explain: "`score` was declared as a `number`, so assigning a string is rejected before the program ever runs. In plain JavaScript this would silently change the type.",
      fix: ts(`
let score: number = 80;
score = 90;
console.log(score);
`),
    },
    md(
      "## Inference",
      "",
      "You rarely annotate a variable that has a value: TypeScript **infers** the type from it. `const city = \"Bandung\"` is already a string. Annotate parameters (they can't be inferred) and, when it helps readers, return types."
    ),
    { kind: "example", code: ts(`
function area(width: number, height: number): number {
  return width * height;
}
const size = area(4, 5);
console.log(size, typeof size);
`) },
    {
      kind: "typeError",
      title: "Calling with the wrong arguments",
      code: ts(`
function area(width: number, height: number): number {
  return width * height;
}
console.log(area(4));
`),
      explain: "JavaScript would happily call `area(4)` and return `NaN`. TypeScript checks the call against the parameters and stops it.",
      fix: ts(`
function area(width: number, height: number): number {
  return width * height;
}
console.log(area(4, 4));
`),
    },
    md(
      "## Arrays and tuples",
      "",
      "`number[]` is an array of numbers (also written `Array<number>`). A **tuple** is an array with a fixed length and a type per position, such as `[string, number]`."
    ),
    { kind: "example", code: ts(`
const scores: number[] = [72, 88, 95];
const entry: [string, number] = ["Rina", 88];
const [name, points] = entry;
scores.push(points);
console.log(scores, name.toUpperCase());
`) },
    md(
      "## Function types",
      "",
      "A parameter can itself be a function. Its type is written like an arrow: `(n: number) => number`."
    ),
    { kind: "example", code: ts(`
function applyTwice(fn: (n: number) => number, value: number): number {
  return fn(fn(value));
}
console.log(applyTwice((n) => n * 3, 2));
`) },
    md(
      "Notice that `(n) => n * 3` needs no annotation: TypeScript knows from `applyTwice` that `n` is a number. This is called *contextual typing*, and it's why `arr.map((x) => ...)` almost never needs types.",
      "",
      "## `any` and `unknown`",
      "",
      "`any` switches the checker off for a value: anything goes, and mistakes slip through. `unknown` means \"could be anything, so check first\": you can't use it until you've narrowed it (more on that in lesson 3). Prefer `unknown` for data from outside, such as `JSON.parse` results."
    ),
    {
      kind: "typeError",
      title: "unknown must be checked before use",
      code: ts(`
const data: unknown = JSON.parse('"hello"');
console.log(data.toUpperCase());
`),
      explain: "`data` could be a number, an object, anything, so TypeScript refuses to call a string method on it until you've checked.",
      fix: ts(`
const data: unknown = JSON.parse('"hello"');
if (typeof data === "string") {
  console.log(data.toUpperCase());
}
`),
    },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A typed price calculator",
      intro: GUIDED_TAIL,
      starterCode: ts(`
const prices = [12000, 8000, 25000];
`) + "\n",
      steps: [
        {
          title: "A typed function",
          instructions: "Write `function total(items: number[]): number` that returns the sum (a `for...of` loop or `reduce`). Print `total(prices)`: **45000**.",
          codeChecks: [{ pattern: "function\\s+total\\s*\\(\\s*items\\s*:\\s*number\\[\\]\\s*\\)\\s*:\\s*number", message: "Declare it as function total(items: number[]): number." }],
          hints: ["return items.reduce((sum, p) => sum + p, 0);", "console.log(total(prices));"],
          solution: ts(`
const prices = [12000, 8000, 25000];
function total(items: number[]): number {
  return items.reduce((sum, p) => sum + p, 0);
}
console.log(total(prices));
`),
        },
        {
          title: "An optional discount",
          instructions: "Add a second parameter `discount: number = 0` (a percentage) and subtract it from the sum. Keep the first print, and add `console.log(total(prices, 10));` which prints **40500**.",
          codeChecks: [{ pattern: "discount\\s*:\\s*number\\s*=\\s*0", message: "Give discount the type number and the default 0." }],
          hints: ["const sum = items.reduce(...);", "return sum - (sum * discount) / 100;"],
          solution: ts(`
const prices = [12000, 8000, 25000];
function total(items: number[], discount: number = 0): number {
  const sum = items.reduce((acc, p) => acc + p, 0);
  return sum - (sum * discount) / 100;
}
console.log(total(prices));
console.log(total(prices, 10));
`),
        },
        {
          title: "A tuple result",
          instructions: "Write `function cheapest(items: number[]): [number, number]` that returns the lowest price and its index. Print it for `prices`: **[ 8000, 1 ]**.",
          codeChecks: [{ pattern: "\\)\\s*:\\s*\\[\\s*number\\s*,\\s*number\\s*\\]", message: "Return the tuple type [number, number]." }],
          hints: ["const low = Math.min(...items);", "return [low, items.indexOf(low)];"],
          solution: ts(`
const prices = [12000, 8000, 25000];
function total(items: number[], discount: number = 0): number {
  const sum = items.reduce((acc, p) => acc + p, 0);
  return sum - (sum * discount) / 100;
}
console.log(total(prices));
console.log(total(prices, 10));
function cheapest(items: number[]): [number, number] {
  const low = Math.min(...items);
  return [low, items.indexOf(low)];
}
console.log(cheapest(prices));
`),
        },
      ],
    },
    md("## Try it yourself", "", SCRATCH_NOTE),
    {
      kind: "try",
      title: "Typed initials",
      task: "Write `initials(names: string[]): string` that joins the first letter of each name, upper-cased, and print it for the names given.",
      starterCode: ts(`
const names: string[] = ["rina", "budi", "citra"];
`) + "\n",
      solution: ts(`
const names: string[] = ["rina", "budi", "citra"];
function initials(list: string[]): string {
  return list.map((n) => n[0].toUpperCase()).join("");
}
console.log(initials(names));
`),
    },
    md(
      "## Summary",
      "",
      "- `name: type` annotates; types are checked before running and stripped when running.",
      "- Let TypeScript infer variables; annotate parameters (and return types when useful).",
      "- `number[]` for arrays, `[string, number]` for tuples, `(n: number) => number` for functions.",
      "- Calls are checked: wrong or missing arguments are errors.",
      "- Prefer `unknown` to `any`: it makes you check before you use."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "typeMistake",
      code: ts(`
let count: number = 3;
count = count + 1;
count = "four";
console.log(count);
`),
      wrongLine: 3,
      fixed: "count = 4;",
      explanation: "count is a number, so a string can't be assigned to it.",
      hints: ["Which line changes the type of count?", "A number variable can't take a string."],
    },
    {
      kind: "output",
      code: ts(`
const label: string = "Total";
const amount: number = 1500;
console.log(\`\${label}: \${amount * 2}\`);
`),
      options: ["Total: 3000", "Total: 15001500", "Total: amount * 2", ERROR],
      explanation: "Types don't change what runs: this is ordinary JavaScript once they're stripped.",
      hints: ["Ignore the annotations: what does the JavaScript do?", "1500 * 2"],
    },
    {
      kind: "choice",
      prompt: "In `const city = \"Bandung\";` what type does TypeScript give city?",
      options: ["string (it infers it; more precisely the literal \"Bandung\")", "any, because there is no annotation", "unknown", "It is an error to leave out the type"],
      answer: 0,
      explanation: "TypeScript infers types from values. For a const string, it infers the literal type \"Bandung\", which is a kind of string.",
      hints: ["Do you have to annotate a variable that has a value?", "TypeScript works it out from the value."],
    },
    {
      kind: "blanks",
      prompt: "Fill in the parameter type so that this program type-checks.",
      code: "function double(n: [___]): number {\n  return n * 2;\n}\nconsole.log(double(21));",
      answers: [["number"]],
      explanation: "n is multiplied and the function returns a number, so n is a number.",
      hints: ["What is passed in?", "21 is a…"],
    },
    {
      kind: "typeMistake",
      code: ts(`
function greet(name: string): string {
  return "Hi " + name;
}
console.log(greet("Ana"));
console.log(greet(42));
`),
      wrongLine: 5,
      fixed: 'console.log(greet("Budi"));',
      explanation: "greet expects a string; 42 is a number.",
      hints: ["Look at the arguments in each call.", "Which call passes a number?"],
    },
  ],
  check: [
    {
      kind: "typeMistake",
      code: ts(`
function area(w: number, h: number): number {
  return w * h;
}
const a = area(3, 4);
const b = area(5);
console.log(a, b);
`),
      wrongLine: 5,
      fixed: "const b = area(5, 5);",
      explanation: "area needs two arguments; TypeScript reports the call with one.",
    },
    {
      kind: "typeMistake",
      code: ts(`
const tags: string[] = ["news", "sport"];
tags.push("tech");
tags.push(7);
console.log(tags);
`),
      wrongLine: 3,
      fixed: 'tags.push("seven");',
      explanation: "tags is a string[], so only strings can be pushed.",
    },
    {
      kind: "typeMistake",
      code: ts(`
const pair: [string, number] = ["age", 21];
const [key, value] = pair;
console.log(key.toUpperCase());
console.log(value.toUpperCase());
`),
      wrongLine: 4,
      fixed: "console.log(value.toFixed(1));",
      explanation: "value is the tuple's second element, a number, and numbers have no toUpperCase.",
    },
    {
      kind: "output",
      code: ts(`
function apply(fn: (s: string) => string, text: string): string {
  return fn(text);
}
console.log(apply((s) => s.repeat(2), "ab"));
`),
      options: ["abab", "ab", "ab2", ERROR],
      explanation: "fn is the arrow function, and \"ab\".repeat(2) is \"abab\".",
    },
    {
      kind: "multi",
      prompt: "Which statements about TypeScript are true?",
      options: [
        "Type annotations are removed before the code runs.",
        "A type error found by the checker means the JavaScript can't run at all.",
        "Function parameters usually need annotations; local variables usually don't.",
        "`any` makes TypeScript check a value more strictly.",
      ],
      answer: [0, 2],
      explanation: "Types are stripped at run time; the JavaScript could still run, the checker just warns you first. Parameters can't be inferred; most variables can. any turns checking off.",
    },
    {
      kind: "choice",
      prompt: "`const data: unknown = JSON.parse(text);` Which line is allowed right after it, with no other checks?",
      options: ["console.log(data);", "console.log(data.length);", "data.trim();", "const n: number = data;"],
      answer: 0,
      explanation: "unknown can be passed around (console.log accepts anything) but not used as a specific type until you've narrowed it.",
    },
    {
      kind: "blanks",
      prompt: "Fill in the return type.",
      code: "function isAdult(age: number): [___] {\n  return age >= 18;\n}\nconsole.log(isAdult(20));",
      answers: [["boolean"]],
      explanation: "A comparison gives true or false: a boolean.",
    },
    {
      kind: "write",
      prompt: "Write `function average(values: number[]): number` that returns the average, or 0 for an empty array.",
      starter: ts(`
function average(values: number[]): number {
  // your code
  return 0;
}
`) + "\n",
      solution: ts(`
function average(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}
`),
      tests: [{ call: "console.log(average([2, 4, 9]));" }, { call: "console.log(average([]));" }, { call: "console.log(average([10]));", hidden: true }],
      explanation: "Guard the empty array first, then divide the sum by the length.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Object Types and Interfaces",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Most data is objects: a user, an order, a React component's props. TypeScript lets you name an object's shape once and use it everywhere, so a typo in a property name or a missing field is caught at once.",
      "",
      "**You will learn:**",
      "- `type` aliases and `interface`",
      "- optional (`?`) and `readonly` properties",
      "- literal types and unions of them",
      "- extending and combining shapes",
      "",
      EDITOR_NOTE
    ),
    md("## Naming a shape", "", "A `type` alias or an `interface` describes an object's properties and their types. For object shapes they are nearly interchangeable; this course uses `type` for most things and `interface` where you extend."),
    { kind: "example", code: ts(`
type User = {
  id: number;
  name: string;
  email: string;
};
const rina: User = { id: 1, name: "Rina", email: "rina@example.com" };
function label(user: User): string {
  return \`#\${user.id} \${user.name}\`;
}
console.log(label(rina));
`) },
    {
      kind: "typeError",
      title: "A missing or misspelt property",
      code: ts(`
type User = { id: number; name: string };
const u: User = { id: 2, nmae: "Budi" };
console.log(u);
`),
      explain: "Object literals are checked exactly: `nmae` isn't a property of `User`, and `name` is missing.",
      fix: ts(`
type User = { id: number; name: string };
const u: User = { id: 2, name: "Budi" };
console.log(u);
`),
    },
    md(
      "## Optional and readonly",
      "",
      "`?` marks a property that may be missing (its type then includes `undefined`). `readonly` forbids changing it after the object is made."
    ),
    { kind: "example", code: ts(`
type Product = {
  readonly sku: string;
  name: string;
  discount?: number;
};
const pen: Product = { sku: "P-01", name: "Pen" };
const glue: Product = { sku: "G-02", name: "Glue", discount: 10 };
console.log(pen.discount ?? 0, glue.discount ?? 0);
`) },
    {
      kind: "typeError",
      title: "Changing a readonly property",
      code: ts(`
type Product = { readonly sku: string; name: string };
const pen: Product = { sku: "P-01", name: "Pen" };
pen.name = "Blue pen";
pen.sku = "P-99";
console.log(pen);
`),
      explain: "`name` may change, but `sku` is `readonly`.",
      fix: ts(`
type Product = { readonly sku: string; name: string };
const pen: Product = { sku: "P-01", name: "Pen" };
pen.name = "Blue pen";
console.log(pen);
`),
    },
    md(
      "## Literal types",
      "",
      "A type can be an exact value. A union of them, with `|`, lists the allowed values: much safer than a plain `string`."
    ),
    { kind: "example", code: ts(`
type Status = "draft" | "published" | "archived";
type Post = { title: string; status: Status };
const post: Post = { title: "Hello", status: "draft" };
post.status = "published";
console.log(post);
`) },
    {
      kind: "typeError",
      title: "A value outside the union",
      code: ts(`
type Status = "draft" | "published" | "archived";
let status: Status = "draft";
status = "deleted";
console.log(status);
`),
      explain: "`\"deleted\"` is not one of the three allowed values. TypeScript also suggests the valid ones in your editor as you type.",
      fix: ts(`
type Status = "draft" | "published" | "archived";
let status: Status = "draft";
status = "archived";
console.log(status);
`),
    },
    md(
      "## Extending shapes",
      "",
      "An `interface` can `extends` another; with `type`, the `&` operator combines shapes. Either way the new shape has all the properties of both."
    ),
    { kind: "example", code: ts(`
interface Person {
  name: string;
}
interface Student extends Person {
  school: string;
}
type Timestamps = { createdAt: string };
type SavedStudent = Student & Timestamps;
const s: SavedStudent = { name: "Dewi", school: "SMA 3", createdAt: "2026-01-05" };
console.log(Object.keys(s));
`) },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A typed order",
      intro: GUIDED_TAIL,
      starterCode: ts(`
// Your types and code go here.
`) + "\n",
      steps: [
        {
          title: "The item type",
          instructions: "Declare `type Item = { name: string; price: number; qty: number }`, make `const items: Item[]` holding `{ name: \"Tea\", price: 8000, qty: 2 }` and `{ name: \"Cake\", price: 15000, qty: 1 }`, and print `items.length`: **2**.",
          codeChecks: [{ pattern: "type\\s+Item\\s*=\\s*\\{", message: "Declare type Item = { ... }." }, { pattern: "items\\s*:\\s*Item\\[\\]", message: "Annotate items as Item[]." }],
          hints: ["type Item = { name: string; price: number; qty: number };", "const items: Item[] = [ ... ];"],
          solution: ts(`
type Item = { name: string; price: number; qty: number };
const items: Item[] = [
  { name: "Tea", price: 8000, qty: 2 },
  { name: "Cake", price: 15000, qty: 1 },
];
console.log(items.length);
`),
        },
        {
          title: "The order type",
          instructions: "Declare `type Order = { id: number; items: Item[]; status: \"open\" | \"paid\"; note?: string }` and make `const order: Order` with id 7, the items and status `\"open\"`. Replace the print with `console.log(order.status, order.note ?? \"-\")`: **open -**.",
          codeChecks: [{ pattern: "\"open\"\\s*\\|\\s*\"paid\"", message: "Make status the union \"open\" | \"paid\"." }, { pattern: "note\\?\\s*:\\s*string", message: "Make note optional: note?: string." }],
          hints: ["type Order = { id: number; items: Item[]; status: \"open\" | \"paid\"; note?: string };", "const order: Order = { id: 7, items, status: \"open\" };"],
          solution: ts(`
type Item = { name: string; price: number; qty: number };
const items: Item[] = [
  { name: "Tea", price: 8000, qty: 2 },
  { name: "Cake", price: 15000, qty: 1 },
];
type Order = { id: number; items: Item[]; status: "open" | "paid"; note?: string };
const order: Order = { id: 7, items, status: "open" };
console.log(order.status, order.note ?? "-");
`),
        },
        {
          title: "A typed total",
          instructions: "Write `function orderTotal(o: Order): number` and print `orderTotal(order)`: **31000**.",
          codeChecks: [{ pattern: "function\\s+orderTotal\\s*\\(\\s*o\\s*:\\s*Order\\s*\\)\\s*:\\s*number", message: "Declare it as function orderTotal(o: Order): number." }],
          hints: ["return o.items.reduce((sum, i) => sum + i.price * i.qty, 0);"],
          solution: ts(`
type Item = { name: string; price: number; qty: number };
const items: Item[] = [
  { name: "Tea", price: 8000, qty: 2 },
  { name: "Cake", price: 15000, qty: 1 },
];
type Order = { id: number; items: Item[]; status: "open" | "paid"; note?: string };
const order: Order = { id: 7, items, status: "open" };
console.log(order.status, order.note ?? "-");
function orderTotal(o: Order): number {
  return o.items.reduce((sum, i) => sum + i.price * i.qty, 0);
}
console.log(orderTotal(order));
`),
        },
      ],
    },
    md("## Try it yourself", "", SCRATCH_NOTE),
    {
      kind: "try",
      title: "Profiles",
      task: "Declare a `Profile` type with `name`, `age` and an optional `city`, then print one line per profile like the target, using \"unknown\" when the city is missing.",
      starterCode: ts(`
// type Profile = ...
// const people: Profile[] = [{ name: "Ana", age: 20, city: "Bogor" }, { name: "Budi", age: 31 }];
`) + "\n",
      solution: ts(`
type Profile = { name: string; age: number; city?: string };
const people: Profile[] = [{ name: "Ana", age: 20, city: "Bogor" }, { name: "Budi", age: 31 }];
for (const p of people) {
  console.log(\`\${p.name} (\${p.age}) from \${p.city ?? "unknown"}\`);
}
`),
    },
    md(
      "## Summary",
      "",
      "- `type Name = { ... }` or `interface Name { ... }` names an object shape.",
      "- `prop?:` may be missing; `readonly prop:` can't be changed.",
      "- Literal unions like `\"draft\" | \"published\"` list the allowed values.",
      "- `interface B extends A`, or `type C = A & B`, combine shapes.",
      "- Object literals are checked exactly: extra or misspelt properties are errors."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "typeMistake",
      code: ts(`
type Point = { x: number; y: number };
const a: Point = { x: 1, y: 2 };
const b: Point = { x: 3 };
console.log(a, b);
`),
      wrongLine: 3,
      fixed: "const b: Point = { x: 3, y: 4 };",
      explanation: "b is missing the required property y.",
      hints: ["Which object doesn't match the Point shape?", "Every Point needs x and y."],
    },
    {
      kind: "output",
      code: ts(`
type Book = { title: string; pages?: number };
const b: Book = { title: "Dune" };
console.log(b.pages, b.pages ?? 0);
`),
      options: ["undefined 0", "0 0", "null 0", ERROR],
      explanation: "An optional property that wasn't set is undefined; ?? replaces it with 0.",
      hints: ["pages was never set.", "What does ?? do with undefined?"],
    },
    {
      kind: "choice",
      prompt: "`type Size = \"S\" | \"M\" | \"L\";` Which assignment does TypeScript accept?",
      options: ["const s: Size = \"M\";", "const s: Size = \"XL\";", "const s: Size = \"m\";", "const s: Size = 2;"],
      answer: 0,
      explanation: "Only the exact listed values are allowed, and case matters.",
      hints: ["The type lists exactly three values.", "Is \"m\" the same as \"M\"?"],
    },
    {
      kind: "typeMistake",
      code: ts(`
type Config = { readonly apiUrl: string; retries: number };
const config: Config = { apiUrl: "/api", retries: 3 };
config.retries = 5;
config.apiUrl = "/v2";
console.log(config);
`),
      wrongLine: 4,
      fixed: "config.retries = 6;",
      explanation: "apiUrl is readonly; retries may change.",
      hints: ["Which property is marked readonly?", "Changing retries is fine."],
    },
    {
      kind: "blanks",
      prompt: "Fill in the keyword so Admin has every property of User plus role.",
      code: "interface User {\n  name: string;\n}\ninterface Admin [___] User {\n  role: string;\n}\nconst a: Admin = { name: \"Ana\", role: \"owner\" };\nconsole.log(a.role);",
      answers: [["extends"]],
      explanation: "An interface extends another to include its properties.",
      hints: ["It's the same keyword classes use.", "interface B ___ A"],
    },
  ],
  check: [
    {
      kind: "typeMistake",
      code: ts(`
type User = { id: number; name: string };
function show(u: User): string {
  return u.name;
}
console.log(show({ id: 1, name: "Ana" }));
console.log(show({ id: 2, name: "Budi", age: 30 }));
`),
      wrongLine: 6,
      fixed: 'console.log(show({ id: 2, name: "Budi" }));',
      explanation: "An object literal passed straight in is checked exactly: age isn't part of User.",
    },
    {
      kind: "typeMistake",
      code: ts(`
type Role = "admin" | "member";
type Account = { email: string; role: Role };
const a: Account = { email: "a@x.com", role: "member" };
a.role = "admin";
a.role = "owner";
console.log(a.role);
`),
      wrongLine: 5,
      fixed: 'a.role = "member";',
      explanation: "\"owner\" isn't one of the Role values.",
    },
    {
      kind: "typeMistake",
      code: ts(`
type Item = { name: string; price: number };
const items: Item[] = [{ name: "Pen", price: 3000 }];
const total = items.reduce((sum, i) => sum + i.cost, 0);
console.log(total);
`),
      wrongLine: 3,
      fixed: "const total = items.reduce((sum, i) => sum + i.price, 0);",
      explanation: "Item has price, not cost. In plain JavaScript this would quietly give NaN.",
    },
    {
      kind: "output",
      code: ts(`
interface Animal {
  name: string;
}
interface Dog extends Animal {
  breed: string;
}
const d: Dog = { name: "Milo", breed: "Corgi" };
const a: Animal = d;
console.log(a.name, Object.keys(a).length);
`),
      options: ["Milo 2", "Milo 1", "Milo Corgi", ERROR],
      explanation: "Assigning to an Animal variable doesn't remove anything: types are erased at run time, so the object still has two keys.",
    },
    {
      kind: "multi",
      prompt: "`type Post = { title: string; tags?: string[]; readonly id: number };` Which are true?",
      options: ["`{ id: 1, title: \"Hi\" }` is a valid Post.", "post.tags has the type `string[] | undefined`.", "post.id = 2 is allowed.", "`{ title: \"Hi\" }` is a valid Post."],
      answer: [0, 1],
      explanation: "tags is optional, so it may be missing and reads as possibly undefined. id is required and readonly.",
    },
    {
      kind: "choice",
      prompt: "Why is `status: \"open\" | \"paid\"` better than `status: string`?",
      options: [
        "TypeScript rejects typos and values outside the list, and editors can suggest the valid ones.",
        "It makes the program run faster.",
        "It stores the status in less memory.",
        "It lets status hold numbers too.",
      ],
      answer: 0,
      explanation: "Types exist only for checking: the benefit is catching mistakes and better editor help.",
    },
    {
      kind: "blanks",
      prompt: "Fill in the operator that combines both shapes into one type.",
      code: "type Named = { name: string };\ntype Aged = { age: number };\ntype Person = Named [___] Aged;\nconst p: Person = { name: \"Rina\", age: 21 };\nconsole.log(p.name, p.age);",
      answers: [["&"]],
      explanation: "& (intersection) gives a type with the properties of both.",
    },
    {
      kind: "write",
      prompt: "`type Task = { title: string; done: boolean; priority?: number }`. Write `function summary(tasks: Task[]): string` that returns a text like `2/3 done`.",
      starter: ts(`
type Task = { title: string; done: boolean; priority?: number };
function summary(tasks: Task[]): string {
  // your code
  return "";
}
`) + "\n",
      solution: ts(`
type Task = { title: string; done: boolean; priority?: number };
function summary(tasks: Task[]): string {
  const done = tasks.filter((t) => t.done).length;
  return \`\${done}/\${tasks.length} done\`;
}
`),
      tests: [
        { call: 'console.log(summary([{ title: "a", done: true }, { title: "b", done: false }, { title: "c", done: true, priority: 1 }]));' },
        { call: "console.log(summary([]));" },
        { call: 'console.log(summary([{ title: "x", done: false }]));', hidden: true },
      ],
      explanation: "Count the done tasks with filter and put both numbers in a template literal.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. Unions and Narrowing",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Real values are often one of several things: an id that is a number or a string, a result that is data or an error, a user that may be `null`. A **union** type says so, and **narrowing** is how you check which one you have, after which TypeScript knows the exact type.",
      "",
      "**You will learn:**",
      "- union types and `null` checks (strict mode)",
      "- narrowing with `typeof`, `in`, `Array.isArray` and equality",
      "- discriminated unions: the pattern behind most React state and API results",
      "- exhaustive checks with `never`",
      "",
      EDITOR_NOTE
    ),
    md("## Unions", "", "`string | number` means either. You can only use what **both** support until you narrow it."),
    {
      kind: "typeError",
      title: "Using a union without checking",
      code: ts(`
function format(id: string | number): string {
  return id.toUpperCase();
}
console.log(format("ab12"));
`),
      explain: "`toUpperCase` exists on strings but not on numbers, and `id` could be either.",
      fix: ts(`
function format(id: string | number): string {
  if (typeof id === "string") {
    return id.toUpperCase();
  }
  return id.toString().padStart(4, "0");
}
console.log(format("ab12"), format(7));
`),
    },
    md(
      "Inside `if (typeof id === \"string\")`, TypeScript knows `id` is a string; after the `return`, it knows only a number is left. That is narrowing.",
      "",
      "## `null` and `undefined`",
      "",
      "In strict mode, `null` is not part of other types: a value that may be missing must say so (`User | null`), and you must check before using it. This catches the most common runtime crash in JavaScript, reading a property of `null`."
    ),
    {
      kind: "typeError",
      title: "Forgetting the null case",
      code: ts(`
type User = { name: string };
function findUser(id: number): User | null {
  return id === 1 ? { name: "Ana" } : null;
}
const user = findUser(2);
console.log(user.name);
`),
      explain: "`findUser` may return `null`, so `user.name` could crash.",
      fix: ts(`
type User = { name: string };
function findUser(id: number): User | null {
  return id === 1 ? { name: "Ana" } : null;
}
const user = findUser(2);
console.log(user?.name ?? "not found");
`),
    },
    md("## More ways to narrow", "", "`Array.isArray`, the `in` operator (does the object have this property?) and comparing with a literal all narrow too."),
    { kind: "example", code: ts(`
type Cat = { meow: () => string };
type Dog = { bark: () => string };
function speak(pet: Cat | Dog): string {
  if ("meow" in pet) return pet.meow();
  return pet.bark();
}
function count(value: string | string[]): number {
  return Array.isArray(value) ? value.length : 1;
}
console.log(speak({ meow: () => "meow" }), speak({ bark: () => "woof" }));
console.log(count("a"), count(["a", "b", "c"]));
`) },
    md(
      "## Discriminated unions",
      "",
      "Give each shape a common property with a different literal value (often `kind`, `type` or `status`). Checking that one property narrows the whole object. You'll use this for API results, reducer actions and loading states."
    ),
    { kind: "example", code: ts(`
type Result =
  | { status: "ok"; data: string[] }
  | { status: "error"; message: string }
  | { status: "loading" };

function render(r: Result): string {
  switch (r.status) {
    case "ok":
      return \`\${r.data.length} items\`;
    case "error":
      return \`Error: \${r.message}\`;
    case "loading":
      return "Loading…";
  }
}
console.log(render({ status: "ok", data: ["a", "b"] }));
console.log(render({ status: "error", message: "offline" }));
console.log(render({ status: "loading" }));
`) },
    md(
      "## Exhaustive checks with `never`",
      "",
      "`never` is the type with no values. If every case has been handled, what's left is `never`. Assigning the leftover to a `never` variable makes TypeScript complain the day someone adds a new case and forgets to handle it."
    ),
    {
      kind: "typeError",
      title: "A new case nobody handled",
      code: ts(`
type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number } | { kind: "rect"; w: number; h: number };
function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.round(Math.PI * s.r * s.r);
    case "square":
      return s.side * s.side;
    default: {
      const unhandled: never = s;
      return unhandled;
    }
  }
}
console.log(area({ kind: "square", side: 3 }));
`),
      explain: "`\"rect\"` was added to `Shape` but not to the switch, so `s` can still be a rect in `default`, and a rect is not `never`.",
      fix: ts(`
type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number } | { kind: "rect"; w: number; h: number };
function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.round(Math.PI * s.r * s.r);
    case "square":
      return s.side * s.side;
    case "rect":
      return s.w * s.h;
    default: {
      const unhandled: never = s;
      return unhandled;
    }
  }
}
console.log(area({ kind: "square", side: 3 }), area({ kind: "rect", w: 2, h: 5 }));
`),
    },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Payment messages",
      intro: GUIDED_TAIL,
      starterCode: ts(`
type Payment =
  | { method: "cash"; amount: number }
  | { method: "card"; amount: number; last4: string }
  | { method: "transfer"; amount: number; bank: string };

const payments: Payment[] = [
  { method: "cash", amount: 20000 },
  { method: "card", amount: 55000, last4: "4242" },
  { method: "transfer", amount: 100000, bank: "BCA" },
];
`) + "\n",
      steps: [
        {
          title: "Switch on the method",
          instructions: "Write `function describe(p: Payment): string` with a `switch (p.method)`: cash gives `Cash Rp20000`, card gives `Card ****4242 Rp55000`, transfer gives `Transfer via BCA Rp100000`. Print `describe` for each payment with a `for...of` loop.",
          codeChecks: [{ pattern: "switch\\s*\\(\\s*p\\.method\\s*\\)", message: "Narrow with switch (p.method)." }],
          hints: ["case \"card\": return `Card ****${p.last4} Rp${p.amount}`;", "for (const p of payments) console.log(describe(p));"],
          solution: ts(`
type Payment =
  | { method: "cash"; amount: number }
  | { method: "card"; amount: number; last4: string }
  | { method: "transfer"; amount: number; bank: string };

const payments: Payment[] = [
  { method: "cash", amount: 20000 },
  { method: "card", amount: 55000, last4: "4242" },
  { method: "transfer", amount: 100000, bank: "BCA" },
];
function describe(p: Payment): string {
  switch (p.method) {
    case "cash":
      return \`Cash Rp\${p.amount}\`;
    case "card":
      return \`Card ****\${p.last4} Rp\${p.amount}\`;
    case "transfer":
      return \`Transfer via \${p.bank} Rp\${p.amount}\`;
  }
}
for (const p of payments) console.log(describe(p));
`),
        },
        {
          title: "Make it exhaustive",
          instructions: "Add a `default` case that assigns `p` to `const unhandled: never` and returns it, so a new method can never be forgotten. Then print the total of all payments: **total 175000**.",
          codeChecks: [{ pattern: ":\\s*never\\s*=\\s*p", message: "Assign the leftover to a never variable: const unhandled: never = p;" }],
          hints: ["default: { const unhandled: never = p; return unhandled; }", "payments.reduce((s, p) => s + p.amount, 0)"],
          solution: ts(`
type Payment =
  | { method: "cash"; amount: number }
  | { method: "card"; amount: number; last4: string }
  | { method: "transfer"; amount: number; bank: string };

const payments: Payment[] = [
  { method: "cash", amount: 20000 },
  { method: "card", amount: 55000, last4: "4242" },
  { method: "transfer", amount: 100000, bank: "BCA" },
];
function describe(p: Payment): string {
  switch (p.method) {
    case "cash":
      return \`Cash Rp\${p.amount}\`;
    case "card":
      return \`Card ****\${p.last4} Rp\${p.amount}\`;
    case "transfer":
      return \`Transfer via \${p.bank} Rp\${p.amount}\`;
    default: {
      const unhandled: never = p;
      return unhandled;
    }
  }
}
for (const p of payments) console.log(describe(p));
console.log("total", payments.reduce((s, p) => s + p.amount, 0));
`),
        },
      ],
    },
    md("## Try it yourself", "", SCRATCH_NOTE),
    {
      kind: "try",
      title: "Parse a number safely",
      task: "Write `toNumber(value: string | number | null): number` that returns numbers as they are, converts strings with `Number`, and returns 0 for null. Print it for the three values.",
      starterCode: ts(`
// console.log(toNumber(5), toNumber("12"), toNumber(null));
`) + "\n",
      solution: ts(`
function toNumber(value: string | number | null): number {
  if (value === null) return 0;
  if (typeof value === "string") return Number(value);
  return value;
}
console.log(toNumber(5), toNumber("12"), toNumber(null));
`),
    },
    md(
      "## Summary",
      "",
      "- `A | B` is either; use only what both support until you narrow.",
      "- Narrow with `typeof`, `===`, `in`, `Array.isArray`, or a `null` check.",
      "- Strict mode makes `null` explicit: `User | null` must be checked.",
      "- Discriminated unions share a literal property (`status`, `kind`) to switch on.",
      "- `const x: never = value` in `default` makes the switch exhaustive."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "typeMistake",
      code: ts(`
function len(value: string | number): number {
  if (typeof value === "string") {
    return value.length;
  }
  return value.length;
}
console.log(len("abc"));
`),
      wrongLine: 5,
      fixed: "  return value.toString().length;",
      explanation: "After the string case has returned, value is a number, and numbers have no length.",
      hints: ["What type is value after the if?", "Only numbers are left on line 5."],
    },
    {
      kind: "output",
      code: ts(`
function kind(v: string | number | boolean): string {
  if (typeof v === "string") return "text";
  if (typeof v === "number") return "number";
  return "flag";
}
console.log(kind(3), kind("3"), kind(false));
`),
      options: ["number text flag", "text text flag", "number number flag", "number text boolean"],
      explanation: "Each typeof check narrows to one type; whatever reaches the end is the boolean.",
      hints: ["3 is a number; \"3\" is a string.", "false reaches the last return."],
    },
    {
      kind: "typeMistake",
      code: ts(`
type User = { name: string };
const users: User[] = [{ name: "Ana" }];
const found = users.find((u) => u.name === "Budi");
console.log(found.name);
`),
      wrongLine: 4,
      fixed: 'console.log(found?.name ?? "none");',
      explanation: "find returns User | undefined, so found must be checked before reading name.",
      hints: ["What does find return when nothing matches?", "The type includes undefined."],
    },
    {
      kind: "choice",
      prompt: "`type R = { ok: true; value: number } | { ok: false; error: string }`. Inside `if (r.ok) { ... }`, what is r?",
      options: ["{ ok: true; value: number }", "{ ok: false; error: string }", "Either one, so neither value nor error can be used", "boolean"],
      answer: 0,
      explanation: "ok is the discriminant: checking it narrows r to the shape where ok is true.",
      hints: ["ok has a different literal in each shape.", "Which shape has ok: true?"],
    },
    {
      kind: "blanks",
      prompt: "Fill in the check that narrows value to an array.",
      code: "function first(value: number | number[]): number {\n  if ([___](value)) return value[0];\n  return value;\n}\nconsole.log(first([4, 5]), first(9));",
      answers: [["Array.isArray"]],
      explanation: "typeof gives \"object\" for arrays; Array.isArray is the check TypeScript understands.",
      hints: ["typeof can't tell arrays apart.", "Array.____"],
    },
  ],
  check: [
    {
      kind: "typeMistake",
      code: ts(`
type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number };
function size(s: Shape): number {
  if (s.kind === "circle") return s.r;
  return s.r;
}
console.log(size({ kind: "circle", r: 2 }));
`),
      wrongLine: 4,
      fixed: "  return s.side;",
      explanation: "After the circle case returns, s is a square, which has side, not r.",
    },
    {
      kind: "typeMistake",
      code: ts(`
function upper(text: string | null): string {
  if (text === null) {
    console.log("empty");
  }
  return text.toUpperCase();
}
console.log(upper("hi"));
`),
      wrongLine: 5,
      fixed: '  return text?.toUpperCase() ?? "";',
      explanation: "The null branch doesn't return, so text can still be null on line 5.",
    },
    {
      kind: "typeMistake",
      code: ts(`
type Action = { type: "add"; amount: number } | { type: "reset" };
function apply(total: number, a: Action): number {
  switch (a.type) {
    case "add":
      return total + a.amount;
    case "reset":
      return a.amount;
  }
}
console.log(apply(5, { type: "add", amount: 3 }));
`),
      wrongLine: 7,
      fixed: "      return 0;",
      explanation: "In the reset case, a is { type: \"reset\" }, which has no amount.",
    },
    {
      kind: "output",
      code: ts(`
type Item = { label: string } | string;
const items: Item[] = ["a", { label: "b" }, "c"];
console.log(items.map((i) => (typeof i === "string" ? i : i.label.toUpperCase())).join(""));
`),
      options: ["aBc", "abc", "ABC", "a[object Object]c"],
      explanation: "Strings pass through; the object gives its label, upper-cased.",
    },
    {
      kind: "output",
      code: ts(`
type Res = { status: "ok"; count: number } | { status: "fail"; reason: string };
const results: Res[] = [
  { status: "ok", count: 3 },
  { status: "fail", reason: "timeout" },
  { status: "ok", count: 4 },
];
let total = 0;
for (const r of results) {
  if (r.status === "ok") total += r.count;
}
console.log(total);
`),
      options: ["7", "3", "10", "NaN"],
      explanation: "Only the ok results have count: 3 + 4.",
    },
    {
      kind: "multi",
      prompt: "Which of these narrow `value: string | number[]` so that TypeScript knows exactly which one it is inside the if?",
      options: ["typeof value === \"string\"", "Array.isArray(value)", "typeof value === \"object\"", "value.length > 0"],
      answer: [0, 1, 2],
      explanation: "typeof \"object\" also narrows here, because number[] is the only object in this union. length exists on both, so it doesn't narrow.",
    },
    {
      kind: "choice",
      prompt: "In a switch's default case, `const unhandled: never = s;` type-checks. What does that tell you?",
      options: ["Every possible value of s was handled by an earlier case.", "s is null.", "The switch has no cases.", "s has the type any."],
      answer: 0,
      explanation: "Only when every case has been handled is nothing left, and nothing is the never type.",
    },
    {
      kind: "write",
      prompt: "`type Msg = { kind: \"text\"; body: string } | { kind: \"image\"; url: string; caption?: string }`. Write `function preview(m: Msg): string`: the body for text, and `[image] ` followed by the caption (or the url when there's no caption) for images.",
      starter: ts(`
type Msg = { kind: "text"; body: string } | { kind: "image"; url: string; caption?: string };
function preview(m: Msg): string {
  // your code
  return "";
}
`) + "\n",
      solution: ts(`
type Msg = { kind: "text"; body: string } | { kind: "image"; url: string; caption?: string };
function preview(m: Msg): string {
  if (m.kind === "text") return m.body;
  return \`[image] \${m.caption ?? m.url}\`;
}
`),
      tests: [
        { call: 'console.log(preview({ kind: "text", body: "hello" }));' },
        { call: 'console.log(preview({ kind: "image", url: "cat.png", caption: "my cat" }));' },
        { call: 'console.log(preview({ kind: "image", url: "dog.png" }));', hidden: true },
      ],
      explanation: "Check kind to narrow; ?? falls back to the url when caption is missing.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. Generics and Utility Types",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Some code works the same for any type: \"the first item of a list\", \"an API response holding some data\". **Generics** let one function or type work for every type while keeping track of which one. Utility types such as `Partial` and `Pick` build new types from existing ones, and you'll see them across React, Next.js and Prisma.",
      "",
      "**You will learn:**",
      "- generic functions and generic types",
      "- constraints with `extends`, and `keyof`",
      "- `Partial`, `Pick`, `Omit`, `Record`, `ReturnType`",
      "",
      EDITOR_NOTE
    ),
    md("## Generic functions", "", "`<T>` is a type parameter: a placeholder filled in at each call, usually inferred from the arguments."),
    { kind: "example", code: ts(`
function first<T>(items: T[]): T | undefined {
  return items[0];
}
const n = first([10, 20]);
const s = first(["a", "b"]);
console.log(n, s?.toUpperCase());
`) },
    md(
      "Without generics you'd write `any[]` and lose the type: `first` would return `any` and `s.toUpperCase()` wouldn't be checked. With `<T>`, `n` is a `number | undefined` and `s` a `string | undefined`.",
      "",
      "## Generic types"
    ),
    { kind: "example", code: ts(`
type ApiResponse<T> = { ok: true; data: T } | { ok: false; error: string };
type User = { id: number; name: string };

function show(res: ApiResponse<User[]>): string {
  return res.ok ? res.data.map((u) => u.name).join(", ") : res.error;
}
console.log(show({ ok: true, data: [{ id: 1, name: "Ana" }, { id: 2, name: "Budi" }] }));
console.log(show({ ok: false, error: "not signed in" }));
`) },
    md(
      "## Constraints and `keyof`",
      "",
      "`T extends Something` limits what `T` can be, so you can use what `Something` has. `keyof T` is the union of `T`'s property names."
    ),
    { kind: "example", code: ts(`
function longest<T extends { length: number }>(a: T, b: T): T {
  return b.length > a.length ? b : a;
}
function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}
const people = [{ name: "Ana", age: 20 }, { name: "Budi", age: 31 }];
console.log(longest("hi", "hello"), longest([1, 2, 3], [4]));
console.log(pluck(people, "name"), pluck(people, "age"));
`) },
    {
      kind: "typeError",
      title: "A key that doesn't exist",
      code: ts(`
function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}
const people = [{ name: "Ana", age: 20 }];
console.log(pluck(people, "email"));
`),
      explain: "`keyof` of a person is `\"name\" | \"age\"`, so `\"email\"` is rejected: a typo in a key is caught before it becomes `undefined` at run time.",
      fix: ts(`
function pluck<T, K extends keyof T>(items: T[], key: K): T[K][] {
  return items.map((item) => item[key]);
}
const people = [{ name: "Ana", age: 20 }];
console.log(pluck(people, "name"));
`),
    },
    md(
      "## Utility types",
      "",
      "| Type | Means |",
      "|---|---|",
      "| `Partial<T>` | every property optional (good for updates) |",
      "| `Required<T>` | every property required |",
      "| `Readonly<T>` | every property readonly |",
      "| `Pick<T, \"a\" \\| \"b\">` | only those properties |",
      "| `Omit<T, \"a\">` | all but those properties |",
      "| `Record<K, V>` | an object with keys `K` and values `V` |",
      "| `ReturnType<typeof fn>` | what a function returns |"
    ),
    { kind: "example", code: ts(`
type User = { id: number; name: string; email: string; password: string };
type PublicUser = Omit<User, "password">;
type UserUpdate = Partial<Pick<User, "name" | "email">>;

function toPublic(u: User): PublicUser {
  const { password, ...rest } = u;
  return rest;
}
function update(u: User, changes: UserUpdate): User {
  return { ...u, ...changes };
}
const u: User = { id: 1, name: "Ana", email: "ana@example.com", password: "secret" };
console.log(toPublic(update(u, { name: "Ana P." })));

const stock: Record<string, number> = { pen: 12, glue: 0 };
console.log(Object.keys(stock).filter((k) => stock[k] === 0));
`) },
    {
      kind: "typeError",
      title: "Leaking a field you meant to hide",
      code: ts(`
type User = { id: number; name: string; password: string };
type PublicUser = Omit<User, "password">;
function toPublic(u: User): PublicUser {
  return { id: u.id, name: u.name, password: u.password };
}
console.log(toPublic({ id: 1, name: "Ana", password: "x" }));
`),
      explain: "`PublicUser` has no `password`, so returning an object literal that includes it is rejected. Types like this protect against sending secrets to the browser.",
      fix: ts(`
type User = { id: number; name: string; password: string };
type PublicUser = Omit<User, "password">;
function toPublic(u: User): PublicUser {
  return { id: u.id, name: u.name };
}
console.log(toPublic({ id: 1, name: "Ana", password: "x" }));
`),
    },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A typed cache",
      intro: GUIDED_TAIL,
      starterCode: ts(`
type Product = { id: string; name: string; price: number };
const products: Product[] = [
  { id: "p1", name: "Pen", price: 3000 },
  { id: "p2", name: "Glue", price: 4500 },
];
`) + "\n",
      steps: [
        {
          title: "Index by id",
          instructions: "Write a generic `function byId<T extends { id: string }>(items: T[]): Record<string, T>` that builds an object keyed by id. Print `byId(products).p2.name`: **Glue**.",
          codeChecks: [{ pattern: "function\\s+byId\\s*<\\s*T\\s+extends\\s*\\{\\s*id\\s*:\\s*string\\s*;?\\s*\\}\\s*>", message: "Declare byId<T extends { id: string }>." }],
          hints: ["const map: Record<string, T> = {};", "for (const item of items) map[item.id] = item;"],
          solution: ts(`
type Product = { id: string; name: string; price: number };
const products: Product[] = [
  { id: "p1", name: "Pen", price: 3000 },
  { id: "p2", name: "Glue", price: 4500 },
];
function byId<T extends { id: string }>(items: T[]): Record<string, T> {
  const map: Record<string, T> = {};
  for (const item of items) map[item.id] = item;
  return map;
}
console.log(byId(products).p2.name);
`),
        },
        {
          title: "A partial update",
          instructions: "Write `function patch(p: Product, changes: Partial<Omit<Product, \"id\">>): Product` that returns a new product with the changes. Print `patch(products[0], { price: 3500 })`: **{ id: 'p1', name: 'Pen', price: 3500 }**.",
          codeChecks: [{ pattern: "Partial\\s*<\\s*Omit\\s*<\\s*Product\\s*,\\s*\"id\"\\s*>\\s*>", message: "Type changes as Partial<Omit<Product, \"id\">>." }],
          hints: ["return { ...p, ...changes };"],
          solution: ts(`
type Product = { id: string; name: string; price: number };
const products: Product[] = [
  { id: "p1", name: "Pen", price: 3000 },
  { id: "p2", name: "Glue", price: 4500 },
];
function byId<T extends { id: string }>(items: T[]): Record<string, T> {
  const map: Record<string, T> = {};
  for (const item of items) map[item.id] = item;
  return map;
}
console.log(byId(products).p2.name);
function patch(p: Product, changes: Partial<Omit<Product, "id">>): Product {
  return { ...p, ...changes };
}
console.log(patch(products[0], { price: 3500 }));
`),
        },
      ],
    },
    md("## Try it yourself", "", SCRATCH_NOTE),
    {
      kind: "try",
      title: "Group by a key",
      task: "Write a generic `groupBy<T, K extends keyof T>(items: T[], key: K)` returning `Record<string, T[]>`, and print the groups of the tasks by status.",
      starterCode: ts(`
type Task = { title: string; status: "todo" | "done" };
const tasks: Task[] = [
  { title: "Write", status: "done" },
  { title: "Test", status: "todo" },
  { title: "Ship", status: "todo" },
];
`) + "\n",
      solution: ts(`
type Task = { title: string; status: "todo" | "done" };
const tasks: Task[] = [
  { title: "Write", status: "done" },
  { title: "Test", status: "todo" },
  { title: "Ship", status: "todo" },
];
function groupBy<T, K extends keyof T>(items: T[], key: K): Record<string, T[]> {
  const groups: Record<string, T[]> = {};
  for (const item of items) {
    const k = String(item[key]);
    (groups[k] ??= []).push(item);
  }
  return groups;
}
console.log(groupBy(tasks, "status"));
`),
    },
    md(
      "## Summary",
      "",
      "- `function f<T>(x: T): T` works for any type and remembers which one.",
      "- `type Box<T> = { value: T }` makes generic types.",
      "- `T extends X` constrains `T`; `keyof T` is the union of its keys.",
      "- `Partial`, `Pick`, `Omit`, `Record`, `ReturnType` build types from types."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "output",
      code: ts(`
function last<T>(items: T[]): T | undefined {
  return items[items.length - 1];
}
console.log(last([1, 2, 3]), last<string>([]));
`),
      options: ["3 undefined", "3 null", "1 undefined", ERROR],
      explanation: "The last item of [1, 2, 3] is 3; an empty array has none, so undefined.",
      hints: ["items.length - 1 is the last index.", "Reading index -1 gives undefined."],
    },
    {
      kind: "typeMistake",
      code: ts(`
function wrap<T>(value: T): { value: T } {
  return { value };
}
const a = wrap(5);
const b: { value: string } = wrap(5);
console.log(a, b);
`),
      wrongLine: 5,
      fixed: 'const b: { value: string } = wrap("5");',
      explanation: "wrap(5) is a { value: number }, which can't be stored as { value: string }.",
      hints: ["T is inferred from the argument.", "What is T for wrap(5)?"],
    },
    {
      kind: "choice",
      prompt: "`type User = { id: number; name: string; email: string }`. What is `Pick<User, \"id\" | \"name\">`?",
      options: ["{ id: number; name: string }", "{ email: string }", "{ id?: number; name?: string; email?: string }", "\"id\" | \"name\""],
      answer: 0,
      explanation: "Pick keeps only the listed properties.",
      hints: ["Pick picks properties.", "Which two are listed?"],
    },
    {
      kind: "blanks",
      prompt: "Fill in the utility type so every property of Settings becomes optional.",
      code: "type Settings = { theme: string; fontSize: number };\nconst changes: [___]<Settings> = { fontSize: 16 };\nconsole.log(changes);",
      answers: [["Partial"]],
      explanation: "Partial<T> makes every property optional.",
      hints: ["Only fontSize is given.", "It makes properties optional."],
    },
    {
      kind: "typeMistake",
      code: ts(`
function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const book = { title: "Dune", year: 1965 };
console.log(getProp(book, "title"));
console.log(getProp(book, "author"));
`),
      wrongLine: 6,
      fixed: 'console.log(getProp(book, "year"));',
      explanation: "keyof book is \"title\" | \"year\"; \"author\" isn't a key.",
      hints: ["What keys does book have?", "K must be one of them."],
    },
  ],
  check: [
    {
      kind: "typeMistake",
      code: ts(`
function longest<T extends { length: number }>(a: T, b: T): T {
  return b.length > a.length ? b : a;
}
console.log(longest("ab", "abc"));
console.log(longest(10, 200));
`),
      wrongLine: 5,
      fixed: 'console.log(longest("10", "200"));',
      explanation: "T must have a length, and numbers don't.",
    },
    {
      kind: "typeMistake",
      code: ts(`
type User = { id: number; name: string; password: string };
type SafeUser = Omit<User, "password">;
const u: SafeUser = { id: 1, name: "Ana" };
console.log(u.name);
console.log(u.password);
`),
      wrongLine: 5,
      fixed: "console.log(u.id);",
      explanation: "Omit removed password from SafeUser.",
    },
    {
      kind: "typeMistake",
      code: ts(`
const prices: Record<string, number> = { tea: 8000, cake: 15000 };
prices.coffee = 18000;
prices.juice = "12000";
console.log(prices);
`),
      wrongLine: 3,
      fixed: "prices.juice = 12000;",
      explanation: "A Record<string, number> accepts any string key, but every value must be a number.",
    },
    {
      kind: "output",
      code: ts(`
function pair<A, B>(a: A, b: B): [B, A] {
  return [b, a];
}
const p = pair("x", 1);
console.log(p, typeof p[0]);
`),
      options: ["[ 1, 'x' ] number", "[ 'x', 1 ] string", "[ 1, 'x' ] string", ERROR],
      explanation: "pair returns its arguments swapped, so the first element is the number 1.",
    },
    {
      kind: "output",
      code: ts(`
type Counts = Record<"todo" | "done", number>;
const c: Counts = { todo: 2, done: 5 };
const keys = Object.keys(c) as (keyof Counts)[];
console.log(keys.map((k) => \`\${k}=\${c[k]}\`).join(" "));
`),
      options: ["todo=2 done=5", "done=5 todo=2", "todo done", ERROR],
      explanation: "Object.keys keeps the order the properties were written in.",
    },
    {
      kind: "multi",
      prompt: "`type Post = { id: number; title: string; body: string }`. Which types describe exactly `{ title: string; body: string }`?",
      options: ["Omit<Post, \"id\">", "Pick<Post, \"title\" | \"body\">", "Partial<Post>", "Record<\"title\" | \"body\", string>"],
      answer: [0, 1, 3],
      explanation: "Omitting id, picking title and body, or a Record of those two keys with string values all give the same shape. Partial keeps id and makes everything optional.",
    },
    {
      kind: "choice",
      prompt: "Why write `function first<T>(items: T[]): T` instead of `function first(items: any[]): any`?",
      options: [
        "The result keeps the type of the items, so later code is still checked.",
        "Generic code runs faster.",
        "any is not allowed in strict mode.",
        "The generic version accepts more kinds of arrays.",
      ],
      answer: 0,
      explanation: "Both accept any array; only the generic version remembers what came out.",
    },
    {
      kind: "write",
      prompt: "Write a generic `function countBy<T>(items: T[], keyOf: (item: T) => string): Record<string, number>` that counts the items per key.",
      starter: ts(`
function countBy<T>(items: T[], keyOf: (item: T) => string): Record<string, number> {
  // your code
  return {};
}
`) + "\n",
      solution: ts(`
function countBy<T>(items: T[], keyOf: (item: T) => string): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const item of items) {
    const k = keyOf(item);
    counts[k] = (counts[k] ?? 0) + 1;
  }
  return counts;
}
`),
      tests: [
        { call: 'console.log(countBy(["apple", "avocado", "banana"], (s) => s[0]));' },
        { call: "console.log(countBy([1, 2, 3, 4, 5], (n) => (n % 2 === 0 ? \"even\" : \"odd\")));" },
        { call: "console.log(countBy([] as string[], (s) => s));", hidden: true },
      ],
      explanation: "A Record collects counts; the callback decides each item's key.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test (TRYOUT)

const UNIT: JsChapter["unitTest"] = [
  { kind: "typeMistake", code: ts(`
let total: number = 0;
total += 5;
total = total + "5";
console.log(total);
`), wrongLine: 3, fixed: "total = total + 5;", explanation: "number + string is a string, which can't be stored in a number." },
  { kind: "typeMistake", code: ts(`
function percent(part: number, whole: number): string {
  return ((part / whole) * 100).toFixed(1) + "%";
}
const p: number = percent(1, 4);
console.log(p);
`), wrongLine: 4, fixed: "const p: string = percent(1, 4);", explanation: "percent returns a string." },
  { kind: "typeMistake", code: ts(`
const ids: number[] = [1, 2, 3];
const doubled = ids.map((id) => id * 2);
const names: string[] = doubled;
console.log(names);
`), wrongLine: 3, fixed: "const names: string[] = doubled.map(String);", explanation: "doubled is number[], not string[]." },
  { kind: "typeMistake", code: ts(`
type Car = { brand: string; year: number };
const cars: Car[] = [{ brand: "Toyota", year: 2020 }];
cars.push({ brand: "Honda", year: "2021" });
console.log(cars.length);
`), wrongLine: 3, fixed: 'cars.push({ brand: "Honda", year: 2021 });', explanation: "year must be a number." },
  { kind: "typeMistake", code: ts(`
type Theme = "light" | "dark";
function setTheme(t: Theme): string {
  return \`theme=\${t}\`;
}
console.log(setTheme("dark"));
console.log(setTheme("blue"));
`), wrongLine: 6, fixed: 'console.log(setTheme("light"));', explanation: "\"blue\" isn't a Theme." },
  { kind: "typeMistake", code: ts(`
function firstWord(text: string | undefined): string {
  const words = text.split(" ");
  return words[0];
}
console.log(firstWord("hello world"));
`), wrongLine: 2, fixed: '  const words = (text ?? "").split(" ");', explanation: "text may be undefined, so it must be checked before split." },
  { kind: "typeMistake", code: ts(`
type Shape = { kind: "circle"; r: number } | { kind: "rect"; w: number; h: number };
function area(s: Shape): number {
  if (s.kind === "rect") return s.w * s.h;
  return 3 * s.w;
}
console.log(area({ kind: "rect", w: 2, h: 3 }));
`), wrongLine: 4, fixed: "  return 3 * s.r * s.r;", explanation: "After the rect case, s is a circle, which has r but no w." },
  { kind: "typeMistake", code: ts(`
type Profile = { name: string; bio?: string };
const p: Profile = { name: "Ana" };
const length: number = p.bio.length;
console.log(length);
`), wrongLine: 3, fixed: "const length: number = p.bio?.length ?? 0;", explanation: "bio is optional, so it may be undefined." },
  { kind: "output", code: ts(`
const sizes: [string, number][] = [["S", 10], ["M", 0], ["L", 4]];
console.log(sizes.filter(([, qty]) => qty > 0).map(([s]) => s));
`), options: ["[ 'S', 'L' ]", "[ 'M' ]", "[ 10, 4 ]", "[ 'S', 'M', 'L' ]"], explanation: "Keep the tuples with stock, then take their names." },
  { kind: "output", code: ts(`
function describe(x: number | string | null): string {
  if (x === null) return "none";
  if (typeof x === "number") return x > 0 ? "positive" : "not positive";
  return \`"\${x}"\`;
}
console.log(describe(0), describe("7"), describe(null));
`), options: ["not positive \"7\" none", "positive \"7\" none", "not positive 7 none", "none \"7\" none"], explanation: "0 isn't greater than 0; the string is wrapped in quotes; null gives none." },
  { kind: "output", code: ts(`
type Box<T> = { value: T };
const boxes: Box<number>[] = [{ value: 3 }, { value: 9 }];
console.log(boxes.reduce((s, b) => s + b.value, 0));
`), options: ["12", "39", "[object Object][object Object]", "3"], explanation: "Each box holds a number; their sum is 12." },
  { kind: "output", code: ts(`
type User = { name: string; age: number };
const u: User = { name: "Rina", age: 21 };
const copy: Readonly<User> = { ...u };
u.age = 22;
console.log(copy.age, u.age);
`), options: ["21 22", "22 22", "21 21", ERROR], explanation: "copy was spread from u before the change, so it keeps 21. Readonly only stops assigning through copy." },
  { kind: "choice", prompt: "What happens when TypeScript is compiled to JavaScript?", options: ["The type annotations are removed; the logic stays the same.", "Types are turned into runtime checks.", "Values are converted to their declared types.", "Variables with wrong types are deleted."], answer: 0, explanation: "TypeScript types exist only for the checker; at run time it's the same JavaScript." },
  { kind: "choice", prompt: "Which is the safest type for the result of `JSON.parse` on data from a request?", options: ["unknown", "any", "object", "string"], answer: 0, explanation: "unknown forces you to check the data before using it." },
  { kind: "multi", prompt: "`type Item = { readonly id: number; name: string; tags?: string[] }`. Which are allowed?", options: ["item.name = \"New\"", "item.id = 5", "const i: Item = { id: 1, name: \"a\" }", "item.tags?.push(\"x\")"], answer: [0, 2, 3], explanation: "id is readonly; name can change; tags is optional and may be used with ?." },
  { kind: "multi", prompt: "Which of these are valid ways to narrow `value: string | number`?", options: ["typeof value === \"string\"", "value instanceof String", "typeof value === \"number\"", "value === \"yes\""], answer: [0, 2, 3], explanation: "typeof checks narrow; comparing to a literal narrows to string. instanceof String only matches String objects, not ordinary strings." },
  { kind: "blanks", prompt: "Fill in the tuple type.", code: "const entry: [[___], [___]] = [\"score\", 99];\nconsole.log(entry[0], entry[1]);", answers: [["string"], ["number"]], explanation: "The first element is a string and the second a number." },
  { kind: "blanks", prompt: "Fill in the type parameter so identity returns the same type it receives.", code: "function identity<T>(value: [___]): T {\n  return value;\n}\nconsole.log(identity(\"ok\"));", answers: [["T"]], explanation: "The parameter and the return share the type parameter T." },
  { kind: "blanks", prompt: "Fill in the type that maps each day to a number.", code: "type Day = \"mon\" | \"tue\";\nconst hours: [___]<Day, number> = { mon: 8, tue: 6 };\nconsole.log(hours.mon + hours.tue);", answers: [["Record"]], explanation: "Record<K, V> is an object with keys K and values V." },
  { kind: "order", prompt: "Put the lines in order so the program prints Hi, Ana.", lines: ["const greet = (name: string): string => `Hi, ${name}`;", "const message = greet(\"Ana\");", "console.log(message);"], explanation: "Define greet, call it, then print the result: a const can't be used above its own line." },
  { kind: "write", prompt: "Write `function clampAll(values: number[], max: number): number[]` that replaces every value above max with max.", starter: ts(`
function clampAll(values: number[], max: number): number[] {
  // your code
  return [];
}
`) + "\n", solution: ts(`
function clampAll(values: number[], max: number): number[] {
  return values.map((v) => Math.min(v, max));
}
`), tests: [{ call: "console.log(clampAll([3, 12, 7, 20], 10));" }, { call: "console.log(clampAll([], 5));" }, { call: "console.log(clampAll([-1, 5], 0));", hidden: true }], explanation: "map each value to the smaller of it and max." },
  { kind: "write", prompt: "`type Status = \"active\" | \"banned\"; type Member = { name: string; status: Status }`. Write `function activeNames(members: Member[]): string[]`.", starter: ts(`
type Status = "active" | "banned";
type Member = { name: string; status: Status };
function activeNames(members: Member[]): string[] {
  // your code
  return [];
}
`) + "\n", solution: ts(`
type Status = "active" | "banned";
type Member = { name: string; status: Status };
function activeNames(members: Member[]): string[] {
  return members.filter((m) => m.status === "active").map((m) => m.name);
}
`), tests: [{ call: 'console.log(activeNames([{ name: "Ana", status: "active" }, { name: "Budi", status: "banned" }]));' }, { call: 'console.log(activeNames([{ name: "Citra", status: "active" }, { name: "Dodi", status: "active" }]));', hidden: true }], explanation: "filter by status, then map to names." },
  { kind: "write", prompt: "Write `function lengthOf(value: string | string[] | null): number`: the string's length, the number of items, or 0 for null.", starter: ts(`
function lengthOf(value: string | string[] | null): number {
  // your code
  return 0;
}
`) + "\n", solution: ts(`
function lengthOf(value: string | string[] | null): number {
  if (value === null) return 0;
  return value.length;
}
`), tests: [{ call: 'console.log(lengthOf("hello"));' }, { call: 'console.log(lengthOf(["a", "b"]));' }, { call: "console.log(lengthOf(null));", hidden: true }], explanation: "Once null is ruled out, both a string and an array have length." },
  { kind: "fix", prompt: "This function should give the total price, but the item type has a typo that makes every price undefined at run time. Fix the function so it works.", starter: ts(`
type Line = { item: string; price: number; qty: number };
function total(lines: Line[]): number {
  // @ts-ignore
  return lines.reduce((sum, l) => sum + l.prise * l.qty, 0);
}
`) + "\n", solution: ts(`
type Line = { item: string; price: number; qty: number };
function total(lines: Line[]): number {
  return lines.reduce((sum, l) => sum + l.price * l.qty, 0);
}
`), tests: [{ call: 'console.log(total([{ item: "tea", price: 8000, qty: 2 }, { item: "cake", price: 15000, qty: 1 }]));' }, { call: 'console.log(total([{ item: "pen", price: 3000, qty: 3 }]));', hidden: true }], explanation: "@ts-ignore hid the error on prise. Remove it and fix the property name: that's why silencing the checker is dangerous." },
  { kind: "choice", prompt: "`function f<T extends { id: number }>(x: T)`. Which call is rejected?", options: ["f({ id: 1 })", "f({ id: 2, name: \"a\" })", "f({ name: \"a\" })", "f({ id: 3, tags: [] })"], answer: 2, explanation: "T must have an id that is a number; extra properties are fine." },
];

// ───────────────────────────────────────────────────────────── Challenge Test (EXAM)

const CHALLENGE: JsChapter["challengeTest"] = [
  { kind: "typeMistake", code: ts(`
type Event = { type: "click"; x: number; y: number } | { type: "key"; key: string };
function log(e: Event): string {
  if (e.type === "key") return \`key \${e.key}\`;
  return \`click at \${e.x},\${e.key}\`;
}
console.log(log({ type: "key", key: "a" }));
`), wrongLine: 4, fixed: "  return `click at ${e.x},${e.y}`;", explanation: "After the key case returns, e is a click event, which has no key." },
  { kind: "typeMistake", code: ts(`
function merge<T, U>(a: T, b: U): T & U {
  return { ...a, ...b };
}
const m = merge({ name: "Ana" }, { age: 20 });
console.log(m.name, m.age);
console.log(m.email);
`), wrongLine: 6, fixed: "console.log(m.name.length);", explanation: "m is { name: string } & { age: number }: there is no email." },
  { kind: "typeMistake", code: ts(`
type Handlers = Record<"save" | "cancel", () => string>;
const handlers: Handlers = {
  save: () => "saved",
  cancel: () => 0,
};
console.log(handlers.save());
`), wrongLine: 4, fixed: '  cancel: () => "cancelled",', explanation: "Every handler must return a string; cancel returns a number." },
  { kind: "typeMistake", code: ts(`
function getOrThrow<T>(value: T | undefined, message: string): T {
  if (value === undefined) throw new Error(message);
  return value;
}
const names = ["Ana", "Budi"];
const second: string = getOrThrow(names[1], "missing");
const length: string = getOrThrow(names[0]?.length, "missing");
console.log(second, length);
`), wrongLine: 7, fixed: 'const length: number = getOrThrow(names[0]?.length, "missing");', explanation: "T is number for a length, so the result can't be stored in a string." },
  { kind: "typeMistake", code: ts(`
type Book = { title: string; year: number };
function sortBy<K extends keyof Book>(books: Book[], key: K): Book[] {
  return [...books].sort((a, b) => (a[key] > b[key] ? 1 : -1));
}
const books: Book[] = [{ title: "B", year: 2001 }, { title: "A", year: 1999 }];
console.log(sortBy(books, "year").map((b) => b.title));
console.log(sortBy(books, "price"));
`), wrongLine: 7, fixed: 'console.log(sortBy(books, "title").map((b) => b.year));', explanation: "\"price\" isn't a key of Book." },
  { kind: "typeMistake", code: ts(`
type State = { status: "idle" } | { status: "done"; items: string[] };
function count(s: State): number {
  if (s.status === "idle") return 0;
  return s.items.length;
}
console.log(count({ status: "idle" }));
console.log(count({ status: "done" }));
`), wrongLine: 7, fixed: 'console.log(count({ status: "done", items: ["a"] }));', explanation: "A done state must carry its items." },
  { kind: "output", code: ts(`
type Pair<T> = [T, T];
function swap<T>([a, b]: Pair<T>): Pair<T> {
  return [b, a];
}
const p = swap(swap([1, 2]));
console.log(p, swap(["x", "y"]).join(""));
`), options: ["[ 1, 2 ] yx", "[ 2, 1 ] yx", "[ 1, 2 ] xy", "[ 2, 1 ] xy"], explanation: "Swapping twice gives back [1, 2]; swapping [\"x\", \"y\"] once gives \"yx\"." },
  { kind: "output", code: ts(`
function tally<T extends string>(items: T[]): Record<T, number> {
  const out = {} as Record<T, number>;
  for (const i of items) out[i] = (out[i] ?? 0) + 1;
  return out;
}
console.log(tally(["a", "b", "a", "c", "a"]));
`), options: ["{ a: 3, b: 1, c: 1 }", "{ a: 1, b: 1, c: 1 }", "[ 3, 1, 1 ]", "{ a: 3 }"], explanation: "Each letter is counted; keys appear in the order first seen." },
  { kind: "output", code: ts(`
type Res<T> = { ok: true; value: T } | { ok: false; error: string };
function parseAge(input: string): Res<number> {
  const n = Number(input);
  return Number.isInteger(n) && n >= 0 ? { ok: true, value: n } : { ok: false, error: \`bad: \${input}\` };
}
const out = ["21", "x", "-3", "40"].map(parseAge).map((r) => (r.ok ? r.value : r.error));
console.log(out);
`), options: ["[ 21, 'bad: x', 'bad: -3', 40 ]", "[ 21, NaN, -3, 40 ]", "[ 21, 'bad: x', -3, 40 ]", "[ '21', 'bad: x', 'bad: -3', '40' ]"], explanation: "x isn't a number and -3 is negative, so both give errors; the others give numbers." },
  { kind: "output", code: ts(`
type User = { id: number; name: string; email: string };
type Patch = Partial<Omit<User, "id">>;
function apply(u: User, p: Patch): User {
  return { ...u, ...p };
}
const u: User = { id: 1, name: "Ana", email: "a@x.com" };
const v = apply(apply(u, { name: "Ann" }), { email: "ann@x.com" });
console.log(v, u.name);
`), options: ["{ id: 1, name: 'Ann', email: 'ann@x.com' } Ana", "{ id: 1, name: 'Ann', email: 'ann@x.com' } Ann", "{ name: 'Ann', email: 'ann@x.com' } Ana", "{ id: 1, name: 'Ana', email: 'a@x.com' } Ana"], explanation: "Each apply makes a new object; u itself never changes." },
  { kind: "output", code: ts(`
function keysOf<T extends object>(obj: T): (keyof T)[] {
  return Object.keys(obj) as (keyof T)[];
}
const config = { host: "localhost", port: 5432, ssl: false };
console.log(keysOf(config).filter((k) => typeof config[k] !== "boolean"));
`), options: ["[ 'host', 'port' ]", "[ 'ssl' ]", "[ 'host', 'port', 'ssl' ]", "[ 'localhost', 5432 ]"], explanation: "ssl is the only boolean value, so it's filtered out." },
  { kind: "output", code: ts(`
const handlers: Record<string, (n: number) => number> = {
  double: (n) => n * 2,
  square: (n) => n * n,
};
const ops = ["square", "double", "missing"];
let x = 3;
for (const op of ops) x = handlers[op]?.(x) ?? x;
console.log(x);
`), options: ["18", "36", "12", ERROR], explanation: "square makes 9, double makes 18; missing has no handler, so ?. gives undefined and ?? keeps 18." },
  { kind: "multi", prompt: "Which of these are checked by TypeScript before the code runs?", options: ["Calling a function with the wrong number of arguments", "Reading a property that may be null in strict mode", "Whether a fetch request will succeed", "Whether a JSON string from a server matches your type"], answer: [0, 1], explanation: "TypeScript checks your code, not outside data: server responses must be validated at run time (for example with Zod)." },
  { kind: "multi", prompt: "`type A = { id: number; name: string }`. Which types make every property optional?", options: ["Partial<A>", "{ id?: number; name?: string }", "Omit<A, \"id\">", "Readonly<A>"], answer: [0, 1], explanation: "Partial<A> is exactly { id?: number; name?: string }." },
  { kind: "choice", prompt: "What is `ReturnType<typeof parse>` for `function parse(s: string) { return { ok: true, n: Number(s) }; }`?", options: ["{ ok: boolean; n: number }", "string", "number", "(s: string) => object"], answer: 0, explanation: "ReturnType gives the type of what the function returns; ok widens to boolean." },
  { kind: "choice", prompt: "Data from `await res.json()` is typed as `any`. What's the safest way to use it as `User[]`?", options: ["Validate it at run time (for example with a Zod schema), then use the checked result.", "Write `as User[]` after it.", "Annotate the variable as User[].", "Wrap it in Partial<User[]>."], answer: 0, explanation: "as and annotations only tell the checker; they don't check the data. Runtime validation does." },
  { kind: "blanks", prompt: "Fill in the constraint so the function only accepts objects with a name.", code: "function hello<T [___] { name: string }>(x: T): string {\n  return `Hello ${x.name}`;\n}\nconsole.log(hello({ name: \"Dewi\", age: 3 }));", answers: [["extends"]], explanation: "T extends X constrains T to types that have X's properties." },
  { kind: "blanks", prompt: "Fill in the gaps: keys must be keys of the object, and the result is the value's type.", code: "function get<T, K extends [___] T>(obj: T, key: K): T[[___]] {\n  return obj[key];\n}\nconsole.log(get({ a: 1, b: \"two\" }, \"b\"));", answers: [["keyof"], ["K"]], explanation: "K extends keyof T, and T[K] is the type of that property." },
  { kind: "vars", code: ts(`
type Box<T> = { value: T };
const a: Box<number> = { value: 2 };
const b: Box<string> = { value: "2" };
const sum = a.value + a.value;
const joined = b.value + b.value;
`), vars: ["sum", "joined"], explanation: "Number addition gives 4; string + string joins to \"22\" (console.log prints it without quotes)." },
  { kind: "order", prompt: "Put the lines in order so the program prints [ 'ANA', 'BUDI' ].", lines: ['const raw: string[] = ["ana", "budi"];', "const people: { name: string }[] = raw.map((name) => ({ name }));", "const loud = people.map((p) => p.name.toUpperCase());", "console.log(loud);"], explanation: "Each line uses the one before it, and a const can't be used above its own line." },
  { kind: "write", prompt: "Write a generic `function partition<T>(items: T[], test: (item: T) => boolean): [T[], T[]]` that splits items into those passing the test and those failing it.", starter: ts(`
function partition<T>(items: T[], test: (item: T) => boolean): [T[], T[]] {
  // your code
  return [[], []];
}
`) + "\n", solution: ts(`
function partition<T>(items: T[], test: (item: T) => boolean): [T[], T[]] {
  const pass: T[] = [];
  const failed: T[] = [];
  for (const item of items) (test(item) ? pass : failed).push(item);
  return [pass, failed];
}
`), tests: [{ call: "console.log(partition([1, 2, 3, 4, 5], (n) => n % 2 === 0));" }, { call: 'console.log(partition(["a", "bb", "ccc"], (s) => s.length > 1));' }, { call: "console.log(partition([] as number[], (n) => n > 0));", hidden: true }], explanation: "Push each item into one of two arrays and return them as a tuple." },
  { kind: "write", prompt: "`type Shape = { kind: \"circle\"; r: number } | { kind: \"square\"; side: number } | { kind: \"rect\"; w: number; h: number }`. Write `function perimeter(s: Shape): number`. Round circles to the nearest whole number.", starter: ts(`
type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number } | { kind: "rect"; w: number; h: number };
function perimeter(s: Shape): number {
  // your code
  return 0;
}
`) + "\n", solution: ts(`
type Shape = { kind: "circle"; r: number } | { kind: "square"; side: number } | { kind: "rect"; w: number; h: number };
function perimeter(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.round(2 * Math.PI * s.r);
    case "square":
      return 4 * s.side;
    case "rect":
      return 2 * (s.w + s.h);
  }
}
`), tests: [{ call: 'console.log(perimeter({ kind: "circle", r: 10 }));' }, { call: 'console.log(perimeter({ kind: "square", side: 3 }));' }, { call: 'console.log(perimeter({ kind: "rect", w: 2, h: 5 }));', hidden: true }], explanation: "Switch on kind; each case can use its own properties." },
  { kind: "write", prompt: "Write `function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>` that returns a new object with only those keys.", starter: ts(`
function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  // your code
  return obj;
}
`) + "\n", solution: ts(`
function pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> {
  const out = {} as Pick<T, K>;
  for (const k of keys) out[k] = obj[k];
  return out;
}
`), tests: [{ call: 'console.log(pick({ id: 1, name: "Ana", password: "x" }, ["id", "name"]));' }, { call: "console.log(pick({ a: 1, b: 2 }, []));" }, { call: 'console.log(pick({ x: true, y: false, z: null }, ["z", "x"]));', hidden: true }], explanation: "Copy only the listed keys, in the order given, into a new object." },
  { kind: "fix", prompt: "`safeDivide` should return a result object instead of crashing. It returns the wrong shape for division by zero. Fix it so the tests pass.", starter: ts(`
type Result = { ok: true; value: number } | { ok: false; error: string };
function safeDivide(a: number, b: number): Result {
  if (b === 0) return { ok: true, value: 0 };
  return { ok: true, value: a / b };
}
`) + "\n", solution: ts(`
type Result = { ok: true; value: number } | { ok: false; error: string };
function safeDivide(a: number, b: number): Result {
  if (b === 0) return { ok: false, error: "division by zero" };
  return { ok: true, value: a / b };
}
`), tests: [{ call: "console.log(safeDivide(10, 4));" }, { call: "console.log(safeDivide(1, 0));" }, { call: "console.log(safeDivide(0, 5));", hidden: true }], explanation: "Division by zero should be the error shape: { ok: false, error: \"division by zero\" }." },
  { kind: "fix", prompt: "`latest` should return the newest post's title, or \"none\" when the list is empty. It crashes on an empty list. Fix it.", starter: ts(`
type Post = { title: string; date: string };
function latest(posts: Post[]): string {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return sorted[0]!.title;
}
`) + "\n", solution: ts(`
type Post = { title: string; date: string };
function latest(posts: Post[]): string {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  return sorted[0]?.title ?? "none";
}
`), tests: [{ call: 'console.log(latest([{ title: "Old", date: "2026-01-01" }, { title: "New", date: "2026-06-01" }]));' }, { call: "console.log(latest([]));" }], explanation: "The ! told TypeScript \"this is never undefined\", which was wrong for an empty list. Use ?. and ?? instead." },
];

export const FULLSTACK_CH6: JsChapter = {
  chapterTitle: "Chapter 6: TypeScript",
  language: "typescript",
  lessons: [P1, P2, P3, P4],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
