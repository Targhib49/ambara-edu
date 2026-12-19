/**
 * Backend Development with Node.js, Express and Prisma — Chapter 8: Testing
 * and Quality (Dec 2026). Built by scripts/setup-fullstack-chapter.ts b8.
 *
 * Vitest can't run in the browser worker, so each program starts with a tiny
 * runner with Vitest's names (test, expect, beforeEach, run) and prints
 * ✓/✗ lines; lessons show the real Vitest files in listings. Integration
 * tests use the mini supertest, including .expect(status).
 */
import { ERROR, GUIDED_TAIL, COURSE_B, js, md, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const RUNNER = js(`
// A tiny test runner with Vitest's names.
const tests = [];
const hooks = [];
const test = (name, fn) => tests.push({ name, fn });
const beforeEach = (fn) => hooks.push(fn);
const show = (v) => (v === undefined ? "undefined" : JSON.stringify(v));
function expect(actual) {
  return {
    toBe(expected) {
      if (!Object.is(actual, expected)) throw new Error("expected " + show(expected) + ", got " + show(actual));
    },
    toEqual(expected) {
      if (show(actual) !== show(expected)) throw new Error("expected " + show(expected) + ", got " + show(actual));
    },
  };
}
async function run() {
  let passed = 0;
  for (const t of tests) {
    try {
      for (const hook of hooks) await hook();
      await t.fn();
      passed++;
      console.log("✓ " + t.name);
    } catch (e) {
      console.log("✗ " + t.name + ": " + e.message);
    }
  }
  console.log(passed + "/" + tests.length + " passed");
}
`);

// ───────────────────────────────────────────────────────────── Lesson 1

const RUNNER_STUB = js(`
// A tiny test runner with Vitest's names.
const tests = [];
const test = (name, fn) => tests.push({ name, fn });
const show = (v) => (v === undefined ? "undefined" : JSON.stringify(v));
function expect(actual) {
  return {
    toBe(expected) {
      // step 1
    },
  };
}
async function run() {
  let passed = 0;
  for (const t of tests) {
    try {
      await t.fn();
      passed++;
      console.log("✓ " + t.name);
    } catch (e) {
      console.log("✗ " + t.name + ": " + e.message);
    }
  }
  console.log(passed + "/" + tests.length + " passed");
}
`);
const RUNNER_TOBE = js(`
// A tiny test runner with Vitest's names.
const tests = [];
const test = (name, fn) => tests.push({ name, fn });
const show = (v) => (v === undefined ? "undefined" : JSON.stringify(v));
function expect(actual) {
  return {
    toBe(expected) {
      if (!Object.is(actual, expected)) throw new Error("expected " + show(expected) + ", got " + show(actual));
    },
  };
}
async function run() {
  let passed = 0;
  for (const t of tests) {
    try {
      await t.fn();
      passed++;
      console.log("✓ " + t.name);
    } catch (e) {
      console.log("✗ " + t.name + ": " + e.message);
    }
  }
  console.log(passed + "/" + tests.length + " passed");
}
`);
const PRICE_BUGGY = js(`
// 100 per hour; 10% off for 5 hours or more; a voucher takes an amount off, but never below 0.
function priceFor(hours, voucher = 0) {
  let price = hours * 100;
  if (hours > 5) price *= 0.9;
  return price - voucher;
}
`);
const PRICE_FIXED = js(`
// 100 per hour; 10% off for 5 hours or more; a voucher takes an amount off, but never below 0.
function priceFor(hours, voucher = 0) {
  let price = hours * 100;
  if (hours >= 5) price *= 0.9;
  return Math.max(price - voucher, 0);
}
`);
const PRICE_TESTS_1 = js(`
test("1 hour costs 100", () => expect(priceFor(1)).toBe(100));
test("5 hours get 10% off", () => expect(priceFor(5)).toBe(450));
run();
`);
const PRICE_TESTS_2 = js(`
test("1 hour costs 100", () => expect(priceFor(1)).toBe(100));
test("5 hours get 10% off", () => expect(priceFor(5)).toBe(450));
test("6 hours get 10% off", () => expect(priceFor(6)).toBe(540));
test("a voucher never makes it negative", () => expect(priceFor(1, 150)).toBe(0));
run();
`);

const L1: LessonSource = {
  title: "1. Unit Tests with Vitest",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Every change you make to the API might break something that used to work. Clicking through it with `curl` after each change doesn't scale. **Automated tests** check the behaviour for you in seconds, every time, and let you change code without fear. Unit tests are the fastest kind: they call one function or service directly, with no HTTP and no database.",
      "",
      "**You will learn:**",
      "- Vitest: `describe`, `test`, `expect` and the common matchers",
      "- arrange, act, assert; one behaviour per test",
      "- choosing cases: the normal case, boundaries, and errors",
      "- why a test you've never seen fail proves nothing"
    ),
    md(
      "## Vitest",
      "",
      "```bash",
      "npm install -D vitest",
      "```",
      "",
      "```ts",
      "// src/modules/bookings/pricing.test.ts",
      "import { describe, test, expect } from \"vitest\";",
      "import { priceFor } from \"./pricing\";",
      "",
      "describe(\"priceFor\", () => {",
      "  test(\"5 hours get 10% off\", () => {",
      "    // arrange: the inputs   act: call it   assert: check the result",
      "    expect(priceFor(5)).toBe(450);",
      "  });",
      "",
      "  test(\"rejects zero hours\", () => {",
      "    expect(() => priceFor(0)).toThrow(\"at least 1 hour\");",
      "  });",
      "});",
      "```",
      "",
      "Add `\"test\": \"vitest\"` to `package.json`; `npm test` runs in watch mode, `npx vitest run` once (as CI does). Common matchers: `toBe` (same value, `Object.is`), `toEqual` (same contents, for objects and arrays), `toMatchObject` (at least these fields), `toThrow`, `rejects.toThrow` for async functions, `toHaveLength`.",
      "",
      "**Which cases?** The normal case; each **boundary** (exactly 5 hours, 4 and 6 around it); the **error** cases (0 hours, a negative voucher); and every bug you fix gets a test first, so it never comes back."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Tests that can fail",
      intro: "`priceFor` has two bugs. The program starts with a tiny runner using Vitest's names. Both tests pass, but only because `toBe` checks nothing. " + GUIDED_TAIL,
      starterCode: [RUNNER_STUB, PRICE_BUGGY, PRICE_TESTS_1].join("\n\n") + "\n",
      steps: [
        {
          title: "Make toBe check",
          instructions: "Make `toBe` throw `new Error(\"expected \" + show(expected) + \", got \" + show(actual))` unless `Object.is(actual, expected)`. Now the 5-hour test fails: **✗ 5 hours get 10% off: expected 450, got 500**. A test that couldn't fail was hiding a bug.",
          codeChecks: [{ pattern: "Object\\.is\\(", message: "Compare with Object.is." }],
          hints: ["if (!Object.is(actual, expected)) throw new Error(…);", "The runner catches the error and prints ✗."],
          solution: [RUNNER_TOBE, PRICE_BUGGY, PRICE_TESTS_1].join("\n\n"),
        },
        {
          title: "Test the boundaries",
          instructions: "Add two tests before `run()`: `\"6 hours get 10% off\"` expecting `priceFor(6)` to be 540, and `\"a voucher never makes it negative\"` expecting `priceFor(1, 150)` to be 0. The last line becomes **2/4 passed**: the second bug shows up too.",
          codeChecks: [{ pattern: "never makes it negative", message: "Add the test \"a voucher never makes it negative\"." }],
          hints: ["test(\"6 hours get 10% off\", () => expect(priceFor(6)).toBe(540));", "test(\"a voucher never makes it negative\", () => expect(priceFor(1, 150)).toBe(0));"],
          solution: [RUNNER_TOBE, PRICE_BUGGY, PRICE_TESTS_2].join("\n\n"),
        },
        {
          title: "Fix the code",
          instructions: "Now fix `priceFor` to match its comment: the discount starts **at** 5 hours, and the price never goes below 0. **4/4 passed**.",
          codeChecks: [{ pattern: "Math\\.max\\(", message: "Keep the price at 0 or more with Math.max." }],
          hints: ["if (hours >= 5) price *= 0.9;", "return Math.max(price - voucher, 0);"],
          solution: [RUNNER_TOBE, PRICE_FIXED, PRICE_TESTS_2].join("\n\n"),
        },
      ],
    },
    md(
      "## Good unit tests",
      "",
      "- **Name the behaviour,** not the function: \"rejects bookings less than 24 hours ahead\".",
      "- **One reason to fail.** Several `expect`s are fine if they check one behaviour.",
      "- **Fast and independent.** No network, no real clock, no order between tests (lessons 2 and 4).",
      "- **Test through the public interface.** Testing private helpers locks in how the code works rather than what it does.",
      "- **See it fail.** Write the test, watch it fail for the right reason, then make it pass.",
      "",
      "## Summary",
      "",
      "- Vitest: `describe`, `test`, `expect(x).toBe/toEqual/toThrow`; `npx vitest run` in CI.",
      "- Normal case, boundaries, errors; a test for every bug you fix.",
      "- A test that has never failed might not be testing anything."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "choice",
      prompt: "What does a unit test usually exercise?",
      options: ["The whole deployed system", "One function or service, called directly, without HTTP or a real database", "Only the database", "The browser"],
      answer: 1,
      explanation: "Small and fast.",
      hints: ["Unit = small piece.", "Called directly."],
    },
    {
      kind: "output",
      code: js(`
console.log(Object.is(0.1 + 0.2, 0.3), Object.is([1], [1]), JSON.stringify([1]) === JSON.stringify([1]));
`),
      options: ["false false true", "true false true", "false true true", "true true true"],
      explanation: "toBe uses Object.is: floats and separate arrays aren't the same. toEqual compares contents (toBeCloseTo for floats).",
      hints: ["0.1 + 0.2 is 0.30000000000000004.", "Two arrays are two objects."],
    },
    {
      kind: "choice",
      prompt: "The rule is \"10% off for 5 hours or more\". Which inputs test its boundary best?",
      options: ["1 and 100", "4, 5 and 6", "0 only", "5 only"],
      answer: 1,
      explanation: "Just below, at, and just above.",
      hints: ["Where does behaviour change?", "Around 5."],
    },
    {
      kind: "choice",
      prompt: "Which matcher compares two objects by their contents?",
      options: ["toBe", "toEqual", "toThrow", "toBeTruthy"],
      answer: 1,
      explanation: "toBe needs the very same object.",
      hints: ["Same contents, different objects.", "Equal."],
    },
  ],
  check: [
    {
      kind: "mistake",
      code: js(`
const add = (a, b) => a - b;
function expectEqual(actual, expected) {
  if (actual = expected) return "pass";
  return "fail";
}
console.log(expectEqual(add(2, 2), 4));
`),
      wrongLine: 3,
      fixed: "  if (actual === expected) return \"pass\";",
      explanation: "= assigns instead of comparing, so the check always passes and hides the bug in add.",
    },
    {
      kind: "multi",
      prompt: "Which are good test names?",
      options: ["\"test 1\"", "\"rejects bookings less than 24 hours ahead\"", "\"priceFor works\"", "\"gives 10% off from 5 hours\""],
      answer: [1, 3],
      explanation: "A name should say which behaviour broke when it fails.",
    },
    {
      kind: "output",
      code: js(`
const results = [];
const test = (name, fn) => { try { fn(); results.push("✓"); } catch { results.push("✗"); } };
const toThrow = (fn) => { try { fn(); } catch { return; } throw new Error("did not throw"); };
const hours = (n) => { if (n < 1) throw new Error("at least 1 hour"); return n; };
test("rejects 0", () => toThrow(() => hours(0)));
test("accepts 1", () => toThrow(() => hours(1)));
test("accepts 2", () => hours(2));
console.log(results.join(""));
`),
      options: ["✓✗✓", "✓✓✓", "✗✗✓", "✓✗✗"],
      explanation: "The second test expects a throw that never comes.",
    },
    {
      kind: "choice",
      prompt: "You fix a bug where cancelling twice refunded twice. What should you do first?",
      options: ["Nothing more", "Write a test that reproduces it (and fails), then fix, so it can't come back", "Delete the old tests", "Add a comment"],
      answer: 1,
      explanation: "A regression test.",
    },
    {
      kind: "write",
      prompt: "Write `toEqual(actual, expected)` that throws `new Error(\"not equal\")` unless both have the same `JSON.stringify` text, and returns `true` otherwise.",
      starter: js(`
function toEqual(actual, expected) {
  // your code
}
const attempt = (fn) => { try { return fn(); } catch (e) { return e.message; } };
`) + "\n",
      solution: js(`
function toEqual(actual, expected) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error("not equal");
  return true;
}
const attempt = (fn) => { try { return fn(); } catch (e) { return e.message; } };
`),
      tests: [
        { call: "console.log(attempt(() => toEqual({ a: 1 }, { a: 1 })), attempt(() => toEqual([1, 2], [2, 1])));" },
        { call: "console.log(attempt(() => toEqual(null, null)), attempt(() => toEqual(\"1\", 1)));" },
        { call: "console.log(attempt(() => toEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] })));", hidden: true },
      ],
      explanation: "Good enough for plain data (key order matters here; Vitest's toEqual doesn't care).",
    },
    {
      kind: "choice",
      prompt: "Should you test a private helper that only the booking service uses?",
      options: ["Always, separately", "Usually not directly: test the service's behaviour, which covers the helper and lets you refactor it", "Never test anything private or public", "Only with snapshots"],
      answer: 1,
      explanation: "Test what the code does, not how.",
    },
    {
      kind: "choice",
      prompt: "Which command runs Vitest once, as CI needs, instead of watching?",
      options: ["npx vitest --watch", "npx vitest run", "npm start", "node test"],
      answer: 1,
      explanation: "Plain `vitest` watches when run in a terminal.",
    },
    {
      kind: "choice",
      prompt: "How do you check an async function rejects with Vitest?",
      options: ["expect(fn()).toThrow()", "await expect(fn()).rejects.toThrow(\"message\")", "try { fn() } catch {}", "expect(fn).toBeFalse()"],
      answer: 1,
      explanation: "rejects unwraps the promise; don't forget the await.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const DBL_TOP = js(`
const HOUR = 3600000;
class AppError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}
const createRepo = () => ({ rows: [], async create(data) { const row = { id: "b" + (this.rows.length + 1), ...data }; this.rows.push(row); return row; } });
`);
const FN_0 = js(`
// A spy: a function that remembers how it was called (Vitest: vi.fn).
function fn(impl) {
  return impl ?? (() => {}); // step 1
}
`);
const FN_1 = js(`
// A spy: a function that remembers how it was called (Vitest: vi.fn).
function fn(impl) {
  const spy = (...args) => {
    spy.calls.push(args);
    return impl ? impl(...args) : undefined;
  };
  spy.calls = [];
  return spy;
}
`);
const SVC_0 = js(`
function createBookingService({ repo, clock, notify }) {
  return {
    async book({ tutorId, startsAt }) {
      if (startsAt - Date.now() < 24 * HOUR) throw new AppError("TOO_SOON", "Bookings must be made 24 hours ahead");
      const booking = await repo.create({ tutorId, startsAt });
      await notify("Booked " + booking.id + " with " + tutorId);
      return booking;
    },
  };
}
`);
const SVC_2 = js(`
function createBookingService({ repo, clock, notify }) {
  return {
    async book({ tutorId, startsAt }) {
      if (startsAt - clock() < 24 * HOUR) throw new AppError("TOO_SOON", "Bookings must be made 24 hours ahead");
      const booking = await repo.create({ tutorId, startsAt });
      await notify("Booked " + booking.id + " with " + tutorId);
      return booking;
    },
  };
}
`);
const SVC_3 = js(`
function createBookingService({ repo, clock, notify }) {
  return {
    async book({ tutorId, startsAt }) {
      if (startsAt - clock() < 24 * HOUR) throw new AppError("TOO_SOON", "Bookings must be made 24 hours ahead");
      const booking = await repo.create({ tutorId, startsAt });
      try {
        await notify("Booked " + booking.id + " with " + tutorId);
      } catch (e) {
        // the booking stands; a real app logs this and retries from a queue
      }
      return booking;
    },
  };
}
`);
const DBL_TESTS = js(`
test("books 30 hours ahead and notifies once", async () => {
  const notify = fn();
  const service = createBookingService({ repo: createRepo(), clock: () => 0, notify });
  await service.book({ tutorId: "rina", startsAt: 30 * HOUR });
  expect(notify.calls.length).toBe(1);
  expect(notify.calls[0][0]).toBe("Booked b1 with rina");
});

test("refuses 5 hours ahead, without notifying", async () => {
  const notify = fn();
  const service = createBookingService({ repo: createRepo(), clock: () => 0, notify });
  let code;
  try {
    await service.book({ tutorId: "rina", startsAt: 5 * HOUR });
  } catch (e) {
    code = e.code;
  }
  expect(code).toBe("TOO_SOON");
  expect(notify.calls.length).toBe(0);
});

test("a failing notifier doesn't lose the booking", async () => {
  const repo = createRepo();
  const notify = fn(async () => {
    throw new Error("mail server down");
  });
  const service = createBookingService({ repo, clock: () => 0, notify });
  await service.book({ tutorId: "rina", startsAt: 30 * HOUR });
  expect(repo.rows.length).toBe(1);
});

run();
`);

const L2: LessonSource = {
  title: "2. Fakes, Spies and Mocks",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "The booking service talks to a database, a clock and a mailer. A unit test can't use the real ones: the database is slow, the clock changes, and you don't want to send real emails. **Test doubles** stand in for them. Because the service from Chapter 6 takes its dependencies as arguments, swapping them is easy.",
      "",
      "**You will learn:**",
      "- fakes, stubs, spies and mocks, and when to use each",
      "- `vi.fn`, `vi.useFakeTimers` and `vi.mock`",
      "- why passing dependencies in beats patching imports",
      "- not over-mocking"
    ),
    md(
      "## The kinds of double",
      "",
      "| Double | What it is | Example |",
      "| --- | --- | --- |",
      "| **Fake** | a working, simple version | an in-memory repository |",
      "| **Stub** | returns canned answers | `clock: () => 0` |",
      "| **Spy** | records how it was called | `notify = vi.fn()`, then `expect(notify).toHaveBeenCalledWith(\"Booked b1 with rina\")` |",
      "| **Mock** | a spy with expectations or replaced behaviour | `vi.fn().mockRejectedValue(new Error(\"down\"))` |",
      "",
      "```ts",
      "import { vi, test, expect } from \"vitest\";",
      "",
      "test(\"notifies once\", async () => {",
      "  const notify = vi.fn();",
      "  const service = createBookingService({ repo: memoryRepo(), clock: () => 0, notify });",
      "  await service.book({ tutorId: \"rina\", startsAt: 30 * HOUR });",
      "  expect(notify).toHaveBeenCalledTimes(1);",
      "});",
      "```",
      "",
      "**Time:** pass a clock, or use `vi.useFakeTimers()` and `vi.setSystemTime(new Date(\"2026-01-05T09:00:00Z\"))`; `vi.advanceTimersByTime(60000)` runs timers without waiting.",
      "",
      "**`vi.mock(\"../mailer\")`** replaces a whole imported module. It works, but it's hidden coupling: tests break when you move files, and it's easy to mock too much. Prefer passing dependencies in; keep `vi.mock` for code you can't change."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Testing a service with doubles",
      intro: "The tests use a fake repository, a stub clock and a spy for `notify`. All three fail: the spy doesn't record anything yet, and the service has two problems the tests are about to find. " + GUIDED_TAIL,
      starterCode: [RUNNER, DBL_TOP, FN_0, SVC_0, DBL_TESTS].join("\n\n") + "\n",
      steps: [
        {
          title: "A spy",
          instructions: "Make `fn(impl)` return a function that pushes its arguments to `spy.calls` and then calls `impl` (if given). The second test passes; the first and third still fail with \"Bookings must be made 24 hours ahead\".",
          codeChecks: [{ pattern: "\\.calls\\.push\\(", message: "Record each call's arguments in spy.calls." }],
          hints: ["const spy = (...args) => { spy.calls.push(args); return impl ? impl(...args) : undefined; };", "spy.calls = []; return spy;"],
          solution: [RUNNER, DBL_TOP, FN_1, SVC_0, DBL_TESTS].join("\n\n"),
        },
        {
          title: "Use the injected clock",
          instructions: "The first test fails because the service ignores the stub clock and reads `Date.now()`, so \"30 hours from time 0\" is long past. Use `clock()`. **2/3 passed**: now the third test shows a real bug.",
          codeChecks: [{ pattern: "startsAt - clock\\(\\)", message: "Use clock() instead of Date.now()." }],
          hints: ["One word to change.", "startsAt - clock() < 24 * HOUR"],
          solution: [RUNNER, DBL_TOP, FN_1, SVC_2, DBL_TESTS].join("\n\n"),
        },
        {
          title: "Fix what the test found",
          instructions: "When the mailer is down, `book` throws, so the caller thinks booking failed although the row was saved. Wrap the `notify` call in `try`/`catch` and return the booking anyway. **3/3 passed**.",
          codeChecks: [{ pattern: "catch", message: "Catch the notify failure." }],
          hints: ["try { await notify(…); } catch (e) { }", "A real app would log it and retry from a queue (Chapter 7)."],
          solution: [RUNNER, DBL_TOP, FN_1, SVC_3, DBL_TESTS].join("\n\n"),
        },
      ],
    },
    md(
      "## Don't over-mock",
      "",
      "A test that mocks every collaborator and checks every call only proves that the code calls what it calls today: change the implementation and it breaks, though behaviour didn't change. Prefer **fakes** that behave like the real thing (an in-memory repository) and assert on **outcomes** (\"the booking exists\", \"one email was sent\"), not on every internal call. And keep some tests with the real database (lesson 4): fakes can drift from reality.",
      "",
      "## Summary",
      "",
      "- Fakes work, stubs answer, spies record, mocks replace behaviour.",
      "- `vi.fn`, fake timers, and `vi.mock` as a last resort.",
      "- Injected dependencies make doubles trivial.",
      "- Assert outcomes; don't mirror the implementation."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "choice",
      prompt: "An in-memory repository that really stores and finds rows is a…",
      options: ["Spy", "Stub", "Fake", "Mock"],
      answer: 2,
      explanation: "A fake is a simple but working implementation.",
      hints: ["It actually works.", "Fake."],
    },
    {
      kind: "output",
      code: js(`
function fn() { const f = (...a) => { f.calls.push(a); }; f.calls = []; return f; }
const notify = fn();
notify("a", 1);
notify("b");
console.log(notify.calls.length, notify.calls[1], notify.calls[0][1]);
`),
      options: ["2 [ 'b' ] 1", "2 b 1", "1 [ 'b' ] 1", "2 [ 'b' ] undefined"],
      explanation: "Each call's arguments are stored as an array.",
      hints: ["Two calls.", "calls[1] is ['b']."],
    },
    {
      kind: "choice",
      prompt: "How do you make a test about \"24 hours ahead\" independent of today's date?",
      options: ["Run it at midnight", "Pass a stub clock (or use vi.useFakeTimers + setSystemTime)", "Use Date.now() and hope", "Skip the test"],
      answer: 1,
      explanation: "Control time in tests.",
      hints: ["Who decides the time?", "The test."],
    },
    {
      kind: "choice",
      prompt: "Which Vitest function creates a spy?",
      options: ["vi.spyOn only", "vi.fn()", "expect.spy()", "mock()"],
      answer: 1,
      explanation: "vi.spyOn wraps an existing method; vi.fn makes a new spy.",
      hints: ["vi.…", "fn."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
function fn(impl) { const f = (...a) => (f.calls.push(a), impl?.(...a)); f.calls = []; return f; }
const findTutor = fn((id) => (id === "rina" ? { id } : null));
const results = ["rina", "zz", "rina"].map((id) => findTutor(id)?.id ?? "none");
console.log(results, findTutor.calls.map((c) => c[0]).join(","));
`),
      options: ["[ 'rina', 'none', 'rina' ] rina,zz,rina", "[ 'rina', null, 'rina' ] rina,zz,rina", "[ 'rina', 'none', 'rina' ] rina,rina", "[] "],
      explanation: "The spy records every call and still runs the stub's logic.",
    },
    {
      kind: "mistake",
      code: js(`
const HOUR = 3600000;
function canCancel(booking) {
  return booking.startsAt - Date.now() >= 24 * HOUR;
}
// A test written in 2026 that will start failing later:
console.log(canCancel({ startsAt: Date.parse("2026-01-10T00:00:00Z") }));
`),
      wrongLine: 3,
      fixed: "  return booking.startsAt - Date.parse(\"2026-01-01T00:00:00Z\") >= 24 * HOUR;",
      explanation: "Reading the real clock makes the result depend on when the test runs. Pass the current time in (here fixed) so tests are repeatable.",
    },
    {
      kind: "choice",
      prompt: "A test mocks the repository and asserts that `repo.create` was called with exactly 7 arguments in a certain order. What's the risk?",
      options: [
        "None",
        "It tests the implementation, not the behaviour: harmless refactors break it while real bugs might not",
        "It's too fast",
        "Mocks can't count arguments",
      ],
      answer: 1,
      explanation: "Assert outcomes instead.",
    },
    {
      kind: "multi",
      prompt: "Which are reasons to prefer injected dependencies over vi.mock(\"../mailer\")?",
      options: ["Moving files doesn't break the test", "You can see in the test what's replaced", "vi.mock is not allowed in Vitest", "Each test can pass a different double easily"],
      answer: [0, 1, 3],
      explanation: "vi.mock works; it's just more hidden.",
    },
    {
      kind: "write",
      prompt: "Write `fn(impl)` returning a spy with `calls` (arrays of arguments), `results` (each return value), and a method `calledWith(...args)` that's true if any call had exactly those arguments (compare with JSON.stringify).",
      starter: js(`
function fn(impl) {
  // your code
}
`) + "\n",
      solution: js(`
function fn(impl) {
  const spy = (...args) => {
    spy.calls.push(args);
    const result = impl ? impl(...args) : undefined;
    spy.results.push(result);
    return result;
  };
  spy.calls = [];
  spy.results = [];
  spy.calledWith = (...args) => spy.calls.some((c) => JSON.stringify(c) === JSON.stringify(args));
  return spy;
}
`),
      tests: [
        { call: 'const double = fn((x) => x * 2); double(2); double(5); console.log(double.calls, double.results, double.calledWith(5), double.calledWith(3));' },
        { call: 'const s = fn(); s("a", { b: 1 }); console.log(s.results, s.calledWith("a", { b: 1 }), s.calledWith("a"));' },
        { call: 'const s = fn(() => "x"); console.log(s.calledWith(), s(), s.calledWith(), s.calls.length);', hidden: true },
      ],
      explanation: "That's most of what vi.fn gives you.",
    },
    {
      kind: "choice",
      prompt: "Where should fake implementations used by many tests live?",
      options: ["Copied into every test file", "In a shared test helpers module (e.g. test/fakes.ts)", "In production code paths", "In the database"],
      answer: 1,
      explanation: "One fake, kept up to date, used everywhere.",
    },
    {
      kind: "output",
      code: js(`
const timers = [];
let now = 0;
const fake = { setTimeout: (fn, ms) => timers.push({ at: now + ms, fn }), advance(ms) { now += ms; timers.filter((t) => t.at <= now).forEach((t) => t.fn()); } };
const log = [];
fake.setTimeout(() => log.push("reminder"), 60000);
fake.setTimeout(() => log.push("expire"), 120000);
fake.advance(60000);
log.push("|");
fake.advance(60000);
console.log(log.join(" "));
`),
      options: ["reminder | reminder expire", "reminder | expire", "| reminder expire", "reminder expire |"],
      explanation: "This naive fake re-runs due timers; real fake timers (vi.advanceTimersByTime) run each one once. Details like this are why you use the library's.",
    },
    {
      kind: "choice",
      prompt: "When are fakes risky on their own?",
      options: ["Never", "When the fake behaves differently from the real thing (e.g. no unique constraint), so tests pass but production fails; keep some integration tests against the real database", "When they're fast", "When they're in TypeScript"],
      answer: 1,
      explanation: "Fakes drift; integration tests catch it.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const INT_TOP = js(`
const express = require("express");
const request = require("supertest");
const { z } = require("zod");
`);
const APP_BUGGY = js(`
function createApp({ tutors, bookings }) {
  const app = express();
  app.use(express.json());
  app.get("/api/tutors/:id", (req, res) => {
    const tutor = tutors.find((t) => t.id === req.params.id);
    if (!tutor) return res.status(404).json({ error: "No such tutor" });
    res.json(tutor);
  });
  app.post("/api/bookings", (req, res) => {
    const body = z.object({ tutorId: z.string(), slot: z.string() }).parse(req.body);
    const booking = { id: "b" + (bookings.length + 1), ...body };
    bookings.push(booking);
    res.json(booking);
  });
  return app;
}
`);
const APP_FIXED = js(`
function createApp({ tutors, bookings }) {
  const app = express();
  app.use(express.json());
  app.get("/api/tutors/:id", (req, res) => {
    const tutor = tutors.find((t) => t.id === req.params.id);
    if (!tutor) return res.status(404).json({ error: { code: "NOT_FOUND", message: "No such tutor" } });
    res.json(tutor);
  });
  app.post("/api/bookings", (req, res) => {
    const body = z.object({ tutorId: z.string(), slot: z.string() }).parse(req.body);
    if (bookings.some((b) => b.tutorId === body.tutorId && b.slot === body.slot)) {
      return res.status(409).json({ error: { code: "SLOT_TAKEN", message: "Slot taken" } });
    }
    const booking = { id: "b" + (bookings.length + 1), ...body };
    bookings.push(booking);
    res.status(201).location("/api/bookings/" + booking.id).json(booking);
  });
  return app;
}
`);
const INT_TESTS_0 = js(`
// A fresh app with fresh data for every test.
const makeApp = () => createApp({ tutors: [{ id: "rina", name: "Rina" }], bookings: [] });

test("GET a tutor", async () => {
  const r = await request(makeApp()).get("/api/tutors/rina").expect(200);
  expect(r.body.name).toBe("Rina");
});

run();
`);
const INT_TESTS_1 = js(`
// A fresh app with fresh data for every test.
const makeApp = () => createApp({ tutors: [{ id: "rina", name: "Rina" }], bookings: [] });

test("GET a tutor", async () => {
  const r = await request(makeApp()).get("/api/tutors/rina").expect(200);
  expect(r.body.name).toBe("Rina");
});

test("an unknown tutor is a 404 with an error code", async () => {
  const r = await request(makeApp()).get("/api/tutors/zz").expect(404);
  expect(r.body.error.code).toBe("NOT_FOUND");
});

run();
`);
const INT_TESTS_2 = js(`
// A fresh app with fresh data for every test.
const makeApp = () => createApp({ tutors: [{ id: "rina", name: "Rina" }], bookings: [] });

test("GET a tutor", async () => {
  const r = await request(makeApp()).get("/api/tutors/rina").expect(200);
  expect(r.body.name).toBe("Rina");
});

test("an unknown tutor is a 404 with an error code", async () => {
  const r = await request(makeApp()).get("/api/tutors/zz").expect(404);
  expect(r.body.error.code).toBe("NOT_FOUND");
});

test("booking answers 201 with a Location", async () => {
  const r = await request(makeApp()).post("/api/bookings").send({ tutorId: "rina", slot: "Mon 10" }).expect(201);
  expect(r.headers.location).toBe("/api/bookings/b1");
});

test("booking a taken slot is a 409", async () => {
  const app = makeApp();
  await request(app).post("/api/bookings").send({ tutorId: "rina", slot: "Mon 10" });
  await request(app).post("/api/bookings").send({ tutorId: "rina", slot: "Mon 10" }).expect(409);
});

run();
`);

const L3: LessonSource = {
  title: "3. Testing the API with Supertest",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Unit tests check services. But a lot can go wrong in between: a route with the wrong status code, a missing validation, an error handler that leaks a stack trace, middleware in the wrong order. **Integration tests** send real HTTP requests to the app and check what comes back, exactly as a client would see it. Supertest does this without opening a port, because `app.js` exports the app (Chapter 3).",
      "",
      "**You will learn:**",
      "- Supertest with Vitest: requests, `.expect(status)`, headers and bodies",
      "- testing errors and validation, not only the happy path",
      "- a fresh app per test",
      "- what to cover at this level"
    ),
    md(
      "## Supertest with Vitest",
      "",
      "```ts",
      "// test/bookings.test.ts",
      "import request from \"supertest\";",
      "import { describe, test, expect, beforeEach } from \"vitest\";",
      "import { createApp } from \"../src/app\";",
      "import { memoryDeps } from \"./fakes\";",
      "",
      "describe(\"POST /api/bookings\", () => {",
      "  let app: ReturnType<typeof createApp>;",
      "  beforeEach(() => { app = createApp(memoryDeps()); });",
      "",
      "  test(\"answers 201 with a Location\", async () => {",
      "    const res = await request(app)",
      "      .post(\"/api/bookings\")",
      "      .set(\"Cookie\", await signIn(app, \"ana@example.test\"))",
      "      .send({ slotId: \"s1\" })",
      "      .expect(201);",
      "    expect(res.headers.location).toMatch(/^\\/api\\/bookings\\//);",
      "  });",
      "",
      "  test(\"rejects a missing slotId with 400 and the field\", async () => {",
      "    const res = await request(app).post(\"/api/bookings\").set(\"Cookie\", await signIn(app, \"ana@example.test\")).send({}).expect(400);",
      "    expect(res.body.error.fields).toHaveProperty(\"slotId\");",
      "  });",
      "});",
      "```",
      "",
      "For each route, test: the success case (status, body shape, important headers), validation errors (400 with the field), auth (401 without a session, 403/404 for someone else's record), and conflicts (409). That's where API bugs live."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Integration tests find API bugs",
      intro: "`createApp` is a small TutorBook API with some mistakes against Chapter 2's rules. One test passes. You'll add tests until they find the mistakes, then fix the app. " + GUIDED_TAIL,
      starterCode: [RUNNER, INT_TOP, APP_BUGGY, INT_TESTS_0].join("\n\n") + "\n",
      steps: [
        {
          title: "Test the 404",
          instructions: "Add a test `\"an unknown tutor is a 404 with an error code\"` that GETs `/api/tutors/zz`, expects 404, and checks `r.body.error.code` is `\"NOT_FOUND\"`. It fails: the app answers a plain string as the error, not the agreed `{ code, message }` shape.",
          codeChecks: [{ pattern: "/api/tutors/zz", message: "Request /api/tutors/zz." }],
          hints: ["const r = await request(makeApp()).get(\"/api/tutors/zz\").expect(404);", "expect(r.body.error.code).toBe(\"NOT_FOUND\");"],
          solution: [RUNNER, INT_TOP, APP_BUGGY, INT_TESTS_1].join("\n\n"),
        },
        {
          title: "Test booking",
          instructions: "Add two tests: `\"booking answers 201 with a Location\"` (POST `{ tutorId: \"rina\", slot: \"Mon 10\" }`, `.expect(201)`, and `r.headers.location` is `/api/bookings/b1`), and `\"booking a taken slot is a 409\"` (book the same slot twice on one app; the second `.expect(409)`). Both fail: **1/4 passed**.",
          codeChecks: [{ pattern: "expect\\(409\\)", message: "Expect 409 for the second booking." }],
          hints: ["const app = makeApp(); await request(app).post(…).send(…);", "await request(app).post(\"/api/bookings\").send({ tutorId: \"rina\", slot: \"Mon 10\" }).expect(409);"],
          solution: [RUNNER, INT_TOP, APP_BUGGY, INT_TESTS_2].join("\n\n"),
        },
        {
          title: "Fix the API",
          instructions: "Now fix `createApp`: the 404 answers `{ error: { code: \"NOT_FOUND\", message: \"No such tutor\" } }`; a booking for a taken tutor + slot answers **409** `{ error: { code: \"SLOT_TAKEN\", message: \"Slot taken\" } }`; a new booking answers **201** with `Location: /api/bookings/<id>`. **4/4 passed**.",
          codeChecks: [{ pattern: "SLOT_TAKEN", message: "Answer 409 with code SLOT_TAKEN." }],
          hints: ["res.status(201).location(\"/api/bookings/\" + booking.id).json(booking);", "if (bookings.some((b) => b.tutorId === body.tutorId && b.slot === body.slot)) return res.status(409).json(…);"],
          solution: [RUNNER, INT_TOP, APP_FIXED, INT_TESTS_2].join("\n\n"),
        },
      ],
    },
    md(
      "## Summary",
      "",
      "- Supertest sends real requests to the exported app, without a port.",
      "- Check status, body shape and headers; cover validation, auth and conflict errors.",
      "- A fresh app and fresh data per test, so tests don't depend on each other.",
      "- Integration tests catch the bugs between the layers that unit tests miss."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "choice",
      prompt: "Why can Supertest test the app without app.listen()?",
      options: ["It uses a fake HTTP", "app.js exports the app, and Supertest passes requests to it directly", "Express listens automatically", "It doesn't need routes"],
      answer: 1,
      explanation: "Only server.js listens.",
      hints: ["What does app.js export?", "The app itself."],
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/ping", (req, res) => res.status(200).json({ ok: true }));
request(app).get("/ping").expect(200).then((r) => console.log(r.status, r.body.ok));
`),
      options: ["200 true", "200 undefined", "404 false", ERROR],
      explanation: ".expect(200) passes, so the promise resolves with the response.",
      hints: ["The route answers 200.", "Body { ok: true }."],
    },
    {
      kind: "multi",
      prompt: "Which should integration tests for POST /api/bookings cover?",
      options: ["201 with a Location for a valid booking", "400 for a missing field", "401 without a session", "The colour of the booking button"],
      answer: [0, 1, 2],
      explanation: "The button is the front end's business.",
      hints: ["What can the API get wrong?", "Status codes and errors."],
    },
    {
      kind: "choice",
      prompt: "Why create a fresh app (and fresh data) for each test?",
      options: ["It's faster", "So one test's bookings can't change another test's result", "Supertest requires it", "To use more memory"],
      answer: 1,
      explanation: "Independent tests pass in any order.",
      hints: ["What if test 1 books Mon 10?", "Test 2 would see it."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", (req, res) => res.status(404).json({}));
request(app).get("/x").expect(200).then(() => console.log("passed"), (e) => console.log("failed:", e.message));
`),
      options: ["failed: expected 200 \"OK\", got 404 \"Not Found\"", "passed", "failed: 404", ERROR],
      explanation: "Supertest rejects with both statuses and their names.",
    },
    {
      kind: "mistake",
      code: js(`
const express = require("express");
const request = require("supertest");
const bookings = [];
const app = express();
app.post("/b", (req, res) => (bookings.push(1), res.status(201).json({ count: bookings.length })));
async function main() {
  const first = await request(app).post("/b");
  const second = await request(app).post("/b");
  console.log(first.body.count, second.body.count);
}
main();
`),
      wrongLine: 3,
      fixed: "const bookings = { push: () => {}, length: 1 };",
      explanation: "Shared module-level data leaks between tests: the second request sees the first's booking. Each test should build its own app and data (createApp(deps)).",
    },
    {
      kind: "choice",
      prompt: "Where should most of your tests be, by count?",
      options: ["End-to-end browser tests", "Unit tests, with fewer integration tests and a handful of end-to-end tests", "Only integration tests", "Manual tests"],
      answer: 1,
      explanation: "The test pyramid: fast tests many, slow tests few.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json());
app.post("/echo", (req, res) => res.status(201).set("X-Id", "7").json(req.body));
request(app).post("/echo").send({ a: 1 }).expect(201).expect("X-Id", "7").then((r) => console.log(r.body, r.headers["x-id"]));
`),
      options: ["{ a: 1 } 7", "{} 7", "{ a: 1 } undefined", ERROR],
      explanation: "expect can check a header too: .expect(name, value).",
    },
    {
      kind: "write",
      prompt: "Write `checkError(res, status, code)` for test helpers: return `\"ok\"` when `res.status` equals `status` and `res.body.error.code` equals `code`; otherwise return a message `\"got <status> <code>\"` (use `res.body?.error?.code`).",
      starter: js(`
function checkError(res, status, code) {
  // your code
}
`) + "\n",
      solution: js(`
function checkError(res, status, code) {
  const got = res.body?.error?.code;
  if (res.status === status && got === code) return "ok";
  return "got " + res.status + " " + got;
}
`),
      tests: [
        { call: 'console.log(checkError({ status: 409, body: { error: { code: "SLOT_TAKEN" } } }, 409, "SLOT_TAKEN"));' },
        { call: 'console.log(checkError({ status: 404, body: { error: "nope" } }, 404, "NOT_FOUND"), checkError({ status: 200, body: {} }, 404, "NOT_FOUND"));' },
        { call: 'console.log(checkError({ status: 400, body: null }, 400, "INVALID"));', hidden: true },
      ],
      explanation: "Small helpers keep many error tests short.",
    },
    {
      kind: "choice",
      prompt: "How do integration tests sign in for protected routes?",
      options: [
        "They can't test protected routes",
        "A helper posts to /api/login (or creates a session in the test database) and returns the cookie to .set(\"Cookie\", …)",
        "They disable auth in tests",
        "They use the tutor's real password",
      ],
      answer: 1,
      explanation: "Test the real auth path; never turn it off.",
    },
    {
      kind: "multi",
      prompt: "Which bugs would integration tests catch that unit tests of services miss?",
      options: ["A route returning 200 instead of 201", "The error handler leaking a stack trace", "A wrong discount calculation inside the service", "express.json() mounted after the routes"],
      answer: [0, 1, 3],
      explanation: "The discount is a service rule: a unit test catches it.",
    },
    {
      kind: "choice",
      prompt: "A test calls `request(app).get(\"/x\").expect(200)` without await or return. What can happen?",
      options: ["Nothing; it always works", "The test finishes before the request, so a failure is never reported", "It runs twice", "It throws a SyntaxError"],
      answer: 1,
      explanation: "Always await (or return) the request.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const RUNNER_NOHOOKS = js(`
// A tiny test runner with Vitest's names.
const tests = [];
const hooks = [];
const test = (name, fn) => tests.push({ name, fn });
const beforeEach = (fn) => hooks.push(fn);
const show = (v) => (v === undefined ? "undefined" : JSON.stringify(v));
function expect(actual) {
  return {
    toBe(expected) {
      if (!Object.is(actual, expected)) throw new Error("expected " + show(expected) + ", got " + show(actual));
    },
    toEqual(expected) {
      if (show(actual) !== show(expected)) throw new Error("expected " + show(expected) + ", got " + show(actual));
    },
  };
}
async function run() {
  let passed = 0;
  for (const t of tests) {
    try {
      // step 1: run the beforeEach hooks here
      await t.fn();
      passed++;
      console.log("✓ " + t.name);
    } catch (e) {
      console.log("✗ " + t.name + ": " + e.message);
    }
  }
  console.log(passed + "/" + tests.length + " passed");
}
`);
const DATA_TOP = js(`
// Stands in for the test database.
const db = { tutors: [] };
const resetDb = () => {
  db.tutors = [];
};
const tutorsRepo = {
  create: (t) => (db.tutors.push(t), t),
  list: (level) => db.tutors.filter((t) => level === undefined || t.level === level),
};
`);
const FACTORY_0 = js(`
// Test data: every field filled in, unique where it must be.
function buildTutor(overrides = {}) {
  return { id: "t1", name: "Tutor", level: 1, rate: 100, ...overrides }; // step 2
}
`);
const FACTORY_2 = js(`
// Test data: every field filled in, unique where it must be.
let seq = 0;
function buildTutor(overrides = {}) {
  seq++;
  return { id: "t" + seq, name: "Tutor " + seq, level: 1, rate: 100, ...overrides };
}
`);
const DATA_TESTS_0 = js(`
beforeEach(() => resetDb());

test("two tutors get different ids", () => {
  const a = tutorsRepo.create(buildTutor());
  const b = tutorsRepo.create(buildTutor());
  expect(a.id === b.id).toBe(false);
});

test("creates a tutor", () => {
  tutorsRepo.create(buildTutor({ name: "Rina" }));
  expect(tutorsRepo.list().length).toBe(1);
});

run();
`);
const DATA_TESTS_3 = js(`
beforeEach(() => resetDb());

test("two tutors get different ids", () => {
  const a = tutorsRepo.create(buildTutor());
  const b = tutorsRepo.create(buildTutor());
  expect(a.id === b.id).toBe(false);
});

test("creates a tutor", () => {
  tutorsRepo.create(buildTutor({ name: "Rina" }));
  expect(tutorsRepo.list().length).toBe(1);
});

test("filters by level", () => {
  tutorsRepo.create(buildTutor({ level: 3 }));
  tutorsRepo.create(buildTutor());
  expect(tutorsRepo.list(3).length).toBe(1);
});

run();
`);
const RUN_HOOKS = RUNNER_NOHOOKS.replace("      // step 1: run the beforeEach hooks here\n", "      for (const hook of hooks) await hook();\n");

const L4: LessonSource = {
  title: "4. Test Data and a Test Database",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Fakes are fast, but your repositories run SQL against Postgres, with constraints, transactions and indexes that a fake doesn't have. Some tests must use a **real database**. That raises two questions: where does it come from, and how do tests avoid tripping over each other's data?",
      "",
      "**You will learn:**",
      "- a separate test database: Docker, Testcontainers, CI services",
      "- resetting between tests: truncate, transactions, fresh schemas",
      "- factories for test data",
      "- why tests that pass alone and fail together are a data problem"
    ),
    md(
      "## A database just for tests",
      "",
      "Never point tests at your development or production database. Give tests their own:",
      "",
      "```bash",
      "# .env.test",
      "DATABASE_URL=\"postgresql://postgres:postgres@localhost:5433/tutorbook_test\"",
      "```",
      "",
      "```ts",
      "// vitest.config.ts",
      "export default defineConfig({",
      "  test: { globalSetup: \"./test/global-setup.ts\", fileParallelism: false },",
      "});",
      "",
      "// test/global-setup.ts: once before all tests",
      "import { execSync } from \"node:child_process\";",
      "export default function setup() {",
      "  execSync(\"npx prisma migrate reset --force --skip-seed\", { env: { ...process.env, DATABASE_URL: process.env.TEST_DATABASE_URL } });",
      "}",
      "```",
      "",
      "Run Postgres with Docker Compose (a `db-test` service on another port), with **Testcontainers** (each test run starts its own throwaway Postgres container), or as a **service** in CI (lesson 5).",
      "",
      "## Clean data for every test",
      "",
      "| Way | How | Trade-off |",
      "| --- | --- | --- |",
      "| Truncate | `TRUNCATE \"Booking\", \"Slot\", \"Tutor\" RESTART IDENTITY CASCADE` in `beforeEach` | simple; tests in one file run one at a time |",
      "| Transaction per test | begin in `beforeEach`, roll back in `afterEach` | fast; awkward when the code opens its own transactions |",
      "| Schema per worker | each parallel worker gets `?schema=test_1`, `test_2`… | parallel; more setup |",
      "",
      "Start with truncate. Whatever you choose, **each test creates the data it needs**. A test that relies on rows another test left behind passes alone and fails in the suite, or the other way round."
    ),
    md(
      "## Factories",
      "",
      "Writing every field of every row in every test is noisy and breaks whenever the schema gains a required column. A **factory** fills in sensible defaults, makes unique values unique, and lets a test override only what it cares about:",
      "",
      "```ts",
      "let seq = 0;",
      "export function buildTutor(overrides: Partial<Prisma.TutorCreateInput> = {}) {",
      "  seq++;",
      "  return { name: `Tutor ${seq}`, email: `tutor${seq}@example.test`, level: 1, rate: 100, ...overrides };",
      "}",
      "export const createTutor = (o = {}) => prisma.tutor.create({ data: buildTutor(o) });",
      "",
      "test(\"filters by level\", async () => {",
      "  await createTutor({ level: 3 });",
      "  await createTutor();",
      "  expect(await tutorsRepo.list({ level: 3 })).toHaveLength(1);",
      "});",
      "```",
      "",
      "The test says only what matters (one tutor at level 3, one not); everything else is noise the factory hides."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Isolated tests and a factory",
      intro: "`db` stands in for the test database. The tests already ask for `resetDb()` before each one, but the runner ignores `beforeEach`, so the second test sees the first test's tutors. " + GUIDED_TAIL,
      starterCode: [RUNNER_NOHOOKS, DATA_TOP, FACTORY_0, DATA_TESTS_0].join("\n\n") + "\n",
      steps: [
        {
          title: "Run beforeEach hooks",
          instructions: "In `run()`, before each test, run every function in `hooks` (await each). The data is now reset between tests: \"creates a tutor\" passes, and \"two tutors get different ids\" still fails, for its real reason: **expected false, got true**.",
          codeChecks: [{ pattern: "for \\(const hook of hooks\\)", message: "Loop over hooks with for (const hook of hooks)." }],
          hints: ["Replace the step 1 comment.", "for (const hook of hooks) await hook();"],
          solution: [RUN_HOOKS, DATA_TOP, FACTORY_0, DATA_TESTS_0].join("\n\n"),
        },
        {
          title: "A factory with unique ids",
          instructions: "Make `buildTutor` count with a `seq` variable outside it: each call adds 1, and the tutor gets `id: \"t\" + seq` and `name: \"Tutor \" + seq`, then the overrides. **2/2 passed**.",
          codeChecks: [{ pattern: "seq\\+\\+", message: "Count with seq++." }],
          hints: ["let seq = 0;", "seq++; return { id: \"t\" + seq, name: \"Tutor \" + seq, level: 1, rate: 100, ...overrides };"],
          solution: [RUN_HOOKS, DATA_TOP, FACTORY_2, DATA_TESTS_0].join("\n\n"),
        },
        {
          title: "A test that says only what matters",
          instructions: "Add a test `\"filters by level\"`: create `buildTutor({ level: 3 })` and a default `buildTutor()`, then expect `tutorsRepo.list(3).length` to be 1. **3/3 passed**.",
          codeChecks: [{ pattern: "level: 3", message: "Create a tutor with buildTutor({ level: 3 })." }],
          hints: ["test(\"filters by level\", () => { … });", "expect(tutorsRepo.list(3).length).toBe(1);"],
          solution: [RUN_HOOKS, DATA_TOP, FACTORY_2, DATA_TESTS_3].join("\n\n"),
        },
      ],
    },
    md(
      "## Summary",
      "",
      "- Tests get their own database, created from migrations, never your dev or prod one.",
      "- Reset between tests (truncate, rollback or a schema each); each test makes its own data.",
      "- Factories give defaults and unique values; tests override only what matters.",
      "- Passing alone but failing together means shared data."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "choice",
      prompt: "Which database should integration tests use?",
      options: ["Production, to be realistic", "Your development database", "A separate test database, rebuilt from migrations", "None"],
      answer: 2,
      explanation: "Tests truncate tables; never let them near real data.",
      hints: ["Tests delete data.", "Its own."],
    },
    {
      kind: "output",
      code: js(`
let seq = 0;
const build = (o = {}) => (seq++, { id: "t" + seq, level: 1, ...o });
const a = build();
const b = build({ level: 3 });
const c = build({ id: "x" });
console.log(a.id, b.id, b.level, c.id, seq);
`),
      options: ["t1 t2 3 x 3", "t1 t2 1 t3 3", "t1 t1 3 x 3", "t0 t1 3 x 2"],
      explanation: "Each call counts; overrides win over defaults (even the id).",
      hints: ["seq goes 1, 2, 3.", "Spread overrides last."],
    },
    {
      kind: "choice",
      prompt: "A test passes alone but fails when the whole suite runs. The usual cause?",
      options: ["A slow computer", "It depends on data (or state) another test created or changed", "Vitest is broken", "Too many tests"],
      answer: 1,
      explanation: "Reset data and let each test make its own.",
      hints: ["What differs between alone and together?", "Other tests' data."],
    },
    {
      kind: "choice",
      prompt: "What does a test data factory give you?",
      options: ["Production data", "Rows with sensible defaults and unique values, overridable per test", "Random failures", "A faster database"],
      answer: 1,
      explanation: "Less noise, fewer breakages when the schema grows.",
      hints: ["Defaults.", "Overrides."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const db = [];
const results = [];
const tests = [
  () => { db.push("rina"); return db.length === 1; },
  () => db.length === 0,
];
for (const t of tests) results.push(t());
db.length = 0;
for (const t of tests.reverse()) results.push(t());
console.log(results.join(" "));
`),
      options: ["true false true true", "true true true true", "true false false true", "false false true true"],
      explanation: "In one order the second test fails, in the other both pass: order-dependent tests caused by shared data.",
    },
    {
      kind: "mistake",
      code: js(`
let seq = 0;
function buildStudent(o = {}) {
  return { email: "student@example.test", name: "Student " + ++seq, ...o };
}
const emails = new Set([buildStudent().email, buildStudent().email]);
console.log(emails.size);
`),
      wrongLine: 3,
      fixed: "  seq++; return { email: \"student\" + seq + \"@example.test\", name: \"Student \" + seq, ...o };",
      explanation: "Every student gets the same email, so a second insert hits the unique constraint. Unique columns need unique defaults.",
    },
    {
      kind: "multi",
      prompt: "Which are ways to give each test clean data in Postgres?",
      options: ["TRUNCATE the tables in beforeEach", "Run each test in a transaction and roll it back", "A separate schema per parallel worker", "Never insert anything"],
      answer: [0, 1, 2],
      explanation: "Each has trade-offs; truncate is the simplest start.",
    },
    {
      kind: "choice",
      prompt: "What does Testcontainers do?",
      options: ["Mocks the database", "Starts real throwaway services (like Postgres) in Docker for a test run", "Runs tests in the browser", "Compresses test output"],
      answer: 1,
      explanation: "Real database, nothing shared, cleaned up afterwards.",
    },
    {
      kind: "write",
      prompt: "Write `createFactory(defaults)` returning a `build(overrides)` function: each call returns `{ ...defaults, id: <n>, ...overrides }` where `n` counts 1, 2, 3… separately for each factory.",
      starter: js(`
function createFactory(defaults) {
  // your code
}
`) + "\n",
      solution: js(`
function createFactory(defaults) {
  let n = 0;
  return (overrides = {}) => {
    n++;
    return { ...defaults, id: n, ...overrides };
  };
}
`),
      tests: [
        { call: 'const tutor = createFactory({ level: 1 }); console.log(tutor(), tutor({ level: 3 }));' },
        { call: 'const a = createFactory({}); const b = createFactory({ x: 1 }); a(); a(); console.log(b(), a());' },
        { call: 'const f = createFactory({ id: 99, n: "x" }); console.log(f(), f({ id: "custom" }));', hidden: true },
      ],
      explanation: "Each factory keeps its own counter in a closure.",
    },
    {
      kind: "choice",
      prompt: "Why run `prisma migrate reset` (or `migrate deploy` on an empty database) before the test suite?",
      options: ["To seed production", "So the test database has exactly the schema the migrations produce, as production will", "To make tests faster", "It's required by Vitest"],
      answer: 1,
      explanation: "Tests then also prove the migrations work.",
    },
    {
      kind: "choice",
      prompt: "A test needs one booking. It creates a student, a tutor, a slot and a booking by hand in 30 lines. How do you improve it?",
      options: ["Use production data", "A createBooking() factory that creates the student, tutor and slot it needs unless given", "Copy it into every test", "Skip the test"],
      answer: 1,
      explanation: "Factories can build their own dependencies.",
    },
    {
      kind: "output",
      code: js(`
const hooks = [];
const beforeEach = (fn) => hooks.push(fn);
let db = [];
beforeEach(() => { db = []; });
beforeEach(() => { db.push("seed"); });
const runTest = (fn) => { hooks.forEach((h) => h()); return fn(); };
console.log(runTest(() => { db.push("a"); return db.join(","); }), runTest(() => db.join(",")));
`),
      options: ["seed,a seed", "a seed", "seed,a seed,a,seed", "seed,a seed,seed"],
      explanation: "Hooks run in order before every test: reset, then seed.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const CI_TOP = js(`
// A pipeline like a GitHub Actions workflow: each job lists the jobs it needs.
const jobs = {
  deploy: { needs: ["build"] },
  build: { needs: ["lint", "typecheck", "test"] },
  test: { needs: ["install"], fails: "2 tests failed" },
  typecheck: { needs: ["install"] },
  lint: { needs: ["install"] },
  install: { needs: [] },
};
`);
const PIPE_0 = js(`
function runPipeline(jobs) {
  const status = {};
  for (const name of Object.keys(jobs)) {
    status[name] = jobs[name].fails ? "failed" : "passed";
    console.log(name, status[name]);
  }
  return status;
}
`);
const PIPE_1 = js(`
function runPipeline(jobs) {
  const status = {};
  const order = [];
  const visit = (name) => {
    if (order.includes(name)) return;
    for (const dep of jobs[name].needs) visit(dep);
    order.push(name);
  };
  Object.keys(jobs).forEach(visit);
  for (const name of order) {
    status[name] = jobs[name].fails ? "failed" : "passed";
    console.log(name, status[name]);
  }
  return status;
}
`);
const PIPE_2 = js(`
function runPipeline(jobs) {
  const status = {};
  const order = [];
  const visit = (name) => {
    if (order.includes(name)) return;
    for (const dep of jobs[name].needs) visit(dep);
    order.push(name);
  };
  Object.keys(jobs).forEach(visit);
  for (const name of order) {
    if (jobs[name].needs.some((dep) => status[dep] !== "passed")) status[name] = "skipped";
    else status[name] = jobs[name].fails ? "failed" : "passed";
    console.log(name, status[name]);
  }
  return status;
}
`);
const PIPE_3 = js(`
function runPipeline(jobs) {
  const status = {};
  const order = [];
  const visit = (name) => {
    if (order.includes(name)) return;
    for (const dep of jobs[name].needs) visit(dep);
    order.push(name);
  };
  Object.keys(jobs).forEach(visit);
  for (const name of order) {
    if (jobs[name].needs.some((dep) => status[dep] !== "passed")) status[name] = "skipped";
    else status[name] = jobs[name].fails ? "failed" : "passed";
    console.log(name, status[name] + (status[name] === "failed" ? ": " + jobs[name].fails : ""));
  }
  const failed = order.filter((name) => status[name] === "failed");
  console.log(failed.length ? "exit 1 (failed: " + failed.join(", ") + ")" : "exit 0");
  return status;
}
`);
const CI_MAIN = js(`
runPipeline(jobs);
`);

const L5: LessonSource = {
  title: "5. Continuous Integration",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Tests only help if they run. **Continuous integration** (CI) runs lint, type checks and tests on every push and pull request, on a clean machine, and blocks merging when something fails. It catches \"works on my laptop\" before it reaches main, and it's the gate every deploy in Chapter 9 goes through.",
      "",
      "**You will learn:**",
      "- a GitHub Actions workflow with a Postgres service",
      "- jobs, `needs`, and failing fast",
      "- lint, format, type check, coverage: what each catches",
      "- branch protection, flaky tests and keeping CI fast"
    ),
    md(
      "## A workflow for the API",
      "",
      "```yaml",
      "# .github/workflows/ci.yml",
      "name: CI",
      "on: [push, pull_request]",
      "jobs:",
      "  test:",
      "    runs-on: ubuntu-latest",
      "    services:",
      "      postgres:",
      "        image: postgres:17",
      "        env: { POSTGRES_PASSWORD: postgres, POSTGRES_DB: tutorbook_test }",
      "        ports: [\"5432:5432\"]",
      "        options: --health-cmd pg_isready --health-interval 5s --health-retries 10",
      "    env:",
      "      DATABASE_URL: postgresql://postgres:postgres@localhost:5432/tutorbook_test",
      "      SESSION_SECRET: test-only-secret",
      "    steps:",
      "      - uses: actions/checkout@v4",
      "      - uses: actions/setup-node@v4",
      "        with: { node-version: 22, cache: npm }",
      "      - run: npm ci",
      "      - run: npm run lint",
      "      - run: npx tsc --noEmit",
      "      - run: npx prisma migrate deploy",
      "      - run: npx vitest run --coverage",
      "```",
      "",
      "- `npm ci` installs exactly what `package-lock.json` says.",
      "- The Postgres **service** gives tests a real, empty database; `migrate deploy` builds the schema from your migrations.",
      "- Secrets for CI live in the repository's **Actions secrets**, never in the YAML.",
      "",
      "On GitHub, turn on **branch protection** for `main`: require the CI check to pass (and a review) before merging."
    ),
    md(
      "## What each check catches",
      "",
      "| Check | Catches | Tool |",
      "| --- | --- | --- |",
      "| Format | style noise in reviews | Prettier, Biome |",
      "| Lint | likely bugs: unused variables, floating promises, `==` | ESLint (`typescript-eslint`), Biome |",
      "| Type check | wrong types, missing fields, null mistakes | `tsc --noEmit` |",
      "| Tests | wrong behaviour | Vitest + Supertest |",
      "| Coverage | code no test runs | `vitest --coverage` (V8) |",
      "| Audit | known vulnerable packages | `npm audit`, Dependabot/Renovate |",
      "",
      "**Coverage** tells you what's *not* tested; a high number doesn't prove the tests are good. A threshold (say 80% lines on `src/modules`) stops it sliding."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A tiny pipeline runner",
      intro: "`jobs` describes a CI workflow; each job lists the jobs it `needs`. The `test` job fails. Right now the runner goes through them in the order they're written, so `deploy` runs first, and it runs even though tests fail. " + GUIDED_TAIL,
      starterCode: [CI_TOP, PIPE_0, CI_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Respect needs",
          instructions: "Work out an order where every job comes after the jobs it needs: a `visit(name)` function that first visits each of the job's needs, then adds the job to `order` (if it isn't there yet). Visit every job, then run them in `order`. The output starts with **install passed** and ends with **deploy passed**: still wrong, since deploy shouldn't run when tests fail.",
          codeChecks: [{ pattern: "function visit|const visit", message: "Write a visit function." }],
          hints: ["const visit = (name) => { if (order.includes(name)) return; for (const dep of jobs[name].needs) visit(dep); order.push(name); };", "Object.keys(jobs).forEach(visit);"],
          solution: [CI_TOP, PIPE_1, CI_MAIN].join("\n\n"),
        },
        {
          title: "Skip after a failure",
          instructions: "A job whose needs didn't all pass is `skipped`, not run. **build skipped** and **deploy skipped**.",
          codeChecks: [{ pattern: "skipped", message: "Mark jobs whose needs didn't pass as skipped." }],
          hints: ["if (jobs[name].needs.some((dep) => status[dep] !== \"passed\")) status[name] = \"skipped\";", "A skipped job also makes the jobs after it skip."],
          solution: [CI_TOP, PIPE_2, CI_MAIN].join("\n\n"),
        },
        {
          title: "Report and exit code",
          instructions: "Show why a job failed (`test failed: 2 tests failed`), and end with the exit code CI uses: **exit 1 (failed: test)**, or `exit 0` when nothing failed.",
          codeChecks: [{ pattern: "exit 1", message: "Print exit 1 when something failed." }],
          hints: ["status[name] + (status[name] === \"failed\" ? \": \" + jobs[name].fails : \"\")", "const failed = order.filter((name) => status[name] === \"failed\");"],
          solution: [CI_TOP, PIPE_3, CI_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Keeping CI useful",
      "",
      "- **Fast:** cache dependencies, run independent jobs in parallel, keep slow end-to-end tests few. A 5-minute CI gets run; a 40-minute one gets skipped.",
      "- **Flaky tests** (pass, fail, pass with no change) destroy trust. Fix or quarantine them at once; the usual causes are real time, shared data and unawaited promises.",
      "- **Same commands locally:** `npm run check` doing lint + types + tests, so CI never surprises you.",
      "",
      "## On your laptop: TutorBook API v3",
      "",
      "1. **Unit tests** for the booking service (24-hour rule, taken slots, cancellations) with fakes, and for `can()`.",
      "2. **Integration tests** with Supertest against a test database (Docker Compose `db-test`, truncate in `beforeEach`, factories): sign in, list tutors with filters, book (201, 400, 401, 409), cancel someone else's booking (404).",
      "3. **CI:** the workflow above on GitHub, with branch protection on `main`.",
      "",
      "**Done when:** `npm test` passes locally from a fresh clone, the CI badge is green, and a pull request that breaks a test can't be merged.",
      "",
      "## Summary",
      "",
      "- CI runs lint, types and tests on every push, with a real Postgres service.",
      "- Jobs run after what they need; failures stop what follows.",
      "- Branch protection makes CI a gate, not a suggestion.",
      "- Fast, deterministic tests keep CI trusted."
    ),
  ],
};

const P5: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "choice",
      prompt: "What does continuous integration do?",
      options: ["Deploys every hour", "Runs checks (lint, types, tests) automatically on every push and pull request", "Writes tests for you", "Backs up the database"],
      answer: 1,
      explanation: "On a clean machine, every time.",
      hints: ["When does it run?", "Every push."],
    },
    {
      kind: "choice",
      prompt: "Why `npm ci` instead of `npm install` in CI?",
      options: ["It's faster to type", "It installs exactly the versions in package-lock.json, and fails if they don't match package.json", "It skips devDependencies", "It updates packages"],
      answer: 1,
      explanation: "Reproducible installs.",
      hints: ["Lockfile.", "Exact versions."],
    },
    {
      kind: "output",
      code: js(`
const needs = { deploy: ["build"], build: ["test"], test: [] };
const order = [];
const visit = (n) => { if (order.includes(n)) return; needs[n].forEach(visit); order.push(n); };
visit("deploy");
console.log(order);
`),
      options: ["[ 'test', 'build', 'deploy' ]", "[ 'deploy', 'build', 'test' ]", "[ 'deploy' ]", "[ 'build', 'test', 'deploy' ]"],
      explanation: "Dependencies first: a depth-first visit.",
      hints: ["What does deploy need?", "build, which needs test."],
    },
    {
      kind: "choice",
      prompt: "Where do secrets for CI (like a test API key) belong?",
      options: ["In the workflow YAML", "In the repository's encrypted Actions secrets", "In the README", "In a commit message"],
      answer: 1,
      explanation: "Referenced as ${{ secrets.NAME }}.",
      hints: ["Not in files.", "GitHub secrets."],
    },
  ],
  check: [
    {
      kind: "multi",
      prompt: "Which does each check catch? Pick the true pairs.",
      options: ["tsc --noEmit → a missing property on an object", "ESLint → a promise that's never awaited (with typescript-eslint)", "Prettier → a wrong status code", "Coverage → files no test runs"],
      answer: [0, 1, 3],
      explanation: "Prettier only formats.",
    },
    {
      kind: "choice",
      prompt: "What does branch protection with a required status check do?",
      options: ["Hides the branch", "Blocks merging into main until the CI check passes", "Deletes failing branches", "Runs CI faster"],
      answer: 1,
      explanation: "The gate.",
    },
    {
      kind: "output",
      code: js(`
const covered = { "bookings.service.ts": [45, 50], "tutors.service.ts": [10, 40], "app.ts": [20, 20] };
let hit = 0, total = 0;
for (const [h, t] of Object.values(covered)) { hit += h; total += t; }
const low = Object.entries(covered).filter(([, [h, t]]) => h / t < 0.8).map(([f]) => f);
console.log(Math.round((hit / total) * 100) + "%", low);
`),
      options: ["68% [ 'tutors.service.ts' ]", "75% [ 'tutors.service.ts' ]", "68% []", "90% [ 'tutors.service.ts' ]"],
      explanation: "75 of 110 lines; tutors.service.ts is at 25%.",
    },
    {
      kind: "mistake",
      code: js(`
const steps = [["lint", true], ["test", false], ["build", true]];
let exitCode = 0;
for (const [name, ok] of steps) {
  console.log(name, ok ? "ok" : "failed");
  if (!ok) exitCode = 0;
}
console.log("exit", exitCode);
`),
      wrongLine: 5,
      fixed: "  if (!ok) exitCode = 1;",
      explanation: "A failure must set a non-zero exit code, or CI reports green.",
    },
    {
      kind: "choice",
      prompt: "A test fails one run in ten with no code change. What do you do?",
      options: ["Retry CI until it's green", "Treat it as a bug: find the cause (real time, shared data, an unawaited promise) and fix or quarantine it now", "Delete the test", "Ignore it"],
      answer: 1,
      explanation: "Flaky tests teach everyone to ignore red.",
    },
    {
      kind: "write",
      prompt: "Write `nextJobs(needs, done)`: given `needs` (job → array of jobs it needs) and an array `done` of finished jobs, return the jobs not done yet whose needs are all done, sorted by name. These can run in parallel.",
      starter: js(`
function nextJobs(needs, done) {
  // your code
}
const needs = { install: [], lint: ["install"], test: ["install"], build: ["lint", "test"] };
`) + "\n",
      solution: js(`
function nextJobs(needs, done) {
  return Object.keys(needs)
    .filter((job) => !done.includes(job) && needs[job].every((d) => done.includes(d)))
    .sort();
}
const needs = { install: [], lint: ["install"], test: ["install"], build: ["lint", "test"] };
`),
      tests: [
        { call: "console.log(nextJobs(needs, []), nextJobs(needs, [\"install\"]));" },
        { call: "console.log(nextJobs(needs, [\"install\", \"lint\"]), nextJobs(needs, [\"install\", \"lint\", \"test\"]));" },
        { call: "console.log(nextJobs(needs, [\"install\", \"lint\", \"test\", \"build\"]), nextJobs({ a: [], b: [] }, []));", hidden: true },
      ],
      explanation: "That's how CI runs lint and test at the same time.",
    },
    {
      kind: "choice",
      prompt: "Coverage is 95%. Does that mean the API is well tested?",
      options: ["Yes, certainly", "Not necessarily: lines ran, but the tests might not check the right results; coverage shows gaps, not quality", "Coverage can't be over 90%", "Only if it's 100%"],
      answer: 1,
      explanation: "A test without good assertions still covers lines.",
    },
    {
      kind: "choice",
      prompt: "Why give the CI job a Postgres service instead of using fakes only?",
      options: ["Fakes are illegal in CI", "So integration tests run against a real database built from your migrations, as production is", "Postgres makes CI faster", "GitHub requires it"],
      answer: 1,
      explanation: "Constraints, SQL and migrations get tested too.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "choice",
    prompt: "Which test is fastest and most numerous in a healthy suite?",
    options: ["End-to-end browser tests", "Unit tests", "Manual QA", "Load tests"],
    answer: 1,
    explanation: "The base of the test pyramid.",
  },
  {
    kind: "output",
    code: js(`
const show = (v) => JSON.stringify(v);
const toBe = (a, b) => (Object.is(a, b) ? "pass" : "expected " + show(b) + ", got " + show(a));
console.log(toBe(2 + 2, 4), "|", toBe({ a: 1 }, { a: 1 }), "|", toBe(NaN, NaN));
`),
    options: ["pass | expected {\"a\":1}, got {\"a\":1} | pass", "pass | pass | pass", "pass | expected {\"a\":1}, got {\"a\":1} | expected null, got null", "pass | pass | expected null, got null"],
    explanation: "Two objects are never the same object (use toEqual); Object.is treats NaN as NaN.",
  },
  {
    kind: "choice",
    prompt: "What are the three parts of a well-shaped test?",
    options: ["Setup, teardown, deploy", "Arrange, act, assert", "Mock, spy, stub", "Lint, build, test"],
    answer: 1,
    explanation: "Prepare inputs, do the thing, check the result.",
  },
  {
    kind: "multi",
    prompt: "\"Bookings close 24 hours before the session.\" Which test inputs are worth having?",
    options: ["Exactly 24 hours ahead", "23 hours 59 minutes ahead", "25 hours ahead", "The colour of the slot"],
    answer: [0, 1, 2],
    explanation: "At, just below and above the boundary.",
  },
  {
    kind: "choice",
    prompt: "Which Vitest matcher checks that an object has at least some given fields?",
    options: ["toBe", "toMatchObject", "toThrow", "toHaveLength"],
    answer: 1,
    explanation: "Extra fields are allowed with toMatchObject.",
  },
  {
    kind: "output",
    code: js(`
function fn() { const f = (...a) => { f.calls.push(a); return "sent"; }; f.calls = []; return f; }
const notify = fn();
const service = { cancel: (id, n) => (id.startsWith("b") ? n("Cancelled " + id) : "refused") };
console.log(service.cancel("b7", notify), service.cancel("x1", notify), notify.calls);
`),
    options: ["sent refused [ [ 'Cancelled b7' ] ]", "sent sent [ [ 'Cancelled b7' ], [ 'Cancelled x1' ] ]", "sent refused []", "refused refused []"],
    explanation: "Only the valid cancellation notifies; the spy shows exactly that.",
  },
  {
    kind: "choice",
    prompt: "Which double is `clock: () => 0`?",
    options: ["A fake", "A stub", "A spy", "A container"],
    answer: 1,
    explanation: "It returns a canned answer.",
  },
  {
    kind: "choice",
    prompt: "Why is vi.mock(\"../mailer\") considered a last resort?",
    options: ["It doesn't work", "It replaces modules behind the scenes: tests couple to file paths and it's easy to mock too much", "It's slow", "It can't mock functions"],
    answer: 1,
    explanation: "Injected dependencies are clearer.",
  },
  {
    kind: "mistake",
    code: js(`
const show = (v) => JSON.stringify(v);
const toBe = (a, b) => { if (!Object.is(a, b)) throw new Error("expected " + show(b) + ", got " + show(a)); };
const toEqual = (a, b) => { if (show(a) !== show(b)) throw new Error("expected " + show(b) + ", got " + show(a)); };
const levels = (tutors) => tutors.map((t) => t.level);
try {
  toBe(levels([{ level: 1 }, { level: 2 }]), [1, 2]);
  console.log("✓ levels");
} catch (e) {
  console.log("✗ levels: " + e.message);
}
`),
    wrongLine: 6,
    fixed: "  toEqual(levels([{ level: 1 }, { level: 2 }]), [1, 2]);",
    explanation: "toBe checks it's the very same array; a new array with the same items needs toEqual.",
  },
  {
    kind: "choice",
    prompt: "What does Supertest's `.expect(201)` do when the status is 200?",
    options: ["Nothing", "Rejects the request's promise with an error naming both statuses", "Changes the status to 201", "Logs a warning"],
    answer: 1,
    explanation: "So the test fails with a clear message.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json());
app.post("/api/bookings", (req, res) => {
  if (!req.body?.slot) return res.status(400).json({ error: { code: "INVALID", fields: { slot: ["Required"] } } });
  res.status(201).json({ id: "b1" });
});
async function main() {
  const bad = await request(app).post("/api/bookings").send({}).expect(400);
  const good = await request(app).post("/api/bookings").send({ slot: "Mon" }).expect(201);
  console.log(bad.body.error.fields.slot[0], good.body.id);
}
main();
`),
    options: ["Required b1", "INVALID b1", "undefined b1", ERROR],
    explanation: "Both expectations pass; the test reads the field error.",
  },
  {
    kind: "choice",
    prompt: "Where should integration tests get their app from?",
    options: ["A running server on port 3000", "createApp(deps) with test dependencies, passed to Supertest", "Production", "The browser"],
    answer: 1,
    explanation: "No port, fresh per test.",
  },
  {
    kind: "multi",
    prompt: "Which are signs of test data trouble?",
    options: ["Tests pass alone but fail in the full run", "Tests fail when run in a different order", "Every test creates the rows it needs", "A unique-constraint error from a factory default"],
    answer: [0, 1, 3],
    explanation: "Creating your own data is the cure, not the problem.",
  },
  {
    kind: "choice",
    prompt: "What's the simplest way to give every integration test empty tables in Postgres?",
    options: ["Drop the database after each test", "TRUNCATE the tables (RESTART IDENTITY CASCADE) in beforeEach", "Use production", "Never insert"],
    answer: 1,
    explanation: "Quick and reliable for most suites.",
  },
  {
    kind: "write",
    prompt: "Write `buildBooking(overrides)` using a counter: each call returns `{ id: \"b<n>\", studentId: \"s<n>\", slot: \"Mon 10\", status: \"BOOKED\", ...overrides }` with n = 1, 2, 3…",
    starter: js(`
function buildBooking(overrides = {}) {
  // your code
}
`) + "\n",
    solution: js(`
let n = 0;
function buildBooking(overrides = {}) {
  n++;
  return { id: "b" + n, studentId: "s" + n, slot: "Mon 10", status: "BOOKED", ...overrides };
}
`),
    tests: [
      { call: "console.log(buildBooking(), buildBooking({ status: \"CANCELLED\" }));" },
      { call: "buildBooking(); console.log(buildBooking({ slot: \"Tue 9\" }).id);" },
      { call: "console.log(buildBooking({ id: \"x\" }).id, buildBooking().studentId);", hidden: true },
    ],
    explanation: "Defaults for everything; overrides for what the test is about.",
  },
  {
    kind: "choice",
    prompt: "Which database should `npm test` use?",
    options: ["DATABASE_URL from .env (development)", "A separate test database (e.g. TEST_DATABASE_URL), rebuilt from migrations", "Production read replica", "SQLite always"],
    answer: 1,
    explanation: "Tests wipe tables: keep them away from data you care about.",
  },
  {
    kind: "output",
    code: js(`
const hooks = [];
const beforeEach = (f) => hooks.push(f);
let state;
beforeEach(() => { state = { count: 0 }; });
const results = [];
for (const t of [() => ++state.count, () => ++state.count]) { hooks.forEach((h) => h()); results.push(t()); }
console.log(results);
`),
    options: ["[ 1, 1 ]", "[ 1, 2 ]", "[ 0, 0 ]", "[ 2, 2 ]"],
    explanation: "Fresh state before each test makes them independent.",
  },
  {
    kind: "choice",
    prompt: "What does CI's \"services: postgres\" give your workflow?",
    options: ["A production database", "A real Postgres container for the job's tests", "A backup", "Faster npm installs"],
    answer: 1,
    explanation: "Started before the steps, removed after.",
  },
  {
    kind: "choice",
    prompt: "Which command builds the test database's schema in CI?",
    options: ["npx prisma migrate dev", "npx prisma migrate deploy", "npx prisma studio", "npx prisma db pull"],
    answer: 1,
    explanation: "deploy applies existing migrations without creating new ones or prompting.",
  },
  {
    kind: "multi",
    prompt: "Which steps belong in the API's CI workflow?",
    options: ["npm ci", "npm run lint", "npx tsc --noEmit", "npx prisma migrate reset on production"],
    answer: [0, 1, 2],
    explanation: "Never touch production from tests.",
  },
  {
    kind: "blanks",
    prompt: "Fill in the Supertest chain that posts JSON and expects 201.",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json());
app.post("/b", (req, res) => res.status(201).json(req.body));
request(app).[___]("/b").[___]({ slot: "Mon" }).[___](201).then((r) => console.log(r.body.slot));
`),
    answers: [["post"], ["send"], ["expect"]],
    explanation: "post, send the body, expect the status.",
  },
  {
    kind: "choice",
    prompt: "Why turn on branch protection for main?",
    options: ["To hide main", "So pull requests can't be merged until required checks (CI) pass", "To make CI faster", "To prevent all commits"],
    answer: 1,
    explanation: "CI becomes a gate.",
  },
  {
    kind: "choice",
    prompt: "A test uses `new Date()` and fails every weekend. The fix?",
    options: ["Don't run tests on weekends", "Control time: pass a clock or use fake timers with a fixed date", "Delete the test", "Retry it"],
    answer: 1,
    explanation: "Tests must not depend on when they run.",
  },
  {
    kind: "choice",
    prompt: "What does a coverage report show best?",
    options: ["That the code is correct", "Which code no test executes", "How fast tests run", "Security problems"],
    answer: 1,
    explanation: "Gaps, not quality.",
  },
  {
    kind: "choice",
    prompt: "When you fix a bug, what's the first step?",
    options: ["Deploy the fix", "Write a test that reproduces the bug and fails", "Increase coverage", "Close the issue"],
    answer: 1,
    explanation: "Then fix it and watch the test pass.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "output",
    code: js(`
const tests = [];
const test = (name, fn) => tests.push({ name, fn });
const expect = (a) => ({ toBe: (b) => { if (a !== b) throw new Error(a + " != " + b); } });
let total = 0;
test("adds", () => { total += 2; expect(total).toBe(2); });
test("adds again", () => { total += 3; expect(total).toBe(3); });
async function run(list) {
  const out = [];
  for (const t of list) { try { await t.fn(); out.push("✓"); } catch (e) { out.push("✗ " + e.message); } }
  return out.join(", ");
}
run(tests).then(console.log);
`),
    options: ["✓, ✗ 5 != 3", "✓, ✓", "✗ 2 != 2, ✓", "✓, ✗ 3 != 5"],
    explanation: "The second test depends on state the first left behind.",
  },
  {
    kind: "mistake",
    code: js(`
const tutors = [{ id: "rina", rate: 120 }];
function raiseRates(list, pct) {
  for (const t of list) t.rate = Math.round(t.rate * (1 + pct / 100));
  return list;
}
const test1 = raiseRates(tutors, 10)[0].rate === 132;
const test2 = raiseRates(tutors, 0)[0].rate === 120;
console.log(test1, test2);
`),
    wrongLine: 3,
    fixed: "  return list.map((t) => ({ ...t, rate: Math.round(t.rate * (1 + pct / 100)) }));",
    explanation: "The function changes the shared fixture, so the second test sees the first test's raise. Return new objects (or give each test its own data).",
  },
  {
    kind: "write",
    prompt: "Write `runTests(tests)`, an async runner: `tests` is an array of `{ name, fn }`; run each in order (awaiting it), and return `{ passed, failed: [names] }`. A test fails when it throws or rejects.",
    starter: js(`
async function runTests(tests) {
  // your code
}
`) + "\n",
    solution: js(`
async function runTests(tests) {
  let passed = 0;
  const failed = [];
  for (const t of tests) {
    try {
      await t.fn();
      passed++;
    } catch (e) {
      failed.push(t.name);
    }
  }
  return { passed, failed };
}
`),
    tests: [
      { call: 'runTests([{ name: "a", fn: () => 1 }, { name: "b", fn: () => { throw new Error("x"); } }]).then(console.log);' },
      { call: 'runTests([{ name: "async ok", fn: async () => 1 }, { name: "async bad", fn: async () => { throw new Error("y"); } }]).then(console.log);' },
      { call: "runTests([]).then(console.log);", hidden: true },
    ],
    explanation: "await turns a rejection into a throw the try can catch.",
  },
  {
    kind: "choice",
    prompt: "A unit test for the booking service mocks repo.create, repo.findSlot, clock and notify, and asserts each was called with exact arguments in order. A teammate refactors to a single repo.bookSlot call; behaviour is the same. What happens, and what's better?",
    options: [
      "Nothing breaks",
      "The test breaks though nothing is wrong; use a fake repository and assert on outcomes (the booking exists, one notification)",
      "The refactor is wrong",
      "Add more mocks",
    ],
    answer: 1,
    explanation: "Over-mocked tests freeze the implementation.",
  },
  {
    kind: "output",
    code: js(`
let now = 1000;
const clock = () => now;
const HOUR = 100;
const canCancel = (b, clock) => b.startsAt - clock() >= 24 * HOUR;
const b = { startsAt: 1000 + 24 * HOUR };
const r = [canCancel(b, clock)];
now += 1;
r.push(canCancel(b, clock));
now = 0;
r.push(canCancel(b, clock));
console.log(r);
`),
    options: ["[ true, false, true ]", "[ true, true, true ]", "[ false, false, true ]", "[ true, false, false ]"],
    explanation: "Exactly 24 hours is allowed; one tick later isn't; a stub clock lets the test check both edges.",
  },
  {
    kind: "multi",
    prompt: "Which make a test flaky?",
    options: ["Reading the real clock", "Depending on test order through shared data", "A missing await on a promise", "Using a factory with unique values"],
    answer: [0, 1, 2],
    explanation: "Factories with unique values prevent flakiness.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
function createApp({ tutors }) {
  const app = express();
  app.get("/api/tutors", (req, res) => res.json(tutors.filter((t) => !req.query.level || t.level === Number(req.query.level))));
  return app;
}
async function main() {
  const app = createApp({ tutors: [{ id: "a", level: 1 }, { id: "b", level: 2 }, { id: "c", level: 2 }] });
  const all = await request(app).get("/api/tutors").expect(200);
  const two = await request(app).get("/api/tutors").query({ level: 2 }).expect(200);
  console.log(all.body.length, two.body.map((t) => t.id));
}
main();
`),
    options: ["3 [ 'b', 'c' ]", "3 []", "2 [ 'b', 'c' ]", "3 [ 'a', 'b', 'c' ]"],
    explanation: "Query strings are text, so the route converts level with Number.",
  },
  {
    kind: "choice",
    prompt: "Integration tests use createApp(memoryDeps()) only, never a database. What can slip through?",
    options: [
      "Nothing",
      "SQL errors, missing indexes, unique constraints and migration mistakes that the in-memory fakes don't have",
      "Status codes",
      "Validation errors",
    ],
    answer: 1,
    explanation: "Some tests must run the real repositories against Postgres.",
  },
  {
    kind: "mistake",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/api/me", (req, res) => res.status(401).json({ error: "Sign in first" }));
async function testMe() {
  const r = await request(app).get("/api/me");
  return r.body ? "✓ passes" : "✗ fails";
}
testMe().then(console.log);
`),
    wrongLine: 7,
    fixed: "  return r.status === 200 && r.body.id ? \"✓ passes\" : \"✗ fails\";",
    explanation: "The test only checks that some body came back, so a 401 \"passes\". Assert the status and the content.",
  },
  {
    kind: "write",
    prompt: "Write `signInCookie(setCookieHeaders)` for test helpers: given a response's `set-cookie` array (like `[\"sid=s1; Path=/; HttpOnly\", \"theme=dark; Path=/\"]`), return the `Cookie` header to send back: only the `name=value` parts, joined with `\"; \"`. Missing header → `\"\"`.",
    starter: js(`
function signInCookie(setCookieHeaders) {
  // your code
}
`) + "\n",
    solution: js(`
function signInCookie(setCookieHeaders) {
  return (setCookieHeaders ?? []).map((c) => c.split(";")[0]).join("; ");
}
`),
    tests: [
      { call: 'console.log(signInCookie(["sid=s1; Path=/; HttpOnly", "theme=dark; Path=/"]));' },
      { call: 'console.log(JSON.stringify(signInCookie(undefined)), signInCookie(["a=1"]));' },
      { call: 'console.log(signInCookie(["sid=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT"]));', hidden: true },
    ],
    explanation: "Then: request(app).get(\"/api/me\").set(\"Cookie\", signInCookie(login.headers[\"set-cookie\"])).",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json());
const sessions = new Map();
app.post("/login", (req, res) => { sessions.set("s1", req.body.email); res.cookie("sid", "s1").json({ ok: true }); });
app.get("/me", (req, res) => {
  const sid = (req.get("Cookie") ?? "").replace("sid=", "");
  return sessions.has(sid) ? res.json({ email: sessions.get(sid) }) : res.status(401).json({});
});
async function main() {
  const login = await request(app).post("/login").send({ email: "ana@example.test" });
  const cookie = login.headers["set-cookie"][0].split(";")[0];
  const me = await request(app).get("/me").set("Cookie", cookie).expect(200);
  const anon = await request(app).get("/me");
  console.log(cookie, me.body.email, anon.status);
}
main();
`),
    options: ["sid=s1 ana@example.test 401", "sid=s1; Path=/ ana@example.test 401", "sid=s1 undefined 200", "s1 ana@example.test 401"],
    explanation: "The test signs in through the real route and reuses the cookie.",
  },
  {
    kind: "choice",
    prompt: "Your test suite truncates tables in beforeEach, and Vitest runs test files in parallel against one database. What goes wrong, and a fix?",
    options: [
      "Nothing",
      "One file's truncate wipes another file's data mid-test; run files one at a time (fileParallelism: false) or give each worker its own schema/database",
      "Truncate is too slow",
      "Vitest can't run in parallel",
    ],
    answer: 1,
    explanation: "Shared database + parallel workers = interference.",
  },
  {
    kind: "output",
    code: js(`
let seq = 0;
const tutor = (o = {}) => (seq++, { id: "t" + seq, email: "t" + seq + "@example.test", ...o });
const booking = (o = {}) => { const t = o.tutor ?? tutor(); seq++; return { id: "b" + seq, tutorId: t.id, ...o, tutor: undefined }; };
const rina = tutor({ id: "rina" });
const b1 = booking({ tutor: rina });
const b2 = booking();
console.log(b1.tutorId, b1.id, b2.tutorId, b2.id);
`),
    options: ["rina b2 t3 b4", "rina b1 t1 b2", "rina b2 t2 b3", "t1 b2 t3 b4"],
    explanation: "One shared counter: rina is 1, b1 is 2, b2's own tutor is 3, b2 is 4.",
  },
  {
    kind: "choice",
    prompt: "Which Vitest feature runs setup once before all test files (like migrating the test database)?",
    options: ["beforeEach", "globalSetup in vitest.config", "afterAll", "test.only"],
    answer: 1,
    explanation: "beforeEach runs before every test; globalSetup once per run.",
  },
  {
    kind: "mistake",
    code: js(`
const jobs = [{ name: "lint", ok: true }, { name: "test", ok: false }];
function exitCode(jobs) {
  return jobs.some((j) => j.ok) ? 0 : 1;
}
console.log("exit", exitCode(jobs));
`),
    wrongLine: 3,
    fixed: "  return jobs.every((j) => j.ok) ? 0 : 1;",
    explanation: "some() passes when any job passed. CI must fail when any job failed: every job must pass.",
  },
  {
    kind: "choice",
    prompt: "CI takes 35 minutes and developers stop waiting for it. Which changes help most?",
    options: [
      "Remove the tests",
      "Cache dependencies, run lint/types/tests in parallel jobs, move slow end-to-end tests to a nightly run, and fix slow tests",
      "Run CI only on Fridays",
      "Buy faster laptops",
    ],
    answer: 1,
    explanation: "Fast feedback keeps CI respected.",
  },
  {
    kind: "multi",
    prompt: "Which should a pull request's CI check include for TutorBook API?",
    options: ["Lint and type check", "Unit and integration tests with Postgres", "Applying migrations to an empty database", "Deploying to production"],
    answer: [0, 1, 2],
    explanation: "Deploys happen after merge (Chapter 9).",
  },
  {
    kind: "output",
    code: js(`
const needs = { install: [], lint: ["install"], test: ["install"], build: ["lint", "test"], deploy: ["build"] };
const fails = new Set(["lint"]);
const status = {};
for (const job of ["install", "lint", "test", "build", "deploy"]) {
  status[job] = needs[job].some((d) => status[d] !== "passed") ? "skipped" : fails.has(job) ? "failed" : "passed";
}
console.log(Object.values(status).join(" "));
`),
    options: ["passed failed passed skipped skipped", "passed failed skipped skipped skipped", "passed failed passed passed passed", "passed failed passed failed skipped"],
    explanation: "test only needs install, so it still runs; build needs lint, so it's skipped, and so is deploy.",
  },
  {
    kind: "choice",
    prompt: "A test sends real emails through the provider on every run. What's wrong?",
    options: ["Nothing", "Tests become slow, flaky and costly, and may email real people; inject a fake mailer (and test the real adapter separately, rarely)", "Emails can't be tested", "It improves coverage"],
    answer: 1,
    explanation: "Keep tests self-contained.",
  },
  {
    kind: "write",
    prompt: "Write `coverageGate(files, min)`: `files` maps file names to `[coveredLines, totalLines]`. Return `{ percent, ok, below }`: the overall percentage rounded to a whole number, whether it's at least `min`, and the names of files under `min` percent on their own, sorted.",
    starter: js(`
function coverageGate(files, min) {
  // your code
}
`) + "\n",
    solution: js(`
function coverageGate(files, min) {
  let hit = 0;
  let total = 0;
  const below = [];
  for (const [name, [h, t]] of Object.entries(files)) {
    hit += h;
    total += t;
    if ((h / t) * 100 < min) below.push(name);
  }
  const percent = Math.round((hit / total) * 100);
  return { percent, ok: percent >= min, below: below.sort() };
}
`),
    tests: [
      { call: 'console.log(coverageGate({ "a.ts": [8, 10], "b.ts": [10, 10] }, 80));' },
      { call: 'console.log(coverageGate({ "z.ts": [1, 10], "a.ts": [5, 10], "m.ts": [10, 10] }, 80));' },
      { call: 'console.log(coverageGate({ "x.ts": [79, 100] }, 80), coverageGate({ "x.ts": [80, 100] }, 80));', hidden: true },
    ],
    explanation: "What vitest --coverage thresholds do for you.",
  },
  {
    kind: "choice",
    prompt: "Why run `npx prisma migrate deploy` in CI rather than creating tables some other way?",
    options: ["It's faster", "It proves your committed migrations build the schema the code expects, exactly as the production deploy will", "Prisma requires CI", "It seeds data"],
    answer: 1,
    explanation: "CI checks the migrations too.",
  },
  {
    kind: "choice",
    prompt: "An integration test for \"cancel someone else's booking\" expects 404. Why test this case specifically?",
    options: ["404 is rare", "Broken access control is the most common serious API bug; a test locks the rule in", "It's the happy path", "To raise coverage only"],
    answer: 1,
    explanation: "Security rules deserve tests as much as features.",
  },
  {
    kind: "choice",
    prompt: "Which is the best order to work in when adding \"students can cancel up to 24 hours before\"?",
    options: [
      "Code, deploy, then maybe tests",
      "Write the service tests (allowed at 24 h, refused at 23 h 59), make them pass, add an integration test for the route, push and let CI check",
      "Integration tests only",
      "Manual testing only",
    ],
    answer: 1,
    explanation: "Small, tested steps.",
  },
  {
    kind: "output",
    code: js(`
const runs = [true, true, false, true, true, true, false, true, true, true];
const passRate = runs.filter(Boolean).length / runs.length;
const verdict = passRate === 1 ? "stable" : passRate === 0 ? "broken" : "flaky";
console.log(passRate, verdict);
`),
    options: ["0.8 flaky", "0.8 stable", "8 flaky", "0.2 broken"],
    explanation: "Same code, different results: flaky. Fix it, don't retry it.",
  },
  {
    kind: "choice",
    prompt: "What's the point of `npm run check` (lint + types + tests) in package.json?",
    options: ["Nothing", "Developers run locally exactly what CI runs, so CI rarely surprises them", "It deploys", "It skips CI"],
    answer: 1,
    explanation: "One command, same checks everywhere.",
  },
];

export const BACKEND_CH8: JsChapter = {
  course: COURSE_B,
  chapterTitle: "Chapter 8: Testing and Quality",
  lessons: [P1, P2, P3, P4, P5],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
