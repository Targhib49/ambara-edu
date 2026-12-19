/**
 * Backend Development with Node.js, Express and Prisma — Chapter 10: Project:
 * TutorBook API (Dec 2026). The course project: the booking app's REST API,
 * built on the student's laptop and deployed. Built by
 * scripts/setup-fullstack-chapter.ts b10.
 *
 * A project chapter, like Course A's Chapter 13: five lessons with no Warm-up
 * or Check, then one hand-in quiz of WORKED submission questions that Targhib
 * marks against a rubric. Lessons 2 and 3 build the two hardest endpoints in
 * the browser first, as step-checked practice (booking, then cancelling with
 * permissions); lesson 4 assembles the API v0–v4 from Chapters 3–9 on the
 * laptop; lesson 5 polishes, tests, ships and hands in. The marking scheme in
 * lesson 1 is the hand-in's rubric, word for word.
 */
import { GUIDED_TAIL, COURSE_B, js, md, type LessonSource, type ProjectChapter } from "./fullstack-quiz";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. The Brief",
  blocks: [
    md(
      "## Why this project",
      "",
      "Nine chapters gave you the pieces of a backend: Node and HTTP, REST design and Express, Prisma and Postgres, sign-in and security, layers and logging, caching, jobs and real time, tests and CI, and shipping. A project is where they meet. You'll finish **TutorBook API**, the server behind the booking site from Course A: students find a tutor, book a free slot, and manage their bookings; tutors see who booked them.",
      "",
      "You've been building it since Chapter 3, one version per chapter. This chapter turns those milestones into one finished, deployed API you can show people, with a write-up your tutor marks.",
      "",
      "## How it runs",
      "",
      "1. **The brief** (this lesson): what to build, and how it's marked.",
      "2. **In the browser, part 1:** the booking endpoint, step by step, checked as you go.",
      "3. **In the browser, part 2:** my bookings and cancelling, with permissions.",
      "4. **On your laptop:** assemble the API from your v0–v4, milestone by milestone.",
      "5. **Polish, test and ship:** the README, tests, deploy, and the hand-in.",
      "",
      "Then you hand it in: links, a short write-up per part, and your reflection. Your tutor marks it against the scheme below and replies with feedback. You have two attempts: hand in, read the feedback, improve, and hand in again if you want to.",
      "",
      "The browser exercises are practice: they're checked but not graded. The grade is the hand-in.",
      "",
      "## What to build",
      "",
      "| Method and path | Who | What it does |",
      "| --- | --- | --- |",
      "| `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout` | anyone | Accounts with hashed passwords; a session cookie (Chapter 5) |",
      "| `GET /api/me` | signed in | The current user and role |",
      "| `GET /api/tutors?level=&subject=&page=&limit=` | anyone | Tutors, filtered and paginated, cached (Chapter 7) |",
      "| `GET /api/tutors/:id`, `GET /api/tutors/:id/slots` | anyone | One tutor; their free slots |",
      "| `POST /api/tutors/:id/photo` | that tutor | Upload a photo to object storage (Chapter 7) |",
      "| `POST /api/bookings` | student | Book a free slot: `201` with `Location`, `409` if it's taken, even when two people try at once |",
      "| `GET /api/me/bookings` | signed in | My bookings (a tutor sees bookings with them) |",
      "| `DELETE /api/bookings/:id` | the student who booked | Cancel, up to 24 hours before; someone else's booking is a `404` |",
      "| `GET /api/events` | signed in | Server-sent events: `slot.taken` when a slot is booked (Chapter 7) |",
      "| `GET /health`, `GET /ready` | the host | Liveness and readiness (Chapter 9) |",
      "",
      "Plus: a confirmation email sent from a background job, one error shape for every error (`{ \"error\": { \"code\", \"message\" } }`), and request logs with a request id.",
      "",
      "## The data",
      "",
      "Your Prisma schema from Chapter 4, with users added in Chapter 5. At least: `User` (email, password hash, role), `Tutor` (name, subjects, level, rate, bio, photo key), `Slot` (tutor, start time, unique per tutor and time) and `Booking` (slot, student, status, created at; one active booking per slot). Seed at least six tutors with slots over the next two weeks.",
      "",
      "## The marking scheme",
      "",
      "The hand-in has five questions, 40 marks in all. This is exactly what your tutor marks against:",
      "",
      "| Question | Marks | What earns them |",
      "| --- | --- | --- |",
      "| 1. Links | 6 | The repository is on GitHub and `npm ci` and `npm test` work from a fresh clone (2) · the live API URL answers `/health` and runs that code (2) · the README says what it is, how to run it locally (with Compose), the endpoints, and what's done (2) |",
      "| 2. Features | 12 | Tutors list with filters and pagination, tutor and slots endpoints (3) · booking with validation, `201` and `Location`, and `409` for a taken slot, even at the same moment (3) · sign-in and permissions: my bookings only, the cancel rules, and the right `401`/`403`/`404` (3) · one feature beyond request and response working end to end: the cache, the email job, the photo upload or live events (3) |",
      "| 3. Architecture | 10 | Routes, services and repositories kept apart, with links to the files (3) · the schema and migrations: constraints, indexes, and a transaction for booking (3) · one error shape from a central handler, expected errors told apart from bugs (2) · configuration checked at start-up, secrets out of git, rate limiting and CORS (2) |",
      "| 4. Quality | 8 | Unit and integration tests against a test database, passing in CI on `main` (3) · the deploy: migrations as a release step, `/health` and `/ready`, graceful shutdown (3) · observability: logs with request ids and error tracking, with one real log line or error event shown (2) |",
      "| 5. Reflection | 4 | The hardest part and how you solved it (2) · what you'd build or change next (2) |",
      "",
      "## Before you start",
      "",
      "1. Use the `tutorbook-api` repository you've been building since Chapter 3. If you skipped some milestones, that's fine: lesson 4 lists what each one adds.",
      "2. Make sure `docker compose up -d` starts Postgres, the test database and Redis, and `npm run dev` starts the API.",
      "3. Commit after each milestone, with a message that says what you did. Your history is part of what your tutor reads.",
      "",
      "Start with the browser part, in the next lesson."
    ),
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const BOOK_TOP = js(`
const express = require("express");
const request = require("supertest");

// The database, kept in memory for this exercise.
const slots = [
  { id: "s1", tutorId: "rina", time: "Mon 10:00", bookedBy: null },
  { id: "s2", tutorId: "rina", time: "Mon 13:00", bookedBy: null },
];
// Signed-in users by token (real: a session cookie, Chapter 5).
const sessions = new Map([["tok-ana", "ana"], ["tok-budi", "budi"]]);
const fail = (res, status, code, message) => res.status(status).json({ error: { code, message } });

const app = express();
app.use(express.json());
`);
const AUTH_0 = js(`
// step 1: requireUser
`);
const AUTH_1 = js(`
function requireUser(req, res, next) {
  const token = (req.get("Authorization") ?? "").replace("Bearer ", "");
  if (!sessions.has(token)) return fail(res, 401, "UNAUTHENTICATED", "Sign in first");
  req.userId = sessions.get(token);
  next();
}
`);
const ROUTE_0 = js(`
app.post("/api/bookings", (req, res) => {
  const slot = slots.find((s) => s.id === req.body.slotId);
  if (slot) slot.bookedBy = req.body.studentId;
  res.json({ ok: true });
});
`);
const ROUTE_1 = js(`
app.post("/api/bookings", requireUser, (req, res) => {
  const slot = slots.find((s) => s.id === req.body.slotId);
  if (slot) slot.bookedBy = req.userId;
  res.json({ ok: true });
});
`);
const ROUTE_2 = js(`
app.post("/api/bookings", requireUser, (req, res) => {
  const { slotId } = req.body ?? {};
  if (typeof slotId !== "string" || slotId === "") return fail(res, 400, "INVALID", "slotId must be a string");
  const slot = slots.find((s) => s.id === slotId);
  if (!slot) return fail(res, 404, "NOT_FOUND", "No such slot");
  slot.bookedBy = req.userId;
  res.json({ ok: true });
});
`);
const ROUTE_3 = js(`
app.post("/api/bookings", requireUser, (req, res) => {
  const { slotId } = req.body ?? {};
  if (typeof slotId !== "string" || slotId === "") return fail(res, 400, "INVALID", "slotId must be a string");
  const slot = slots.find((s) => s.id === slotId);
  if (!slot) return fail(res, 404, "NOT_FOUND", "No such slot");
  if (slot.bookedBy) return fail(res, 409, "SLOT_TAKEN", "That slot was just booked");
  slot.bookedBy = req.userId;
  res.status(201).location("/api/bookings/" + slot.id).json({ id: slot.id, time: slot.time });
});
`);
const BOOK_MAIN = js(`
const post = (token, body) => {
  const r = request(app).post("/api/bookings");
  return (token ? r.set("Authorization", "Bearer " + token) : r).send(body);
};
const show = (label, r) => console.log(label.padEnd(11), r.status, r.headers.location ?? "-", JSON.stringify(r.body));
async function main() {
  show("no sign-in", await post(null, { slotId: "s1" }));
  show("bad input", await post("tok-ana", { slotId: 7 }));
  show("unknown", await post("tok-ana", { slotId: "s9" }));
  show("ana books", await post("tok-ana", { slotId: "s1" }));
  show("budi too", await post("tok-budi", { slotId: "s1" }));
  console.log("s1 is booked by", slots[0].bookedBy);
}
main();
`);

const L2: LessonSource = {
  title: "2. In the Browser: The Booking Endpoint",
  blocks: [
    md(
      "## The most important route",
      "",
      "`POST /api/bookings` is where TutorBook earns its keep, and where most of its rules meet: only signed-in students may book, the input must be checked, the slot must exist, and a slot can only be booked once. Get the order of the checks right and every caller gets a clear, correct answer.",
      "",
      "| Situation | Status | Error code |",
      "| --- | --- | --- |",
      "| Not signed in | `401` | `UNAUTHENTICATED` |",
      "| Input is wrong | `400` | `INVALID` |",
      "| No such slot | `404` | `NOT_FOUND` |",
      "| Slot already booked | `409` | `SLOT_TAKEN` |",
      "| Booked | `201`, with `Location: /api/bookings/<id>` | — |",
      "",
      "Here the data lives in an array, so you can focus on the route. On your laptop the same checks sit in the service, and the \"only once\" rule is enforced by the database: a unique constraint and a transaction, turning Prisma's `P2002` into `409` (Chapter 4)."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "POST /api/bookings",
      intro: "The program sends five requests: without signing in, with a bad slot id, with an unknown slot, Ana booking `s1`, and Budi trying to book the same slot. Right now the route accepts everything and books the slot for whoever the body says. " + GUIDED_TAIL,
      starterCode: [BOOK_TOP, AUTH_0, ROUTE_0, BOOK_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Only signed-in users",
          instructions: "Write `requireUser`: read the token from the `Authorization: Bearer <token>` header; if `sessions` doesn't have it, answer **401** `UNAUTHENTICATED` with `fail`; otherwise set `req.userId` and call `next()`. Put it in the route, and book for `req.userId`, never for an id from the body. The first line becomes **no sign-in 401**, and `s1` is booked by a real user.",
          codeChecks: [{ pattern: "app\\.post\\(\"/api/bookings\", requireUser", message: "Put requireUser in the route, before the handler." }],
          hints: ["const token = (req.get(\"Authorization\") ?? \"\").replace(\"Bearer \", \"\");", "if (!sessions.has(token)) return fail(res, 401, \"UNAUTHENTICATED\", \"Sign in first\"); req.userId = sessions.get(token); next();"],
          solution: [BOOK_TOP, AUTH_1, ROUTE_1, BOOK_MAIN].join("\n\n"),
        },
        {
          title: "Check the input and the slot",
          instructions: "If `slotId` isn't a non-empty string, answer **400** `INVALID` (`slotId must be a string`). If there's no such slot, **404** `NOT_FOUND` (`No such slot`). Both checks come after sign-in and before anything changes.",
          codeChecks: [{ pattern: "typeof slotId !== \"string\"", message: "Check that slotId is a string." }],
          hints: ["const { slotId } = req.body ?? {};", "if (!slot) return fail(res, 404, \"NOT_FOUND\", \"No such slot\");"],
          solution: [BOOK_TOP, AUTH_1, ROUTE_2, BOOK_MAIN].join("\n\n"),
        },
        {
          title: "Only once, and the right answer",
          instructions: "Budi just took Ana's slot. If the slot is already booked, answer **409** `SLOT_TAKEN` (`That slot was just booked`). A successful booking answers **201** with a `Location` header `/api/bookings/<slot id>` and `{ id, time }`. Ana keeps `s1`.",
          codeChecks: [{ pattern: "\\.location\\(", message: "Set the Location header with res.location(...)." }],
          hints: ["if (slot.bookedBy) return fail(res, 409, \"SLOT_TAKEN\", \"That slot was just booked\");", "res.status(201).location(\"/api/bookings/\" + slot.id).json({ id: slot.id, time: slot.time });"],
          solution: [BOOK_TOP, AUTH_1, ROUTE_3, BOOK_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## On your laptop",
      "",
      "The order of checks stays the same, but the work moves into layers: the route reads the request and calls `bookingService.book(userId, input)`; the service validates with Zod, asks the repository to create the booking in a transaction, and turns `P2002` into a `SlotTakenError`; the central error handler maps that to `409`. Then the service queues the confirmation email and publishes `slot.taken`. Your integration tests should cover every row of the table above, plus two bookings of the same slot at the same moment (`Promise.all`), where exactly one wins."
    ),
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const MINE_TOP = js(`
const express = require("express");
const request = require("supertest");

let now = 0; // hours since Monday 00:00 (real: inject a clock)
const bookings = [
  { id: "b1", studentId: "ana", tutorId: "rina", startsAt: 48, status: "BOOKED" },
  { id: "b2", studentId: "budi", tutorId: "rina", startsAt: 10, status: "BOOKED" },
  { id: "b3", studentId: "ana", tutorId: "budi-tutor", startsAt: 30, status: "BOOKED" },
];
const sessions = new Map([["tok-ana", "ana"], ["tok-budi", "budi"]]);
const fail = (res, status, code, message) => res.status(status).json({ error: { code, message } });
function requireUser(req, res, next) {
  const token = (req.get("Authorization") ?? "").replace("Bearer ", "");
  if (!sessions.has(token)) return fail(res, 401, "UNAUTHENTICATED", "Sign in first");
  req.userId = sessions.get(token);
  next();
}

const app = express();
`);
const LIST_0 = js(`
app.get("/api/me/bookings", requireUser, (req, res) => {
  res.json(bookings);
});
`);
const LIST_1 = js(`
app.get("/api/me/bookings", requireUser, (req, res) => {
  res.json(bookings.filter((b) => b.studentId === req.userId));
});
`);
const CANCEL_0 = js(`
app.delete("/api/bookings/:id", requireUser, (req, res) => {
  const booking = bookings.find((b) => b.id === req.params.id);
  if (!booking) return fail(res, 404, "NOT_FOUND", "No such booking");
  booking.status = "CANCELLED";
  res.status(204).end();
});
`);
const CANCEL_2 = js(`
app.delete("/api/bookings/:id", requireUser, (req, res) => {
  const booking = bookings.find((b) => b.id === req.params.id && b.studentId === req.userId);
  if (!booking) return fail(res, 404, "NOT_FOUND", "No such booking");
  booking.status = "CANCELLED";
  res.status(204).end();
});
`);
const CANCEL_3 = js(`
app.delete("/api/bookings/:id", requireUser, (req, res) => {
  const booking = bookings.find((b) => b.id === req.params.id && b.studentId === req.userId);
  if (!booking) return fail(res, 404, "NOT_FOUND", "No such booking");
  if (booking.startsAt - now < 24) return fail(res, 409, "TOO_LATE", "Bookings can be cancelled up to 24 hours before");
  booking.status = "CANCELLED";
  res.status(204).end();
});
`);
const MINE_MAIN = js(`
const as = (token, r) => r.set("Authorization", "Bearer " + token);
const show = (label, r) =>
  console.log([label.padEnd(15), r.status, r.status === 204 ? null : JSON.stringify(r.body)].filter((x) => x !== null).join(" "));
const list = (r) => r.body.map((b) => b.id + ":" + b.status).join(", ");
async function main() {
  console.log("ana's list:", list(await as("tok-ana", request(app).get("/api/me/bookings"))));
  show("ana cancels b2", await as("tok-ana", request(app).delete("/api/bookings/b2")));
  show("budi cancels b2", await as("tok-budi", request(app).delete("/api/bookings/b2")));
  show("ana cancels b1", await as("tok-ana", request(app).delete("/api/bookings/b1")));
  console.log("all:", bookings.map((b) => b.id + ":" + b.status).join(", "));
}
main();
`);

const L3: LessonSource = {
  title: "3. In the Browser: My Bookings and Cancelling",
  blocks: [
    md(
      "## Whose data is it?",
      "",
      "Broken access control is the most common serious API bug: a route that checks you're signed in, but not that the thing you asked for is yours. TutorBook has two such routes. `GET /api/me/bookings` must list only the caller's bookings. `DELETE /api/bookings/:id` must only cancel the caller's own booking, and only up to 24 hours before it starts.",
      "",
      "For someone else's booking, answer `404`, not `403`: a `403` tells the caller the booking exists. Use `403` when the caller may know the thing exists but lacks the role, such as a student calling a tutor-only route."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Only your own bookings",
      intro: "Three bookings: Ana has `b1` (in 48 hours) and `b3`, Budi has `b2` (in 10 hours). The program lists Ana's bookings, then Ana tries to cancel Budi's, Budi tries to cancel his own, and Ana cancels hers. Right now anyone can see and cancel anything. " + GUIDED_TAIL,
      starterCode: [MINE_TOP, LIST_0, CANCEL_0, MINE_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "My bookings only",
          instructions: "Ana's list includes Budi's booking. Filter it to bookings whose `studentId` is `req.userId`: **ana's list: b1:BOOKED, b3:BOOKED**.",
          codeChecks: [{ pattern: "studentId === req\\.userId", message: "Filter by studentId === req.userId." }],
          hints: ["bookings.filter((b) => …)", "b.studentId === req.userId"],
          solution: [MINE_TOP, LIST_1, CANCEL_0, MINE_MAIN].join("\n\n"),
        },
        {
          title: "Cancel only your own",
          instructions: "Ana just cancelled Budi's booking. Look the booking up by id **and** owner, so someone else's booking is simply not found: **ana cancels b2 404** with `NOT_FOUND`.",
          codeChecks: [{ pattern: "b\\.studentId === req\\.userId", message: "Find the booking by id and studentId together." }],
          hints: ["bookings.find((b) => b.id === req.params.id && b.studentId === req.userId)", "The 404 that's already there does the rest."],
          solution: [MINE_TOP, LIST_1, CANCEL_2, MINE_MAIN].join("\n\n"),
        },
        {
          title: "Up to 24 hours before",
          instructions: "Budi's session starts in 10 hours. If `startsAt - now` is less than 24, answer **409** `TOO_LATE` (`Bookings can be cancelled up to 24 hours before`). Ana's `b1`, 48 hours away, can still be cancelled.",
          codeChecks: [{ pattern: "TOO_LATE", message: "Answer 409 TOO_LATE." }],
          hints: ["if (booking.startsAt - now < 24) return fail(res, 409, …);", "Check it after finding the booking, before changing it."],
          solution: [MINE_TOP, LIST_1, CANCEL_3, MINE_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## On your laptop",
      "",
      "Put the ownership rule in the query (`where: { id, studentId: userId }`), so it can't be forgotten in one place; a tutor's \"my bookings\" uses `where: { slot: { tutorId } }`. Take the time from an injected clock, as in Chapter 8, so a test can put \"now\" exactly 24 hours before a session. Write an integration test for each line the program printed: they're the cases your tutor will try."
    ),
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. On Your Laptop: Assembling TutorBook API",
  blocks: [
    md(
      "## The plan",
      "",
      "Each chapter ended with a version of TutorBook API. This lesson lists them as milestones, with what each must have and how to know it works. If you built them all, check each one against its list and fix the gaps. If you skipped some, build them now, in order: each one builds on the one before.",
      "",
      "```text",
      "src/",
      "  server.ts           start, SIGTERM, graceful shutdown",
      "  app.ts              createApp(deps): middleware, routes, error handler",
      "  config.ts           loadConfig(): Zod over process.env",
      "  routes/             auth, tutors, bookings, events, health",
      "  services/           auth, tutors, bookings: rules live here",
      "  repositories/       Prisma queries only",
      "  jobs/               queue + worker: confirmation email",
      "  lib/                logger (pino), errors, cache (Redis), storage (S3/R2), events (SSE)",
      "prisma/               schema.prisma, migrations/, seed.ts",
      "tests/                unit/, integration/, factories.ts, setup.ts",
      "Dockerfile  compose.yaml  .github/workflows/ci.yml  README.md",
      "```"
    ),
    md(
      "## Milestone 1: the REST API (v0, Chapter 3)",
      "",
      "Routes for tutors, slots and bookings with the right methods and status codes; Zod validation on every input; one error shape; pagination with `page` and `limit`.",
      "",
      "**Done when:** `curl \"localhost:3000/api/tutors?level=2&page=1&limit=5\"` returns at most five level-2 tutors; a booking with a missing field returns `400` with a field error; an unknown tutor returns `404` in the same error shape.",
      "",
      "## Milestone 2: the database (v1, Chapter 4)",
      "",
      "Prisma with Postgres from Compose; migrations committed; an idempotent seed; repositories; a unique constraint so a slot can't be booked twice, and the booking in a transaction that turns `P2002` into `409`; no N+1 queries on the tutors list (`include` or `select`).",
      "",
      "**Done when:** `npx prisma migrate reset` rebuilds and seeds the database; two `curl` bookings of the same slot sent at the same moment give one `201` and one `409`.",
      "",
      "## Milestone 3: accounts and permissions (Chapter 5)",
      "",
      "Register and log in with hashed passwords; an `HttpOnly`, `SameSite=Lax` session cookie; `requireUser` and `requireRole`; the rules from lesson 3; a rate limit on login; CORS for your front end's origin only; Helmet.",
      "",
      "**Done when:** without the cookie `/api/me` is `401`; a student cancelling another student's booking gets `404`; the sixth wrong password in a minute gets `429`.",
      "",
      "## Milestone 4: architecture and the extras (v2, Chapters 6 and 7)",
      "",
      "Routes, services and repositories apart, wired in `createApp(deps)`; pino request logs with a request id; the tutors list cached in Redis and cleared when a tutor changes; the confirmation email as a BullMQ job with retries; the tutor photo upload to MinIO (or R2) with a type and size check; `GET /api/events` sending `slot.taken`.",
      "",
      "**Done when:** a second tutors request is a cache hit in the logs; a booking returns at once while the worker's log shows the email job; two browser tabs on `/api/events` both see `slot.taken` when one books.",
      "",
      "## Milestone 5: tests and CI (v3, Chapter 8)",
      "",
      "Vitest unit tests for the services with fakes; Supertest integration tests against the test database, reset between tests, with factories; GitHub Actions running lint, types, migrations and tests on every pull request; branch protection on `main`.",
      "",
      "**Done when:** `npm test` passes from a fresh clone with only `docker compose up -d` first; a pull request shows the green check; a deliberately broken test turns it red.",
      "",
      "## Milestone 6: deployed (v4, Chapter 9)",
      "",
      "The Dockerfile; managed Postgres and Redis; settings in the host; `prisma migrate deploy` as the release step; `/health` and `/ready`; graceful shutdown; deploys after CI passes on `main`; Sentry and an uptime check.",
      "",
      "**Done when:** the live `/health` answers; a booking works end to end on the live API; a deploy with a new migration goes out without errors; a test error appears in Sentry with its request id."
    ),
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const L5: LessonSource = {
  title: "5. Polish, Test and Ship",
  blocks: [
    md(
      "## Make it easy to try",
      "",
      "Your tutor will clone the repository and call the live API. Make both easy.",
      "",
      "- **Seed accounts.** The seed creates one student and one tutor with known demo passwords (for the seed only, never real ones), written in the README.",
      "- **An API description.** A table of endpoints in the README is enough; an OpenAPI file (`openapi.yaml`, served at `/docs` with Swagger UI or Scalar) is better.",
      "- **A request collection.** A `requests.http` file (VS Code REST Client) or a Bruno/Postman collection with a request for each endpoint, in the order a user would make them.",
      "",
      "## Test the risky parts",
      "",
      "Check that your tests cover, at least:",
      "",
      "- booking: every row of lesson 2's table, plus two bookings at once;",
      "- cancelling: your own, someone else's (`404`), and exactly 24 hours before and just after;",
      "- sign-in: wrong password, missing cookie, a tutor-only route called by a student (`403`);",
      "- one test each for the cache being cleared, the email job being queued (a fake queue), and the upload rejecting a wrong file type.",
      "",
      "Run `npm run test -- --coverage` and look at what's not covered in `services/`: that's where the rules are.",
      "",
      "## Check it like a stranger",
      "",
      "1. Clone the repository into a new folder, follow only the README, and run the tests. Fix whatever the README forgot.",
      "2. Against the live URL, walk through the request collection: register, log in, list tutors, book, see the event, cancel, log out.",
      "3. Look at the host's logs for those requests, and find one by its request id.",
      "4. Trigger a test error (a temporary `/debug/error` route, removed afterwards) and find it in Sentry.",
      "",
      "## The README",
      "",
      "What TutorBook API is (two sentences); the live URL; how to run it locally (`docker compose up -d`, `npm ci`, `npx prisma migrate reset`, `npm run dev`); how to test it (`npm test`); the demo accounts; the endpoints; what's done and what isn't; and a short \"how it's built\" section with the folder layout.",
      "",
      "## Hand it in",
      "",
      "Open **Chapter 10 Project — TutorBook API**, below this lesson. It has five questions, one per row of the marking scheme. Write in your own words, with links to the files you mention (GitHub links to a file and line work well). You can save as you go and hand in when you're ready; after your tutor's feedback you can improve it and hand in once more."
    ),
  ],
};

// ───────────────────────────────────────────────────────────── The hand-in

export const BACKEND_CH10: ProjectChapter = {
  kind: "project",
  course: COURSE_B,
  chapterTitle: "Chapter 10: Project: TutorBook API",
  lessons: [L1, L2, L3, L4, L5],
  submission: {
    title: "Chapter 10 Project — TutorBook API",
    maxAttempts: 2,
    items: [
      {
        prompt:
          "Your links. Paste the link to your GitHub repository and to your live API (its /health URL). Say which commit the live API runs, the demo accounts to sign in with, and where your request collection or API description is.",
        rubric: [
          { point: "The repository is on GitHub and npm ci and npm test work from a fresh clone", marks: 2 },
          { point: "The live API URL answers /health and runs that code", marks: 2 },
          { point: "The README says what it is, how to run it locally (with Compose), the endpoints, and what's done", marks: 2 },
        ],
        solution:
          "A strong answer gives both links, the commit (e.g. `a1b2c3d`), the demo student and tutor accounts from the seed, and a pointer like \"requests.http in the repository root, or /docs on the live API\".",
      },
      {
        prompt:
          "Features. For each feature, say whether it works and how to try it on your live API (the request to send, or the file in your request collection): the tutors list with filters and pagination, and the tutor and slots endpoints; booking, including validation errors and a taken slot; sign-in and permissions (my bookings only, the cancel rules, and when you answer 401, 403 and 404); and the feature beyond request and response you're proudest of (the cache, the email job, the photo upload or live events), end to end. Be honest about anything missing.",
        rubric: [
          { point: "Tutors list with filters and pagination, tutor and slots endpoints", marks: 3 },
          { point: "Booking with validation, 201 and Location, and 409 for a taken slot, even at the same moment", marks: 3 },
          { point: "Sign-in and permissions: my bookings only, the cancel rules, and the right 401/403/404", marks: 3 },
          { point: "One feature beyond request and response working end to end", marks: 3 },
        ],
      },
      {
        prompt:
          "Architecture. Explain, with links to the files: how routes, services and repositories divide the work, using booking as the example; your schema's constraints and indexes, and how the booking transaction stops a double booking; how errors flow to one central handler and how you tell expected errors from bugs; and how configuration is loaded and checked, where secrets live, and what your rate limit and CORS settings are.",
        rubric: [
          { point: "Routes, services and repositories kept apart, with links to the files", marks: 3 },
          { point: "The schema and migrations: constraints, indexes, and a transaction for booking", marks: 3 },
          { point: "One error shape from a central handler, expected errors told apart from bugs", marks: 2 },
          { point: "Configuration checked at start-up, secrets out of git, rate limiting and CORS", marks: 2 },
        ],
        solution:
          "The bookings route parses the request and calls bookingService.book(userId, input); the service validates with Zod, checks the rules, calls bookingRepo.create inside prisma.$transaction, queues the email and publishes slot.taken; the repository only runs Prisma queries. A unique index on Booking(slotId) for active bookings (or on Slot with bookedById) makes the second insert fail with P2002, which the service turns into SlotTakenError. AppError subclasses carry a status and code; the error handler sends { error: { code, message } } for them and logs anything else as a bug with a plain 500. loadConfig parses process.env with Zod at start-up; secrets live in .env (gitignored) locally and in the host's settings in production; login is limited to 5 tries a minute per IP and email; CORS allows only the front end's origin with credentials.",
      },
      {
        prompt:
          "Quality. Name your test files and what they cover, say how to run them, and link a passing CI run on main. Describe your deploy: where it runs, how migrations are applied, what /health and /ready check, and what happens on SIGTERM. Show one real log line from the live API (with its request id) or a Sentry event, and say how you found it.",
        rubric: [
          { point: "Unit and integration tests against a test database, passing in CI on main", marks: 3 },
          { point: "The deploy: migrations as a release step, /health and /ready, graceful shutdown", marks: 3 },
          { point: "Observability: logs with request ids and error tracking, with one real log line or error event shown", marks: 2 },
        ],
      },
      {
        prompt: "Reflection. What was the hardest part of the project, and how did you solve it? What would you build or change next?",
        rubric: [
          { point: "The hardest part and how it was solved", marks: 2 },
          { point: "What to build or change next", marks: 2 },
        ],
      },
    ],
  },
};
