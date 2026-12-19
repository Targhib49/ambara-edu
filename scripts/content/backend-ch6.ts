/**
 * Backend Development with Node.js, Express and Prisma — Chapter 6: Modern
 * Backend Architecture (Dec 2026). Built by scripts/setup-fullstack-chapter.ts b6.
 *
 * Refactoring steps keep the output the same, so they are told apart from the
 * code before them by codeChecks (a step passes only when its output matches
 * and its code checks pass). Programs use the mini Express, supertest and Zod.
 */
import { ERROR, GUIDED_TAIL, COURSE_B, js, md, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

// ───────────────────────────────────────────────────────────── Lesson 1

const LAYER_TOP = js(`
const express = require("express");
const request = require("supertest");

const rows = [{ id: "b1", tutorId: "rina", slot: "Mon 10" }];
const app = express();
app.use(express.json());
`);
const LAYER_FAT = js(`
app.post("/bookings", (req, res) => {
  const { tutorId, slot } = req.body ?? {};
  if (!tutorId || !slot) return res.status(400).json({ error: "tutorId and slot are required" });
  if (rows.some((b) => b.tutorId === tutorId && b.slot === slot)) return res.status(409).json({ error: "Slot taken" });
  const booking = { id: "b" + (rows.length + 1), tutorId, slot };
  rows.push(booking);
  res.status(201).json(booking);
});
`);
const LAYER_REPO = js(`
// Repository: the only code that touches the data.
const bookingsRepo = {
  async findBySlot(tutorId, slot) {
    return rows.find((b) => b.tutorId === tutorId && b.slot === slot) ?? null;
  },
  async create(data) {
    const booking = { id: "b" + (rows.length + 1), ...data };
    rows.push(booking);
    return booking;
  },
};
`);
const LAYER_ERRORS = js(`
class ValidationError extends Error {}
class ConflictError extends Error {}
`);
const LAYER_SERVICE = js(`
// Service: the rules. No req, no res, no status codes.
const bookingsService = {
  async book({ tutorId, slot }) {
    if (!tutorId || !slot) throw new ValidationError("tutorId and slot are required");
    if (await bookingsRepo.findBySlot(tutorId, slot)) throw new ConflictError("Slot taken");
    return bookingsRepo.create({ tutorId, slot });
  },
};
`);
const LAYER_ROUTE = js(`
// Route: HTTP in, HTTP out.
app.post("/bookings", async (req, res) => {
  const booking = await bookingsService.book(req.body ?? {});
  res.status(201).json(booking);
});

app.use((err, req, res, next) => {
  if (err instanceof ValidationError) return res.status(400).json({ error: err.message });
  if (err instanceof ConflictError) return res.status(409).json({ error: err.message });
  res.status(500).json({ error: "Something went wrong" });
});
`);
const LAYER_MAIN = js(`
const show = (r) => console.log(r.status, JSON.stringify(r.body));
async function main() {
  show(await request(app).post("/bookings").send({ tutorId: "rina", slot: "Tue 9" }));
  show(await request(app).post("/bookings").send({ tutorId: "rina", slot: "Mon 10" }));
  show(await request(app).post("/bookings").send({ slot: "Wed 1" }));
}
main();
`);

const L1: LessonSource = {
  title: "1. Layers",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A route handler that validates input, applies business rules, runs queries and builds the response works fine at 50 lines. At 5,000 the same rule is copied into three routes, a nightly script can't reuse it, and every test needs an HTTP request and a database. **Layers** give each kind of code one home.",
      "",
      "**You will learn:**",
      "- routes (controllers), services and repositories, and what each may know",
      "- domain errors, mapped to HTTP in one place",
      "- the dependency rule, and when layers are overkill"
    ),
    md(
      "## Three layers",
      "",
      "| Layer | Knows about | Doesn't know about |",
      "| --- | --- | --- |",
      "| **Route / controller** | HTTP: paths, `req`, `res`, status codes, validation of the request's shape | SQL, business rules |",
      "| **Service** | the business rules: \"a slot can't be booked twice\", \"cancel up to 24 h before\" | HTTP, how data is stored |",
      "| **Repository** | the database (Prisma) | rules, HTTP |",
      "",
      "The **dependency rule**: each layer calls only the one below it. Routes call services, services call repositories, never the other way round. So a service can be called from a route, a scheduled job, a CLI script or a test, and a repository can switch from Prisma to raw SQL without the rules noticing.",
      "",
      "Services report problems with **domain errors** (`ConflictError`, `NotFoundError`, `ForbiddenError`) that say what went wrong in the business's terms. One error handler maps them to status codes, so a service never says \"409\"."
    ),
    md(
      "```text",
      "src/",
      "  modules/",
      "    bookings/",
      "      bookings.routes.ts       router, Zod schemas for the request",
      "      bookings.service.ts      rules",
      "      bookings.repository.ts   Prisma calls",
      "      bookings.errors.ts",
      "      bookings.test.ts",
      "    tutors/ …",
      "  lib/  app.ts  server.ts",
      "```",
      "",
      "Grouping by **feature** (`modules/bookings/`) rather than by layer (`routes/`, `services/`, …) keeps everything about bookings together, which matters more as the app grows (lesson 4)."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Split a fat route",
      intro: "The route below does everything. You'll split it into a repository, a service and a thin route, without changing what the API answers, then reuse the service without HTTP. " + GUIDED_TAIL,
      starterCode: [LAYER_TOP, LAYER_FAT, LAYER_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "A repository",
          instructions: "Add `bookingsRepo` with `async findBySlot(tutorId, slot)` (the booking or null) and `async create(data)` (adds `id: \"b\" + (rows.length + 1)`, pushes, returns it). Make the route `async` and use them instead of touching `rows`. The output stays the same.",
          codeChecks: [
            { pattern: "const\\s+bookingsRepo\\s*=", message: "Add const bookingsRepo = { … }." },
            { pattern: "bookingsRepo\\.create\\(", message: "Create bookings through bookingsRepo.create." },
          ],
          hints: ["if (await bookingsRepo.findBySlot(tutorId, slot)) return res.status(409)…", "const booking = await bookingsRepo.create({ tutorId, slot });"],
          solution: [LAYER_TOP, LAYER_REPO, js(`
app.post("/bookings", async (req, res) => {
  const { tutorId, slot } = req.body ?? {};
  if (!tutorId || !slot) return res.status(400).json({ error: "tutorId and slot are required" });
  if (await bookingsRepo.findBySlot(tutorId, slot)) return res.status(409).json({ error: "Slot taken" });
  const booking = await bookingsRepo.create({ tutorId, slot });
  res.status(201).json(booking);
});
`), LAYER_MAIN].join("\n\n"),
        },
        {
          title: "A service with domain errors",
          instructions: "Add `class ValidationError extends Error {}` and `class ConflictError extends Error {}`, and a `bookingsService.book({ tutorId, slot })` that throws them instead of answering. The route only calls the service and answers 201; an error handler maps `ValidationError` → 400 and `ConflictError` → 409 with `{ error: err.message }`. The output stays the same.",
          codeChecks: [
            { pattern: "class\\s+ConflictError\\s+extends\\s+Error", message: "Add class ConflictError extends Error." },
            { pattern: "bookingsService\\.book\\(", message: "Call bookingsService.book from the route." },
          ],
          hints: ["if (await bookingsRepo.findBySlot(tutorId, slot)) throw new ConflictError(\"Slot taken\");", "if (err instanceof ConflictError) return res.status(409).json({ error: err.message });"],
          solution: [LAYER_TOP, LAYER_REPO, LAYER_ERRORS, LAYER_SERVICE, LAYER_ROUTE, LAYER_MAIN].join("\n\n"),
        },
        {
          title: "Reuse it without HTTP",
          instructions: "A nightly script wants to book too. At the end of `main`, call the service directly: `const b = await bookingsService.book({ tutorId: \"budi\", slot: \"Fri 8\" });` and print `console.log(\"from a script:\", b.id);`. The new last line is **from a script: b3**.",
          codeChecks: [{ pattern: "from a script", message: "Print \"from a script:\" and the id." }],
          hints: ["No request(app) needed: it's a plain function.", "console.log(\"from a script:\", b.id);"],
          solution: [LAYER_TOP, LAYER_REPO, LAYER_ERRORS, LAYER_SERVICE, LAYER_ROUTE, js(`
const show = (r) => console.log(r.status, JSON.stringify(r.body));
async function main() {
  show(await request(app).post("/bookings").send({ tutorId: "rina", slot: "Tue 9" }));
  show(await request(app).post("/bookings").send({ tutorId: "rina", slot: "Mon 10" }));
  show(await request(app).post("/bookings").send({ slot: "Wed 1" }));
  const b = await bookingsService.book({ tutorId: "budi", slot: "Fri 8" });
  console.log("from a script:", b.id);
}
main();
`)].join("\n\n"),
        },
      ],
    },
    md(
      "## When it's too much",
      "",
      "For a five-route internal tool, three files per feature is ceremony. Start with routes and repositories, and add a service when a rule appears that more than one caller needs, or that you want to test on its own. **Controllers** (a separate layer between router and service, common in NestJS and older Express codebases) are the same idea split once more: fine if your team uses them, not required."
    ),
    md(
      "## Summary",
      "",
      "- Routes speak HTTP, services hold the rules, repositories hold the queries.",
      "- Dependencies point down only; services never see `req`/`res`.",
      "- Services throw domain errors; one handler maps them to status codes.",
      "- Group by feature; add layers when they pay for themselves."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "choice",
      prompt: "Which layer decides that a slot can't be booked twice?",
      options: ["The route", "The service", "The repository", "The error handler"],
      answer: 1,
      explanation: "Business rules live in services.",
      hints: ["Is it about HTTP? About SQL?", "It's a rule."],
    },
    {
      kind: "choice",
      prompt: "Which layer should use `res.status(201)`?",
      options: ["The route", "The service", "The repository", "All of them"],
      answer: 0,
      explanation: "Status codes are HTTP: only routes (and the error handler) know HTTP.",
      hints: ["Which layer knows about HTTP?", "The top one."],
    },
    {
      kind: "output",
      code: js(`
class NotFoundError extends Error {}
class ConflictError extends Error {}
const statusFor = (err) => (err instanceof NotFoundError ? 404 : err instanceof ConflictError ? 409 : 500);
console.log(statusFor(new ConflictError("x")), statusFor(new NotFoundError("y")), statusFor(new Error("z")));
`),
      options: ["409 404 500", "404 409 500", "500 500 500", "409 404 404"],
      explanation: "One function maps domain errors to HTTP; anything unknown is a 500.",
      hints: ["Check each error's class.", "Unknown → 500."],
    },
    {
      kind: "choice",
      prompt: "The dependency rule says…",
      options: [
        "Repositories call services",
        "Each layer calls only the one below it: routes → services → repositories",
        "Every layer may call every other",
        "Services call routes",
      ],
      answer: 1,
      explanation: "Dependencies point down.",
      hints: ["Which way do calls go?", "Down."],
    },
  ],
  check: [
    {
      kind: "multi",
      prompt: "Which are reasons to move rules out of route handlers into a service?",
      options: [
        "Scripts, jobs and other routes can reuse them",
        "They can be tested without HTTP",
        "Express runs services faster",
        "The route stays about HTTP",
      ],
      answer: [0, 1, 3],
      explanation: "Speed has nothing to do with it.",
    },
    {
      kind: "mistake",
      code: js(`
class ConflictError extends Error {}
const service = {
  book(slotTaken, res) {
    if (slotTaken) return res.status(409);
    return "booked";
  },
};
try {
  console.log(service.book(true, null));
} catch (e) {
  console.log(e instanceof ConflictError ? "409" : "crash: " + e.name);
}
`),
      wrongLine: 4,
      fixed: "    if (slotTaken) throw new ConflictError(\"Slot taken\");",
      explanation: "A service shouldn't know about res: called from a script (res is null) it crashes. Throw a domain error and let the HTTP layer choose 409.",
    },
    {
      kind: "choice",
      prompt: "Why group code by feature (modules/bookings/…) rather than by layer (routes/, services/, …)?",
      options: [
        "Express requires it",
        "Everything about one feature sits together, so changes touch one folder and boundaries between features stay visible",
        "It makes files smaller",
        "Layers aren't allowed in folders",
      ],
      answer: 1,
      explanation: "It also prepares for a modular monolith (lesson 4).",
    },
    {
      kind: "output",
      code: js(`
const calls = [];
const repo = { find: async (id) => (calls.push("repo.find"), id === "b1" ? { id } : null) };
const service = { get: async (id) => (calls.push("service.get"), (await repo.find(id)) ?? "not found") };
async function route(id) {
  calls.push("route");
  return service.get(id);
}
async function main() {
  console.log(await route("b9"), calls.join(" > "));
}
main();
`),
      options: ["not found route > service.get > repo.find", "not found repo.find > service.get > route", "{ id: 'b9' } route > service.get > repo.find", "null route > repo.find"],
      explanation: "The request travels down the layers; the answer travels back up.",
    },
    {
      kind: "choice",
      prompt: "In a small internal tool with four routes, what's sensible?",
      options: [
        "Routes, controllers, services, repositories and interfaces for each",
        "Start with routes and a repository; add a service when shared rules appear",
        "Everything in one file forever",
        "Microservices",
      ],
      answer: 1,
      explanation: "Layers should earn their place.",
    },
    {
      kind: "write",
      prompt: "Write `toHttp(err)` returning `[status, body]`: `NotFoundError` → 404, `ForbiddenError` → 403, `ConflictError` → 409, each with `{ error: err.message }`; anything else → 500 with `{ error: \"Something went wrong\" }`.",
      starter: js(`
class NotFoundError extends Error {}
class ForbiddenError extends Error {}
class ConflictError extends Error {}

function toHttp(err) {
  // your code
}
`) + "\n",
      solution: js(`
class NotFoundError extends Error {}
class ForbiddenError extends Error {}
class ConflictError extends Error {}

function toHttp(err) {
  const map = [[NotFoundError, 404], [ForbiddenError, 403], [ConflictError, 409]];
  for (const [type, status] of map) if (err instanceof type) return [status, { error: err.message }];
  return [500, { error: "Something went wrong" }];
}
`),
      tests: [
        { call: 'console.log(JSON.stringify(toHttp(new NotFoundError("No such tutor"))));' },
        { call: 'console.log(JSON.stringify(toHttp(new ConflictError("Slot taken"))), JSON.stringify(toHttp(new TypeError("x"))));' },
        { call: 'console.log(JSON.stringify(toHttp(new ForbiddenError("Tutors only"))));', hidden: true },
      ],
      explanation: "Services throw meaning; one function turns it into HTTP.",
    },
    {
      kind: "choice",
      prompt: "A repository function is called `findBookingsAndEmailTutorIfFull`. What's wrong?",
      options: [
        "The name is too long, nothing else",
        "It mixes data access with a business rule and a side effect: the rule and the email belong in a service",
        "Repositories can't return arrays",
        "Nothing",
      ],
      answer: 1,
      explanation: "Repositories read and write data, nothing more.",
    },
    {
      kind: "choice",
      prompt: "Where should the Zod schema for POST /bookings' body live?",
      options: ["In the repository", "With the route (it describes the HTTP request), passing clean data to the service", "In the database", "In server.ts"],
      answer: 1,
      explanation: "Request shape is HTTP; the service can still check its own rules.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const DI_TOP = js(`
const HOUR = 3600000;

const repo = {
  rows: [],
  async create(data) {
    const row = { id: "b" + (this.rows.length + 1), ...data };
    this.rows.push(row);
    return row;
  },
};
`);
const DI_MAIN = js(`
const sent = [];
async function main() {
  const service = createBookingService({ repo, clock: () => 0, notify: async (message) => sent.push(message) });
  for (const hours of [30, 5]) {
    try {
      const b = await service.book({ tutorId: "rina", startsAt: hours * HOUR });
      console.log("booked", b.id);
    } catch (e) {
      console.log("refused:", e.code ?? e.name, "-", e.message);
    }
  }
  console.log("sent:", sent);
}
main();
`);
const TOO_SOON = js(`
class TooSoonError extends Error {
  name = "TooSoonError";
}
`);
const TOO_SOON_CODE = js(`
class AppError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}
`);

const L2: LessonSource = {
  title: "2. Dependency Injection, Config and Errors",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A service that imports the real database, reads `Date.now()` and sends real emails can only be tested by running all of them. If it **receives** those things as arguments instead, a test can pass a fake clock and a fake mailer, and production passes the real ones. This is dependency injection, and you've already used its simplest form in `createApp(deps)`.",
      "",
      "**You will learn:**",
      "- factories that take their dependencies",
      "- the composition root: the one place where real things are wired together",
      "- configuration done once, typed",
      "- error codes that clients and logs can rely on"
    ),
    md(
      "## Factories, not imports",
      "",
      "```ts",
      "// Hard to test: hidden dependencies.",
      "import { prisma } from \"../db\";",
      "import { sendEmail } from \"../mail\";",
      "export async function book(input) { if (input.startsAt - Date.now() < DAY) … }",
      "",
      "// Easy to test: the dependencies are parameters.",
      "export function createBookingService({ repo, clock, notify }: Deps) {",
      "  return {",
      "    async book(input) { if (input.startsAt - clock() < DAY) … },",
      "  };",
      "}",
      "```",
      "",
      "No framework is needed: functions that take an object of dependencies and return an object of functions. Containers (NestJS, InversifyJS, tsyringe) automate the wiring for big apps; many teams never need one.",
      "",
      "## The composition root",
      "",
      "Somewhere, real things must be created and connected. Do it in **one** place, at start-up:",
      "",
      "```ts",
      "// src/server.ts",
      "const config = loadConfig(process.env);           // Zod-checked, Chapter 1",
      "const prisma = new PrismaClient({ adapter: … });",
      "const mailer = config.MAIL_MODE === \"resend\" ? resendMailer(config.RESEND_API_KEY) : consoleMailer();",
      "const bookings = createBookingService({ repo: bookingsRepo(prisma), clock: Date.now, notify: mailer.send });",
      "const app = createApp({ bookings, tutors: createTutorService(…) });",
      "app.listen(config.PORT);",
      "```",
      "",
      "Nothing else reads `process.env` or creates clients: modules get their settings and collaborators passed in."
    ),
    md(
      "## Errors with codes",
      "",
      "Messages change (they're for people, and may be translated); clients and dashboards need something stable. Give each expected error a **code**:",
      "",
      "```ts",
      "class AppError extends Error {",
      "  constructor(public code: \"TOO_SOON\" | \"SLOT_TAKEN\" | \"NOT_FOUND\", message: string) { super(message); }",
      "}",
      "const STATUS = { TOO_SOON: 422, SLOT_TAKEN: 409, NOT_FOUND: 404 } as const;",
      "// in the error handler:",
      "if (err instanceof AppError) return res.status(STATUS[err.code]).json({ error: { code: err.code, message: err.message } });",
      "```",
      "",
      "The front end switches on `code` to show the right message; logs count errors by code. Some teams return a result (`{ ok: false, error }`) from services instead of throwing; both work if you're consistent."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A booking service with injected clock and notifier",
      intro: "`main` gives the service a fake clock (always 0) and a fake notifier that just records messages, then books 30 and 5 hours ahead. Right now the service ignores both. " + GUIDED_TAIL,
      starterCode: [DI_TOP, js(`
function createBookingService({ repo, clock, notify }) {
  return {
    async book({ tutorId, startsAt }) {
      return repo.create({ tutorId, startsAt });
    },
  };
}
`), DI_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Use the clock",
          instructions: "Bookings must be at least 24 hours ahead. Add `class TooSoonError extends Error { name = \"TooSoonError\"; }`, and throw `new TooSoonError(\"Bookings must be made 24 hours ahead\")` when `startsAt - clock() < 24 * HOUR`. The second booking is refused.",
          codeChecks: [{ pattern: "clock\\(\\)", message: "Read the time with clock(), not Date.now()." }],
          hints: ["if (startsAt - clock() < 24 * HOUR) throw new TooSoonError(…);", "The test controls clock, so the result never depends on the real time."],
          solution: [DI_TOP, TOO_SOON, js(`
function createBookingService({ repo, clock, notify }) {
  return {
    async book({ tutorId, startsAt }) {
      if (startsAt - clock() < 24 * HOUR) throw new TooSoonError("Bookings must be made 24 hours ahead");
      return repo.create({ tutorId, startsAt });
    },
  };
}
`), DI_MAIN].join("\n\n"),
        },
        {
          title: "Notify after booking",
          instructions: "After creating the booking, `await notify(\"Booked \" + booking.id + \" with \" + tutorId)`, then return the booking. The last line becomes **sent: [ 'Booked b1 with rina' ]**.",
          codeChecks: [{ pattern: "notify\\(", message: "Call notify(…)." }],
          hints: ["const booking = await repo.create({ tutorId, startsAt });", "await notify(\"Booked \" + booking.id + \" with \" + tutorId); return booking;"],
          solution: [DI_TOP, TOO_SOON, js(`
function createBookingService({ repo, clock, notify }) {
  return {
    async book({ tutorId, startsAt }) {
      if (startsAt - clock() < 24 * HOUR) throw new TooSoonError("Bookings must be made 24 hours ahead");
      const booking = await repo.create({ tutorId, startsAt });
      await notify("Booked " + booking.id + " with " + tutorId);
      return booking;
    },
  };
}
`), DI_MAIN].join("\n\n"),
        },
        {
          title: "A stable error code",
          instructions: "Replace `TooSoonError` with a general `AppError(code, message)` that sets `this.code`, and throw `new AppError(\"TOO_SOON\", …)`. The refused line now shows the code: **refused: TOO_SOON - Bookings must be made 24 hours ahead**.",
          codeChecks: [{ pattern: "class\\s+AppError", message: "Add class AppError." }],
          hints: ["constructor(code, message) { super(message); this.code = code; }", "throw new AppError(\"TOO_SOON\", \"Bookings must be made 24 hours ahead\");"],
          solution: [DI_TOP, TOO_SOON_CODE, js(`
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
`), DI_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Summary",
      "",
      "- Services are factories that receive their dependencies (repo, clock, mailer, config).",
      "- Wire real implementations once, in the composition root; tests wire fakes.",
      "- Only the composition root reads `process.env`, through one checked config.",
      "- Expected errors carry stable codes; one map turns codes into statuses."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "choice",
      prompt: "Why pass `clock` into a service instead of calling Date.now() inside it?",
      options: ["Date.now() is slow", "Tests can control the time, so time-based rules are tested reliably", "Date.now() is deprecated", "To save memory"],
      answer: 1,
      explanation: "A fake clock makes \"24 hours ahead\" testable today.",
      hints: ["What does a test need to control?", "Time."],
    },
    {
      kind: "output",
      code: js(`
function createGreeter({ clock }) {
  return { greet: () => (clock() < 12 ? "Good morning" : "Good afternoon") };
}
console.log(createGreeter({ clock: () => 9 }).greet(), createGreeter({ clock: () => 15 }).greet());
`),
      options: ["Good morning Good afternoon", "Good morning Good morning", "Good afternoon Good afternoon", ERROR],
      explanation: "Each greeter uses the clock it was given.",
      hints: ["Two different clocks.", "9 and 15."],
    },
    {
      kind: "choice",
      prompt: "What is the composition root?",
      options: [
        "The root folder",
        "The one place at start-up where real dependencies are created and wired together",
        "The database's root user",
        "The first route",
      ],
      answer: 1,
      explanation: "Usually server.ts (or main.ts).",
      hints: ["Where are things composed?", "At start-up."],
    },
    {
      kind: "choice",
      prompt: "Why give errors a code like \"SLOT_TAKEN\" as well as a message?",
      options: [
        "Codes are shorter",
        "Messages change and get translated; clients and logs need a stable value to switch on",
        "HTTP requires codes",
        "Messages can't be sent as JSON",
      ],
      answer: 1,
      explanation: "Code for machines, message for people.",
      hints: ["What might change about a message?", "Wording, language."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const sent = [];
function createReminder({ notify, clock }) {
  return {
    async run(bookings) {
      for (const b of bookings) if (b.startsAt - clock() <= 24) await notify("Reminder: " + b.id);
    },
  };
}
async function main() {
  await createReminder({ notify: async (m) => sent.push(m), clock: () => 100 }).run([
    { id: "b1", startsAt: 110 }, { id: "b2", startsAt: 200 }, { id: "b3", startsAt: 124 },
  ]);
  console.log(sent);
}
main();
`),
      options: ["[ 'Reminder: b1', 'Reminder: b3' ]", "[ 'Reminder: b1' ]", "[ 'Reminder: b1', 'Reminder: b2', 'Reminder: b3' ]", "[]"],
      explanation: "b1 is 10 away, b3 exactly 24; b2 is 100 away.",
    },
    {
      kind: "mistake",
      code: js(`
function createService({ repo }) {
  return {
    async count() {
      const realRepo = { all: async () => [1, 2, 3, 4, 5] };
      return (await realRepo.all()).length;
    },
  };
}
const fakeRepo = { all: async () => [1, 2] };
createService({ repo: fakeRepo }).count().then(console.log);
`),
      wrongLine: 5,
      fixed: "      return (await repo.all()).length;",
      explanation: "It ignores the injected repo and uses its own, so the test's fake has no effect.",
    },
    {
      kind: "multi",
      prompt: "Which belong in the composition root?",
      options: ["Reading and checking environment variables", "Creating the PrismaClient", "The rule that bookings close 24 h ahead", "Choosing the real or console mailer from config"],
      answer: [0, 1, 3],
      explanation: "Rules belong in services; wiring belongs at the root.",
    },
    {
      kind: "choice",
      prompt: "Do you need a DI container (like NestJS's) to do dependency injection?",
      options: [
        "Yes, always",
        "No: passing dependencies as arguments to factory functions is dependency injection",
        "Only in TypeScript",
        "Only for databases",
      ],
      answer: 1,
      explanation: "Containers only automate the wiring.",
    },
    {
      kind: "write",
      prompt: "Write `createMailer(config)` returning `{ send(to, text) }`: when `config.MAIL_MODE` is `\"console\"`, send returns `\"[console] \" + to + \": \" + text`; when it's `\"memory\"`, it pushes `{ to, text }` to `config.outbox` and returns `\"stored\"`.",
      starter: js(`
function createMailer(config) {
  // your code
}
`) + "\n",
      solution: js(`
function createMailer(config) {
  if (config.MAIL_MODE === "memory") {
    return { send: (to, text) => (config.outbox.push({ to, text }), "stored") };
  }
  return { send: (to, text) => "[console] " + to + ": " + text };
}
`),
      tests: [
        { call: 'console.log(createMailer({ MAIL_MODE: "console" }).send("ana@example.test", "Hi"));' },
        { call: 'const outbox = []; console.log(createMailer({ MAIL_MODE: "memory", outbox }).send("bo@example.test", "Yo"), outbox);' },
        { call: 'const box = []; const m = createMailer({ MAIL_MODE: "memory", outbox: box }); m.send("a", "1"); m.send("b", "2"); console.log(box.length);', hidden: true },
      ],
      explanation: "Config chooses the implementation once; callers just call send.",
    },
    {
      kind: "output",
      code: js(`
class AppError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}
const STATUS = { NOT_FOUND: 404, SLOT_TAKEN: 409, TOO_SOON: 422 };
const answer = (err) => (err instanceof AppError ? [STATUS[err.code], err.code] : [500, "INTERNAL"]);
console.log(answer(new AppError("TOO_SOON", "x")), answer(new RangeError("y")));
`),
      options: ["[ 422, 'TOO_SOON' ] [ 500, 'INTERNAL' ]", "[ 422, 'x' ] [ 500, 'y' ]", "[ 404, 'TOO_SOON' ] [ 500, 'INTERNAL' ]", "[ 422, 'TOO_SOON' ] [ 422, 'INTERNAL' ]"],
      explanation: "Codes map to statuses; unknown errors are internal.",
    },
    {
      kind: "choice",
      prompt: "A module deep in the app reads process.env.STRIPE_KEY directly. What's the problem?",
      options: [
        "None",
        "Config is scattered and unchecked: a missing key fails only when that code runs, and tests must set environment variables",
        "process.env is slow",
        "Stripe forbids it",
      ],
      answer: 1,
      explanation: "Load and check config once, then pass it in.",
    },
    {
      kind: "output",
      code: js(`
function createPricing({ config }) {
  return { price: (hours) => hours * config.RATE + (hours < 1 ? config.SHORT_FEE : 0) };
}
const test = createPricing({ config: { RATE: 100, SHORT_FEE: 20 } });
const prod = createPricing({ config: { RATE: 150, SHORT_FEE: 0 } });
console.log(test.price(0.5), prod.price(0.5), test.price(2));
`),
      options: ["70 75 200", "50 75 200", "70 75 220", "70 95 200"],
      explanation: "Each service uses the config it was given: 50 + 20, 75 + 0, 200.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const LOG_MAIN = js(`
const lines = [];
const log = createLogger((line) => lines.push(line));
log.info("server started", { port: 3000 });
const requestLog = log.child({ requestId: "r-1" });
requestLog.info("sign-in", { email: "ana@example.test", password: "hunter2" });
requestLog.error("payment failed", { status: 502 });
console.log(lines.join("\\n"));
`);
const LOG_1 = js(`
function createLogger(write) {
  const entry = (level) => (msg, fields = {}) => write(JSON.stringify({ level, msg, ...fields }));
  return { info: entry("info"), error: entry("error"), child: () => createLogger(write) };
}
`);
const LOG_2 = js(`
function createLogger(write, base = {}) {
  const entry = (level) => (msg, fields = {}) => write(JSON.stringify({ level, msg, ...base, ...fields }));
  return { info: entry("info"), error: entry("error"), child: (more) => createLogger(write, { ...base, ...more }) };
}
`);

const L3: LessonSource = {
  title: "3. Logging and Request IDs",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "At 2 a.m. a student says booking failed. The only way to find out why is what your server wrote down. `console.log(\"here\")` won't help; **structured logs** (one JSON object per event, with the request's id) will, because you can search them: \"all errors for request r-7f3\", \"every 5xx on /bookings since 01:00\".",
      "",
      "**You will learn:**",
      "- structured logging and log levels",
      "- request ids, and child loggers",
      "- what never to log",
      "- logs, metrics and traces: what each answers"
    ),
    md(
      "## Structured logs",
      "",
      "```json",
      "{\"level\":\"info\",\"time\":1766140800000,\"requestId\":\"r-7f3\",\"method\":\"POST\",\"path\":\"/api/bookings\",\"status\":201,\"ms\":38}",
      "{\"level\":\"error\",\"time\":1766140801200,\"requestId\":\"r-7f4\",\"msg\":\"payment failed\",\"err\":{\"name\":\"FetchError\",\"message\":\"timeout\"}}",
      "```",
      "",
      "- **Levels:** `debug` (development detail), `info` (normal events: started, request done), `warn` (something odd but handled), `error` (a request or job failed). Production usually logs `info` and up.",
      "- **One line, one event, JSON.** Hosts and tools (Grafana Loki, Datadog, Better Stack, your host's log viewer) parse it into fields.",
      "- Use a library: **pino** (fast, JSON by default) with `pino-http` for request logs, or winston. `pino-pretty` makes them readable on your laptop."
    ),
    md(
      "## Request ids",
      "",
      "Give every request an id (or take the one a load balancer sent in `X-Request-Id`), put it on every log line for that request, and send it back in a response header. When a user reports an error, the id in the error response leads straight to the logs.",
      "",
      "```ts",
      "app.use((req, res, next) => {",
      "  req.id = req.get(\"X-Request-Id\") ?? crypto.randomUUID();",
      "  req.log = logger.child({ requestId: req.id });",
      "  res.set(\"X-Request-Id\", req.id);",
      "  next();",
      "});",
      "```",
      "",
      "A **child logger** carries fields (the request id, the user id) so every line written through it includes them without repeating them."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A small structured logger",
      intro: "You'll write `createLogger(write)`: each call writes one JSON line. `main` collects the lines in an array and prints them. " + GUIDED_TAIL,
      starterCode: [js(`
function createLogger(write) {
  return { info() {}, error() {}, child() { return this; } };
}
`), LOG_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "JSON lines",
          instructions: "`info(msg, fields)` and `error(msg, fields)` call `write(JSON.stringify({ level, msg, ...fields }))`. For now `child()` returns a plain new logger. Three JSON lines appear.",
          codeChecks: [{ pattern: "JSON\\.stringify\\(", message: "Write JSON lines with JSON.stringify." }],
          hints: ["const entry = (level) => (msg, fields = {}) => write(JSON.stringify({ level, msg, ...fields }));", "return { info: entry(\"info\"), error: entry(\"error\"), child: () => createLogger(write) };"],
          solution: [LOG_1, LOG_MAIN].join("\n\n"),
        },
        {
          title: "Child loggers",
          instructions: "Give `createLogger` a second parameter `base = {}` spread into every line, and make `child(more)` return `createLogger(write, { ...base, ...more })`. Lines 2 and 3 now include **\"requestId\":\"r-1\"**.",
          codeChecks: [{ pattern: "\\.\\.\\.base", message: "Spread base into each line." }],
          hints: ["JSON.stringify({ level, msg, ...base, ...fields })", "child: (more) => createLogger(write, { ...base, ...more })"],
          solution: [LOG_2, LOG_MAIN].join("\n\n"),
        },
        {
          title: "Never log secrets",
          instructions: "Line 2 contains the password. Before writing, replace the value of any field named `password`, `token` or `authorization` with `\"[redacted]\"`. Line 2 becomes `…\"email\":\"ana@example.test\",\"password\":\"[redacted]\"}`.",
          codeChecks: [{ pattern: "\\[redacted\\]", message: "Replace secret values with \"[redacted]\"." }],
          hints: ["const SECRET = [\"password\", \"token\", \"authorization\"];", "Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, SECRET.includes(k) ? \"[redacted]\" : v]))"],
          solution: [js(`
const SECRET = ["password", "token", "authorization"];
const redact = (fields) => Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, SECRET.includes(k) ? "[redacted]" : v]));

function createLogger(write, base = {}) {
  const entry = (level) => (msg, fields = {}) => write(JSON.stringify({ level, msg, ...base, ...redact(fields) }));
  return { info: entry("info"), error: entry("error"), child: (more) => createLogger(write, { ...base, ...more }) };
}
`), LOG_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "pino does all of this: `pino({ redact: [\"password\", \"req.headers.authorization\"] })`, `logger.child({ requestId })`, plus levels, timestamps and fast output.",
      "",
      "## Logs, metrics, traces",
      "",
      "| Signal | Answers | Example |",
      "| --- | --- | --- |",
      "| **Logs** | what happened, in detail, for one event | the error and its request |",
      "| **Metrics** | how much, how often, how fast, over time | requests per second, p95 latency, error rate |",
      "| **Traces** | where the time went inside one request, across services | 38 ms: 4 ms auth, 30 ms database, 4 ms JSON |",
      "",
      "**OpenTelemetry** is the standard way to produce all three; Chapter 9 sets it up when you deploy. Start with good logs: they cover most questions in a small app."
    ),
    md(
      "## Summary",
      "",
      "- One JSON object per event, with a level; use pino.",
      "- Every request gets an id, on every log line and in the response.",
      "- Child loggers carry context; redact secrets; never log passwords, tokens or full card numbers.",
      "- Logs for detail, metrics for trends, traces for where time goes."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "choice",
      prompt: "Why log JSON objects rather than free text?",
      options: ["JSON is shorter", "Tools can search and filter by field (requestId, status, path)", "Text can't be stored", "HTTP requires JSON"],
      answer: 1,
      explanation: "Structured logs are queryable.",
      hints: ["How would you find all 500s for one path?", "Fields."],
    },
    {
      kind: "output",
      code: js(`
const base = { requestId: "r-9" };
console.log(JSON.stringify({ level: "info", msg: "done", ...base, status: 200 }));
`),
      options: ["{\"level\":\"info\",\"msg\":\"done\",\"requestId\":\"r-9\",\"status\":200}", "{\"requestId\":\"r-9\",\"level\":\"info\",\"msg\":\"done\",\"status\":200}", "{\"level\":\"info\",\"msg\":\"done\",\"status\":200}", "level=info msg=done"],
      explanation: "Keys appear in the order they're spread in.",
      hints: ["Order follows the object literal.", "base comes after msg."],
    },
    {
      kind: "choice",
      prompt: "Which level fits \"a request failed because the payment service timed out\"?",
      options: ["debug", "info", "warn", "error"],
      answer: 3,
      explanation: "A failed operation is an error.",
      hints: ["Did something fail?", "Yes."],
    },
    {
      kind: "choice",
      prompt: "What is a request id for?",
      options: ["Authentication", "Tying together every log line (and the user's error report) for one request", "Caching", "Rate limiting"],
      answer: 1,
      explanation: "It turns \"booking failed\" into the exact log lines.",
      hints: ["How do you find one request's logs?", "By its id."],
    },
  ],
  check: [
    {
      kind: "multi",
      prompt: "Which must never be written to logs?",
      options: ["Passwords", "Session ids and access tokens", "The request path", "Full card numbers"],
      answer: [0, 1, 3],
      explanation: "Paths are fine (unless they contain tokens, as in some reset links: redact those).",
    },
    {
      kind: "output",
      code: js(`
const MIN = { debug: 10, info: 20, warn: 30, error: 40 };
const written = [];
const at = (minLevel) => (level, msg) => MIN[level] >= MIN[minLevel] && written.push(level + ":" + msg);
const log = at("warn");
log("info", "started");
log("warn", "slow query");
log("error", "boom");
log("debug", "x=1");
console.log(written);
`),
      options: ["[ 'warn:slow query', 'error:boom' ]", "[ 'info:started', 'warn:slow query', 'error:boom' ]", "[ 'error:boom' ]", "[ 'info:started', 'warn:slow query', 'error:boom', 'debug:x=1' ]"],
      explanation: "With a minimum of warn, only warn and error are kept.",
    },
    {
      kind: "choice",
      prompt: "Which signal tells you that the 95th-percentile response time doubled since yesterday?",
      options: ["One log line", "Metrics", "A stack trace", "The database schema"],
      answer: 1,
      explanation: "Metrics are numbers over time.",
    },
    {
      kind: "mistake",
      code: js(`
const lines = [];
function logRequest(req) {
  lines.push(JSON.stringify({ msg: "request", path: req.path, headers: req.headers }));
}
logRequest({ path: "/me", headers: { authorization: "Bearer abc123", accept: "application/json" } });
console.log(lines[0].includes("abc123"));
`),
      wrongLine: 3,
      fixed: "  lines.push(JSON.stringify({ msg: \"request\", path: req.path, accept: req.headers.accept }));",
      explanation: "Logging all headers writes the bearer token into the logs. Log only what you need (or redact authorization and cookie).",
    },
    {
      kind: "write",
      prompt: "Write `requestLine(req, res, ms)` returning the JSON text `{ level, method, path, status, ms }`, with level `\"error\"` for status ≥ 500, `\"warn\"` for 400–499 and `\"info\"` otherwise.",
      starter: js(`
function requestLine(req, res, ms) {
  // your code
}
`) + "\n",
      solution: js(`
function requestLine(req, res, ms) {
  const level = res.status >= 500 ? "error" : res.status >= 400 ? "warn" : "info";
  return JSON.stringify({ level, method: req.method, path: req.path, status: res.status, ms });
}
`),
      tests: [
        { call: 'console.log(requestLine({ method: "GET", path: "/api/tutors" }, { status: 200 }, 12));' },
        { call: 'console.log(requestLine({ method: "POST", path: "/api/bookings" }, { status: 409 }, 30));' },
        { call: 'console.log(requestLine({ method: "GET", path: "/x" }, { status: 503 }, 5000));', hidden: true },
      ],
      explanation: "One line per request, with a level that matches what happened.",
    },
    {
      kind: "choice",
      prompt: "A load balancer sends X-Request-Id: lb-42. What should your middleware do?",
      options: ["Ignore it and make a new id", "Use lb-42, so the load balancer's logs and yours share an id", "Reject the request", "Log it as an error"],
      answer: 1,
      explanation: "Reusing an incoming id joins logs across systems (only trust it from your own infrastructure).",
    },
    {
      kind: "output",
      code: js(`
function createLogger(write, base = {}) {
  return {
    info: (msg) => write({ msg, ...base }),
    child: (more) => createLogger(write, { ...base, ...more }),
  };
}
const out = [];
const root = createLogger((e) => out.push(e));
const req = root.child({ requestId: "r1" });
const user = req.child({ userId: "ana" });
user.info("booked");
root.info("tick");
console.log(out);
`),
      options: [
        "[ { msg: 'booked', requestId: 'r1', userId: 'ana' }, { msg: 'tick' } ]",
        "[ { msg: 'booked', userId: 'ana' }, { msg: 'tick' } ]",
        "[ { msg: 'booked', requestId: 'r1', userId: 'ana' }, { msg: 'tick', requestId: 'r1', userId: 'ana' } ]",
        "[ { msg: 'booked' }, { msg: 'tick' } ]",
      ],
      explanation: "Children add fields without changing their parent.",
    },
    {
      kind: "choice",
      prompt: "What does a trace show that logs usually don't?",
      options: [
        "The error message",
        "How one request's time splits across steps and services (spans)",
        "The number of users",
        "The database password",
      ],
      answer: 1,
      explanation: "Traces are a timeline of one request.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const MOD_TOP = js(`
// Three modules of one app. Each keeps its own data.
const billing = {
  charges: [],
  async charge(studentId, amount) {
    this.charges.push(studentId + ":" + amount);
  },
};
const EMAILS = { ana: "ana@example.test" };
const notifications = {
  async send(studentId, text) {
    if (!EMAILS[studentId]) throw new Error("no email for " + studentId);
    return EMAILS[studentId] + " <- " + text;
  },
};
`);
const MOD_MAIN = js(`
async function main() {
  for (const studentId of ["ana", "zed"]) {
    try {
      const b = await bookings.create(studentId, "rina");
      console.log("booked", b.id);
    } catch (e) {
      console.log("booking failed:", e.message);
    }
  }
  console.log("charges:", billing.charges);
}
main();
`);
const BUS = js(`
function createBus() {
  const handlers = {};
  return {
    on(type, fn) {
      (handlers[type] ??= []).push(fn);
    },
    async emit(type, payload) {
      for (const fn of handlers[type] ?? []) await fn(payload);
    },
  };
}
`);
const BUS_SAFE = js(`
function createBus() {
  const handlers = {};
  return {
    on(type, fn) {
      (handlers[type] ??= []).push(fn);
    },
    async emit(type, payload) {
      for (const fn of handlers[type] ?? []) {
        try {
          await fn(payload);
        } catch (e) {
          console.log("handler failed for " + type + ":", e.message);
        }
      }
    },
  };
}
`);
const BOOKINGS_DIRECT = js(`
let next = 1;
const bookings = {
  async create(studentId, tutorId) {
    const booking = { id: "b" + next++, studentId, tutorId };
    await billing.charge(studentId, 120);
    await notifications.send(studentId, "Booked with " + tutorId);
    return booking;
  },
};
`);
const BOOKINGS_BUS = js(`
const bus = createBus();

let next = 1;
const bookings = {
  async create(studentId, tutorId) {
    const booking = { id: "b" + next++, studentId, tutorId };
    await bus.emit("booking.created", booking);
    return booking;
  },
};

// Other modules subscribe; bookings doesn't know they exist.
bus.on("booking.created", (b) => billing.charge(b.studentId, 120));
bus.on("booking.created", (b) => notifications.send(b.studentId, "Booked with " + b.tutorId));
`);

const L4: LessonSource = {
  title: "4. Modular Monolith or Microservices",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "\"Should we use microservices?\" is one of the most expensive questions a team can answer wrongly. Splitting an app into many deployed services brings real benefits at large scale, and real costs at every scale. Most products are better served by one deployable app with firm internal boundaries: a **modular monolith**.",
      "",
      "**You will learn:**",
      "- monolith, modular monolith, microservices: what each costs",
      "- module boundaries: public interfaces, owned data, events",
      "- when splitting a service out is worth it"
    ),
    md(
      "## Three shapes",
      "",
      "| | Monolith (tangled) | Modular monolith | Microservices |",
      "| --- | --- | --- | --- |",
      "| Deploys | one | one | one per service |",
      "| Code boundaries | anything calls anything | modules talk only through public functions or events | separate codebases; network calls |",
      "| Data | one schema, shared by everything | one database, each module owns its tables | one database per service |",
      "| A call between parts | function call | function call | HTTP/gRPC/queue: can fail, time out, be slow |",
      "| Transactions across parts | easy | easy (same database) | hard (sagas, outbox) |",
      "| Good for | prototypes | most products and teams | many teams that must deploy independently, parts with very different scaling needs |",
      "",
      "Microservices trade code complexity for **operational** complexity: network failures, versioned APIs between services, distributed tracing, many deploy pipelines. Companies that start with them often merge them back. Start modular; extract a service when there's a clear reason (a team boundary, a part that needs to scale or deploy on its own, a different language)."
    ),
    md(
      "## Module boundaries",
      "",
      "- Each module has a **public interface** (`modules/billing/index.ts` exports `billing.charge`), and nothing imports its internals.",
      "- Each module **owns its data**: only billing's repository touches billing's tables. Others ask billing.",
      "- When something happens that others may care about, a module **publishes an event** (`booking.created`) instead of calling every interested module. New features subscribe without changing bookings.",
      "",
      "Tools help keep boundaries: ESLint import rules (`no-restricted-imports`), dependency-cruiser, or Nx/Turborepo module tags. With boundaries like these, extracting a module into a service later is a move, not a rewrite."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Modules that talk through events",
      intro: "`bookings.create` calls billing and notifications directly. `zed` has no email, so notifications throws and the booking fails, even though the booking itself was fine. " + GUIDED_TAIL,
      starterCode: [MOD_TOP, BOOKINGS_DIRECT, MOD_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "An event bus",
          instructions: "Write `createBus()` returning `on(type, fn)` (remember the handler) and `async emit(type, payload)` (await each handler for that type, in order). Nothing uses it yet, so the output stays the same.",
          codeChecks: [{ pattern: "function\\s+createBus\\s*\\(", message: "Write function createBus()." }],
          hints: ["const handlers = {}; on: (handlers[type] ??= []).push(fn)", "for (const fn of handlers[type] ?? []) await fn(payload);"],
          solution: [MOD_TOP, BUS, BOOKINGS_DIRECT, MOD_MAIN].join("\n\n"),
        },
        {
          title: "Publish instead of calling",
          instructions: "Make `bookings.create` emit `\"booking.created\"` with the booking instead of calling billing and notifications; subscribe both with `bus.on` outside the bookings module. Behaviour is unchanged (zed still fails), but bookings no longer knows the other modules.",
          codeChecks: [
            { pattern: "bus\\.emit\\(\"booking\\.created\"", message: "Emit \"booking.created\" from bookings.create." },
            { pattern: "bus\\.on\\(\"booking\\.created\"", message: "Subscribe with bus.on(\"booking.created\", …)." },
          ],
          hints: ["const bus = createBus();", "bus.on(\"booking.created\", (b) => billing.charge(b.studentId, 120));"],
          solution: [MOD_TOP, BUS, BOOKINGS_BUS, MOD_MAIN].join("\n\n"),
        },
        {
          title: "One failing subscriber doesn't fail the booking",
          instructions: "In `emit`, catch each handler's error and print `handler failed for booking.created: <message>`, then carry on. Now zed's booking succeeds: **booked b2**, and both students are charged.",
          codeChecks: [{ pattern: "catch", message: "Catch each handler's error in emit." }],
          hints: ["try { await fn(payload); } catch (e) { console.log(…); }", "Real systems retry failed handlers from a queue (Chapter 7)."],
          solution: [MOD_TOP, BUS_SAFE, BOOKINGS_BUS, MOD_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "An in-process bus loses events if the server crashes between the booking and the handlers. The **outbox pattern** fixes it: write the event to an `outbox` table in the same transaction as the booking, and let a worker deliver it (Chapter 7)."
    ),
    md(
      "## Summary",
      "",
      "- Microservices add network calls, separate deploys and distributed data: worth it for big organisations and special scaling needs, rarely at the start.",
      "- A modular monolith: one deploy, modules with public interfaces and owned data.",
      "- Events decouple modules; isolate subscriber failures; make delivery durable with an outbox.",
      "- Good boundaries make a later split a move, not a rewrite."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "choice",
      prompt: "What's a modular monolith?",
      options: [
        "Many small deployed services",
        "One deployed app split into modules with clear public interfaces and their own data",
        "A monolith without modules",
        "A frontend framework",
      ],
      answer: 1,
      explanation: "One deploy, firm internal boundaries.",
      hints: ["How many deploys?", "One."],
    },
    {
      kind: "output",
      code: js(`
const handlers = {};
const on = (t, fn) => (handlers[t] ??= []).push(fn);
const emit = (t, p) => (handlers[t] ?? []).map((fn) => fn(p));
on("user.created", (u) => "welcome " + u);
on("user.created", (u) => "audit " + u);
console.log(emit("user.created", "ana"), emit("user.deleted", "ana"));
`),
      options: ["[ 'welcome ana', 'audit ana' ] []", "[ 'welcome ana' ] []", "[ 'welcome ana', 'audit ana' ] [ 'audit ana' ]", ERROR],
      explanation: "Every subscriber for the type runs; a type with no subscribers does nothing.",
      hints: ["Two handlers for user.created.", "None for user.deleted."],
    },
    {
      kind: "choice",
      prompt: "In a microservices system, what replaces a function call between parts?",
      options: ["A shared variable", "A network call (HTTP, gRPC or a queue), which can fail or be slow", "Nothing changes", "A database trigger"],
      answer: 1,
      explanation: "That's most of the extra cost.",
      hints: ["They run in different processes.", "Over the network."],
    },
    {
      kind: "choice",
      prompt: "Module boundaries say billing's tables may be read and written by…",
      options: ["Any module", "Only billing's own code", "Only the bookings module", "Only SQL scripts"],
      answer: 1,
      explanation: "Each module owns its data; others go through its interface.",
      hints: ["Who owns the data?", "Billing."],
    },
  ],
  check: [
    {
      kind: "multi",
      prompt: "Which are good reasons to extract a service from a monolith?",
      options: [
        "A separate team must release it on its own schedule",
        "It needs to scale very differently (e.g. video processing)",
        "Microservices are modern",
        "It needs a different runtime or language",
      ],
      answer: [0, 1, 3],
      explanation: "Fashion isn't a reason.",
    },
    {
      kind: "output",
      code: js(`
const log = [];
const handlers = [async () => log.push("billing"), async () => { throw new Error("smtp down"); }, async () => log.push("stats")];
async function emitSafe() {
  for (const fn of handlers) {
    try { await fn(); } catch (e) { log.push("failed: " + e.message); }
  }
}
emitSafe().then(() => console.log(log));
`),
      options: ["[ 'billing', 'failed: smtp down', 'stats' ]", "[ 'billing' ]", "[ 'billing', 'stats' ]", "[ 'failed: smtp down' ]"],
      explanation: "One failure is recorded and the rest still run.",
    },
    {
      kind: "choice",
      prompt: "With microservices, booking a lesson charges in the billing service and saves in the bookings service. What gets harder?",
      options: [
        "Nothing",
        "Keeping both consistent: there's no single transaction, so you need retries, compensation (sagas) or an outbox",
        "Writing the route",
        "Validation",
      ],
      answer: 1,
      explanation: "Distributed data has no easy all-or-nothing.",
    },
    {
      kind: "mistake",
      code: js(`
const billingInternals = { rates: { rina: 120 } };
const billing = { priceFor: (tutorId) => billingInternals.rates[tutorId] ?? 100 };
const bookings = {
  price(tutorId) {
    return billingInternals.rates[tutorId];
  },
};
console.log(bookings.price("budi"));
`),
      wrongLine: 5,
      fixed: "    return billing.priceFor(tutorId);",
      explanation: "Bookings reaches into billing's internals and misses its default price. Use billing's public interface.",
    },
    {
      kind: "choice",
      prompt: "What does the outbox pattern solve?",
      options: [
        "Slow emails",
        "Losing events when the process crashes after saving data but before publishing: the event is saved in the same transaction and delivered later",
        "Duplicate emails",
        "Spam",
      ],
      answer: 1,
      explanation: "Saving and publishing become one atomic step.",
    },
    {
      kind: "write",
      prompt: "Write `createBus()` with `on(type, fn)` returning a function that unsubscribes, and `emit(type, payload)` calling every current handler synchronously and returning how many ran.",
      starter: js(`
function createBus() {
  // your code
}
`) + "\n",
      solution: js(`
function createBus() {
  const handlers = new Map();
  return {
    on(type, fn) {
      if (!handlers.has(type)) handlers.set(type, new Set());
      handlers.get(type).add(fn);
      return () => handlers.get(type).delete(fn);
    },
    emit(type, payload) {
      const set = handlers.get(type) ?? new Set();
      for (const fn of set) fn(payload);
      return set.size;
    },
  };
}
`),
      tests: [
        { call: 'const bus = createBus(); const seen = []; bus.on("x", (p) => seen.push(p)); console.log(bus.emit("x", 1), bus.emit("y", 2), seen);' },
        { call: 'const bus = createBus(); const off = bus.on("x", () => {}); bus.on("x", () => {}); off(); console.log(bus.emit("x"));' },
        { call: 'const bus = createBus(); console.log(bus.emit("none"));', hidden: true },
      ],
      explanation: "Unsubscribing matters for long-running processes and tests.",
    },
    {
      kind: "choice",
      prompt: "How can a team stop modules from importing each other's internals?",
      options: ["Code reviews only", "Lint rules (no-restricted-imports, dependency-cruiser) that fail the build", "Putting everything in one file", "Microservices"],
      answer: 1,
      explanation: "Make boundaries checked by tools, not only by memory.",
    },
    {
      kind: "choice",
      prompt: "A startup with four developers and one product asks whether to start with microservices. Best advice?",
      options: [
        "Yes, one per developer",
        "No: a modular monolith; extract services later if a clear need appears",
        "Yes, it scales better",
        "Use serverless functions for every route",
      ],
      answer: 1,
      explanation: "Keep operational cost low while the product is still changing.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const RPC_TOP = js(`
const express = require("express");
const request = require("supertest");
const { z } = require("zod");

const TUTORS = [{ id: "rina", level: 2 }, { id: "budi", level: 3 }, { id: "dewi", level: 2 }];

// Procedures: a name, an input schema, a function.
const procedure = (input, handler) => ({ input, handler });
const procedures = {
  "tutors.list": procedure(z.object({ level: z.number().int().optional() }), async ({ level }) =>
    TUTORS.filter((t) => level === undefined || t.level === level).map((t) => t.id)
  ),
  "bookings.create": procedure(z.object({ tutorId: z.string(), slot: z.string() }), async (input) => ({ id: "b9", ...input })),
};

const app = express();
app.use(express.json());
`);
const RPC_MAIN = js(`
const call = (name, input) => request(app).post("/rpc/" + name).send(input);
const show = (r) => console.log(r.status, JSON.stringify(r.body));
async function main() {
  show(await call("tutors.list", { level: 2 }));
  show(await call("bookings.create", { tutorId: "rina" }));
  show(await call("nope", {}));
}
main();
`);
const RPC_ROUTE_1 = js(`
app.post("/rpc/:name", async (req, res) => {
  const proc = procedures[req.params.name];
  if (!proc) return res.status(404).json({ error: { code: "NOT_FOUND" } });
  res.json({ result: await proc.handler(req.body) });
});
`);
const RPC_ROUTE_2 = js(`
app.post("/rpc/:name", async (req, res) => {
  const proc = procedures[req.params.name];
  if (!proc) return res.status(404).json({ error: { code: "NOT_FOUND" } });
  const parsed = proc.input.safeParse(req.body ?? {});
  if (!parsed.success) return res.status(400).json({ error: { code: "BAD_REQUEST", fields: z.flattenError(parsed.error).fieldErrors } });
  res.json({ result: await proc.handler(parsed.data) });
});
`);

const L5: LessonSource = {
  title: "5. REST, GraphQL, tRPC and the BFF",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "REST isn't the only way for a front end to talk to a back end. GraphQL lets clients ask for exactly the fields they need; tRPC lets a TypeScript front end call back-end functions with full types and no API layer to write; a Backend-for-Frontend shapes data for one client; and Next.js lets you skip a separate server altogether. Each fits some situations.",
      "",
      "**You will learn:**",
      "- REST, GraphQL, tRPC and gRPC compared",
      "- the BFF pattern, and Next.js route handlers and Server Actions as a back end",
      "- building a tiny typed RPC endpoint to see how tRPC works"
    ),
    md(
      "## The options",
      "",
      "| | REST | GraphQL | tRPC | gRPC |",
      "| --- | --- | --- | --- | --- |",
      "| Shape | resources + HTTP methods | one endpoint, a typed query language | calls to named procedures | calls to procedures over HTTP/2, Protocol Buffers |",
      "| Client chooses fields | no (fixed responses) | yes | no | no |",
      "| Types shared with client | via OpenAPI codegen | via schema codegen | directly, TypeScript only | via .proto codegen |",
      "| HTTP caching | easy (GET, ETag) | hard (POST) | some (GET queries) | none |",
      "| Best for | public APIs, many kinds of clients | many screens needing different data, mobile apps | a TypeScript front and back end in one repo | service-to-service |",
      "",
      "GraphQL's flexibility has a price: N+1 queries inside resolvers (fixed with DataLoader), expensive queries you must limit, and harder caching. tRPC's convenience depends on TypeScript on both sides and one team owning both."
    ),
    md(
      "## BFF and Next.js",
      "",
      "A **Backend-for-Frontend** is a thin server for one client (the web app, the mobile app) that calls the real services and returns exactly what that client's screens need. It keeps chatty, screen-shaped logic out of your core API.",
      "",
      "**Next.js** can be that BFF, or the whole back end:",
      "",
      "- **Route handlers** (`app/api/bookings/route.ts` exporting `GET`/`POST`) are REST endpoints that run on the same deployment as your pages.",
      "- **Server Actions** (`\"use server\"` functions) are RPC calls from forms and components, with the types shared automatically.",
      "",
      "Use them when the API exists only for that Next.js app. Choose a separate Express (or Fastify/Hono) API when mobile apps or other teams also use it, when it has long-running work, or when it must scale apart from the website. The architecture from lessons 1–4 applies either way: route handlers and Server Actions should call services, not Prisma directly."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A tiny typed RPC endpoint",
      intro: "`procedures` maps names to an input schema and a function, the way tRPC routers do. You'll serve them at `POST /rpc/:name` and then call them like local functions. " + GUIDED_TAIL,
      starterCode: [RPC_TOP, js(`
// Steps 1–3
`), RPC_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Serve the procedures",
          instructions: "Add `POST /rpc/:name`: look the procedure up; answer **404** `{ error: { code: \"NOT_FOUND\" } }` when there's none; otherwise answer `{ result: await proc.handler(req.body) }`. Lines 1 and 3 become **200 {\"result\":[\"rina\",\"dewi\"]}** and the 404. (Line 2 is accepted without a slot: next step.)",
          codeChecks: [{ pattern: "/rpc/:name", message: "Add the route POST /rpc/:name." }],
          hints: ["const proc = procedures[req.params.name];", "res.json({ result: await proc.handler(req.body) });"],
          solution: [RPC_TOP, RPC_ROUTE_1, RPC_MAIN].join("\n\n"),
        },
        {
          title: "Validate the input",
          instructions: "Before calling the handler, `safeParse` the body with `proc.input`; on failure answer **400** `{ error: { code: \"BAD_REQUEST\", fields: <fieldErrors> } }`, and call the handler with the parsed data. Line 2 becomes a 400 naming `slot`.",
          codeChecks: [{ pattern: "proc\\.input\\.safeParse\\(", message: "Validate with proc.input.safeParse." }],
          hints: ["const parsed = proc.input.safeParse(req.body ?? {});", "fields: z.flattenError(parsed.error).fieldErrors"],
          solution: [RPC_TOP, RPC_ROUTE_2, RPC_MAIN].join("\n\n"),
        },
        {
          title: "A client that feels local",
          instructions: "Write `createClient(names)`: for each name like `\"tutors.list\"`, set `client.tutors.list = async (input) => …` that posts to `/rpc/tutors.list`, returns `body.result`, and throws `new Error(body.error.code)` on failure. At the end of `main`, print `await client.tutors.list({ level: 3 })` and try `client.bookings.create({})`, printing the error's message: **[ 'budi' ]** and **error: BAD_REQUEST**.",
          codeChecks: [{ pattern: "function\\s+createClient", message: "Write function createClient(names)." }],
          hints: [
            "const [group, fn] = name.split(\".\"); (client[group] ??= {})[fn] = async (input) => { … };",
            "const r = await request(app).post(\"/rpc/\" + name).send(input); if (r.status !== 200) throw new Error(r.body.error.code); return r.body.result;",
          ],
          solution: [RPC_TOP, RPC_ROUTE_2, js(`
function createClient(names) {
  const client = {};
  for (const name of names) {
    const [group, fn] = name.split(".");
    (client[group] ??= {})[fn] = async (input) => {
      const r = await request(app).post("/rpc/" + name).send(input);
      if (r.status !== 200) throw new Error(r.body.error.code);
      return r.body.result;
    };
  }
  return client;
}

const call = (name, input) => request(app).post("/rpc/" + name).send(input);
const show = (r) => console.log(r.status, JSON.stringify(r.body));
async function main() {
  show(await call("tutors.list", { level: 2 }));
  show(await call("bookings.create", { tutorId: "rina" }));
  show(await call("nope", {}));
  const client = createClient(Object.keys(procedures));
  console.log(await client.tutors.list({ level: 3 }));
  await client.bookings.create({}).catch((e) => console.log("error:", e.message));
}
main();
`)].join("\n\n"),
        },
      ],
    },
    md(
      "Real tRPC adds what makes it worth using: the client's types come straight from the server's procedures (`client.tutors.list` knows its input and output types with no code generation), plus batching, subscriptions and React Query integration."
    ),
    md(
      "## Summary",
      "",
      "- REST for public and multi-client APIs; GraphQL when clients need flexible data; tRPC for one TypeScript team; gRPC between services.",
      "- A BFF shapes data for one client.",
      "- Next.js route handlers and Server Actions are a fine back end for that one app; a separate API when others need it or it must scale or run long jobs.",
      "- Whatever the style, the transport calls services; services call repositories."
    ),
  ],
};

const P5: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "choice",
      prompt: "Which API style lets the client choose exactly which fields come back?",
      options: ["REST", "GraphQL", "gRPC", "Webhooks"],
      answer: 1,
      explanation: "A GraphQL query names the fields it wants.",
      hints: ["A query language.", "GraphQL."],
    },
    {
      kind: "choice",
      prompt: "tRPC's main advantage needs which condition?",
      options: ["A public API", "TypeScript on both client and server, usually in one repo", "Mobile apps in Swift", "GraphQL"],
      answer: 1,
      explanation: "Types flow from server to client directly.",
      hints: ["Where do the types come from?", "Both sides in TypeScript."],
    },
    {
      kind: "output",
      code: js(`
const procedures = { "tutors.list": () => ["rina"], "tutors.get": (id) => ({ id }) };
const client = {};
for (const name of Object.keys(procedures)) {
  const [group, fn] = name.split(".");
  (client[group] ??= {})[fn] = procedures[name];
}
console.log(Object.keys(client), Object.keys(client.tutors), client.tutors.get("budi"));
`),
      options: ["[ 'tutors' ] [ 'list', 'get' ] { id: 'budi' }", "[ 'tutors.list', 'tutors.get' ] [] { id: 'budi' }", "[ 'tutors' ] [ 'list' ] { id: 'budi' }", ERROR],
      explanation: "Dotted names become nested objects.",
      hints: ["Split each name on the dot.", "One group, two functions."],
    },
    {
      kind: "choice",
      prompt: "What is a Backend-for-Frontend?",
      options: [
        "The database",
        "A thin server for one client that returns exactly what its screens need, calling the core services",
        "A frontend framework",
        "A CDN",
      ],
      answer: 1,
      explanation: "Screen-shaped data without bending the core API.",
      hints: ["For one frontend.", "A server."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "A public API for partners, used from Python, Go and JavaScript, cacheable by CDNs. Which style?",
      options: ["tRPC", "REST with an OpenAPI description", "Server Actions", "An in-process event bus"],
      answer: 1,
      explanation: "Language-neutral, cacheable, well understood.",
    },
    {
      kind: "multi",
      prompt: "Which are known costs of GraphQL?",
      options: ["N+1 queries inside resolvers (needs batching like DataLoader)", "Harder HTTP caching", "Clients can't choose fields", "Expensive queries need depth/complexity limits"],
      answer: [0, 1, 3],
      explanation: "Choosing fields is its strength.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const { z } = require("zod");
const procs = { add: { input: z.object({ a: z.number(), b: z.number() }), run: ({ a, b }) => a + b } };
const app = express();
app.use(express.json());
app.post("/rpc/:name", (req, res) => {
  const p = procs[req.params.name];
  if (!p) return res.status(404).json({ error: "NOT_FOUND" });
  const parsed = p.input.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "BAD_REQUEST" });
  res.json({ result: p.run(parsed.data) });
});
async function main() {
  for (const [name, body] of [["add", { a: 2, b: 3 }], ["add", { a: "2", b: 3 }], ["mul", {}]]) {
    const r = await request(app).post("/rpc/" + name).send(body);
    console.log(r.status, JSON.stringify(r.body));
  }
}
main();
`),
      options: [
        "200 {\"result\":5}\n400 {\"error\":\"BAD_REQUEST\"}\n404 {\"error\":\"NOT_FOUND\"}",
        "200 {\"result\":5}\n200 {\"result\":\"23\"}\n404 {\"error\":\"NOT_FOUND\"}",
        "200 {\"result\":5}\n400 {\"error\":\"BAD_REQUEST\"}\n400 {\"error\":\"BAD_REQUEST\"}",
        "200 {\"result\":5}\n400 {\"error\":\"BAD_REQUEST\"}\n200 {}",
      ],
      explanation: "The string \"2\" fails z.number(); mul isn't a procedure.",
    },
    {
      kind: "choice",
      prompt: "When is a Next.js app's own route handlers and Server Actions a good enough back end?",
      options: [
        "When a mobile app and partners also use the API",
        "When the API serves only that Next.js app and has no long-running jobs",
        "Never",
        "Only for static sites",
      ],
      answer: 1,
      explanation: "Otherwise a separate API is easier to share, scale and run.",
    },
    {
      kind: "mistake",
      code: js(`
const prismaLike = { booking: { create: async (data) => ({ id: "b1", ...data }) } };
const bookingsService = {
  async book(input) {
    if (input.slot === "Mon 10") throw new Error("Slot taken");
    return prismaLike.booking.create(input);
  },
};
async function createBookingAction(input) {
  return prismaLike.booking.create(input);
}
createBookingAction({ slot: "Mon 10" }).then((b) => console.log("booked", b.id), (e) => console.log(e.message));
`),
      wrongLine: 9,
      fixed: "  return bookingsService.book(input);",
      explanation: "The Server Action skips the service, so the rule never runs and the taken slot is booked. Transports call services.",
    },
    {
      kind: "choice",
      prompt: "Which style is most common for calls between back-end services inside a company?",
      options: ["GraphQL from the browser", "gRPC (or REST/queues)", "Server Actions", "WebSockets only"],
      answer: 1,
      explanation: "gRPC's typed contracts and HTTP/2 suit service-to-service calls.",
    },
    {
      kind: "write",
      prompt: "Write `pickFields(obj, fields)` returning only the named top-level fields, like a GraphQL selection: `pickFields({ id: 1, name: \"Rina\", rate: 120 }, [\"id\", \"name\"])` is `{ id: 1, name: \"Rina\" }`. Unknown fields are left out.",
      starter: js(`
function pickFields(obj, fields) {
  // your code
}
`) + "\n",
      solution: js(`
function pickFields(obj, fields) {
  return Object.fromEntries(fields.filter((f) => f in obj).map((f) => [f, obj[f]]));
}
`),
      tests: [
        { call: 'console.log(pickFields({ id: 1, name: "Rina", rate: 120 }, ["id", "name"]));' },
        { call: 'console.log(pickFields({ id: 1 }, ["id", "nope"]), pickFields({ a: 1 }, []));' },
        { call: 'console.log(pickFields({ rate: 0, bio: null }, ["bio", "rate"]));', hidden: true },
      ],
      explanation: "The client says what it needs; the server sends only that.",
    },
    {
      kind: "choice",
      prompt: "Your web and mobile apps need very different data for their home screens. What helps most?",
      options: [
        "One REST endpoint that returns everything both need",
        "A BFF per client (or GraphQL), so each gets screen-shaped data in one request",
        "More microservices",
        "Disabling caching",
      ],
      answer: 1,
      explanation: "Shape data per client without bloating the core API.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "choice",
    prompt: "Which layer runs Prisma queries?",
    options: ["Routes", "Services", "Repositories", "Middleware"],
    answer: 2,
    explanation: "Repositories are the only code that touches the data.",
  },
  {
    kind: "choice",
    prompt: "A service needs to report \"this slot is taken\". How?",
    options: ["res.status(409)", "Throw a domain error such as ConflictError (or AppError(\"SLOT_TAKEN\"))", "console.log", "Return 409"],
    answer: 1,
    explanation: "Services speak the business's language; the HTTP layer picks the status.",
  },
  {
    kind: "output",
    code: js(`
class AppError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}
const STATUS = { NOT_FOUND: 404, SLOT_TAKEN: 409 };
function handle(fn) {
  try { return [200, fn()]; } catch (e) { return e instanceof AppError ? [STATUS[e.code], e.code] : [500, "INTERNAL"]; }
}
console.log(handle(() => "ok"), handle(() => { throw new AppError("SLOT_TAKEN", "x"); }), handle(() => null.x));
`),
    options: ["[ 200, 'ok' ] [ 409, 'SLOT_TAKEN' ] [ 500, 'INTERNAL' ]", "[ 200, 'ok' ] [ 409, 'x' ] [ 500, 'INTERNAL' ]", "[ 200, 'ok' ] [ 500, 'INTERNAL' ] [ 500, 'INTERNAL' ]", ERROR],
    explanation: "Known errors map to their status; a TypeError is internal.",
  },
  {
    kind: "multi",
    prompt: "Which should a service never use?",
    options: ["req and res", "HTTP status codes", "Its repository", "Domain errors"],
    answer: [0, 1],
    explanation: "Services use repositories and throw domain errors; HTTP stays above them.",
  },
  {
    kind: "choice",
    prompt: "What's the benefit of `createBookingService({ repo, clock, notify })` over importing those directly?",
    options: ["Smaller bundles", "Tests and scripts can pass fakes; production passes real ones", "It runs faster", "TypeScript requires it"],
    answer: 1,
    explanation: "That's dependency injection.",
  },
  {
    kind: "output",
    code: js(`
function createCounter({ store }) {
  return { hit: (key) => store.set(key, (store.get(key) ?? 0) + 1).get(key) };
}
const a = createCounter({ store: new Map() });
const shared = new Map();
const b = createCounter({ store: shared });
const c = createCounter({ store: shared });
a.hit("x");
b.hit("x");
console.log(a.hit("x"), c.hit("x"));
`),
    options: ["2 2", "3 3", "2 1", "1 1"],
    explanation: "a has its own store; b and c share one.",
  },
  {
    kind: "choice",
    prompt: "Which file should read process.env?",
    options: ["Every module that needs a setting", "Only the composition root (via one checked config)", "The repositories", "None"],
    answer: 1,
    explanation: "Config is loaded once and passed in.",
  },
  {
    kind: "mistake",
    code: js(`
const HOUR = 3600000;
function createService({ clock }) {
  return {
    canCancel(startsAt) {
      return startsAt - Date.now() >= 24 * HOUR;
    },
  };
}
console.log(createService({ clock: () => 0 }).canCancel(30 * HOUR));
`),
    wrongLine: 5,
    fixed: "      return startsAt - clock() >= 24 * HOUR;",
    explanation: "It ignores the injected clock and reads the real time, so the answer depends on today's date.",
  },
  {
    kind: "choice",
    prompt: "Which log line is most useful in production?",
    options: [
      "console.log(\"here 2\")",
      "{\"level\":\"error\",\"requestId\":\"r-7\",\"msg\":\"payment failed\",\"status\":502}",
      "console.log(req)",
      "ERROR!!!",
    ],
    answer: 1,
    explanation: "Structured, levelled, tied to a request.",
  },
  {
    kind: "output",
    code: js(`
const redact = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, ["password", "token"].includes(k) ? "[redacted]" : v]));
console.log(JSON.stringify(redact({ email: "a@example.test", password: "pw", token: "t", n: 1 })));
`),
    options: [
      "{\"email\":\"a@example.test\",\"password\":\"[redacted]\",\"token\":\"[redacted]\",\"n\":1}",
      "{\"email\":\"a@example.test\",\"n\":1}",
      "{\"email\":\"[redacted]\",\"password\":\"[redacted]\",\"token\":\"[redacted]\",\"n\":\"[redacted]\"}",
      "{\"email\":\"a@example.test\",\"password\":\"pw\",\"token\":\"t\",\"n\":1}",
    ],
    explanation: "Only the secret fields are replaced.",
  },
  {
    kind: "choice",
    prompt: "Why send the request id back to the client (e.g. in X-Request-Id or the error body)?",
    options: ["For caching", "So a user's bug report leads straight to the matching log lines", "For CORS", "It's required by HTTP"],
    answer: 1,
    explanation: "Support asks for the id; logs answer the rest.",
  },
  {
    kind: "choice",
    prompt: "Which signal would show that /bookings got slower over the past week?",
    options: ["A single log line", "Metrics (latency percentiles over time)", "A stack trace", "The schema"],
    answer: 1,
    explanation: "Trends are metrics.",
  },
  {
    kind: "write",
    prompt: "Write `levelFor(status)`: `\"error\"` for 500 and above, `\"warn\"` for 400–499, `\"info\"` otherwise.",
    starter: js(`
function levelFor(status) {
  // your code
}
`) + "\n",
    solution: js(`
function levelFor(status) {
  if (status >= 500) return "error";
  if (status >= 400) return "warn";
  return "info";
}
`),
    tests: [
      { call: "console.log(levelFor(200), levelFor(404), levelFor(500));" },
      { call: "console.log(levelFor(399), levelFor(400), levelFor(499));" },
      { call: "console.log(levelFor(503), levelFor(301));", hidden: true },
    ],
    explanation: "Client mistakes are warnings; server failures are errors.",
  },
  {
    kind: "choice",
    prompt: "What's the main difference between a modular monolith and microservices?",
    options: [
      "Modular monoliths can't have modules",
      "A modular monolith is one deployment with internal boundaries; microservices are separately deployed services talking over the network",
      "Microservices share one database by design",
      "There is none",
    ],
    answer: 1,
    explanation: "Boundaries are similar; the network and deploys aren't.",
  },
  {
    kind: "output",
    code: js(`
const handlers = {};
const on = (t, fn) => (handlers[t] ??= []).push(fn);
async function emit(t, p) {
  const out = [];
  for (const fn of handlers[t] ?? []) {
    try { out.push(await fn(p)); } catch (e) { out.push("failed"); }
  }
  return out;
}
on("paid", async (x) => "receipt " + x);
on("paid", async () => { throw new Error("down"); });
on("paid", async (x) => "stats " + x);
emit("paid", 7).then(console.log);
`),
    options: ["[ 'receipt 7', 'failed', 'stats 7' ]", "[ 'receipt 7' ]", "[ 'receipt 7', 'stats 7' ]", ERROR],
    explanation: "Each handler is isolated: one failure doesn't stop the rest.",
  },
  {
    kind: "multi",
    prompt: "Which are part of a good module boundary?",
    options: ["A public interface (index.ts) others import", "Owned tables only that module touches", "Other modules importing its internals", "Events for things others may care about"],
    answer: [0, 1, 3],
    explanation: "Importing internals breaks the boundary.",
  },
  {
    kind: "choice",
    prompt: "What does the outbox pattern guarantee?",
    options: [
      "Emails are never late",
      "An event is saved in the same transaction as the data change, so it can't be lost if the process crashes",
      "Events are delivered exactly once without any extra work",
      "No duplicates ever",
    ],
    answer: 1,
    explanation: "Delivery then happens from the table; handlers should still tolerate duplicates.",
  },
  {
    kind: "choice",
    prompt: "When is GraphQL a better fit than REST?",
    options: [
      "A small public API that should be cached by CDNs",
      "Many screens and clients needing different shapes of related data",
      "Service-to-service calls",
      "File downloads",
    ],
    answer: 1,
    explanation: "Clients ask for exactly what each screen needs.",
  },
  {
    kind: "choice",
    prompt: "tRPC fits best when…",
    options: [
      "partners in many languages use the API",
      "one team writes both a TypeScript front end and back end",
      "you need HTTP caching for everything",
      "mobile apps in Kotlin use it",
    ],
    answer: 1,
    explanation: "Shared TypeScript types are the point.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const { z } = require("zod");
const app = express();
app.use(express.json());
const schema = z.object({ level: z.number().int() });
app.post("/rpc/tutors.list", (req, res) => {
  const r = schema.safeParse(req.body);
  if (!r.success) return res.status(400).json({ error: "BAD_REQUEST" });
  res.json({ result: ["rina", "budi", "dewi"].slice(0, r.data.level) });
});
async function main() {
  const a = await request(app).post("/rpc/tutors.list").send({ level: 2 });
  const b = await request(app).post("/rpc/tutors.list").send({ level: 1.5 });
  console.log(a.status, a.body.result, b.status);
}
main();
`),
    options: ["200 [ 'rina', 'budi' ] 400", "200 [ 'rina', 'budi' ] 200", "200 [ 'rina' ] 400", "400 undefined 400"],
    explanation: "1.5 isn't an integer, so the second call fails validation.",
  },
  {
    kind: "choice",
    prompt: "A Next.js Server Action creates bookings. Where should it put the \"no double booking\" rule?",
    options: ["In the action itself, copied from the Express route", "It should call the same booking service the API uses", "In the React form", "Nowhere: the database will handle it"],
    answer: 1,
    explanation: "One rule, one place, many transports. (A unique constraint is a good extra safety net.)",
  },
  {
    kind: "choice",
    prompt: "What is a BFF?",
    options: ["A test helper", "A backend shaped for one specific front end, calling the core services", "A database driver", "A logging format"],
    answer: 1,
    explanation: "Backend-for-Frontend.",
  },
  {
    kind: "blanks",
    prompt: "Fill in the layers a request passes through, top to bottom.",
    code: js(`
const layers = ["[___]", "[___]", "[___]"];
console.log(layers.join(" -> "));
`),
    answers: [["route"], ["service"], ["repository"]],
    explanation: "HTTP, then rules, then data.",
  },
  {
    kind: "choice",
    prompt: "Why group code by feature (modules/bookings) rather than by type (controllers/, services/)?",
    options: ["Node requires it", "Changes to one feature stay in one folder and module boundaries stay visible", "Files load faster", "It avoids TypeScript errors"],
    answer: 1,
    explanation: "Cohesion by feature.",
  },
  {
    kind: "choice",
    prompt: "A four-person team asks for \"enterprise architecture\" with a DI container, CQRS and microservices for a 10-route app. Your advice?",
    options: [
      "Do all of it from day one",
      "Start with routes, services and repositories in a modular monolith; add more only when a real need appears",
      "Put everything in one file",
      "Use only GraphQL",
    ],
    answer: 1,
    explanation: "Architecture should match the problem's size.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
class NotFoundError extends Error {}
const repo = { find: async (id) => (id === "b1" ? { id, slot: "Mon 10" } : null) };
const service = {
  async get(id) {
    const b = await repo.find(id);
    if (!b) throw new NotFoundError("No such booking");
    return b;
  },
};
const app = express();
app.get("/bookings/:id", async (req, res) => res.json(await service.get(req.params.id)));
app.use((err, req, res, next) => res.status(err instanceof NotFoundError ? 404 : 500).json({ error: err.message }));
async function main() {
  for (const id of ["b1", "b2"]) {
    const r = await request(app).get("/bookings/" + id);
    console.log(r.status, JSON.stringify(r.body));
  }
}
main();
`),
    options: [
      "200 {\"id\":\"b1\",\"slot\":\"Mon 10\"}\n404 {\"error\":\"No such booking\"}",
      "200 {\"id\":\"b1\",\"slot\":\"Mon 10\"}\n500 {\"error\":\"No such booking\"}",
      "200 {\"id\":\"b1\",\"slot\":\"Mon 10\"}\n200 null",
      "200 {\"id\":\"b1\",\"slot\":\"Mon 10\"}\n404 {}",
    ],
    explanation: "Express 5 passes the async route's rejection to the error handler, which maps NotFoundError to 404.",
  },
  {
    kind: "mistake",
    code: js(`
class ConflictError extends Error {}
const bookingsRepo = {
  rows: [{ slot: "Mon 10" }],
  async add(slot) {
    if (this.rows.some((r) => r.slot === slot)) throw new ConflictError("Slot taken");
    this.rows.push({ slot });
    return { slot, emailSent: true };
  },
};
bookingsRepo.add("Tue 9").then((r) => console.log(r));
`),
    wrongLine: 7,
    fixed: "    return { slot };",
    explanation: "The repository claims an email was sent: a side effect (and the rule above it) belong in the service, not the data layer.",
  },
  {
    kind: "write",
    prompt: "Write `createTutorService({ repo })` with `async rename(id, name)`: throw `new AppError(\"NOT_FOUND\", \"No such tutor\")` when `repo.find(id)` gives null, throw `new AppError(\"INVALID\", \"Name too short\")` when the trimmed name has fewer than 2 characters, otherwise return `repo.update(id, { name: name.trim() })`.",
    starter: js(`
class AppError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}
function createTutorService({ repo }) {
  // your code
}
const rows = { rina: { id: "rina", name: "Rina" } };
const repo = { find: async (id) => rows[id] ?? null, update: async (id, data) => Object.assign(rows[id], data) };
const service = createTutorService({ repo });
const tryIt = (p) => p.then((r) => r.name, (e) => e.code);
`) + "\n",
    solution: js(`
class AppError extends Error {
  constructor(code, message) { super(message); this.code = code; }
}
function createTutorService({ repo }) {
  return {
    async rename(id, name) {
      if (!(await repo.find(id))) throw new AppError("NOT_FOUND", "No such tutor");
      if (name.trim().length < 2) throw new AppError("INVALID", "Name too short");
      return repo.update(id, { name: name.trim() });
    },
  };
}
const rows = { rina: { id: "rina", name: "Rina" } };
const repo = { find: async (id) => rows[id] ?? null, update: async (id, data) => Object.assign(rows[id], data) };
const service = createTutorService({ repo });
const tryIt = (p) => p.then((r) => r.name, (e) => e.code);
`),
    tests: [
      { call: 'tryIt(service.rename("rina", "  Rina W ")).then(console.log);' },
      { call: 'Promise.all([tryIt(service.rename("zz", "Zed")), tryIt(service.rename("rina", " a "))]).then(console.log);' },
      { call: 'tryIt(service.rename("rina", "Bu")).then(console.log);', hidden: true },
    ],
    explanation: "Checks first, then the write, all without HTTP.",
  },
  {
    kind: "choice",
    prompt: "Your tests for the booking service need a database running. Which change helps most?",
    options: [
      "Use a faster database",
      "Inject the repository so unit tests pass an in-memory fake (keeping a few integration tests against a real database)",
      "Delete the tests",
      "Mock Express",
    ],
    answer: 1,
    explanation: "Fast unit tests for rules, a few slower ones for queries.",
  },
  {
    kind: "output",
    code: js(`
function loadConfig(env) {
  const missing = ["DATABASE_URL", "SESSION_SECRET"].filter((k) => !env[k]);
  if (missing.length) throw new Error("Missing: " + missing.join(", "));
  return { databaseUrl: env.DATABASE_URL, port: Number(env.PORT ?? 3000) };
}
for (const env of [{ DATABASE_URL: "x", SESSION_SECRET: "s" }, { DATABASE_URL: "x" }, {}]) {
  try { console.log(loadConfig(env).port); } catch (e) { console.log(e.message); }
}
`),
    options: ["3000\nMissing: SESSION_SECRET\nMissing: DATABASE_URL, SESSION_SECRET", "3000\n3000\n3000", "3000\nMissing: SESSION_SECRET\nMissing: DATABASE_URL", ERROR],
    explanation: "Failing at start-up with every missing name beats failing later in some request.",
  },
  {
    kind: "choice",
    prompt: "Error responses look like { error: { code: \"SLOT_TAKEN\", message: \"…\" } }. Why does the front end switch on code, not message?",
    options: ["Messages are longer", "Messages can be reworded or translated; codes are a stable contract", "Codes are encrypted", "JSON can't compare strings"],
    answer: 1,
    explanation: "Treat codes as part of your API.",
  },
  {
    kind: "multi",
    prompt: "Which belong on every request's log line?",
    options: ["requestId", "method and path", "status and duration", "the request's Authorization header"],
    answer: [0, 1, 2],
    explanation: "Never log credentials.",
  },
  {
    kind: "output",
    code: js(`
function createLogger(write, base = {}) {
  return {
    info: (msg, f = {}) => write(JSON.stringify({ msg, ...base, ...f })),
    child: (more) => createLogger(write, { ...base, ...more }),
  };
}
const out = [];
const log = createLogger((l) => out.push(l), { service: "api" });
log.child({ requestId: "r1" }).info("done", { requestId: "override", ms: 5 });
console.log(out[0]);
`),
    options: [
      "{\"msg\":\"done\",\"service\":\"api\",\"requestId\":\"override\",\"ms\":5}",
      "{\"msg\":\"done\",\"service\":\"api\",\"requestId\":\"r1\",\"ms\":5}",
      "{\"msg\":\"done\",\"requestId\":\"override\",\"ms\":5}",
      "{\"service\":\"api\",\"requestId\":\"r1\",\"msg\":\"done\",\"ms\":5}",
    ],
    explanation: "Later spreads win: the call's fields override the child's.",
  },
  {
    kind: "choice",
    prompt: "A request takes 2 s. Logs show it started and finished. What tells you where the 2 s went?",
    options: ["More console.log calls only", "A trace with spans for the database, external calls and your code", "A metric of total requests", "The error handler"],
    answer: 1,
    explanation: "Traces break one request's time into steps.",
  },
  {
    kind: "mistake",
    code: js(`
const bus = { handlers: [], on(fn) { this.handlers.push(fn); }, async emit(p) { for (const fn of this.handlers) await fn(p); } };
bus.on(async () => { throw new Error("email down"); });
bus.on(async (b) => console.log("charged", b.id));
async function book() {
  const b = { id: "b1" };
  await bus.emit(b);
  return b;
}
book().then((b) => console.log("booked", b.id), (e) => console.log("booking failed:", e.message));
`),
      wrongLine: 2,
      fixed: "bus.on(async () => { try { throw new Error(\"email down\"); } catch (e) { console.log(\"email failed, will retry\"); } });",
    explanation: "An unhandled failure in one subscriber stops the others and fails the booking. Isolate subscriber failures (and retry them from a queue).",
  },
  {
    kind: "choice",
    prompt: "Billing becomes its own microservice. Booking used to charge inside the same database transaction. What replaces that?",
    options: [
      "Nothing changes",
      "A saga or outbox: book, publish an event, charge, and undo (compensate) if charging fails",
      "A bigger transaction across both databases",
      "Shared tables",
    ],
    answer: 1,
    explanation: "No cross-service transaction: design for eventual consistency.",
  },
  {
    kind: "output",
    code: js(`
const seen = new Set();
const charged = [];
function onBookingCreated(event) {
  if (seen.has(event.id)) return "skip";
  seen.add(event.id);
  charged.push(event.bookingId);
  return "charged";
}
const events = [{ id: "e1", bookingId: "b1" }, { id: "e1", bookingId: "b1" }, { id: "e2", bookingId: "b2" }];
console.log(events.map(onBookingCreated), charged);
`),
    options: ["[ 'charged', 'skip', 'charged' ] [ 'b1', 'b2' ]", "[ 'charged', 'charged', 'charged' ] [ 'b1', 'b1', 'b2' ]", "[ 'charged', 'skip', 'skip' ] [ 'b1' ]", ERROR],
    explanation: "Events can arrive twice; an idempotent handler remembers ids it has handled.",
  },
  {
    kind: "write",
    prompt: "Write `checkImports(imports)`: `imports` is an array of `[fromModule, importPath]`. Return the pairs where a module imports another module's internals, i.e. a path like `modules/<other>/<anything>` where `<other>` isn't `fromModule` and `<anything>` isn't `index`. Return them as `\"from -> path\"` strings.",
    starter: js(`
function checkImports(imports) {
  // your code
}
`) + "\n",
    solution: js(`
function checkImports(imports) {
  return imports
    .filter(([from, path]) => {
      const [root, other, file] = path.split("/");
      return root === "modules" && other !== from && file !== undefined && file !== "index";
    })
    .map(([from, path]) => from + " -> " + path);
}
`),
    tests: [
      { call: 'console.log(checkImports([["bookings", "modules/billing/index"], ["bookings", "modules/billing/billing.repository"]]));' },
      { call: 'console.log(checkImports([["billing", "modules/billing/billing.service"], ["tutors", "lib/db"]]));' },
      { call: 'console.log(checkImports([["tutors", "modules/bookings/bookings.service"], ["tutors", "modules/bookings"]]));', hidden: true },
    ],
    explanation: "Tools like dependency-cruiser automate exactly this check.",
  },
  {
    kind: "choice",
    prompt: "GraphQL query: tutors { name bookings { student { name } } } runs one database query per tutor and per booking. What's the standard fix?",
    options: ["Remove GraphQL", "DataLoader: batch and cache the per-item lookups within one request", "Add more servers", "Use REST for that query only"],
    answer: 1,
    explanation: "The N+1 problem, GraphQL edition.",
  },
  {
    kind: "multi",
    prompt: "A mobile app, a partner integration and your Next.js site all use the same booking API. Which fit?",
    options: [
      "A separate API (Express or similar) with REST + OpenAPI",
      "Only Server Actions in the Next.js app",
      "A BFF for the mobile app if its screens need different data",
      "tRPC as the only public interface",
    ],
    answer: [0, 2],
    explanation: "Server Actions and tRPC serve one TypeScript client well, not partners or native apps.",
  },
  {
    kind: "output",
    code: js(`
const calls = [];
const makeClient = (names) => {
  const client = {};
  for (const n of names) {
    const [g, f] = n.split(".");
    (client[g] ??= {})[f] = (input) => (calls.push(n + " " + JSON.stringify(input)), n.length);
  }
  return client;
};
const api = makeClient(["tutors.list", "tutors.get", "bookings.create"]);
console.log(api.tutors.get({ id: "rina" }), api.bookings.create({}), Object.keys(api), calls.length);
`),
    options: ["10 15 [ 'tutors', 'bookings' ] 2", "10 15 [ 'tutors.list', 'tutors.get', 'bookings.create' ] 2", "1 1 [ 'tutors', 'bookings' ] 2", "10 15 [ 'tutors', 'bookings' ] 3"],
    explanation: "\"tutors.get\" has 10 characters, \"bookings.create\" 15; two calls were made.",
  },
  {
    kind: "choice",
    prompt: "Your REST API's GET /tutors responses are cached by a CDN. You consider moving to GraphQL. What do you lose by default?",
    options: ["Validation", "Easy HTTP caching (GraphQL usually POSTs to one URL)", "Authentication", "JSON"],
    answer: 1,
    explanation: "Persisted queries over GET can restore some of it.",
  },
  {
    kind: "mistake",
    code: js(`
const repo = { rows: [{ slot: "Mon 10" }], async create(slot) { this.rows.push({ slot }); return { slot }; } };
const service = {
  async book(slot) {
    if (repo.rows.some((r) => r.slot === slot)) throw new Error("Slot taken");
    return repo.create(slot);
  },
};
async function bookAction(slot) {
  return repo.create(slot);
}
bookAction("Mon 10").then(() => console.log(repo.rows.length), (e) => console.log(e.message));
`),
    wrongLine: 9,
    fixed: "  return service.book(slot);",
    explanation: "The action calls the repository directly and skips the rule, so the slot is double-booked. Transports call services.",
  },
  {
    kind: "choice",
    prompt: "When does extracting a module into its own service make most sense?",
    options: [
      "As soon as the module has more than three files",
      "When it needs independent deploys, very different scaling, isolation of failures, or a different stack, and its boundary is already clean",
      "Never",
      "When the team wants to try Kubernetes",
    ],
    answer: 1,
    explanation: "A clean boundary in the monolith makes the extraction cheap.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
let n = 0;
app.use((req, res, next) => {
  req.id = req.get("X-Request-Id") ?? "r" + ++n;
  res.set("X-Request-Id", req.id);
  next();
});
app.get("/", (req, res) => res.json({ id: req.id }));
async function main() {
  const a = await request(app).get("/");
  const b = await request(app).get("/").set("X-Request-Id", "lb-9");
  const c = await request(app).get("/");
  console.log(a.headers["x-request-id"], b.body.id, c.body.id);
}
main();
`),
    options: ["r1 lb-9 r2", "r1 r2 r3", "r1 lb-9 r3", "lb-9 lb-9 lb-9"],
    explanation: "An incoming id is reused; otherwise a new one is made.",
  },
  {
    kind: "choice",
    prompt: "Which is a good reason to add a DI container (NestJS, tsyringe) to an Express app?",
    options: [
      "Every app needs one",
      "The wiring in the composition root has grown large and repetitive across many modules",
      "It makes code run faster",
      "Express requires it",
    ],
    answer: 1,
    explanation: "Until then, plain factories are clearer.",
  },
  {
    kind: "write",
    prompt: "Write `compose(config)` (a tiny composition root): return `{ bookings }` where `bookings = createBookings({ repo: memoryRepo(), clock: config.FIXED_TIME !== undefined ? () => config.FIXED_TIME : Date.now })`. Both factories are given.",
    starter: js(`
const memoryRepo = () => ({ rows: [], add(r) { this.rows.push(r); return this.rows.length; } });
const createBookings = ({ repo, clock }) => ({ book: (slot) => repo.add({ slot, at: clock() }), now: clock });

function compose(config) {
  // your code
}
`) + "\n",
    solution: js(`
const memoryRepo = () => ({ rows: [], add(r) { this.rows.push(r); return this.rows.length; } });
const createBookings = ({ repo, clock }) => ({ book: (slot) => repo.add({ slot, at: clock() }), now: clock });

function compose(config) {
  const clock = config.FIXED_TIME !== undefined ? () => config.FIXED_TIME : Date.now;
  return { bookings: createBookings({ repo: memoryRepo(), clock }) };
}
`),
    tests: [
      { call: 'const { bookings } = compose({ FIXED_TIME: 42 }); console.log(bookings.book("Mon"), bookings.book("Tue"), bookings.now());' },
      { call: "console.log(compose({ FIXED_TIME: 0 }).bookings.now(), compose({}).bookings.now() > 1e12);" },
      { call: 'const a = compose({ FIXED_TIME: 1 }); const b = compose({ FIXED_TIME: 1 }); a.bookings.book("x"); console.log(b.bookings.book("y"));', hidden: true },
    ],
    explanation: "Config chooses implementations in one place; note FIXED_TIME 0 must still count as set.",
  },
  {
    kind: "choice",
    prompt: "Where do Zod request schemas, domain rules and Prisma calls each belong?",
    options: [
      "All in the route",
      "Schemas with the route, rules in the service, Prisma in the repository",
      "All in the service",
      "Schemas in the repository, rules in the route",
    ],
    answer: 1,
    explanation: "Each concern in its own layer.",
  },
  {
    kind: "multi",
    prompt: "Which are signs a codebase needs better boundaries?",
    options: [
      "The same business rule is copied in three routes",
      "Changing billing's tables breaks bookings' code",
      "Each module has an index.ts its neighbours import",
      "Tests for rules need HTTP and a database",
    ],
    answer: [0, 1, 3],
    explanation: "A public index.ts is a good sign.",
  },
  {
    kind: "choice",
    prompt: "A route handler is 200 lines long with validation, three queries, email sending and a PDF build. A sensible first refactor?",
    options: [
      "Split it into microservices",
      "Move the queries to a repository and the rules/email/PDF to a service, leaving a thin route; then test the service",
      "Rewrite in GraphQL",
      "Leave it",
    ],
    answer: 1,
    explanation: "Layers first; bigger moves only if needed.",
  },
];

export const BACKEND_CH6: JsChapter = {
  course: COURSE_B,
  chapterTitle: "Chapter 6: Modern Backend Architecture",
  lessons: [P1, P2, P3, P4, P5],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
