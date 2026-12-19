/**
 * Backend Development with Node.js, Express and Prisma — Chapter 1: Node.js
 * (Dec 2026). Five lessons, each with a Warm-up and a Check, then the Unit
 * Test and the Challenge Test. Built by scripts/setup-fullstack-chapter.ts b1.
 *
 * Conventions (as course A's Chapter 4):
 *   - every program prints with console.log, the way Node prints (the app's
 *     runner prints the same; the build checks it in real Node);
 *   - programs that run must also run in the browser's worker, so no
 *     `process`, `fs`, `path`, `setImmediate` or `process.nextTick` in them:
 *     those appear in plain code listings and reading questions;
 *   - `require("zod")` works in both (change G);
 *   - no top-level await (Node runs these files as CommonJS): wrap in an
 *     async function;
 *   - timers in one program use clearly different delays (0 and 10, not 0 and 1).
 */
import { ERROR, GUIDED_TAIL, COURSE_B, js, md, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const RUN_NOTE =
  "The boxes in this course run JavaScript in your browser, and print the way Node does. Node's own modules (`fs`, `path`, `process`) aren't there: for those, use the terminal on your laptop.";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. What Node.js Is",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "The front end runs in your users' browsers; the back end runs on a server you control. Node.js lets you write that server in the same JavaScript (or TypeScript) you already know. Before writing servers, it pays to know what Node actually is, because one fact about it shapes every line of backend code you'll write: **your JavaScript runs on one thread**.",
      "",
      "**You will learn:**",
      "- what Node is made of: V8, libuv, and Node's own modules",
      "- what is the same as in the browser, and what isn't",
      "- why one thread can serve thousands of requests, and what breaks that",
      "- running a file and using the REPL on your laptop"
    ),
    md(
      "## What Node is",
      "",
      "Node.js is a program that runs JavaScript outside a browser. It's three things joined together:",
      "",
      "- **V8**, Chrome's JavaScript engine. It compiles and runs your code. The language is exactly the one you know.",
      "- **libuv**, a C library that talks to the operating system: files, network sockets, timers, DNS. It does the slow work in the background and tells Node when it's done.",
      "- **Node's own modules**: `fs` for files, `http` for servers, `path`, `crypto`, `os`, `events`, and more. They're what a browser doesn't have.",
      "",
      "The browser gives JavaScript `document`, `window` and the DOM; Node gives it files, processes and sockets. Both share the language and many web APIs: `fetch`, `URL`, `setTimeout`, `Promise`, `TextEncoder`, `structuredClone`, `crypto.randomUUID()`."
    ),
    { kind: "example", lead: "There is no page on a server, so the browser's globals aren't there. `globalThis` always is:", code: js(`
console.log(typeof window, typeof document);
console.log(typeof globalThis, typeof setTimeout);
const url = new URL("https://api.example.com/tutors?level=2");
console.log(url.pathname, url.searchParams.get("level"));
`) },
    md(
      "## On your laptop",
      "",
      "Install the current LTS version from nodejs.org (or with a version manager such as `nvm` or `fnm`), then in a terminal:",
      "",
      "```bash",
      "node --version        # v24.x or newer",
      "node                  # the REPL: type JavaScript, see results; .exit to leave",
      "node hello.js         # run a file",
      "node --watch app.js   # run it again whenever you save",
      "```",
      "",
      "Node also gives every program a `process` object: `process.argv` (the command-line words), `process.env` (environment variables, lesson 4), `process.exit(code)`, and `process.cwd()` (the folder you ran it from).",
      "",
      "```js",
      "// greet.js — run with: node greet.js Rina",
      "const name = process.argv[2] ?? \"world\";",
      "console.log(`Hello, ${name}!`);",
      "```",
      "",
      RUN_NOTE
    ),
    md(
      "## One thread, many requests",
      "",
      "A server handles many requests at once. Some languages give each request its own thread. Node doesn't: **all your JavaScript runs on one thread**, one piece at a time. It still handles thousands of requests, because most of a request's time is spent *waiting*: for the database, a file, another API. While one request waits, Node runs another one's code.",
      "",
      "This is **non-blocking I/O**: you start a slow operation, hand Node a callback (or await a promise), and your code carries on. libuv watches the operating system and, when the result arrives, queues your callback to run. The loop that picks the next queued job is the **event loop** (lesson 2).",
      "",
      "The catch: while your JavaScript is busy *computing*, nothing else runs. Not other requests, not timers. A slow loop blocks the whole server."
    ),
    { kind: "example", lead: "The timer is due straight away, but it can't run until the busy loop gives the thread back:", code: js(`
const start = Date.now();
setTimeout(() => console.log("timer ran"), 0);
while (Date.now() - start < 50) {
  // busy for 50 ms: nothing else can run
}
console.log("loop done");
`) },
    md(
      "## What blocks, and what to do about it",
      "",
      "- **Blocks:** long loops over big arrays, heavy maths (image resizing, hashing passwords with a slow algorithm in JavaScript), huge `JSON.parse`/`JSON.stringify`, and the `Sync` versions of Node's functions (`fs.readFileSync`) inside a request.",
      "- **Doesn't block:** waiting. A database query, `fetch`, `fs.promises.readFile` or a timer cost almost nothing while they wait.",
      "",
      "When you do need heavy computing: move it to a **worker thread** (`node:worker_threads`), a separate process, or a background job queue (Chapter 7), or split it into small chunks. The `Sync` file functions are fine in scripts and at start-up, before the server takes requests.",
      "",
      "| Task | Blocks the thread? |",
      "| --- | --- |",
      "| `await db.user.findMany()` | No: it waits |",
      "| `await fetch(url)` | No |",
      "| `fs.readFileSync(\"big.csv\")` in a request | Yes, until the file is read |",
      "| A loop over 10 million items | Yes |",
      "| `bcrypt.hash` (native, runs in libuv's thread pool) | No |"
    ),
    {
      kind: "mistake",
      title: "Computing inside a request",
      code: js(`
function handleReport(rows) {
  let total = 0;
  for (let i = 0; i < 30_000_000; i++) {
    total += i % 7;
  }
  return { rows: rows.length, total };
}
console.log(handleReport([1, 2, 3]));
`),
      explain: "The answer is right, but the loop holds the only thread for a second or more. On a server, every other request waits the whole time. Precompute it, cache it, or move it to a worker or a background job.",
      fix: js(`
// Computed once at start-up (or by a background job), then reused.
let cachedTotal = 0;
for (let i = 0; i < 700; i++) cachedTotal += i % 7;
function handleReport(rows) {
  return { rows: rows.length, total: cachedTotal };
}
console.log(handleReport([1, 2, 3]));
`),
    },
    md("## Try it yourself", "", "The box runs in your browser. Change the busy time and watch when the timers print."),
    {
      kind: "try",
      title: "Two timers and a busy loop",
      task: "Make it print `busy done`, then `first`, then `second`: a timer at 0 ms prints `first`, a timer at 10 ms prints `second`, and a 30 ms busy loop runs before `busy done`.",
      starterCode: js(`
const start = Date.now();
`) + "\n",
      solution: js(`
const start = Date.now();
setTimeout(() => console.log("first"), 0);
setTimeout(() => console.log("second"), 10);
while (Date.now() - start < 30) {}
console.log("busy done");
`),
    },
    md(
      "## Summary",
      "",
      "- Node = V8 (runs JavaScript) + libuv (talks to the OS) + Node's modules (`fs`, `http`, `path`, …).",
      "- No `window` or `document`; many web APIs (`fetch`, `URL`, timers) are there, plus `process`.",
      "- Your JavaScript runs on one thread. Waiting is cheap (non-blocking I/O); computing blocks everything.",
      "- Keep request handlers short; move heavy work to workers, jobs or start-up."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "choice",
      prompt: "Which part of Node actually runs your JavaScript?",
      options: ["libuv", "V8", "npm", "the fs module"],
      answer: 1,
      explanation: "V8, Chrome's engine, compiles and runs JavaScript. libuv handles the operating system: files, sockets, timers.",
      hints: ["It's the same engine Chrome uses.", "libuv is the part that talks to the operating system."],
    },
    {
      kind: "output",
      code: js(`
console.log(typeof document, typeof URL);
`),
      options: ["undefined function", "object function", "undefined undefined", ERROR],
      explanation: "There's no page on a server, so no document. URL is a web API Node also has, and a class is a function.",
      hints: ["Is there a page in Node?", "URL is shared by browsers and Node."],
    },
    {
      kind: "output",
      code: js(`
setTimeout(() => console.log("B"), 0);
console.log("A");
`),
      options: ["A\nB", "B\nA", "A", "B"],
      explanation: "A timer callback runs only after the current code finishes, even at 0 ms.",
      hints: ["setTimeout never runs its callback straight away.", "The rest of the file runs first."],
    },
    {
      kind: "choice",
      prompt: "A request handler waits 200 ms for a database query. What does Node do with its one thread meanwhile?",
      options: [
        "Nothing: the thread waits for the query",
        "It runs other code, such as other requests' handlers",
        "It starts a new thread for every request",
        "It cancels the query after a timeout",
      ],
      answer: 1,
      explanation: "Waiting is non-blocking: libuv waits for the result while the thread runs whatever else is ready.",
      hints: ["Is waiting for a database computing?", "This is what non-blocking I/O means."],
    },
  ],
  check: [
    {
      kind: "multi",
      prompt: "Which of these does Node give you that a browser page doesn't?",
      options: ["the fs module", "process.env", "document.querySelector", "fetch"],
      answer: [0, 1],
      explanation: "fs and process are Node's. document is the browser's page; fetch exists in both.",
    },
    {
      kind: "output",
      code: js(`
const start = Date.now();
setTimeout(() => console.log("tick"), 0);
while (Date.now() - start < 20) {}
console.log("done");
`),
      options: ["done\ntick", "tick\ndone", "done", "tick"],
      explanation: "The busy loop holds the thread; the timer can only run after the file finishes.",
    },
    {
      kind: "choice",
      prompt: "Which of these blocks a Node server while it runs?",
      options: [
        "await fetch(\"https://api.example.com\")",
        "A for loop summing 50 million numbers",
        "await new Promise((r) => setTimeout(r, 1000))",
        "await db.tutor.findMany()",
      ],
      answer: 1,
      explanation: "A loop is computing on the one thread. The others are waiting, which costs nothing.",
    },
    {
      kind: "choice",
      prompt: "You run `node greet.js Rina Budi`. What is `process.argv[2]`?",
      options: ["\"greet.js\"", "\"Rina\"", "\"Budi\"", "[\"Rina\", \"Budi\"]"],
      answer: 1,
      explanation: "argv[0] is the node program, argv[1] the file, then the words you typed: argv[2] is \"Rina\".",
    },
    {
      kind: "choice",
      prompt: "When is `fs.readFileSync` a reasonable choice?",
      options: [
        "Inside every request handler, because it's simpler",
        "In a one-off script, or once at start-up before the server takes requests",
        "Never: it doesn't work in Node",
        "Only for files larger than 1 GB",
      ],
      answer: 1,
      explanation: "It blocks until the file is read. That's fine when nothing else is waiting: scripts and start-up.",
    },
    {
      kind: "output",
      code: js(`
console.log(typeof globalThis, typeof window);
`),
      options: ["object undefined", "object object", "undefined undefined", ERROR],
      explanation: "globalThis exists everywhere; window is only in browsers' pages.",
    },
    {
      kind: "multi",
      prompt: "Which are good ways to handle a heavy computation in a Node server?",
      options: ["A worker thread", "A background job queue", "Running it in the request handler", "Precomputing and caching the result"],
      answer: [0, 1, 3],
      explanation: "Anything that keeps the heavy work off the request's thread. Running it in the handler blocks every other request.",
    },
    {
      kind: "output",
      code: js(`
const start = Date.now();
setTimeout(() => console.log("late"), 0);
console.log("first");
while (Date.now() - start < 10) {}
console.log("second");
`),
      options: ["first\nsecond\nlate", "late\nfirst\nsecond", "first\nlate\nsecond", "first\nsecond"],
      explanation: "Both synchronous prints come first; the timer waits for the file to finish.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. The Event Loop",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "\"Why did this print before that?\" is one of the most common backend bugs, and the answer is always the event loop. Once you know its order, you can read any async code and say exactly what happens when.",
      "",
      "**You will learn:**",
      "- the call stack, and why the current code always finishes first",
      "- the two queues: microtasks (promises) and tasks (timers, I/O)",
      "- where `await` pauses and resumes",
      "- Node's extras: `process.nextTick` and `setImmediate`"
    ),
    md(
      "## The rule",
      "",
      "1. Run the current code to the end. Nothing interrupts it.",
      "2. Then run **every microtask**: promise callbacks (`.then`, `.catch`, `.finally`), the code after an `await`, and `queueMicrotask`. Microtasks added meanwhile run too, before anything else.",
      "3. Then take **one task** from the task queues: a timer that's due, finished I/O, an incoming request. Run it, then all microtasks again.",
      "4. Repeat while there's anything left to do. When nothing is waiting, Node exits.",
      "",
      "So synchronous code first, then promises, then timers."
    ),
    { kind: "example", code: js(`
console.log("1 sync");
setTimeout(() => console.log("4 timer"), 0);
Promise.resolve().then(() => console.log("3 microtask"));
console.log("2 sync");
`) },
    md(
      "## Chains and nesting",
      "",
      "Each `.then` in a chain is its own microtask, queued when the previous one finishes. A timer set inside a microtask joins the task queue behind any timer already waiting."
    ),
    { kind: "example", code: js(`
setTimeout(() => console.log("timer A"), 0);
Promise.resolve()
  .then(() => {
    console.log("then 1");
    setTimeout(() => console.log("timer B"), 0);
  })
  .then(() => console.log("then 2"));
queueMicrotask(() => console.log("queued"));
console.log("sync");
`) },
    md(
      "## `await`",
      "",
      "An `async` function runs synchronously **until its first `await`**. There it pauses and returns a promise; the rest of the function becomes a microtask that runs once the awaited value is ready. Meanwhile the caller carries on."
    ),
    { kind: "example", code: js(`
async function load() {
  console.log("load: start");
  await null;
  console.log("load: after await");
}
load();
console.log("caller carries on");
`) },
    { kind: "example", lead: "Awaiting a timer pauses for at least that long; other work runs meanwhile:", code: js(`
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function job(name, ms) {
  await sleep(ms);
  console.log(name, "done");
}
job("slow", 20);
job("fast", 5);
console.log("both started");
`) },
    md(
      "## Node's extras",
      "",
      "Node has two scheduling functions browsers don't:",
      "",
      "- `process.nextTick(fn)` runs `fn` before other microtasks, as soon as the current code ends. Libraries use it; you rarely need it, and too many starve the event loop.",
      "- `setImmediate(fn)` runs `fn` in the \"check\" phase, right after I/O callbacks. Inside an I/O callback, `setImmediate` always runs before `setTimeout(fn, 0)`.",
      "",
      "```js",
      "setTimeout(() => console.log(\"timeout\"), 0);",
      "setImmediate(() => console.log(\"immediate\"));",
      "Promise.resolve().then(() => console.log(\"promise\"));",
      "process.nextTick(() => console.log(\"nextTick\"));",
      "console.log(\"sync\");",
      "// sync, nextTick, promise, then timeout and immediate (in either order",
      "// at the top level; inside an I/O callback, immediate is always first)",
      "```",
      "",
      "The full loop has phases (timers → pending callbacks → poll for I/O → check (`setImmediate`) → close callbacks), with microtasks drained between every callback. For everyday code, the three-step rule above is what matters."
    ),
    {
      kind: "mistake",
      title: "Reading a result before it exists",
      code: js(`
let user = null;
function loadUser() {
  setTimeout(() => {
    user = { name: "Rina" };
  }, 10);
}
loadUser();
console.log(user);
`),
      explain: "The timer (like any I/O) finishes later; the log runs now, while user is still null. Return a promise and await it.",
      fix: js(`
function loadUser() {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ name: "Rina" }), 10);
  });
}
async function main() {
  const user = await loadUser();
  console.log(user);
}
main();
`),
    },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Put the logs in order",
      intro: "You'll schedule work on each queue and predict the order before you run it. " + GUIDED_TAIL,
      starterCode: js(`
console.log("start");
`) + "\n",
      steps: [
        {
          title: "A timer",
          instructions: "Add a `setTimeout` with 0 ms that prints `timer`, then a final `console.log(\"end\")`. Expected: start, end, timer.",
          codeChecks: [{ pattern: "setTimeout\\(", message: "Use setTimeout." }],
          hints: ["setTimeout(() => console.log(\"timer\"), 0);", "Synchronous logs come before any timer."],
          solution: js(`
console.log("start");
setTimeout(() => console.log("timer"), 0);
console.log("end");
`),
        },
        {
          title: "A promise",
          instructions: "Between the timer and `end`, add `Promise.resolve().then(...)` printing `promise`. Expected: start, end, promise, timer.",
          codeChecks: [{ pattern: "Promise\\.resolve\\(\\)\\s*\\.then\\(", message: "Use Promise.resolve().then(...)." }],
          hints: ["Microtasks run before the next task.", "Promise.resolve().then(() => console.log(\"promise\"));"],
          solution: js(`
console.log("start");
setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));
console.log("end");
`),
        },
        {
          title: "An async function",
          instructions: "Before `end`, add an async function `task` that prints `task: before`, awaits `null`, then prints `task: after`, and call it. Expected: start, task: before, end, promise, task: after, timer.",
          codeChecks: [{ pattern: "async\\s+function\\s+task", message: "Write async function task." }],
          hints: [
            "It runs synchronously until the await.",
            "Its after-await part is a microtask queued after the promise's .then, so it prints after promise.",
          ],
          solution: js(`
console.log("start");
setTimeout(() => console.log("timer"), 0);
Promise.resolve().then(() => console.log("promise"));
async function task() {
  console.log("task: before");
  await null;
  console.log("task: after");
}
task();
console.log("end");
`),
        },
      ],
    },
    md(
      "## Summary",
      "",
      "- The current code always finishes first.",
      "- Then all microtasks (promise callbacks, code after `await`, `queueMicrotask`), then one task (a timer, I/O), then microtasks again.",
      "- An `async` function runs until its first `await`, then the caller carries on.",
      "- In Node, `process.nextTick` runs before promise callbacks; `setImmediate` runs after I/O."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "output",
      code: js(`
setTimeout(() => console.log("T"), 0);
Promise.resolve().then(() => console.log("P"));
console.log("S");
`),
      options: ["S\nP\nT", "S\nT\nP", "T\nP\nS", "P\nS\nT"],
      explanation: "Synchronous code, then microtasks (the promise), then tasks (the timer).",
      hints: ["What always runs first?", "Promises are microtasks; timers are tasks."],
    },
    {
      kind: "output",
      code: js(`
async function f() {
  console.log("in f");
  await null;
  console.log("after await");
}
f();
console.log("outside");
`),
      options: ["in f\noutside\nafter await", "in f\nafter await\noutside", "outside\nin f\nafter await", "outside\nafter await\nin f"],
      explanation: "f runs synchronously up to its await, then the caller continues; the rest of f is a microtask.",
      hints: ["An async function starts running straight away.", "It pauses at await."],
    },
    {
      kind: "choice",
      prompt: "Which of these is a microtask?",
      options: ["A setTimeout callback", "A .then callback", "An incoming HTTP request", "A setInterval callback"],
      answer: 1,
      explanation: "Promise callbacks (and code after await) are microtasks. Timers and I/O are tasks.",
      hints: ["Which one belongs to a promise?", "Timers are tasks."],
    },
    {
      kind: "output",
      code: js(`
queueMicrotask(() => console.log("b"));
console.log("a");
`),
      options: ["a\nb", "b\na", "a", "b"],
      explanation: "The microtask waits for the current code to finish.",
      hints: ["Is queueMicrotask synchronous?", "Current code first."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
setTimeout(() => console.log("1"), 10);
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
`),
      options: ["3\n2\n1", "1\n2\n3", "2\n1\n3", "3\n1\n2"],
      explanation: "The microtask first, then the 0 ms timer, then the 10 ms one.",
    },
    {
      kind: "output",
      code: js(`
Promise.resolve()
  .then(() => console.log("a"))
  .then(() => console.log("b"));
Promise.resolve().then(() => console.log("c"));
`),
      options: ["a\nc\nb", "a\nb\nc", "c\na\nb", "a\nc"],
      explanation: "a and c are queued at once. b is queued only when a's callback finishes, so it comes after c.",
    },
    {
      kind: "output",
      code: js(`
setTimeout(() => {
  console.log("timer");
  Promise.resolve().then(() => console.log("inner promise"));
}, 0);
setTimeout(() => console.log("timer 2"), 0);
`),
      options: ["timer\ninner promise\ntimer 2", "timer\ntimer 2\ninner promise", "inner promise\ntimer\ntimer 2", "timer 2\ntimer\ninner promise"],
      explanation: "After each task, all microtasks run before the next task. So the inner promise comes before timer 2.",
    },
    {
      kind: "output",
      code: js(`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function run(name, ms) {
  await sleep(ms);
  console.log(name);
}
run("A", 20);
run("B", 0);
console.log("C");
`),
      options: ["C\nB\nA", "A\nB\nC", "C\nA\nB", "B\nA\nC"],
      explanation: "Both start at once; C prints synchronously, then B's 0 ms sleep ends, then A's 20 ms one.",
    },
    {
      kind: "choice",
      prompt: "In Node, which runs first after the current code ends?",
      options: ["setTimeout(fn, 0)", "setImmediate(fn)", "process.nextTick(fn)", "Promise.resolve().then(fn)"],
      answer: 2,
      explanation: "process.nextTick's queue runs before the promise microtasks, and both before any timer or setImmediate.",
    },
    {
      kind: "mistake",
      code: js(`
let total = 0;
function add(n) {
  setTimeout(() => {
    total += n;
  }, 5);
}
add(2);
add(3);
console.log(total);
`),
      wrongLine: 9,
      fixed: "setTimeout(() => console.log(total), 10);",
      explanation: "Line 9 reads total before either timer has run, so it prints 0. Read it after the timers (or make add return a promise and await it).",
    },
    {
      kind: "output",
      code: js(`
async function a() {
  console.log(1);
  await null;
  console.log(3);
}
a();
Promise.resolve().then(() => console.log(4));
console.log(2);
`),
      options: ["1\n2\n3\n4", "1\n2\n4\n3", "1\n3\n2\n4", "2\n1\n3\n4"],
      explanation: "1 (a runs until await), 2 (sync), then the microtasks in the order they were queued: a's continuation (3), then 4.",
    },
    {
      kind: "choice",
      prompt: "A program schedules, in this order: a setTimeout(…, 0), a .then on a resolved promise, and a plain console.log. Which runs first, and which last?",
      options: [
        "The console.log first, the timer last",
        "The timer first, the console.log last",
        "The .then first, the timer last",
        "They run in the order they were written",
      ],
      answer: 0,
      explanation: "Synchronous code always finishes first; microtasks (.then) come next; tasks (the timer) after that, wherever they were written.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const SEMVER_TOP = js(`
function parseVersion(v) {
  // Step 1
}
`);

const L3: LessonSource = {
  title: "3. Modules and npm",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "No backend is one file, and none is written from scratch: you split your code into modules and pull in packages from npm. Knowing how both work saves you from the two classic errors, \"Cannot use import statement outside a module\" and a dependency upgrade that breaks production.",
      "",
      "**You will learn:**",
      "- ES modules (`import`/`export`) and the older CommonJS (`require`)",
      "- `package.json`: scripts, dependencies and dev dependencies",
      "- version ranges (`^` and `~`) and the lockfile",
      "- `npm install`, `npm ci`, `npm run` and `npx`"
    ),
    md(
      "## Two module systems",
      "",
      "Node has two, and you'll meet both:",
      "",
      "| | ES modules (ESM) | CommonJS (CJS) |",
      "| --- | --- | --- |",
      "| Export | `export function f() {}` · `export default app` | `module.exports = { f }` |",
      "| Import | `import { f } from \"./f.js\"` | `const { f } = require(\"./f\")` |",
      "| When it's used | `\"type\": \"module\"` in package.json, or a `.mjs` file | the default, or a `.cjs` file |",
      "| Top-level `await` | Yes | No |",
      "| This file's folder | `import.meta.dirname` | `__dirname` |",
      "",
      "Write new code as ES modules: set `\"type\": \"module\"` in `package.json`. In ESM, relative imports need the file extension (`./tutors.js`, even when the source is TypeScript compiled to `.js`). Node's own modules take a `node:` prefix: `import fs from \"node:fs/promises\"`.",
      "",
      "```js",
      "// src/money.js",
      "export function formatRupiah(n) {",
      "  return \"Rp\" + n.toLocaleString(\"id-ID\");",
      "}",
      "",
      "// src/app.js",
      "import { formatRupiah } from \"./money.js\";",
      "import express from \"express\";        // a package: no path",
      "import { readFile } from \"node:fs/promises\"; // a Node module",
      "```",
      "",
      "Most packages work both ways. A package that is ESM-only can't be `require`d from very old Node versions, which is another reason to write ESM."
    ),
    md(
      "## package.json",
      "",
      "`npm init -y` creates it. The parts that matter:",
      "",
      "```json",
      "{",
      "  \"name\": \"tutorbook-api\",",
      "  \"version\": \"1.0.0\",",
      "  \"type\": \"module\",",
      "  \"scripts\": {",
      "    \"dev\": \"node --watch --env-file=.env src/server.js\",",
      "    \"start\": \"node src/server.js\",",
      "    \"test\": \"vitest\"",
      "  },",
      "  \"dependencies\": { \"express\": \"^5.1.0\", \"zod\": \"^4.1.0\" },",
      "  \"devDependencies\": { \"vitest\": \"^3.2.0\", \"supertest\": \"^7.1.0\" },",
      "  \"engines\": { \"node\": \">=22\" }",
      "}",
      "```",
      "",
      "- **dependencies** are needed to run the app in production. **devDependencies** only while developing: tests, type checkers, build tools. `npm install express` adds to the first; `npm install -D vitest` to the second.",
      "- **scripts** are your project's commands: `npm run dev`, `npm test`, `npm start` (the last two need no `run`). Packages' command-line tools in `node_modules/.bin` are on the path inside scripts.",
      "- `npx some-tool` runs a package's command without adding it to your project, like `npx prisma init`."
    ),
    md(
      "## Versions and ranges",
      "",
      "Packages use **semantic versioning**: `MAJOR.MINOR.PATCH`. A patch fixes bugs, a minor adds features, a major may break your code.",
      "",
      "| Range | Means | `^1.4.2` example |",
      "| --- | --- | --- |",
      "| `^1.4.2` | same major: `>=1.4.2 <2.0.0` | 1.9.0 ✓ · 2.0.0 ✗ |",
      "| `~1.4.2` | same minor: `>=1.4.2 <1.5.0` | 1.4.9 ✓ · 1.5.0 ✗ |",
      "| `1.4.2` | exactly that | |",
      "| `^0.3.1` | below 1.0, the minor counts as major: `>=0.3.1 <0.4.0` | |",
      "",
      "A range lets you get fixes, but then two installs a month apart could get different versions. **`package-lock.json`** records the exact version of every package (and every package's packages). Commit it. `npm install` respects it and updates it when you add something; **`npm ci`** installs exactly what it says and fails if it doesn't match `package.json`: use that in CI and deploys."
    ),
    { kind: "example", lead: "Comparing versions is just comparing three numbers in order:", code: js(`
const parse = (v) => v.split(".").map(Number);
const [major, minor, patch] = parse("5.1.12");
console.log(major, minor, patch);
console.log("1.10.0" > "1.9.0");
const newer = (a, b) => {
  const [x, y] = [parse(a), parse(b)];
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
};
console.log(newer("1.10.0", "1.9.0"));
`) },
    md(
      "## A common mistake: mixing the two systems",
      "",
      "```js",
      "// package.json has \"type\": \"module\"",
      "const express = require(\"express\");   // ReferenceError: require is not defined in ES module scope",
      "module.exports = app;                    // and module isn't defined either",
      "```",
      "",
      "In an ES module, use `import express from \"express\"` and `export default app`. (The boxes on this site accept both, so you can't see this error here: you'll meet it on your laptop.)"
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Does this version match?",
      intro: "You'll write the check npm does for a caret range: does `1.9.3` satisfy `^1.4.2`? " + GUIDED_TAIL,
      starterCode: SEMVER_TOP + "\n\nconsole.log(parseVersion(\"1.4.2\"));\n",
      steps: [
        {
          title: "Parse a version",
          instructions: "Make `parseVersion(\"1.4.2\")` return `{ major: 1, minor: 4, patch: 2 }` with numbers, not strings.",
          hints: ["const [major, minor, patch] = v.split(\".\").map(Number);", "return { major, minor, patch };"],
          solution: js(`
function parseVersion(v) {
  const [major, minor, patch] = v.split(".").map(Number);
  return { major, minor, patch };
}

console.log(parseVersion("1.4.2"));
`),
        },
        {
          title: "Compare two versions",
          instructions: "Write `compare(a, b)` returning -1, 0 or 1 when version string `a` is lower, equal or higher. Replace the print with `console.log(compare(\"1.10.0\", \"1.9.0\"), compare(\"2.0.0\", \"2.0.0\"), compare(\"0.9.9\", \"1.0.0\"));`: **1 0 -1**.",
          codeChecks: [{ pattern: "function\\s+compare\\s*\\(", message: "Write function compare(a, b)." }],
          hints: ["Parse both, then check major, minor and patch in that order.", "for (const k of [\"major\", \"minor\", \"patch\"]) if (x[k] !== y[k]) return x[k] > y[k] ? 1 : -1;"],
          solution: js(`
function parseVersion(v) {
  const [major, minor, patch] = v.split(".").map(Number);
  return { major, minor, patch };
}

function compare(a, b) {
  const x = parseVersion(a);
  const y = parseVersion(b);
  for (const k of ["major", "minor", "patch"]) {
    if (x[k] !== y[k]) return x[k] > y[k] ? 1 : -1;
  }
  return 0;
}

console.log(compare("1.10.0", "1.9.0"), compare("2.0.0", "2.0.0"), compare("0.9.9", "1.0.0"));
`),
        },
        {
          title: "The caret range",
          instructions: "Write `satisfiesCaret(version, range)` for a range like `\"^1.4.2\"`: the version must be at least the range's version, with the same major (for majors of 1 or more). Replace the print with `console.log(satisfiesCaret(\"1.9.3\", \"^1.4.2\"), satisfiesCaret(\"2.0.0\", \"^1.4.2\"), satisfiesCaret(\"1.4.1\", \"^1.4.2\"));`: **true false false**.",
          codeChecks: [{ pattern: "function\\s+satisfiesCaret\\s*\\(", message: "Write function satisfiesCaret(version, range)." }],
          hints: ["const base = range.slice(1); drops the ^.", "return compare(version, base) >= 0 && parseVersion(version).major === parseVersion(base).major;"],
          solution: js(`
function parseVersion(v) {
  const [major, minor, patch] = v.split(".").map(Number);
  return { major, minor, patch };
}

function compare(a, b) {
  const x = parseVersion(a);
  const y = parseVersion(b);
  for (const k of ["major", "minor", "patch"]) {
    if (x[k] !== y[k]) return x[k] > y[k] ? 1 : -1;
  }
  return 0;
}

function satisfiesCaret(version, range) {
  const base = range.slice(1);
  return compare(version, base) >= 0 && parseVersion(version).major === parseVersion(base).major;
}

console.log(satisfiesCaret("1.9.3", "^1.4.2"), satisfiesCaret("2.0.0", "^1.4.2"), satisfiesCaret("1.4.1", "^1.4.2"));
`),
        },
      ],
    },
    md(
      "## On your laptop",
      "",
      "Start the project you'll grow through this course:",
      "",
      "```bash",
      "mkdir tutorbook-api && cd tutorbook-api",
      "npm init -y",
      "npm pkg set type=module",
      "npm install express zod",
      "npm install -D vitest supertest",
      "git init && echo \"node_modules\" > .gitignore",
      "```",
      "",
      "Look at `package.json` and `package-lock.json`, then commit both (never `node_modules`)."
    ),
    md(
      "## Summary",
      "",
      "- Write ES modules (`\"type\": \"module\"`, `import`/`export`, file extensions on relative imports, `node:` for Node's modules).",
      "- dependencies run the app; devDependencies build and test it.",
      "- `^` allows minor and patch updates, `~` only patches; the lockfile pins exact versions: commit it and deploy with `npm ci`.",
      "- `npm run <script>` for your commands, `npx` for one-off tools."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "choice",
      prompt: "Your package.json has \"type\": \"module\". How do you load Express in src/app.js?",
      options: ["const express = require(\"express\");", "import express from \"express\";", "include \"express\";", "import express from \"./express\";"],
      answer: 1,
      explanation: "In an ES module you import; a package name has no path.",
      hints: ["\"type\": \"module\" means ES modules.", "require belongs to CommonJS."],
    },
    {
      kind: "choice",
      prompt: "Which versions does the range ^2.3.0 allow?",
      options: ["Only 2.3.0", "2.3.0 up to, but not including, 2.4.0", "2.3.0 up to, but not including, 3.0.0", "Any version from 2.3.0 up"],
      answer: 2,
      explanation: "A caret keeps the major version: >=2.3.0 <3.0.0.",
      hints: ["^ keeps one number fixed.", "Which number signals breaking changes?"],
    },
    {
      kind: "choice",
      prompt: "Where does a test framework such as Vitest belong?",
      options: ["dependencies", "devDependencies", "scripts", "engines"],
      answer: 1,
      explanation: "Production never runs your tests, so it's a dev dependency: npm install -D vitest.",
      hints: ["Does the running server need it?", "Installed with -D."],
    },
    {
      kind: "output",
      code: js(`
const [a, b, c] = "3.12.0".split(".").map(Number);
console.log(a + b + c, "3.12.0" > "3.9.0");
`),
      options: ["15 false", "15 true", "3120 false", "3120 true"],
      explanation: "The numbers add to 15. As strings, \"3.1…\" is less than \"3.9…\" character by character, so the string comparison is false: compare versions as numbers.",
      hints: ["map(Number) makes them numbers.", "Strings compare character by character: \"1\" < \"9\"."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "Which versions does ~1.4.2 allow?",
      options: ["1.4.2 to below 1.5.0", "1.4.2 to below 2.0.0", "Exactly 1.4.2", "1.0.0 to below 2.0.0"],
      answer: 0,
      explanation: "A tilde allows patch updates only: >=1.4.2 <1.5.0.",
    },
    {
      kind: "choice",
      prompt: "Which versions does ^0.3.1 allow?",
      options: [">=0.3.1 <1.0.0", ">=0.3.1 <0.4.0", "exactly 0.3.1", ">=0.3.1 <0.3.2"],
      answer: 1,
      explanation: "Below 1.0, npm treats the minor as the breaking number, so a caret stays within 0.3.x.",
    },
    {
      kind: "multi",
      prompt: "Which should you commit to git?",
      options: ["package.json", "package-lock.json", "node_modules", ".env with your database password"],
      answer: [0, 1],
      explanation: "Commit the manifest and the lockfile. node_modules is rebuilt from them, and secrets never go in git.",
    },
    {
      kind: "choice",
      prompt: "Your CI server should install exactly what the lockfile lists, and fail if it doesn't match package.json. Which command?",
      options: ["npm install", "npm update", "npm ci", "npx install"],
      answer: 2,
      explanation: "npm ci installs exactly from the lockfile and never changes it.",
    },
    {
      kind: "choice",
      prompt: "In an ES module, what replaces CommonJS's __dirname?",
      options: ["process.cwd()", "import.meta.dirname", "module.dirname", "__filename"],
      answer: 1,
      explanation: "import.meta.dirname is the folder of the current file. process.cwd() is where you ran node from, which can differ.",
    },
    {
      kind: "choice",
      prompt: "With \"type\": \"module\", which import of your own file works?",
      options: ["import { slots } from \"./slots\";", "import { slots } from \"./slots.js\";", "import { slots } from \"slots\";", "import slots from \"./slots\" with js;"],
      answer: 1,
      explanation: "In ESM, relative imports need the full file name, extension included. A bare name like \"slots\" means a package.",
    },
    {
      kind: "write",
      prompt: "Write `bumpMinor(version)` that returns the next minor version, with the patch reset: \"1.4.2\" → \"1.5.0\".",
      starter: js(`
function bumpMinor(version) {
  // your code
}
`) + "\n",
      solution: js(`
function bumpMinor(version) {
  const [major, minor] = version.split(".").map(Number);
  return \`\${major}.\${minor + 1}.0\`;
}
`),
      tests: [{ call: 'console.log(bumpMinor("1.4.2"));' }, { call: 'console.log(bumpMinor("0.9.13"));' }, { call: 'console.log(bumpMinor("12.0.0"));', hidden: true }],
      explanation: "Split into numbers, add one to the minor, and put the patch back to 0.",
    },
    {
      kind: "output",
      code: js(`
const versions = ["1.10.0", "1.2.0", "1.9.1"];
const byNumber = [...versions].sort((a, b) => {
  const [x, y] = [a, b].map((v) => v.split(".").map(Number));
  return x[0] - y[0] || x[1] - y[1] || x[2] - y[2];
});
console.log(versions.sort().join(" "), "|", byNumber.join(" "));
`),
      options: ["1.10.0 1.2.0 1.9.1 | 1.2.0 1.9.1 1.10.0", "1.2.0 1.9.1 1.10.0 | 1.2.0 1.9.1 1.10.0", "1.10.0 1.2.0 1.9.1 | 1.10.0 1.9.1 1.2.0", "1.2.0 1.10.0 1.9.1 | 1.2.0 1.9.1 1.10.0"],
      explanation: "The default sort compares strings, so \"1.10.0\" comes first. Comparing the numbers puts 1.10.0 last.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const CONFIG_START = js(`
const { z } = require("zod");

// What process.env might hold (always strings, or missing):
const env = { PORT: "8080", DATABASE_URL: "postgres://localhost:5432/tutorbook" };
`);

const L4: LessonSource = {
  title: "4. Files, Paths and Configuration",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A server reads files (uploads, templates, seed data) and needs settings it mustn't hard-code: the database address, API keys, the port. Get paths wrong and it works on your laptop but not on the server; get configuration wrong and it starts \"fine\" and fails on the first request, or leaks a secret into git.",
      "",
      "**You will learn:**",
      "- reading and writing files with `node:fs/promises`",
      "- building paths with `node:path`, relative to the file, not where you ran Node",
      "- environment variables and `.env` files",
      "- checking your configuration at start-up with Zod"
    ),
    md(
      "## Files",
      "",
      "Use the promise versions in `node:fs/promises` and `await` them:",
      "",
      "```js",
      "import { readFile, writeFile, mkdir, readdir } from \"node:fs/promises\";",
      "",
      "const text = await readFile(\"data/tutors.json\", \"utf8\");  // a string",
      "const tutors = JSON.parse(text);",
      "",
      "await mkdir(\"out\", { recursive: true });                   // no error if it exists",
      "await writeFile(\"out/report.json\", JSON.stringify(tutors, null, 2));",
      "console.log(await readdir(\"data\"));                       // [\"tutors.json\", …]",
      "```",
      "",
      "Without `\"utf8\"`, `readFile` gives a `Buffer` (raw bytes). A missing file throws an error whose `code` is `\"ENOENT\"`; check the code, not the message:",
      "",
      "```js",
      "try {",
      "  return JSON.parse(await readFile(file, \"utf8\"));",
      "} catch (err) {",
      "  if (err.code === \"ENOENT\") return [];   // no file yet: start empty",
      "  throw err;                              // anything else is a real problem",
      "}",
      "```",
      "",
      "For big files (logs, CSV exports), don't read everything into memory: stream it with `createReadStream` and `pipeline` from `node:stream/promises`."
    ),
    md(
      "## Paths",
      "",
      "A relative path like `\"data/tutors.json\"` is relative to **where you ran `node`** (`process.cwd()`), not to the file containing the code. Run the server from another folder and it breaks. Build paths from the file's own folder, with `node:path`, which also uses the right separator on Windows:",
      "",
      "```js",
      "import path from \"node:path\";",
      "",
      "const dataFile = path.join(import.meta.dirname, \"..\", \"data\", \"tutors.json\");",
      "path.join(\"/srv/app\", \"../data\", \"a.json\");   // \"/srv/data/a.json\"",
      "path.basename(\"/srv/data/a.json\");             // \"a.json\"",
      "path.extname(\"photo.final.jpg\");               // \".jpg\"",
      "```",
      "",
      "Never build a path from user input without checking it: `path.join(uploads, req.params.name)` with a name of `../../.env` escapes the folder (a **path traversal** attack). Resolve it and check it still starts with your folder, or better, generate file names yourself."
    ),
    md(
      "## Environment variables",
      "",
      "Settings that differ between your laptop, CI and production come from the **environment**: `process.env.DATABASE_URL`. Every value is a **string**, or `undefined` when it isn't set.",
      "",
      "Locally you keep them in a `.env` file and load it with Node's own flag:",
      "",
      "```bash",
      "# .env  (in .gitignore!)",
      "PORT=3001",
      "DATABASE_URL=postgres://postgres:postgres@localhost:5432/tutorbook",
      "SESSION_SECRET=change-me",
      "```",
      "",
      "```bash",
      "node --env-file=.env src/server.js",
      "```",
      "",
      "Commit a `.env.example` with the names and fake values, so a teammate knows what to set. On the server (Vercel, Railway, a VPS), you set the real values in its dashboard or service file; there is no `.env` there."
    ),
    md(
      "## Check the configuration at start-up",
      "",
      "Read `process.env` in **one** place, check it, convert it, and export a typed object. If something is missing, stop straight away with a clear message, instead of failing later on the first request. Zod (which you'll also use for request validation) does it in a few lines: `z.coerce.number()` turns `\"3001\"` into `3001`, and `.default()` fills a gap."
    ),
    { kind: "example", code: js(`
const { z } = require("zod");

const Config = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DATABASE_URL: z.url(),
});

const env = { PORT: "3001", DATABASE_URL: "postgres://localhost:5432/tutorbook" };
const config = Config.parse(env);
console.log(config);

const bad = Config.safeParse({ PORT: "abc" });
console.log(bad.success, Object.keys(z.flattenError(bad.error).fieldErrors));
`) },
    md(
      "In a real app, that's a file `src/config.js` ending with `export const config = Config.parse(process.env);`. `parse` throws when something is wrong, so the server never starts with bad settings."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A configuration loader",
      intro: "You'll build the config module for the TutorBook API against a pretend `env` object. " + GUIDED_TAIL,
      starterCode: CONFIG_START + "\n",
      steps: [
        {
          title: "The port",
          instructions: "Make a schema `Config` with `PORT`: coerced to a whole number, defaulting to 3000. Parse `env` and print `config.PORT + 1`: **8081**.",
          codeChecks: [{ pattern: "z\\.coerce\\.number\\(\\)", message: "Use z.coerce.number() for PORT." }],
          hints: ["const Config = z.object({ PORT: z.coerce.number().int().default(3000) });", "const config = Config.parse(env);"],
          solution: CONFIG_START + "\n\n" + js(`
const Config = z.object({
  PORT: z.coerce.number().int().default(3000),
});
const config = Config.parse(env);
console.log(config.PORT + 1);
`),
        },
        {
          title: "Required and optional",
          instructions: "Add `DATABASE_URL` (a URL, required) and `LOG_LEVEL` (one of `debug`, `info`, `error`, default `info`). Print the whole config: **{ PORT: 8080, DATABASE_URL: 'postgres://localhost:5432/tutorbook', LOG_LEVEL: 'info' }**.",
          codeChecks: [{ pattern: "z\\.enum\\(", message: "Use z.enum for LOG_LEVEL." }],
          hints: ["DATABASE_URL: z.url(),", "LOG_LEVEL: z.enum([\"debug\", \"info\", \"error\"]).default(\"info\"),"],
          solution: CONFIG_START + "\n\n" + js(`
const Config = z.object({
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
  LOG_LEVEL: z.enum(["debug", "info", "error"]).default("info"),
});
const config = Config.parse(env);
console.log(config);
`),
        },
        {
          title: "Fail clearly",
          instructions: "Write `loadConfig(source)` that uses `safeParse` and, on failure, returns the string `Bad config: ` followed by the names of the fields that failed, joined with `, `. Otherwise it returns the config. Replace the print with `console.log(loadConfig(env).PORT);` and `console.log(loadConfig({ PORT: \"x\" }));`: **8080**, then **Bad config: PORT, DATABASE_URL**.",
          codeChecks: [{ pattern: "safeParse\\(", message: "Use safeParse." }],
          hints: ["const result = Config.safeParse(source); if (!result.success) …", "Object.keys(z.flattenError(result.error).fieldErrors).join(\", \")"],
          solution: CONFIG_START + "\n\n" + js(`
const Config = z.object({
  PORT: z.coerce.number().int().default(3000),
  DATABASE_URL: z.url(),
  LOG_LEVEL: z.enum(["debug", "info", "error"]).default("info"),
});

function loadConfig(source) {
  const result = Config.safeParse(source);
  if (!result.success) {
    return "Bad config: " + Object.keys(z.flattenError(result.error).fieldErrors).join(", ");
  }
  return result.data;
}

console.log(loadConfig(env).PORT);
console.log(loadConfig({ PORT: "x" }));
`),
        },
      ],
    },
    md(
      "## Summary",
      "",
      "- `node:fs/promises` with `await`; pass `\"utf8\"` for text; check `err.code === \"ENOENT\"` for a missing file.",
      "- Build paths with `path.join(import.meta.dirname, …)`, never from unchecked user input.",
      "- Settings come from environment variables (strings!); keep them in `.env` locally (git-ignored), with a committed `.env.example`.",
      "- Parse and check them once, at start-up, with Zod; crash early on bad config."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "choice",
      prompt: "process.env.PORT is set to 8080. What is typeof process.env.PORT?",
      options: ["\"number\"", "\"string\"", "\"undefined\"", "\"object\""],
      answer: 1,
      explanation: "Environment variables are always strings (or undefined). Convert them yourself, for example with z.coerce.number().",
      hints: ["The operating system stores them as text.", "That's why the lesson coerces PORT."],
    },
    {
      kind: "output",
      code: js(`
const { z } = require("zod");
const Port = z.coerce.number().default(3000);
console.log(Port.parse("8080"), Port.parse(undefined));
`),
      options: ["8080 3000", "\"8080\" 3000", "8080 undefined", ERROR],
      explanation: "coerce turns the string into a number; a missing value gets the default.",
      hints: ["What does coerce do with \"8080\"?", "default fills undefined."],
    },
    {
      kind: "choice",
      prompt: "You run `node src/server.js` from the project folder, and later `node server.js` from inside src. The code reads \"data/tutors.json\". What happens the second time?",
      options: [
        "It still works: paths are relative to the code's file",
        "It fails: relative paths are relative to the folder you ran node from",
        "Node searches every folder for the file",
        "It works only on Windows",
      ],
      answer: 1,
      explanation: "Relative paths use process.cwd(). Build paths from import.meta.dirname instead.",
      hints: ["Relative to what?", "process.cwd() changed."],
    },
    {
      kind: "choice",
      prompt: "Where do your real database password and API keys go?",
      options: ["In the source code, as constants", "In .env locally (git-ignored) and the host's settings in production", "In package.json", "In .env.example"],
      answer: 1,
      explanation: "Secrets stay out of git: .env locally, the host's environment settings in production. .env.example holds names and fake values.",
      hints: ["Which files are committed?", "Secrets never go in git."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "What does `await readFile(\"a.txt\")` (no second argument) give you?",
      options: ["A string", "A Buffer of raw bytes", "An array of lines", "A stream"],
      answer: 1,
      explanation: "Without an encoding you get a Buffer. Pass \"utf8\" to get a string.",
    },
    {
      kind: "choice",
      prompt: "readFile throws because the file doesn't exist. Which check is reliable?",
      options: ["err.message.includes(\"no such file\")", "err.code === \"ENOENT\"", "err instanceof FileError", "err.status === 404"],
      answer: 1,
      explanation: "The code is stable; messages can change between versions and systems.",
    },
    {
      kind: "choice",
      prompt: "What is path.join(\"/srv/app\", \"..\", \"data\", \"a.json\")?",
      options: ["\"/srv/app/../data/a.json\"", "\"/srv/data/a.json\"", "\"/data/a.json\"", "\"srv/data/a.json\""],
      answer: 1,
      explanation: "path.join joins the parts and resolves .. as it goes: up from app to srv, then into data.",
    },
    {
      kind: "choice",
      prompt: "A download route does readFile(path.join(uploads, req.query.name)). What's the danger?",
      options: [
        "None: path.join is safe",
        "A name like ../../.env reads files outside the uploads folder",
        "It's slow for big files",
        "Query strings can't hold file names",
      ],
      answer: 1,
      explanation: "That's path traversal. Check the resolved path stays inside uploads, or use file names you generated.",
    },
    {
      kind: "output",
      code: js(`
const { z } = require("zod");
const Config = z.object({ DEBUG: z.enum(["on", "off"]).default("off") });
console.log(Config.parse({}).DEBUG, Config.safeParse({ DEBUG: "yes" }).success);
`),
      options: ["off false", "off true", "undefined false", ERROR],
      explanation: "The missing value gets the default; \"yes\" isn't one of the allowed values, so safeParse fails.",
    },
    {
      kind: "output",
      code: js(`
const { z } = require("zod");
const Config = z.object({ PORT: z.coerce.number().int(), DATABASE_URL: z.url() });
const r = Config.safeParse({ PORT: "3000" });
console.log(r.success, Object.keys(z.flattenError(r.error).fieldErrors));
`),
      options: ["false [ 'DATABASE_URL' ]", "false [ 'PORT', 'DATABASE_URL' ]", "true []", ERROR],
      explanation: "PORT coerces fine; DATABASE_URL is missing, so it's the only field with an error.",
    },
    {
      kind: "write",
      prompt: "Write `requireEnv(env, name)` that returns `env[name]`, but throws an Error with the message `Missing NAME` (the variable's name) when it's undefined or an empty string.",
      starter: js(`
function requireEnv(env, name) {
  // your code
}
`) + "\n",
      solution: js(`
function requireEnv(env, name) {
  const value = env[name];
  if (value === undefined || value === "") throw new Error(\`Missing \${name}\`);
  return value;
}
`),
      tests: [
        { call: 'console.log(requireEnv({ PORT: "1" }, "PORT"));' },
        { call: 'try { requireEnv({}, "API_KEY"); } catch (e) { console.log(e.message); }' },
        { call: 'try { requireEnv({ SECRET: "" }, "SECRET"); } catch (e) { console.log(e.message); }', hidden: true },
      ],
      explanation: "Treat a missing and an empty value the same: both mean the setting wasn't given.",
    },
    {
      kind: "choice",
      prompt: "Why parse the configuration once at start-up rather than reading process.env wherever it's needed?",
      options: [
        "process.env is slow to read",
        "A wrong or missing setting stops the server straight away with a clear message, and the rest of the code gets typed, converted values",
        "Node forbids reading process.env after start-up",
        "It makes the .env file optional in production",
      ],
      answer: 1,
      explanation: "Fail fast in one place, and give the rest of the code numbers and checked values instead of raw strings.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const EMITTER_START = js(`
class Emitter {
  constructor() {
    this.listeners = {};
  }
  // Steps 1–3
}

const bookings = new Emitter();
`);

const L5: LessonSource = {
  title: "5. Callbacks, Promises and Events",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Node's APIs grew up in three styles: error-first callbacks, promises, and events. Modern code uses `async`/`await`, but you'll meet the other two in libraries and older code, and events are how Node streams and servers report what's happening.",
      "",
      "**You will learn:**",
      "- error-first callbacks, and turning them into promises",
      "- running work in parallel with `Promise.all`, and when to use `allSettled`",
      "- timeouts with `Promise.race`",
      "- events: `on`, `emit`, and how `EventEmitter` works"
    ),
    md(
      "## Error-first callbacks",
      "",
      "Older Node functions take a callback as their last argument. Node calls it with an error first (or `null`), then the result:",
      "",
      "```js",
      "import fs from \"node:fs\";",
      "fs.readFile(\"tutors.json\", \"utf8\", (err, text) => {",
      "  if (err) return console.error(\"failed:\", err.code);",
      "  console.log(text.length);",
      "});",
      "```",
      "",
      "Nest a few of these and you get the \"pyramid of doom\". Node's `util.promisify` turns such a function into one that returns a promise; you can write the same yourself:"
    ),
    { kind: "example", code: js(`
// A pretend error-first API, like the old fs functions.
function findTutor(id, callback) {
  setTimeout(() => {
    if (id === "rina") callback(null, { id, name: "Rina" });
    else callback(new Error("no tutor " + id));
  }, 5);
}

const promisify = (fn) => (...args) =>
  new Promise((resolve, reject) => {
    fn(...args, (err, value) => (err ? reject(err) : resolve(value)));
  });

const findTutorAsync = promisify(findTutor);
async function main() {
  console.log(await findTutorAsync("rina"));
  try {
    await findTutorAsync("budi");
  } catch (err) {
    console.log("caught:", err.message);
  }
}
main();
`) },
    md(
      "## Parallel, not one by one",
      "",
      "`await` in a loop waits for each item before starting the next. When the jobs don't depend on each other, start them all and wait for all of them with `Promise.all`: the total time is the slowest job, not the sum. `Promise.all` rejects as soon as any one fails; `Promise.allSettled` waits for all and tells you each result."
    ),
    { kind: "example", code: js(`
const sleep = (ms, value) => new Promise((r) => setTimeout(() => r(value), ms));

async function main() {
  let t = Date.now();
  const a = await sleep(30, "a");
  const b = await sleep(30, "b");
  console.log(a, b, "one by one:", Date.now() - t >= 50);

  t = Date.now();
  const [c, d] = await Promise.all([sleep(30, "c"), sleep(30, "d")]);
  console.log(c, d, "in parallel:", Date.now() - t < 50);

  const results = await Promise.allSettled([sleep(5, "ok"), Promise.reject(new Error("down"))]);
  console.log(results.map((r) => r.status));
}
main();
`) },
    md(
      "## Timeouts",
      "",
      "A call to another service can hang. `Promise.race` settles with whichever promise settles first, so racing a request against a timer gives you a timeout. (`fetch` has this built in: `fetch(url, { signal: AbortSignal.timeout(2000) })`, which also cancels the request.)"
    ),
    { kind: "example", code: js(`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
function withTimeout(promise, ms) {
  const timeout = sleep(ms).then(() => {
    throw new Error("timed out after " + ms + " ms");
  });
  return Promise.race([promise, timeout]);
}

async function main() {
  console.log(await withTimeout(sleep(5).then(() => "fast"), 50));
  try {
    await withTimeout(sleep(80), 20);
  } catch (err) {
    console.log(err.message);
  }
}
main();
`) },
    md(
      "## Unhandled rejections",
      "",
      "A promise that rejects with nobody awaiting or catching it is an **unhandled rejection**. Since Node 15 it crashes the process. In a server that's the whole API going down because one call wasn't awaited. Always `await` (inside `try`/`catch` where you can handle it), or add `.catch`."
    ),
    md(
      "## Events",
      "",
      "Some things happen many times: a server gets requests, a stream gets chunks, a booking gets made. Node models them as **events**: an object (an `EventEmitter`, from `node:events`) lets you subscribe with `on(name, listener)` and calls every listener when it `emit`s that name.",
      "",
      "```js",
      "import { EventEmitter } from \"node:events\";",
      "const bookings = new EventEmitter();",
      "bookings.on(\"created\", (b) => sendEmail(b));",
      "bookings.emit(\"created\", { tutor: \"rina\", time: \"Mon 10:00\" });",
      "```",
      "",
      "`emit` calls the listeners **synchronously**, in the order they were added. It's a simple idea; building one yourself is the best way to see it."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Your own EventEmitter",
      intro: "You'll write the core of Node's EventEmitter. " + GUIDED_TAIL,
      starterCode: EMITTER_START + "\n",
      steps: [
        {
          title: "on and emit",
          instructions: "Add `on(name, listener)`, which stores the listener in an array under `this.listeners[name]`, and `emit(name, ...args)`, which calls each listener for that name with the args. Then subscribe two listeners to `created` and emit it once, so it prints **email to ana@example.test** and **slot Mon 10:00 taken**.",
          codeChecks: [{ pattern: "emit\\s*\\(\\s*name", message: "Write emit(name, ...args) in the class." }],
          hints: ["(this.listeners[name] ??= []).push(listener);", "for (const fn of this.listeners[name] ?? []) fn(...args);"],
          solution: js(`
class Emitter {
  constructor() {
    this.listeners = {};
  }
  on(name, listener) {
    (this.listeners[name] ??= []).push(listener);
    return this;
  }
  emit(name, ...args) {
    for (const fn of this.listeners[name] ?? []) fn(...args);
  }
}

const bookings = new Emitter();
bookings.on("created", (b) => console.log("email to " + b.email));
bookings.on("created", (b) => console.log("slot " + b.time + " taken"));
bookings.emit("created", { email: "ana@example.test", time: "Mon 10:00" });
`),
        },
        {
          title: "Return whether anyone listened",
          instructions: "Make `emit` return `true` when the name had at least one listener and `false` otherwise, like Node's. Add `console.log(bookings.emit(\"cancelled\"));` at the end: it prints **false**.",
          hints: ["const list = this.listeners[name] ?? [];", "return list.length > 0;"],
          solution: js(`
class Emitter {
  constructor() {
    this.listeners = {};
  }
  on(name, listener) {
    (this.listeners[name] ??= []).push(listener);
    return this;
  }
  emit(name, ...args) {
    const list = this.listeners[name] ?? [];
    for (const fn of list) fn(...args);
    return list.length > 0;
  }
}

const bookings = new Emitter();
bookings.on("created", (b) => console.log("email to " + b.email));
bookings.on("created", (b) => console.log("slot " + b.time + " taken"));
bookings.emit("created", { email: "ana@example.test", time: "Mon 10:00" });
console.log(bookings.emit("cancelled"));
`),
        },
        {
          title: "once",
          instructions: "Add `once(name, listener)`: the listener runs on the first emit only. Store a wrapper that removes itself from the array, then calls the listener. At the end, add a `once` listener on `reminder` that prints `remind` plus its argument, then emit `reminder` twice with `1` and `2`: only **remind 1** prints.",
          codeChecks: [{ pattern: "once\\s*\\(\\s*name", message: "Write once(name, listener) in the class." }],
          hints: [
            "const wrapper = (...args) => { this.listeners[name] = this.listeners[name].filter((f) => f !== wrapper); listener(...args); };",
            "return this.on(name, wrapper); and copy the array in emit ([...list]) so removing during the loop is safe.",
          ],
          solution: js(`
class Emitter {
  constructor() {
    this.listeners = {};
  }
  on(name, listener) {
    (this.listeners[name] ??= []).push(listener);
    return this;
  }
  once(name, listener) {
    const wrapper = (...args) => {
      this.listeners[name] = this.listeners[name].filter((f) => f !== wrapper);
      listener(...args);
    };
    return this.on(name, wrapper);
  }
  emit(name, ...args) {
    const list = [...(this.listeners[name] ?? [])];
    for (const fn of list) fn(...args);
    return list.length > 0;
  }
}

const bookings = new Emitter();
bookings.on("created", (b) => console.log("email to " + b.email));
bookings.on("created", (b) => console.log("slot " + b.time + " taken"));
bookings.emit("created", { email: "ana@example.test", time: "Mon 10:00" });
console.log(bookings.emit("cancelled"));
bookings.once("reminder", (n) => console.log("remind " + n));
bookings.emit("reminder", 1);
bookings.emit("reminder", 2);
`),
        },
      ],
    },
    md(
      "## Summary",
      "",
      "- Error-first callbacks: `(err, value)`. Wrap them in promises (`util.promisify`) and use `await`.",
      "- Independent work: `Promise.all` (fails fast) or `Promise.allSettled` (every result).",
      "- Time limits: `Promise.race` against a timer, or `AbortSignal.timeout` with `fetch`.",
      "- Never leave a rejection unhandled: it crashes Node.",
      "- Events: `on` subscribes, `emit` calls every listener synchronously, in order."
    ),
  ],
};

const P5: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "choice",
      prompt: "An error-first callback is called with (err, value). What does err hold when everything worked?",
      options: ["undefined always", "null (or undefined)", "the value", "true"],
      answer: 1,
      explanation: "No error means err is null (sometimes undefined); you check if (err) first.",
      hints: ["The first argument is the error.", "What do you pass when there is no error?"],
    },
    {
      kind: "output",
      code: js(`
const sleep = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
Promise.all([sleep(20, "slow"), sleep(5, "fast")]).then((values) => console.log(values));
`),
      options: ["[ 'slow', 'fast' ]", "[ 'fast', 'slow' ]", "slow fast", "[ 'fast' ]"],
      explanation: "Promise.all keeps the input order, whichever finishes first.",
      hints: ["Does the order follow the input or the finishing time?", "The input order."],
    },
    {
      kind: "output",
      code: js(`
const sleep = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
Promise.race([sleep(20, "slow"), sleep(5, "fast")]).then((v) => console.log(v));
`),
      options: ["fast", "slow", "[ 'fast', 'slow' ]", "fast\nslow"],
      explanation: "race settles with the first promise to settle.",
      hints: ["Which finishes first?", "race gives one value."],
    },
    {
      kind: "output",
      code: js(`
const listeners = [];
const on = (fn) => listeners.push(fn);
const emit = (v) => listeners.forEach((fn) => fn(v));
on((v) => console.log("a", v));
on((v) => console.log("b", v));
emit(1);
console.log("after emit");
`),
      options: ["a 1\nb 1\nafter emit", "after emit\na 1\nb 1", "b 1\na 1\nafter emit", "a 1\nafter emit\nb 1"],
      explanation: "emit calls the listeners synchronously, in the order they were added, before the next line runs.",
      hints: ["Is there any await or timer here?", "Listeners run in the order they were added."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const sleep = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
Promise.all([sleep(5, "a"), Promise.reject(new Error("b failed")), sleep(10, "c")])
  .then((v) => console.log("all:", v))
  .catch((e) => console.log("error:", e.message));
`),
      options: ["error: b failed", "all: [ 'a', 'c' ]", "all: [ 'a', undefined, 'c' ]", "error: b failed\nall: [ 'a', 'c' ]"],
      explanation: "Promise.all rejects as soon as one promise rejects.",
    },
    {
      kind: "output",
      code: js(`
Promise.allSettled([Promise.resolve(1), Promise.reject(new Error("x"))]).then((rs) =>
  console.log(rs.map((r) => (r.status === "fulfilled" ? r.value : r.reason.message)))
);
`),
      options: ["[ 1, 'x' ]", "[ 1 ]", "[ 'fulfilled', 'rejected' ]", ERROR],
      explanation: "allSettled waits for both; the first is fulfilled with 1, the second rejected with the error x.",
    },
    {
      kind: "choice",
      prompt: "You fetch 10 tutors' calendars from another service, one call each, and none depends on another. Each takes about 100 ms. What's the best way, and about how long does it take?",
      options: [
        "await each in a for loop: about 100 ms",
        "await each in a for loop: about 1 second",
        "Promise.all over the 10 calls: about 100 ms",
        "Promise.race over the 10 calls: about 1 second",
      ],
      answer: 2,
      explanation: "Started together, they wait together: the total is about the slowest one.",
    },
    {
      kind: "choice",
      prompt: "What happens in Node 22 when a promise rejects and nothing awaits or catches it?",
      options: ["Nothing: it's ignored", "A warning, and the program carries on", "The process crashes with the error", "Node retries it"],
      answer: 2,
      explanation: "Since Node 15, an unhandled rejection crashes the process. Await it or add .catch.",
    },
    {
      kind: "mistake",
      code: js(`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function saveAll(items) {
  for (const item of items) {
    sleep(5).then(() => console.log("saved", item));
  }
  console.log("all saved");
}
saveAll(["a", "b"]);
`),
      wrongLine: 4,
      fixed: "    await sleep(5).then(() => console.log(\"saved\", item));",
      explanation: "Without await, the loop doesn't wait, so \"all saved\" prints before anything is saved.",
    },
    {
      kind: "write",
      prompt: "Write `promisify(fn)` that turns an error-first callback function into one that returns a promise: it resolves with the value, or rejects with the error.",
      starter: js(`
function promisify(fn) {
  // your code
}

// Used by the tests: an error-first function
function half(n, callback) {
  setTimeout(() => (n % 2 ? callback(new Error(n + " is odd")) : callback(null, n / 2)), 1);
}
`) + "\n",
      solution: js(`
function promisify(fn) {
  return (...args) =>
    new Promise((resolve, reject) => {
      fn(...args, (err, value) => (err ? reject(err) : resolve(value)));
    });
}

// Used by the tests: an error-first function
function half(n, callback) {
  setTimeout(() => (n % 2 ? callback(new Error(n + " is odd")) : callback(null, n / 2)), 1);
}
`),
      tests: [
        { call: "promisify(half)(10).then((v) => console.log(v));" },
        { call: "promisify(half)(7).catch((e) => console.log(e.message));" },
        { call: "promisify(half)(0).then((v) => console.log(v));", hidden: true },
      ],
      explanation: "Return a function that passes its args plus a callback, and settles the promise from that callback.",
    },
    {
      kind: "output",
      code: js(`
const listeners = {};
const on = (name, fn) => (listeners[name] ??= []).push(fn);
const emit = (name, v) => (listeners[name] ?? []).forEach((fn) => fn(v));
on("paid", (v) => console.log("receipt", v));
emit("created", 1);
emit("paid", 2);
on("paid", (v) => console.log("thanks", v));
emit("paid", 3);
`),
      options: ["receipt 2\nreceipt 3\nthanks 3", "receipt 1\nreceipt 2\nreceipt 3\nthanks 3", "receipt 2\nthanks 2\nreceipt 3\nthanks 3", "receipt 3\nthanks 3"],
      explanation: "created has no listeners. The first paid emit reaches only the receipt listener; the second reaches both.",
    },
    {
      kind: "choice",
      prompt: "Which tells fetch to give up after 2 seconds?",
      options: [
        "fetch(url, { timeout: 2000 })",
        "fetch(url, { signal: AbortSignal.timeout(2000) })",
        "setTimeout(fetch, 2000, url)",
        "await fetch(url); await sleep(2000);",
      ],
      answer: 1,
      explanation: "An AbortSignal that aborts after 2 seconds cancels the request and rejects the promise.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "choice",
    prompt: "What does libuv do in Node?",
    options: ["Compiles JavaScript to machine code", "Talks to the operating system: files, sockets, timers", "Installs packages", "Checks TypeScript types"],
    answer: 1,
    explanation: "libuv handles I/O and timers; V8 runs the JavaScript.",
  },
  {
    kind: "multi",
    prompt: "Which of these exist in both browsers and Node?",
    options: ["fetch", "setTimeout", "document", "URL"],
    answer: [0, 1, 3],
    explanation: "fetch, timers and URL are shared web APIs. document is the browser page.",
  },
  {
    kind: "output",
    code: js(`
console.log("a");
setTimeout(() => console.log("b"), 0);
console.log("c");
`),
    options: ["a\nc\nb", "a\nb\nc", "b\na\nc", "a\nc"],
    explanation: "The timer runs after the synchronous code.",
  },
  {
    kind: "output",
    code: js(`
Promise.resolve().then(() => console.log("then"));
setTimeout(() => console.log("timeout"), 0);
console.log("sync");
`),
    options: ["sync\nthen\ntimeout", "sync\ntimeout\nthen", "then\nsync\ntimeout", "timeout\nthen\nsync"],
    explanation: "Sync, then microtasks, then the timer.",
  },
  {
    kind: "choice",
    prompt: "A Node server has one handler that runs a 3-second loop. What happens to other requests during those 3 seconds?",
    options: ["They're handled by other threads", "They wait until the loop ends", "They're rejected with 503", "Node starts a second event loop"],
    answer: 1,
    explanation: "One JavaScript thread: while it computes, nothing else runs.",
  },
  {
    kind: "output",
    code: js(`
async function go() {
  console.log("x");
  await null;
  console.log("z");
}
go();
console.log("y");
`),
    options: ["x\ny\nz", "x\nz\ny", "y\nx\nz", "x\ny"],
    explanation: "go runs to its await (x), the caller prints y, then go resumes (z).",
  },
  {
    kind: "choice",
    prompt: "Which is the ES module way to export a function so another file can import { formatDate } from \"./dates.js\"?",
    options: ["module.exports.formatDate = formatDate;", "export function formatDate(d) { … }", "exports default formatDate;", "require.export(formatDate);"],
    answer: 1,
    explanation: "A named export: export function … (or export { formatDate }).",
  },
  {
    kind: "choice",
    prompt: "Which version does ^4.17.1 NOT allow?",
    options: ["4.17.2", "4.18.0", "4.21.3", "5.0.0"],
    answer: 3,
    explanation: "A caret keeps the major at 4.",
  },
  {
    kind: "choice",
    prompt: "What is package-lock.json for?",
    options: [
      "It lists your scripts",
      "It records the exact version of every installed package, so every install is the same",
      "It locks the package so nobody can publish it",
      "It stores npm passwords",
    ],
    answer: 1,
    explanation: "It pins the whole dependency tree. Commit it.",
  },
  {
    kind: "choice",
    prompt: "Your package.json has \"scripts\": { \"dev\": \"node --watch src/server.js\" }. How do you run it?",
    options: ["npm dev", "npm run dev", "node dev", "npx dev"],
    answer: 1,
    explanation: "Custom scripts run with npm run <name>; only start and test have shortcuts.",
  },
  {
    kind: "output",
    code: js(`
const { z } = require("zod");
console.log(z.coerce.number().parse("42") + 1);
`),
    options: ["43", "421", "\"421\"", ERROR],
    explanation: "coerce turns \"42\" into the number 42.",
  },
  {
    kind: "choice",
    prompt: "What's in .env.example?",
    options: ["The real production secrets", "The names of the settings, with fake or empty values", "The output of npm install", "Nothing: it's created by Node"],
    answer: 1,
    explanation: "It tells teammates which settings exist, without real secrets. It's committed; .env isn't.",
  },
  {
    kind: "choice",
    prompt: "How do you load a .env file with Node itself (no package)?",
    options: ["node --env-file=.env server.js", "node --dotenv server.js", "import \".env\";", "process.env.load(\".env\")"],
    answer: 0,
    explanation: "Node 20.6+ reads it with --env-file.",
  },
  {
    kind: "mistake",
    code: js(`
const { z } = require("zod");
const Config = z.object({
  PORT: z.number().int().default(3000),
});
console.log(Config.parse({ PORT: "8080" }).PORT);
`),
    wrongLine: 3,
    fixed: "  PORT: z.coerce.number().int().default(3000),",
    explanation: "Environment values are strings; z.number() rejects \"8080\". z.coerce.number() converts it first.",
  },
  {
    kind: "output",
    code: js(`
const sleep = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
async function main() {
  const [a, b] = await Promise.all([sleep(15, 1), sleep(5, 2)]);
  console.log(a, b);
}
main();
`),
    options: ["1 2", "2 1", "[ 1, 2 ]", "3"],
    explanation: "Promise.all keeps the input order.",
  },
  {
    kind: "choice",
    prompt: "Which method waits for every promise and tells you, for each, whether it fulfilled or rejected?",
    options: ["Promise.all", "Promise.race", "Promise.allSettled", "Promise.any"],
    answer: 2,
    explanation: "allSettled never rejects; it gives a status for each.",
  },
  {
    kind: "output",
    code: js(`
function get(id, cb) {
  setTimeout(() => (id > 0 ? cb(null, id * 10) : cb(new Error("bad id"))), 1);
}
get(-1, (err, value) => console.log(err ? err.message : value));
get(3, (err, value) => console.log(err ? err.message : value));
`),
    options: ["bad id\n30", "30\nbad id", "undefined\n30", "bad id\nundefined"],
    explanation: "Both timers are 1 ms; they fire in the order they were set. The first gets an error, the second a value.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps so `main` waits for both jobs at the same time.",
    code: js(`
async function main() {
  const [tutors, slots] = [___] [___].[___]([loadTutors(), loadSlots()]);
  console.log(tutors.length, slots.length);
}
`),
    answers: [["await"], ["Promise"], ["all"]],
    explanation: "await Promise.all([...]) starts both and waits for both.",
  },
  {
    kind: "choice",
    prompt: "In Node, `emit` on an EventEmitter calls its listeners…",
    options: ["…on the next tick, in random order", "…synchronously, in the order they were added", "…in parallel threads", "…only after a setTimeout"],
    answer: 1,
    explanation: "Listeners run straight away, one after another, in registration order.",
  },
  {
    kind: "output",
    code: js(`
const handlers = [];
handlers.push(() => console.log("log"));
handlers.push(() => console.log("email"));
console.log(handlers.length);
handlers.forEach((h) => h());
`),
    options: ["2\nlog\nemail", "log\nemail\n2", "2\nemail\nlog", "2"],
    explanation: "Length first, then each handler in order.",
  },
  {
    kind: "choice",
    prompt: "Which way of building a file path works wherever you run node from?",
    options: [
      "\"./data/tutors.json\"",
      "path.join(import.meta.dirname, \"data\", \"tutors.json\")",
      "process.cwd() + \"/data/tutors.json\"",
      "\"data\\\\tutors.json\"",
    ],
    answer: 1,
    explanation: "import.meta.dirname is the code's own folder, so the path doesn't depend on where you start Node.",
  },
  {
    kind: "write",
    prompt: "Write `newest(versions)` that returns the highest version string from an array like [\"1.2.0\", \"1.10.0\", \"1.9.4\"], comparing major, minor and patch as numbers.",
    starter: js(`
function newest(versions) {
  // your code
}
`) + "\n",
    solution: js(`
function newest(versions) {
  const parts = (v) => v.split(".").map(Number);
  return versions.reduce((best, v) => {
    const [a, b] = [parts(v), parts(best)];
    for (let i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i] ? v : best;
    return best;
  });
}
`),
    tests: [
      { call: 'console.log(newest(["1.2.0", "1.10.0", "1.9.4"]));' },
      { call: 'console.log(newest(["0.0.9", "0.1.0"]));' },
      { call: 'console.log(newest(["3.0.0", "2.99.99", "3.0.1", "3.0.0"]));', hidden: true },
    ],
    explanation: "Keep the best so far, comparing the three numbers in order.",
  },
  {
    kind: "output",
    code: js(`
setTimeout(() => console.log("t1"), 0);
queueMicrotask(() => {
  console.log("m1");
  queueMicrotask(() => console.log("m2"));
});
`),
    options: ["m1\nm2\nt1", "m1\nt1\nm2", "t1\nm1\nm2", "m2\nm1\nt1"],
    explanation: "Microtasks added while draining the queue run in the same drain, before any timer.",
  },
  {
    kind: "choice",
    prompt: "Which command adds Vitest only for development?",
    options: ["npm install vitest", "npm install -D vitest", "npx vitest --save", "npm ci vitest"],
    answer: 1,
    explanation: "-D (--save-dev) puts it in devDependencies.",
  },
  {
    kind: "choice",
    prompt: "Which should NOT run inside a request handler of a busy server?",
    options: ["await db.booking.create(…)", "fs.readFileSync on a large file", "await fetch(paymentApi)", "return res.json(result)"],
    answer: 1,
    explanation: "The Sync call blocks the whole server until the file is read.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "output",
    code: js(`
console.log(1);
setTimeout(() => console.log(2), 0);
Promise.resolve()
  .then(() => console.log(3))
  .then(() => setTimeout(() => console.log(4), 0));
console.log(5);
`),
    options: ["1\n5\n3\n2\n4", "1\n5\n3\n4\n2", "1\n3\n5\n2\n4", "1\n5\n2\n3\n4"],
    explanation: "1 and 5 sync; 3 is a microtask; timer 2 was queued first, timer 4 later.",
  },
  {
    kind: "output",
    code: js(`
async function a() {
  console.log("a1");
  await b();
  console.log("a2");
}
async function b() {
  console.log("b");
}
a();
console.log("main");
`),
    options: ["a1\nb\nmain\na2", "a1\nmain\nb\na2", "a1\nb\na2\nmain", "main\na1\nb\na2"],
    explanation: "a runs, calls b synchronously (b prints), then pauses at the await; main prints; a resumes.",
  },
  {
    kind: "typed",
    code: js(`
const out = [];
setTimeout(() => out.push("T"), 0);
Promise.resolve().then(() => out.push("P"));
out.push("S");
setTimeout(() => console.log(out.join("")), 10);
`),
    explanation: "S now, P as a microtask, T as the first timer, then the 10 ms timer prints them all.",
  },
  {
    kind: "output",
    code: js(`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function main() {
  const start = Date.now();
  await Promise.all([sleep(40), sleep(40), sleep(40)]);
  const ms = Date.now() - start;
  console.log(ms < 100 ? "about 40 ms" : "about 120 ms");
}
main();
`),
    options: ["about 40 ms", "about 120 ms", ERROR],
    explanation: "The three sleeps run at the same time.",
  },
  {
    kind: "choice",
    prompt: "A route handler awaits five independent API calls one after another, each about 200 ms. You switch to Promise.all. What changes?",
    options: [
      "Nothing: JavaScript has one thread, so they still run one by one",
      "The handler takes about 200 ms instead of about 1 second",
      "It's faster but blocks other requests while waiting",
      "It becomes slower because of the extra promises",
    ],
    answer: 1,
    explanation: "Waiting doesn't use the thread, so the waits overlap.",
  },
  {
    kind: "multi",
    prompt: "Your package.json has \"express\": \"^5.1.0\". Which versions can npm install (without the lockfile)?",
    options: ["5.1.0", "5.2.3", "5.0.9", "6.0.0"],
    answer: [0, 1],
    explanation: ">=5.1.0 <6.0.0. 5.0.9 is lower than 5.1.0; 6.0.0 is a new major.",
  },
  {
    kind: "choice",
    prompt: "A teammate's install works, but on the server the app breaks: it got a newer minor version of a library. What prevents this?",
    options: [
      "Deleting package-lock.json before deploying",
      "Committing package-lock.json and deploying with npm ci",
      "Using ~ instead of ^ everywhere",
      "Running npm update on the server",
    ],
    answer: 1,
    explanation: "The lockfile pins exact versions and npm ci installs exactly those.",
  },
  {
    kind: "mistake",
    code: js(`
const { z } = require("zod");
const Config = z.object({
  PORT: z.coerce.number().default(3000),
  MODE: z.enum(["dev", "prod"]),
});
const config = Config.safeParse({ PORT: "80" });
console.log(config.PORT);
`),
    wrongLine: 7,
    fixed: "console.log(config.success);",
    explanation: "safeParse returns { success, data } or { success, error }, not the config itself, so config.PORT is undefined. Here MODE is missing, so success is false.",
  },
  {
    kind: "output",
    code: js(`
const { z } = require("zod");
const Config = z.object({
  PORT: z.coerce.number().int().min(1),
  DEBUG: z.enum(["true", "false"]).default("false").transform((v) => v === "true"),
});
console.log(Config.parse({ PORT: "8000" }));
`),
    options: ["{ PORT: 8000, DEBUG: false }", "{ PORT: '8000', DEBUG: 'false' }", "{ PORT: 8000, DEBUG: 'false' }", ERROR],
    explanation: "PORT is coerced to a number; DEBUG defaults to \"false\" and the transform turns it into the boolean false.",
  },
  {
    kind: "write",
    prompt: "Write `parseFlags(argv)` for a command line like [\"--port\", \"8080\", \"--verbose\"]: return an object where `--name value` sets name to the value, and a `--name` followed by another flag (or nothing) sets it to true.",
    starter: js(`
function parseFlags(argv) {
  // your code
}
`) + "\n",
    solution: js(`
function parseFlags(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const name = argv[i].slice(2);
    const next = argv[i + 1];
    if (next !== undefined && !next.startsWith("--")) {
      flags[name] = next;
      i++;
    } else {
      flags[name] = true;
    }
  }
  return flags;
}
`),
    tests: [
      { call: 'console.log(parseFlags(["--port", "8080", "--verbose"]));' },
      { call: 'console.log(parseFlags(["--dry-run"]));' },
      { call: 'console.log(parseFlags(["--a", "--b", "2", "--c"]));', hidden: true },
    ],
    explanation: "Look one ahead: a value that isn't a flag belongs to the current flag.",
  },
  {
    kind: "output",
    code: js(`
const sleep = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
function withTimeout(p, ms) {
  return Promise.race([p, sleep(ms).then(() => { throw new Error("timeout"); })]);
}
withTimeout(sleep(30, "slow"), 10).then(console.log, (e) => console.log(e.message));
withTimeout(sleep(5, "quick"), 10).then(console.log, (e) => console.log(e.message));
`),
    options: ["quick\ntimeout", "timeout\nquick", "slow\nquick", "quick\nslow"],
    explanation: "quick settles at 5 ms; the first race's timer rejects at 10 ms, before slow arrives at 30 ms.",
  },
  {
    kind: "choice",
    prompt: "Why does an unhandled promise rejection matter so much in a Node server?",
    options: [
      "It only prints a warning, but fills the logs",
      "It crashes the whole process, taking every user's requests down",
      "It makes the next request slower",
      "It's only a problem in the browser",
    ],
    answer: 1,
    explanation: "Since Node 15 an unhandled rejection ends the process.",
  },
  {
    kind: "output",
    code: js(`
class Emitter {
  constructor() { this.map = {}; }
  on(n, f) { (this.map[n] ??= []).push(f); }
  emit(n, v) { (this.map[n] ?? []).forEach((f) => f(v)); }
}
const e = new Emitter();
e.on("x", (v) => { console.log("first", v); e.on("x", (w) => console.log("late", w)); });
e.emit("x", 1);
e.emit("x", 2);
`),
    options: ["first 1\nlate 1\nfirst 2\nlate 2\nlate 2", "first 1\nfirst 2\nlate 2", "first 1\nfirst 2\nlate 2\nlate 2", "first 1\nlate 1\nfirst 2\nlate 2"],
    explanation: "forEach visits elements up to the length it started with, so the listener added during emit 1 isn't called then. Emit 2 calls first (adding another late), then the late added during emit 1.",
  },
  {
    kind: "choice",
    prompt: "What does `path.extname(\"report.2026.final.pdf\")` return?",
    options: ["\"pdf\"", "\".pdf\"", "\".2026.final.pdf\"", "\"report\""],
    answer: 1,
    explanation: "The last dot and what follows it.",
  },
  {
    kind: "choice",
    prompt: "A user uploads a file named \"../../src/server.js\" and your code saves it with path.join(uploadDir, file.name). What's the safest fix?",
    options: [
      "Use path.resolve instead of path.join",
      "Save it under a name you generate (like a random id) and keep the original name only as data",
      "Remove the first ../ from the name",
      "Run the server as an administrator",
    ],
    answer: 1,
    explanation: "Never trust a user's file name as a path. Generated names make traversal impossible.",
  },
  {
    kind: "output",
    code: js(`
const { z } = require("zod");
const Env = z.object({ WORKERS: z.coerce.number().int().min(1).max(8) });
const tries = ["4", "0", "nine"].map((w) => Env.safeParse({ WORKERS: w }).success);
console.log(tries);
`),
    options: ["[ true, false, false ]", "[ true, true, false ]", "[ true, false, true ]", "[ false, false, false ]"],
    explanation: "\"4\" fits; 0 is below the minimum; \"nine\" becomes NaN, which isn't a valid number.",
  },
  {
    kind: "output",
    code: js(`
const promisify = (fn) => (...args) =>
  new Promise((resolve, reject) => {
    fn(...args, (err, value) => (err ? reject(err) : resolve(value)));
  });
const twice = promisify((n, cb) => cb(n < 0 ? new Error("negative") : null, n * 2));
twice(4).then((v) => console.log("value", v));
twice(-1).catch((e) => console.log("error", e.message));
`),
    options: ["value 8\nerror negative", "error negative\nvalue 8", "value 8", "value 8\nvalue -2"],
    explanation: "Both callbacks run synchronously, settling the promises in order; their handlers run as microtasks in the same order.",
  },
  {
    kind: "choice",
    prompt: "You need a CPU-heavy PDF render (2 seconds of computing) on request. Which keeps the API responsive?",
    options: [
      "await the render inside the handler",
      "Wrap the render in a Promise",
      "Run it in a worker thread or a background job, and respond when it's ready",
      "Use setTimeout(render, 0)",
    ],
    answer: 2,
    explanation: "Wrapping in a promise or a timer still runs the computing on the main thread. It has to leave it.",
  },
  {
    kind: "output",
    code: js(`
let n = 0;
const id = setInterval(() => {
  n++;
  if (n === 3) {
    clearInterval(id);
    console.log("stopped at", n);
  }
}, 2);
console.log("started", n);
`),
    options: ["started 0\nstopped at 3", "stopped at 3\nstarted 3", "started 0", "started 3\nstopped at 3"],
    explanation: "The interval ticks after the synchronous code; on the third tick it clears itself.",
  },
  {
    kind: "choice",
    prompt: "In which file does `import { readFile } from \"node:fs/promises\"` work without changing anything?",
    options: ["app.cjs", "app.mjs", "app.js in a package without \"type\"", "app.json"],
    answer: 1,
    explanation: ".mjs is always an ES module. .cjs is always CommonJS, and .js is CommonJS unless package.json says \"type\": \"module\".",
  },
  {
    kind: "write",
    prompt: "Write an async function `mapLimit(items, limit, fn)` that runs `fn(item)` (which returns a promise) for every item, with at most `limit` running at once, and returns the results in the input order.",
    starter: js(`
async function mapLimit(items, limit, fn) {
  // your code
}

const sleep = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
let running = 0;
let most = 0;
const job = async (x) => {
  running++;
  most = Math.max(most, running);
  await sleep(5);
  running--;
  return x * 2;
};
`) + "\n",
    solution: js(`
async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let next = 0;
  async function worker() {
    while (next < items.length) {
      const i = next++;
      results[i] = await fn(items[i]);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

const sleep = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
let running = 0;
let most = 0;
const job = async (x) => {
  running++;
  most = Math.max(most, running);
  await sleep(5);
  running--;
  return x * 2;
};
`),
    tests: [
      { call: "mapLimit([1, 2, 3, 4, 5], 2, job).then((r) => console.log(r, most));" },
      { call: "mapLimit([3, 1], 5, job).then((r) => console.log(r, most));" },
      { call: "mapLimit([], 3, job).then((r) => console.log(r, most));", hidden: true },
    ],
    explanation: "Start limit workers that each take the next index until none are left; store results by index.",
  },
  {
    kind: "output",
    code: js(`
const p = new Promise((resolve) => {
  console.log("executor");
  resolve("value");
});
console.log("after new Promise");
p.then((v) => console.log(v));
`),
    options: ["executor\nafter new Promise\nvalue", "after new Promise\nexecutor\nvalue", "executor\nvalue\nafter new Promise", "value\nexecutor\nafter new Promise"],
    explanation: "The executor runs synchronously inside new Promise; .then callbacks are always microtasks.",
  },
  {
    kind: "choice",
    prompt: "Where should a production server's DATABASE_URL come from?",
    options: ["A .env file committed to git", "The hosting platform's environment settings", "A constant in config.js", "package.json"],
    answer: 1,
    explanation: "Set it in the host's environment (dashboard, secrets manager). No secrets in git.",
  },
  {
    kind: "typed",
    code: js(`
const log = [];
const done = new Promise((r) => setTimeout(() => { log.push("timer"); r(); }, 5));
done.then(() => log.push("after timer"));
queueMicrotask(() => log.push("micro"));
log.push("sync");
setTimeout(() => console.log(log.join(", ")), 20);
`),
    explanation: "sync now, micro next, then the 5 ms timer, then its promise's .then; the 20 ms timer prints them.",
  },
  {
    kind: "choice",
    prompt: "Inside an I/O callback (say, after fs.readFile finishes), you call setTimeout(a, 0) and setImmediate(b). Which runs first?",
    options: ["a, always", "b, always", "Either, it's random", "Neither: they cancel out"],
    answer: 1,
    explanation: "After the poll (I/O) phase comes the check phase, where setImmediate callbacks run; timers wait for the next loop. (At the top level, the order isn't guaranteed.)",
  },
];

export const BACKEND_CH1: JsChapter = {
  course: COURSE_B,
  chapterTitle: "Chapter 1: Node.js",
  lessons: [P1, P2, P3, P4, P5],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
