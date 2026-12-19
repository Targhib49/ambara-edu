/**
 * Backend Development with Node.js, Express and Prisma — Chapter 3: Express
 * (Dec 2026). Built by scripts/setup-fullstack-chapter.ts b3.
 *
 * Conventions as Chapter 2 (express + supertest in the browser through change
 * G, real ones in Node; the build checks both print the same), plus:
 *   - never assign to req.query (a getter in Express 5): put checked values
 *     in res.locals or on req under a new name;
 *   - no res.on("finish"), express.static, express.urlencoded or app.param in
 *     programs (the browser's Express doesn't have them): they appear in
 *     plain code listings;
 *   - an error handler written by the program decides every error body
 *     that's printed; Express's default error page is never printed.
 */
import { ERROR, GUIDED_TAIL, COURSE_B, js, md, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

// ───────────────────────────────────────────────────────────── Lesson 1

const ROUTER_TOP = js(`
const express = require("express");
const request = require("supertest");

const TUTORS = [
  { id: "rina", name: "Rina", subjects: ["maths", "python"] },
  { id: "budi", name: "Budi", subjects: ["physics"] },
];
`);
const ROUTER_MAIN = js(`
const show = (r) => console.log(r.status, JSON.stringify(r.body));
async function main() {
  show(await request(app).get("/api/tutors"));
  show(await request(app).get("/api/tutors/budi"));
  show(await request(app).get("/api/tutors/rina/subjects/python"));
  show(await request(app).get("/api/nothing"));
}
main();
`);

const L1: LessonSource = {
  title: "1. Routing",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Express is the most used Node web framework: small, unopinionated, and the base that many others copy. Version 5 (2024) modernised it, most importantly by catching errors from `async` handlers. At its heart is a router: a list of patterns, each with the code to run when a request matches.",
      "",
      "**You will learn:**",
      "- routes for each method, and route parameters",
      "- optional parts and wildcards in Express 5's path syntax",
      "- why route order matters",
      "- splitting routes into routers, and a JSON 404"
    ),
    md(
      "## Routes",
      "",
      "`app.get(path, handler)` (and `post`, `put`, `patch`, `delete`, `all`) adds a route. The handler gets `req` (the request) and `res` (the response you build). Each request is answered by **one** response: `res.json`, `res.send`, `res.sendStatus`, `res.end` or `res.redirect`. A handler that never answers leaves the client waiting until it times out.",
      "",
      "Path patterns, in Express 5:",
      "",
      "| Pattern | Matches | `req.params` |",
      "| --- | --- | --- |",
      "| `/tutors/:id` | `/tutors/rina` | `{ id: \"rina\" }` |",
      "| `/tutors/:id/slots/:day` | `/tutors/rina/slots/mon` | `{ id: \"rina\", day: \"mon\" }` |",
      "| `/reports{/:year}` | `/reports` and `/reports/2026` | `{}` or `{ year: \"2026\" }` |",
      "| `/files/*path` | `/files/a/b.pdf` | `{ path: [\"a\", \"b.pdf\"] }` |",
      "",
      "Matching ignores case and a trailing slash, and parameters are decoded (`%20` becomes a space). The old Express 4 forms `/:id?` and a bare `*` no longer work in Express 5: use `{/:id}` and `*name`."
    ),
    { kind: "example", code: js(`
const express = require("express");
const request = require("supertest");
const app = express();

app.get("/tutors/:id/slots/:day", (req, res) => res.json(req.params));
app.get("/reports{/:year}", (req, res) => res.json({ year: req.params.year ?? "all" }));
app.get("/files/*path", (req, res) => res.json({ parts: req.params.path }));

async function main() {
  for (const url of ["/tutors/rina/slots/mon", "/reports", "/reports/2026", "/files/2026/jan/report.pdf"]) {
    const r = await request(app).get(url);
    console.log(url, "→", JSON.stringify(r.body));
  }
}
main();
`) },
    md(
      "## Order matters",
      "",
      "Express tries routes **in the order you added them** and runs the first that matches. A pattern like `/tutors/:id` matches `/tutors/search` too, with `id` = `\"search\"`. Put fixed paths before patterns, and the catch-all 404 at the very end."
    ),
    { kind: "example", code: js(`
const express = require("express");
const request = require("supertest");
const app = express();

app.get("/tutors/search", (req, res) => res.json({ searching: req.query.q }));
app.get("/tutors/:id", (req, res) => res.json({ id: req.params.id }));
// Anything no route answered: a JSON 404 instead of Express's HTML page.
app.use((req, res) => res.status(404).json({ error: "Not found", path: req.path }));

async function main() {
  console.log((await request(app).get("/tutors/search?q=maths")).body);
  console.log((await request(app).get("/tutors/rina")).body);
  const r = await request(app).get("/nowhere");
  console.log(r.status, r.body);
}
main();
`) },
    md(
      "## Routers",
      "",
      "One file with every route gets long fast. `express.Router()` makes a mini app with its own routes; you **mount** it at a path with `app.use(path, router)`. Inside, paths are relative to the mount point. Typically there's one router per resource, in its own file:",
      "",
      "```js",
      "// src/routes/tutors.js",
      "import { Router } from \"express\";",
      "export const tutors = Router();",
      "tutors.get(\"/\", listTutors);        // GET /api/tutors",
      "tutors.get(\"/:id\", getTutor);       // GET /api/tutors/rina",
      "",
      "// src/app.js",
      "app.use(\"/api/tutors\", tutors);",
      "app.use(\"/api/bookings\", bookings);",
      "```",
      "",
      "`router.route(\"/:id\").get(…).patch(…).delete(…)` groups the methods of one path. Route parameters of the mount path (`/api/tutors/:id/reviews`) aren't visible inside the router unless you create it with `Router({ mergeParams: true })`."
    ),
    {
      kind: "mistake",
      title: "A pattern that swallows a fixed path",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/bookings/:id", (req, res) => res.json({ booking: req.params.id }));
app.get("/bookings/upcoming", (req, res) => res.json({ upcoming: [] }));
request(app).get("/bookings/upcoming").then((r) => console.log(r.body));
`),
      explain: "/bookings/:id is added first and matches \"upcoming\" as an id, so the second route never runs. Swap them.",
      fix: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/bookings/upcoming", (req, res) => res.json({ upcoming: [] }));
app.get("/bookings/:id", (req, res) => res.json({ booking: req.params.id }));
request(app).get("/bookings/upcoming").then((r) => console.log(r.body));
`),
    },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A tutors router",
      intro: "You'll build the tutors routes as a router mounted at `/api/tutors`, with a JSON 404 for everything else. " + GUIDED_TAIL,
      starterCode: [ROUTER_TOP, js(`
const app = express();
// Steps 1–3
`), ROUTER_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Mount a router",
          instructions: "Make `const tutors = express.Router();` with `GET /` answering the list of tutor ids, and mount it at `/api/tutors`. The first line becomes **200 [\"rina\",\"budi\"]**.",
          codeChecks: [{ pattern: "express\\.Router\\(\\)", message: "Make the router with express.Router()." }],
          hints: ["tutors.get(\"/\", (req, res) => res.json(TUTORS.map((t) => t.id)));", "app.use(\"/api/tutors\", tutors);"],
          solution: [ROUTER_TOP, js(`
const app = express();
const tutors = express.Router();
tutors.get("/", (req, res) => res.json(TUTORS.map((t) => t.id)));
app.use("/api/tutors", tutors);
`), ROUTER_MAIN].join("\n\n"),
        },
        {
          title: "One tutor, and one subject",
          instructions: "On the router, add `GET /:id` (the tutor, or 404 `{ error: \"No such tutor\" }`) and `GET /:id/subjects/:subject`, which answers `{ teaches: true }` or `{ teaches: false }`. Lines 2 and 3 become **200 {\"id\":\"budi\",…}** and **200 {\"teaches\":true}**.",
          hints: ["const tutor = TUTORS.find((t) => t.id === req.params.id);", "res.json({ teaches: tutor.subjects.includes(req.params.subject) });"],
          solution: [ROUTER_TOP, js(`
const app = express();
const tutors = express.Router();
tutors.get("/", (req, res) => res.json(TUTORS.map((t) => t.id)));
tutors.get("/:id", (req, res) => {
  const tutor = TUTORS.find((t) => t.id === req.params.id);
  if (!tutor) return res.status(404).json({ error: "No such tutor" });
  res.json(tutor);
});
tutors.get("/:id/subjects/:subject", (req, res) => {
  const tutor = TUTORS.find((t) => t.id === req.params.id);
  if (!tutor) return res.status(404).json({ error: "No such tutor" });
  res.json({ teaches: tutor.subjects.includes(req.params.subject) });
});
app.use("/api/tutors", tutors);
`), ROUTER_MAIN].join("\n\n"),
        },
        {
          title: "A JSON 404",
          instructions: "After mounting the router, add a catch-all `app.use` that answers **404** with `{ error: \"Not found\", path: req.originalUrl }`. The last line becomes **404 {\"error\":\"Not found\",\"path\":\"/api/nothing\"}**.",
          codeChecks: [{ pattern: "app\\.use\\(\\s*\\(req,\\s*res\\)", message: "Add app.use((req, res) => …) at the end." }],
          hints: ["It must come after every route.", "app.use((req, res) => res.status(404).json({ error: \"Not found\", path: req.originalUrl }));"],
          solution: [ROUTER_TOP, js(`
const app = express();
const tutors = express.Router();
tutors.get("/", (req, res) => res.json(TUTORS.map((t) => t.id)));
tutors.get("/:id", (req, res) => {
  const tutor = TUTORS.find((t) => t.id === req.params.id);
  if (!tutor) return res.status(404).json({ error: "No such tutor" });
  res.json(tutor);
});
tutors.get("/:id/subjects/:subject", (req, res) => {
  const tutor = TUTORS.find((t) => t.id === req.params.id);
  if (!tutor) return res.status(404).json({ error: "No such tutor" });
  res.json({ teaches: tutor.subjects.includes(req.params.subject) });
});
app.use("/api/tutors", tutors);
app.use((req, res) => res.status(404).json({ error: "Not found", path: req.originalUrl }));
`), ROUTER_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Summary",
      "",
      "- `app.METHOD(path, handler)`; every request gets exactly one response.",
      "- `:name` parameters, `{/:optional}` parts, `*name` wildcards (an array). Matching ignores case and a trailing slash.",
      "- First match wins: fixed paths before patterns, the 404 catch-all last.",
      "- Group routes with `express.Router()` and mount them with `app.use(\"/api/…\", router)`."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/users/:userId/books/:bookId", (req, res) => res.json(req.params));
request(app).get("/users/7/books/42").then((r) => console.log(r.body));
`),
      options: ["{ userId: '7', bookId: '42' }", "{ userId: 7, bookId: 42 }", "{ id: '42' }", "{}"],
      explanation: "Each :name becomes a property of req.params, as a string.",
      hints: ["Two parameters.", "URL parts are strings."],
    },
    {
      kind: "choice",
      prompt: "In Express 5, which pattern matches both /reports and /reports/2026?",
      options: ["/reports/:year?", "/reports{/:year}", "/reports/*", "/reports/:year"],
      answer: 1,
      explanation: "Braces mark an optional part. The /:year? form was Express 4.",
      hints: ["Express 5 changed the syntax for optional parts.", "Braces."],
    },
    {
      kind: "choice",
      prompt: "Two routes match a request. Which one runs?",
      options: ["The more specific one", "The one added first", "The one added last", "Both, in parallel"],
      answer: 1,
      explanation: "Express tries routes in the order they were added; the first match handles it (unless it calls next).",
      hints: ["Express doesn't rank routes.", "Order of registration."],
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const router = express.Router();
router.get("/:id", (req, res) => res.json({ id: req.params.id, base: req.baseUrl }));
const app = express();
app.use("/api/books", router);
request(app).get("/api/books/b9").then((r) => console.log(r.body));
`),
      options: ["{ id: 'b9', base: '/api/books' }", "{ id: 'books', base: '/api' }", "{ id: 'b9', base: '' }", "{ id: '/api/books/b9', base: '/api/books' }"],
      explanation: "Inside the router, paths are relative to the mount point; baseUrl is that mount point.",
      hints: ["The router sees the rest of the path.", "baseUrl is where it's mounted."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/docs/*path", (req, res) => res.json(req.params.path));
request(app).get("/docs/guides/express/routing.md").then((r) => console.log(r.body));
`),
      options: ["[ 'guides', 'express', 'routing.md' ]", "guides/express/routing.md", "[ 'guides/express/routing.md' ]", "routing.md"],
      explanation: "An Express 5 wildcard gives an array of the path segments it matched.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/Tutors/:id", (req, res) => res.json(req.params.id));
request(app).get("/tutors/RINA/").then((r) => console.log(r.status, r.body));
`),
      options: ["200 RINA", "404 {}", "200 rina", "200 RINA/"],
      explanation: "Matching ignores case and a trailing slash, but the parameter's value keeps its case.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/a/:x", (req, res) => res.json("first " + req.params.x));
app.get("/a/b", (req, res) => res.json("second"));
request(app).get("/a/b").then((r) => console.log(r.body));
`),
      options: ["first b", "second", "first b\nsecond", "404"],
      explanation: "/a/:x was added first and matches /a/b.",
    },
    {
      kind: "multi",
      prompt: "Which requests does app.get(\"/tutors/:id\", …) match?",
      options: ["GET /tutors/rina", "GET /tutors", "GET /tutors/rina/slots", "GET /TUTORS/rina/"],
      answer: [0, 3],
      explanation: "One segment after /tutors; case and a trailing slash don't matter. /tutors has no segment; /tutors/rina/slots has two.",
    },
    {
      kind: "choice",
      prompt: "Where should the catch-all `app.use((req, res) => res.status(404).json(…))` go?",
      options: ["First, so it runs for every request", "After all routes", "Inside each router", "It doesn't matter"],
      answer: 1,
      explanation: "It answers whatever no route answered, so it has to be last.",
    },
    {
      kind: "choice",
      prompt: "A router mounted at /api/tutors/:id/reviews needs req.params.id. What do you need?",
      options: ["Nothing: params are always shared", "express.Router({ mergeParams: true })", "app.param(\"id\")", "req.query.id instead"],
      answer: 1,
      explanation: "By default a router only sees its own parameters. mergeParams brings in the parent's.",
    },
    {
      kind: "write",
      prompt: "The starter has an app. Add `GET /tutors/:id/rate{/:currency}` that answers `{ id, currency }`, where currency is the given one in upper case, or `\"IDR\"` when it's left out.",
      starter: js(`
const express = require("express");
const request = require("supertest");
const app = express();

// your route here
`) + "\n",
      solution: js(`
const express = require("express");
const request = require("supertest");
const app = express();

app.get("/tutors/:id/rate{/:currency}", (req, res) => {
  res.json({ id: req.params.id, currency: (req.params.currency ?? "idr").toUpperCase() });
});
`),
      tests: [
        { call: 'request(app).get("/tutors/rina/rate").then((r) => console.log(r.status, r.body));' },
        { call: 'request(app).get("/tutors/rina/rate/usd").then((r) => console.log(r.status, r.body));' },
        { call: 'request(app).get("/tutors/budi/rate/Eur/").then((r) => console.log(r.status, r.body));', hidden: true },
      ],
      explanation: "An optional part in braces; when it's missing, req.params.currency is undefined.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.route("/notes/:id")
  .get((req, res) => res.json("read " + req.params.id))
  .delete((req, res) => res.json("delete " + req.params.id));
async function main() {
  console.log((await request(app).get("/notes/3")).body, (await request(app).delete("/notes/3")).body);
  console.log((await request(app).put("/notes/3")).status);
}
main();
`),
      options: ["read 3 delete 3\n404", "read 3 delete 3\n405", "read 3 read 3\n404", "read 3 delete 3\n200"],
      explanation: "app.route groups methods on one path. No PUT is defined, so it falls through to Express's 404.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const MW_TOP = js(`
const express = require("express");
const request = require("supertest");

const USERS = { "token-ana": { id: "ana", role: "student" }, "token-rina": { id: "rina", role: "tutor" } };
const app = express();
`);
const MW_ROUTES = js(`
app.get("/api/tutors", (req, res) => res.json(["rina", "budi"]));
app.get("/api/me", (req, res) => res.json({ me: req.user?.id ?? null }));
app.delete("/api/tutors/:id", (req, res) => res.json({ deleted: req.params.id }));
`);
const MW_MAIN = js(`
const show = (r) => console.log(r.status, JSON.stringify(r.body));
async function main() {
  show(await request(app).get("/api/tutors"));
  show(await request(app).get("/api/me").set("Authorization", "Bearer token-ana"));
  show(await request(app).delete("/api/tutors/budi").set("Authorization", "Bearer token-ana"));
  show(await request(app).delete("/api/tutors/budi").set("Authorization", "Bearer token-rina"));
}
main();
`);

const L2: LessonSource = {
  title: "2. Middleware",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Almost everything in an Express app that isn't a route is **middleware**: parsing bodies, logging, sign-in checks, CORS, rate limits, error handling. Understand the one idea behind it and you can read, order and write all of them.",
      "",
      "**You will learn:**",
      "- what middleware is, and what `next()` does",
      "- why order matters",
      "- middleware for every request, for a path, or for one route",
      "- passing data along with `req` and `res.locals`"
    ),
    md(
      "## The idea",
      "",
      "A middleware is a function `(req, res, next)`. Express keeps one list of them, in the order you add them (routes are in the same list). For each request it calls the first that matches, and each one does one of two things:",
      "",
      "- **answers** (`res.json(…)`), and the request is finished; or",
      "- calls **`next()`** to hand the request to the next one in the list.",
      "",
      "Forget both and the request hangs. `app.use(fn)` runs `fn` for every request; `app.use(\"/api\", fn)` for every path that starts with `/api`; and you can put middleware in a single route, before its handler: `app.delete(\"/tutors/:id\", requireTutor, handler)`."
    ),
    { kind: "example", code: js(`
const express = require("express");
const request = require("supertest");
const app = express();

app.use((req, res, next) => {
  console.log("1 log:", req.method, req.url);
  next();
});
app.use("/admin", (req, res, next) => {
  console.log("2 admin check");
  next();
});
app.get("/admin/stats", (req, res) => {
  console.log("3 handler");
  res.json({ users: 40 });
});

async function main() {
  await request(app).get("/admin/stats");
  console.log("---");
  await request(app).get("/hello");
}
main();
`) },
    md(
      "## Built-in and common middleware",
      "",
      "| Middleware | Does |",
      "| --- | --- |",
      "| `express.json()` | parses JSON bodies into `req.body` |",
      "| `express.urlencoded()` | parses HTML form bodies |",
      "| `express.static(\"public\")` | serves files from a folder |",
      "| `cors()` (the `cors` package) | lets pages on other origins call your API (Chapter 5) |",
      "| `helmet()` | sets security headers |",
      "| `morgan(\"dev\")` / `pino-http` | logs each request |",
      "| `express-rate-limit` | limits requests per client |",
      "",
      "A typical app adds them in this order: security headers and CORS, logging, body parsing, then your routers, then the 404 and the error handler."
    ),
    md(
      "## Passing data along",
      "",
      "Middleware often works something out for the routes after it: who the user is, a loaded record. Attach it to `req` (`req.user = …`) or to `res.locals`, an object made fresh for each request. Then later middleware and the handler read it. A sign-in check is the classic example:"
    ),
    { kind: "example", code: js(`
const express = require("express");
const request = require("supertest");
const TOKENS = { "t-ana": { id: "ana" } };
const app = express();

function requireUser(req, res, next) {
  const token = req.get("Authorization")?.replace("Bearer ", "");
  const user = TOKENS[token];
  if (!user) return res.status(401).json({ error: "Sign in first" });
  req.user = user;
  next();
}

app.get("/public", (req, res) => res.json("anyone"));
app.get("/me", requireUser, (req, res) => res.json({ hello: req.user.id }));

async function main() {
  console.log((await request(app).get("/public")).body);
  const a = await request(app).get("/me");
  const b = await request(app).get("/me").set("Authorization", "Bearer t-ana");
  console.log(a.status, a.body, b.status, b.body);
}
main();
`) },
    md(
      "## A common mistake: forgetting next",
      "",
      "```js",
      "app.use((req, res, next) => {",
      "  req.startedAt = Date.now();",
      "  // no next(), no response: every request hangs here until the client gives up",
      "});",
      "```",
      "",
      "If a middleware isn't meant to answer, its last line is `next()`. If it answers early (a 401), it `return`s right after, so nothing else runs."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Sign-in and roles",
      intro: "You'll add middleware that works out who's calling from the `Authorization` header, then protect the delete route so only tutors can use it. " + GUIDED_TAIL,
      starterCode: [MW_TOP, js(`
// Steps 1–3: middleware here
`), MW_ROUTES, MW_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Who's calling",
          instructions: "Add an `app.use` middleware, before the routes, that reads `Authorization: Bearer <token>`, looks the token up in `USERS`, sets `req.user` (or leaves it undefined), and always calls `next()`. Line 2 becomes **200 {\"me\":\"ana\"}**.",
          codeChecks: [{ pattern: "next\\(\\)", message: "Call next()." }],
          hints: ["const token = req.get(\"Authorization\")?.replace(\"Bearer \", \"\");", "req.user = USERS[token]; next();"],
          solution: [MW_TOP, js(`
app.use((req, res, next) => {
  const token = req.get("Authorization")?.replace("Bearer ", "");
  req.user = USERS[token];
  next();
});
`), MW_ROUTES, MW_MAIN].join("\n\n"),
        },
        {
          title: "requireRole",
          instructions: "Write `requireRole(role)`, which **returns** a middleware: 401 `{ error: \"Sign in first\" }` with no user, 403 `{ error: \"Tutors only\" }` when `req.user.role` isn't `role`, otherwise `next()`. Put `requireRole(\"tutor\")` in the delete route, before its handler. Line 3 becomes **403 {\"error\":\"Tutors only\"}**; line 4 still deletes.",
          codeChecks: [{ pattern: "function\\s+requireRole\\s*\\(", message: "Write function requireRole(role)." }],
          hints: [
            "function requireRole(role) { return (req, res, next) => { … }; }",
            "app.delete(\"/api/tutors/:id\", requireRole(\"tutor\"), (req, res) => …);",
          ],
          solution: [MW_TOP, js(`
app.use((req, res, next) => {
  const token = req.get("Authorization")?.replace("Bearer ", "");
  req.user = USERS[token];
  next();
});

function requireRole(role) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: "Sign in first" });
    if (req.user.role !== role) return res.status(403).json({ error: "Tutors only" });
    next();
  };
}
`), js(`
app.get("/api/tutors", (req, res) => res.json(["rina", "budi"]));
app.get("/api/me", (req, res) => res.json({ me: req.user?.id ?? null }));
app.delete("/api/tutors/:id", requireRole("tutor"), (req, res) => res.json({ deleted: req.params.id }));
`), MW_MAIN].join("\n\n"),
        },
        {
          title: "Count requests",
          instructions: "Add a first middleware (before the sign-in one) that counts every request in `let requests = 0`, and set the response header `X-Request-Number` to the count. At the end of `main`, print `requests` with `console.log(\"requests:\", requests);`: **requests: 4**.",
          codeChecks: [{ pattern: "X-Request-Number", message: "Set the X-Request-Number header." }],
          hints: ["let requests = 0; app.use((req, res, next) => { requests++; … });", "res.set(\"X-Request-Number\", String(requests)); next();"],
          solution: [MW_TOP, js(`
let requests = 0;
app.use((req, res, next) => {
  requests++;
  res.set("X-Request-Number", String(requests));
  next();
});

app.use((req, res, next) => {
  const token = req.get("Authorization")?.replace("Bearer ", "");
  req.user = USERS[token];
  next();
});

function requireRole(role) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: "Sign in first" });
    if (req.user.role !== role) return res.status(403).json({ error: "Tutors only" });
    next();
  };
}
`), js(`
app.get("/api/tutors", (req, res) => res.json(["rina", "budi"]));
app.get("/api/me", (req, res) => res.json({ me: req.user?.id ?? null }));
app.delete("/api/tutors/:id", requireRole("tutor"), (req, res) => res.json({ deleted: req.params.id }));
`), js(`
const show = (r) => console.log(r.status, JSON.stringify(r.body));
async function main() {
  show(await request(app).get("/api/tutors"));
  show(await request(app).get("/api/me").set("Authorization", "Bearer token-ana"));
  show(await request(app).delete("/api/tutors/budi").set("Authorization", "Bearer token-ana"));
  show(await request(app).delete("/api/tutors/budi").set("Authorization", "Bearer token-rina"));
  console.log("requests:", requests);
}
main();
`)].join("\n\n"),
        },
      ],
    },
    md(
      "Real sign-in checks a signed session cookie or token, not a lookup table: that's Chapter 5. The shape stays exactly this: a middleware that sets `req.user`, and small guards like `requireRole` on the routes that need them."
    ),
    md(
      "## Summary",
      "",
      "- Middleware is `(req, res, next)`: answer, or call `next()`. Never neither.",
      "- One list, in order: global middleware first, then routers, then the 404 and the error handler.",
      "- `app.use(fn)` for all, `app.use(\"/path\", fn)` for a prefix, `app.get(path, mw, handler)` for one route.",
      "- Factories like `requireRole(\"tutor\")` return middleware; pass data on `req` or `res.locals`."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "choice",
      prompt: "A middleware has done its work and the request should carry on to the route. What does it call?",
      options: ["res.end()", "next()", "return true", "app.continue()"],
      answer: 1,
      explanation: "next() passes the request to the next middleware or route.",
      hints: ["It's the third parameter.", "Calling res.end() would finish the response."],
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use((req, res, next) => { console.log("A"); next(); });
app.use((req, res, next) => { console.log("B"); next(); });
app.get("/", (req, res) => { console.log("C"); res.end(); });
request(app).get("/").then(() => console.log("done"));
`),
      options: ["A\nB\nC\ndone", "C\nB\nA\ndone", "A\nC\ndone", "done\nA\nB\nC"],
      explanation: "Middleware runs in the order it was added, then the route.",
      hints: ["Order of app.use calls.", "The route comes last."],
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use("/api", (req, res, next) => { console.log("api only"); next(); });
app.get("/home", (req, res) => res.end());
app.get("/api/x", (req, res) => res.end());
async function main() {
  await request(app).get("/home");
  await request(app).get("/api/x");
}
main();
`),
      options: ["api only", "api only\napi only", "(no output)", ERROR],
      explanation: "Middleware mounted at /api runs only for paths that start with /api.",
      hints: ["Which requests start with /api?", "Only the second."],
    },
    {
      kind: "choice",
      prompt: "Where should express.json() go?",
      options: ["After the routes", "Before the routes that read req.body", "Inside each handler", "At the very end, after the error handler"],
      answer: 1,
      explanation: "It has to run before anything that reads req.body.",
      hints: ["Order matters.", "It prepares req.body for later."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use((req, res, next) => {
  if (req.get("X-Key") !== "secret") return res.status(401).json({ error: "no key" });
  next();
});
app.get("/data", (req, res) => res.json({ data: 1 }));
async function main() {
  const a = await request(app).get("/data");
  const b = await request(app).get("/data").set("X-Key", "secret");
  console.log(a.status, a.body, b.status, b.body);
}
main();
`),
      options: ["401 { error: 'no key' } 200 { data: 1 }", "200 { data: 1 } 200 { data: 1 }", "401 { error: 'no key' } 401 { error: 'no key' }", "401 {} 200 { data: 1 }"],
      explanation: "The middleware answers 401 without the key; with it, next() lets the route answer.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
const stamp = (label) => (req, res, next) => {
  res.locals.trail = [...(res.locals.trail ?? []), label];
  next();
};
app.use(stamp("global"));
app.get("/x", stamp("route"), (req, res) => res.json(res.locals.trail));
request(app).get("/x").then((r) => console.log(r.body));
`),
      options: ["[ 'global', 'route' ]", "[ 'route', 'global' ]", "[ 'route' ]", "[]"],
      explanation: "Global middleware first, then the route's own middleware, then the handler. res.locals carries the trail.",
    },
    {
      kind: "choice",
      prompt: "Your logging middleware is added after the routes. What happens?",
      options: [
        "It logs every request",
        "It only runs for requests no route answered",
        "Express throws an error at start-up",
        "It logs twice",
      ],
      answer: 1,
      explanation: "A route that answers doesn't call next, so middleware after it never runs for that request.",
    },
    {
      kind: "mistake",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
function requireAdmin(req, res, next) {
  if (req.get("X-Role") === "admin") return res.status(403).json({ error: "admins only" });
  next();
}
app.delete("/users/:id", requireAdmin, (req, res) => res.json({ deleted: req.params.id }));
request(app).delete("/users/7").then((r) => console.log(r.status, r.body));
`),
      wrongLine: 5,
      fixed: "  if (req.get(\"X-Role\") !== \"admin\") return res.status(403).json({ error: \"admins only\" });",
      explanation: "The check is inverted: it blocks admins and lets everyone else delete. Block when the role is not admin.",
    },
    {
      kind: "multi",
      prompt: "Which are middleware?",
      options: ["express.json()", "(req, res, next) => { req.t = Date.now(); next(); }", "app.listen(3000)", "requireRole(\"tutor\")"],
      answer: [0, 1, 3],
      explanation: "express.json() and requireRole(\"tutor\") return middleware functions; the arrow is one. app.listen starts a server.",
    },
    {
      kind: "write",
      prompt: "Write `requireHeader(name)` that returns a middleware: if the request lacks header `name`, answer 400 with `{ error: \"Missing header \" + name }`; otherwise call next().",
      starter: js(`
const express = require("express");
const request = require("supertest");

function requireHeader(name) {
  // your code
}

const app = express();
app.get("/x", requireHeader("X-Client"), (req, res) => res.json({ client: req.get("X-Client") }));
`) + "\n",
      solution: js(`
const express = require("express");
const request = require("supertest");

function requireHeader(name) {
  return (req, res, next) => {
    if (!req.get(name)) return res.status(400).json({ error: "Missing header " + name });
    next();
  };
}

const app = express();
app.get("/x", requireHeader("X-Client"), (req, res) => res.json({ client: req.get("X-Client") }));
`),
      tests: [
        { call: 'request(app).get("/x").then((r) => console.log(r.status, r.body));' },
        { call: 'request(app).get("/x").set("X-Client", "mobile").then((r) => console.log(r.status, r.body));' },
        { call: 'request(app).get("/x").set("x-client", "web").then((r) => console.log(r.status, r.body));', hidden: true },
      ],
      explanation: "A factory returns the middleware; req.get is case-insensitive.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", (req, res, next) => { res.locals.n = 1; next(); });
app.get("/x", (req, res) => res.json({ n: res.locals.n + 1 }));
request(app).get("/x").then((r) => console.log(r.body));
`),
      options: ["{ n: 2 }", "{ n: 1 }", "{ n: NaN }", "404"],
      explanation: "A route handler can call next() too; the next matching route continues with the same res.locals.",
    },
    {
      kind: "choice",
      prompt: "What's the difference between res.locals and app.locals?",
      options: [
        "None",
        "res.locals is new for each request; app.locals is shared by the whole app",
        "res.locals is sent to the client automatically",
        "app.locals is cleared after each request",
      ],
      answer: 1,
      explanation: "Per-request data goes on res.locals (or req); app-wide settings on app.locals.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const ERR_TOP = js(`
const express = require("express");
const request = require("supertest");

const TUTORS = { rina: { id: "rina", rate: 120 } };
const app = express();
app.use(express.json());

async function loadTutor(id) {
  await null; // pretend database
  return TUTORS[id] ?? null;
}
`);
const ERR_MAIN = js(`
const show = (r) => console.log(r.status, JSON.stringify(r.body));
async function main() {
  show(await request(app).get("/tutors/rina"));
  show(await request(app).get("/tutors/zed"));
  show(await request(app).get("/crash"));
  show(await request(app).post("/tutors").set("Content-Type", "application/json").send("{oops"));
}
main();
`);
const ERR_ROUTES_1 = js(`
app.get("/tutors/:id", async (req, res) => {
  const tutor = await loadTutor(req.params.id);
  res.json({ id: tutor.id, rate: tutor.rate });
});
app.get("/crash", () => {
  throw new Error("database password expired");
});
app.post("/tutors", (req, res) => res.status(201).json(req.body));
`);

const L3: LessonSource = {
  title: "3. Error Handling",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Things go wrong in every request path: a missing record, bad input, a database that's down, a bug. Without a plan, each handler invents its own error response, and the unexpected ones leak stack traces or crash the server. Express gives you one place to handle them all.",
      "",
      "**You will learn:**",
      "- how errors reach Express, from sync and async code",
      "- writing an error-handling middleware",
      "- an `HttpError` class for expected errors",
      "- telling expected errors from bugs"
    ),
    md(
      "## How errors reach Express",
      "",
      "In Express 5, all of these end up in the same place:",
      "",
      "- a handler **throws**;",
      "- an `async` handler's promise **rejects** (an `await` that throws);",
      "- code calls **`next(err)`** (for example from a callback).",
      "",
      "Express then skips every normal middleware and route, and runs the next **error-handling middleware**: a function with **four** parameters, `(err, req, res, next)`. If there's none, its built-in handler answers `500` with an HTML page.",
      "",
      "(Express 4 didn't catch rejected promises: an `async` handler that threw left the request hanging, which is why older code wraps every handler in `try`/`catch` or `asyncHandler(…)`. In Express 5 you don't need that.)"
    ),
    { kind: "example", code: js(`
const express = require("express");
const request = require("supertest");
const app = express();

app.get("/sync", () => {
  throw new Error("sync boom");
});
app.get("/async", async () => {
  await null;
  throw new Error("async boom");
});
app.get("/callback", (req, res, next) => {
  setTimeout(() => next(new Error("callback boom")), 1);
});
// Four parameters: this is the error handler. It goes after every route.
app.use((err, req, res, next) => {
  res.status(500).json({ caught: err.message });
});

async function main() {
  for (const path of ["/sync", "/async", "/callback"]) {
    const r = await request(app).get(path);
    console.log(path, r.status, r.body);
  }
}
main();
`) },
    md(
      "## Expected errors and bugs",
      "",
      "Two kinds of error need different answers:",
      "",
      "- **Expected** errors are part of the API: not found, not allowed, invalid input, a conflict. The client should get the right `4xx` and a clear message.",
      "- **Unexpected** errors are bugs or outages: a `TypeError`, a lost database connection. The client gets a plain `500` with no details, and you **log** everything about it.",
      "",
      "An error class that carries a status code makes the difference explicit. Throw it anywhere (a handler, a service, a helper) and let the error handler turn it into a response:"
    ),
    { kind: "example", code: js(`
const express = require("express");
const request = require("supertest");

class HttpError extends Error {
  constructor(status, message, code) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

const app = express();
app.get("/bookings/:id", (req, res) => {
  if (req.params.id !== "b1") throw new HttpError(404, "No such booking", "BOOKING_NOT_FOUND");
  res.json({ id: "b1" });
});
app.get("/bug", (req, res) => res.json(undefined.oops));

app.use((err, req, res, next) => {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ error: { code: err.code, message: err.message } });
  }
  console.log("unexpected:", err.message); // a real app logs with console.error or a logger, with the whole error and the request
  res.status(500).json({ error: { code: "INTERNAL", message: "Something went wrong" } });
});

async function main() {
  for (const path of ["/bookings/b1", "/bookings/b9", "/bug"]) {
    const r = await request(app).get(path);
    console.log(r.status, JSON.stringify(r.body));
  }
}
main();
`) },
    md(
      "## Errors from Express itself",
      "",
      "Middleware raises errors too, already marked with a status. `express.json()` gives an error with `status: 400` and `type: \"entity.parse.failed\"` for broken JSON, and `413` for a body that's too big. A good error handler uses `err.status` when it's a `4xx`, so those come out right without special cases. Keep the 404 catch-all **before** the error handler: it's a normal middleware, and the error handler is always last."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "One place for every error",
      intro: "`main` asks for a tutor that exists, one that doesn't, a route that crashes, and sends broken JSON. Right now the second and third crash with Express's HTML page. " + GUIDED_TAIL,
      starterCode: [ERR_TOP, ERR_ROUTES_1, js(`
// Steps: the error handling goes here
`), ERR_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "A JSON error handler",
          instructions: "After the routes, add an error-handling middleware (four parameters) that answers **500** with `{ error: \"Something went wrong\" }`. Lines 2, 3 and 4 all become `500 {\"error\":\"Something went wrong\"}`, with no details leaked.",
          codeChecks: [{ pattern: "app\\.use\\(\\s*\\(err,\\s*req,\\s*res,\\s*next\\)", message: "Write app.use((err, req, res, next) => …)." }],
          hints: ["It must have exactly four parameters.", "app.use((err, req, res, next) => res.status(500).json({ error: \"Something went wrong\" }));"],
          solution: [ERR_TOP, ERR_ROUTES_1, js(`
app.use((err, req, res, next) => {
  res.status(500).json({ error: "Something went wrong" });
});
`), ERR_MAIN].join("\n\n"),
        },
        {
          title: "Expected errors",
          instructions: "Add `class HttpError extends Error` with a `status`. In the tutor route, throw `new HttpError(404, \"No such tutor\")` when it's missing. In the handler, answer an `HttpError` with its status and `{ error: err.message }`. Line 2 becomes **404 {\"error\":\"No such tutor\"}**; the crash stays a 500.",
          codeChecks: [{ pattern: "class\\s+HttpError\\s+extends\\s+Error", message: "Write class HttpError extends Error." }],
          hints: ["constructor(status, message) { super(message); this.status = status; }", "if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });"],
          solution: [ERR_TOP, js(`
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

app.get("/tutors/:id", async (req, res) => {
  const tutor = await loadTutor(req.params.id);
  if (!tutor) throw new HttpError(404, "No such tutor");
  res.json({ id: tutor.id, rate: tutor.rate });
});
app.get("/crash", () => {
  throw new Error("database password expired");
});
app.post("/tutors", (req, res) => res.status(201).json(req.body));

app.use((err, req, res, next) => {
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
  res.status(500).json({ error: "Something went wrong" });
});
`), ERR_MAIN].join("\n\n"),
        },
        {
          title: "Errors from middleware",
          instructions: "Make the handler also respect errors that Express's own middleware marks: when `err.status` is a number from 400 to 499 (and it isn't an `HttpError`), answer with that status and `{ error: \"Invalid JSON\" }` if `err.type === \"entity.parse.failed\"`, otherwise `{ error: err.message }`. Line 4 becomes **400 {\"error\":\"Invalid JSON\"}**.",
          codeChecks: [{ pattern: "entity\\.parse\\.failed", message: "Check err.type === \"entity.parse.failed\"." }],
          hints: ["if (err.status >= 400 && err.status < 500) { … }", "const message = err.type === \"entity.parse.failed\" ? \"Invalid JSON\" : err.message;"],
          solution: [ERR_TOP, js(`
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

app.get("/tutors/:id", async (req, res) => {
  const tutor = await loadTutor(req.params.id);
  if (!tutor) throw new HttpError(404, "No such tutor");
  res.json({ id: tutor.id, rate: tutor.rate });
});
app.get("/crash", () => {
  throw new Error("database password expired");
});
app.post("/tutors", (req, res) => res.status(201).json(req.body));

app.use((err, req, res, next) => {
  if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
  if (err.status >= 400 && err.status < 500) {
    const message = err.type === "entity.parse.failed" ? "Invalid JSON" : err.message;
    return res.status(err.status).json({ error: message });
  }
  res.status(500).json({ error: "Something went wrong" });
});
`), ERR_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Summary",
      "",
      "- In Express 5, a throw, a rejected `async` handler and `next(err)` all reach the error handler.",
      "- The error handler has four parameters and goes last (after the 404 catch-all).",
      "- Throw an `HttpError(status, message)` for expected failures; answer anything else with a plain 500 and log it.",
      "- Respect `err.status` from Express's own middleware (400 for broken JSON, 413 for too large)."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "choice",
      prompt: "How does Express tell an error-handling middleware from a normal one?",
      options: ["Its name starts with error", "It has four parameters (err, req, res, next)", "It's added with app.error()", "It returns a status"],
      answer: 1,
      explanation: "Four declared parameters make it an error handler.",
      hints: ["Count the parameters.", "err comes first."],
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", async () => {
  throw new Error("nope");
});
app.use((err, req, res, next) => res.status(500).json({ got: err.message }));
request(app).get("/x").then((r) => console.log(r.status, r.body));
`),
      options: ["500 { got: 'nope' }", "200 {}", "404 {}", "500 {}"],
      explanation: "Express 5 catches the rejected promise of an async handler and passes the error on.",
      hints: ["The handler is async.", "Express 5 catches rejected promises."],
    },
    {
      kind: "choice",
      prompt: "Which error should the client see in detail?",
      options: ["A TypeError in your code", "\"No such booking\" with 404", "A lost database connection", "An out-of-memory crash"],
      answer: 1,
      explanation: "Expected errors are part of the API. Bugs and outages get a plain 500 and a log entry.",
      hints: ["Which one is part of the API's normal behaviour?", "The others are bugs or outages."],
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", (req, res, next) => next(new Error("from next")));
app.get("/x", (req, res) => res.json("second route"));
app.use((err, req, res, next) => res.json("handler: " + err.message));
request(app).get("/x").then((r) => console.log(r.body));
`),
      options: ["handler: from next", "second route", "from next", "404"],
      explanation: "next(err) skips the remaining normal routes and goes straight to the error handler.",
      hints: ["next was called with an argument.", "Normal routes are skipped."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use((err, req, res, next) => res.status(500).json({ error: "handled" }));
app.get("/x", () => {
  throw new Error("boom");
});
request(app).get("/x").then((r) => console.log(r.status, r.type));
`),
      options: ["500 text/html", "500 application/json", "200 application/json", "404 text/html"],
      explanation: "The error handler is before the route, so it's never reached: Express's default handler answers with HTML.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const app = express();
app.get("/a", () => { throw new HttpError(403, "Tutors only"); });
app.get("/b", () => { throw new RangeError("bad index"); });
app.use((err, req, res, next) => {
  const status = err instanceof HttpError ? err.status : 500;
  res.status(status).json(status < 500 ? err.message : "Something went wrong");
});
async function main() {
  const a = await request(app).get("/a");
  const b = await request(app).get("/b");
  console.log(a.status, a.body, "|", b.status, b.body);
}
main();
`),
      options: ["403 Tutors only | 500 Something went wrong", "403 Tutors only | 500 bad index", "500 Something went wrong | 500 Something went wrong", "403 Tutors only | 400 bad index"],
      explanation: "The HttpError keeps its status and message; anything else is a plain 500.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json());
app.post("/x", (req, res) => res.json(req.body));
app.use((err, req, res, next) => res.status(err.status ?? 500).json({ type: err.type }));
request(app).post("/x").set("Content-Type", "application/json").send("{bad").then((r) => console.log(r.status, r.body));
`),
      options: ["400 { type: 'entity.parse.failed' }", "500 { type: 'entity.parse.failed' }", "400 {}", "200 {}"],
      explanation: "express.json() raises a 400 error marked entity.parse.failed.",
    },
    {
      kind: "choice",
      prompt: "Why must the 404 catch-all come before the error handler?",
      options: [
        "It's faster",
        "It's a normal middleware: normal middleware after the error handler would only run if the error handler called next()",
        "Error handlers can't send 404s",
        "Express requires alphabetical order",
      ],
      answer: 1,
      explanation: "Normal middleware → routes → 404 catch-all → error handler.",
    },
    {
      kind: "mistake",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", () => {
  throw new Error("boom");
});
app.use((err, req, res) => {
  res.status(500).json({ error: "Something went wrong" });
});
request(app).get("/x").then((r) => console.log(r.status, r.type));
`),
      wrongLine: 7,
      fixed: "app.use((err, req, res, next) => {",
      explanation: "With three parameters it's a normal middleware, not an error handler, so the error skips it and Express's HTML page answers. Declare all four.",
    },
    {
      kind: "choice",
      prompt: "An Express 4 codebase wraps every async handler in asyncHandler(…). After moving to Express 5, what can you do?",
      options: [
        "Nothing: you still need it",
        "Remove the wrappers: Express 5 passes rejected promises to the error handler itself",
        "Replace them with try/catch in every handler",
        "Make every handler synchronous",
      ],
      answer: 1,
      explanation: "That was the wrapper's only job, and Express 5 does it.",
    },
    {
      kind: "write",
      prompt: "Write the error handler `handleErrors(err, req, res, next)`: when `err.status` is a number from 400 to 499, answer that status with `{ error: err.message }`; otherwise answer 500 with `{ error: \"Something went wrong\" }`.",
      starter: js(`
const express = require("express");
const request = require("supertest");

function handleErrors(err, req, res, next) {
  // your code (replace this line)
  res.status(501).json({ error: "not written yet" });
}

const app = express();
app.get("/fail/:status", (req, res) => {
  const err = new Error("failed with " + req.params.status);
  if (req.params.status !== "none") err.status = Number(req.params.status);
  throw err;
});
app.use(handleErrors);
`) + "\n",
      solution: js(`
const express = require("express");
const request = require("supertest");

function handleErrors(err, req, res, next) {
  if (err.status >= 400 && err.status < 500) return res.status(err.status).json({ error: err.message });
  res.status(500).json({ error: "Something went wrong" });
}

const app = express();
app.get("/fail/:status", (req, res) => {
  const err = new Error("failed with " + req.params.status);
  if (req.params.status !== "none") err.status = Number(req.params.status);
  throw err;
});
app.use(handleErrors);
`),
      tests: [
        { call: 'request(app).get("/fail/404").then((r) => console.log(r.status, r.body));' },
        { call: 'request(app).get("/fail/none").then((r) => console.log(r.status, r.body));' },
        { call: 'request(app).get("/fail/503").then((r) => console.log(r.status, r.body));', hidden: true },
      ],
      explanation: "4xx errors are the client's and can be shown; everything else becomes a plain 500.",
    },
    {
      kind: "choice",
      prompt: "Where do the full details of an unexpected 500 belong?",
      options: ["In the response body", "In the server's logs, with the request's id", "In a cookie", "Nowhere: discard them"],
      answer: 1,
      explanation: "Log them where your team can see them; send the client only a plain message (and perhaps the id).",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const VAL_TOP = js(`
const express = require("express");
const request = require("supertest");
const { z } = require("zod");

const app = express();
app.use(express.json());
`);
const VAL_MAIN = js(`
const show = (r) => console.log(r.status, JSON.stringify(r.body));
async function main() {
  show(await request(app).post("/bookings").send({ tutorId: "rina", time: "Mon 10:00", email: "ana@example.test" }));
  show(await request(app).post("/bookings").send({ tutorId: "rina", email: "not-an-email" }));
  show(await request(app).get("/tutors?level=2&limit=5"));
  show(await request(app).get("/tutors?level=9"));
}
main();
`);

const L4: LessonSource = {
  title: "4. Validating Requests with Zod",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Everything in a request comes from outside: the body, the query, the params, the headers. Any of it can be missing, the wrong type, too long, or deliberately hostile. A handler that trusts `req.body.time` will, sooner or later, save `undefined`, crash on `undefined.trim()`, or store a 10 MB \"name\". Validate at the edge, once, and the rest of your code can trust its input.",
      "",
      "**You will learn:**",
      "- describing valid input with a Zod schema",
      "- `safeParse`, and turning failures into a clear 400",
      "- coercing query strings, defaults, and stripping unknown fields",
      "- a reusable `validate` middleware"
    ),
    md(
      "## A schema",
      "",
      "Zod (which you met for configuration in Chapter 1) describes the shape of valid data. `parse` returns clean data or throws; `safeParse` returns `{ success: true, data }` or `{ success: false, error }`. Unknown fields are **removed** from `data` by default, so a client can't sneak in `role: \"admin\"`."
    ),
    { kind: "example", code: js(`
const { z } = require("zod");

const NewTutor = z.object({
  name: z.string().trim().min(2, "At least 2 characters").max(80),
  level: z.number().int().min(1).max(3),
  subjects: z.array(z.string()).min(1, "Pick at least one subject"),
  bio: z.string().max(500).optional(),
});

const good = NewTutor.safeParse({ name: "  Rina ", level: 2, subjects: ["maths"], role: "admin" });
console.log(good.success, good.data);

const bad = NewTutor.safeParse({ name: "R", level: "2", subjects: [] });
console.log(bad.success, Object.keys(z.flattenError(bad.error).fieldErrors));
console.log(z.flattenError(bad.error).fieldErrors.name);
`) },
    md(
      "## Turning a failure into a response",
      "",
      "A failed validation is the client's mistake: answer `400` (or `422`) with **one message per field**, so a form can show each next to its input. `z.flattenError(error).fieldErrors` gives exactly that: `{ name: [\"At least 2 characters\"], … }`.",
      "",
      "## Query strings and params",
      "",
      "Query values and route params are **always strings**. Use `z.coerce.number()` to convert, `.default()` for missing ones, and `.optional()` for filters that may be left out. Validate them too: `?limit=99999` and `?level=abc` are as hostile as a bad body.",
      "",
      "Where do the checked values go? Not back into `req.query`: in Express 5 it's a read-only getter. Put them in `res.locals` (or a new property such as `req.valid`) and read them from there."
    ),
    { kind: "example", code: js(`
const express = require("express");
const request = require("supertest");
const { z } = require("zod");

function validate(schemas) {
  return (req, res, next) => {
    const valid = {};
    const errors = {};
    for (const part of ["params", "query", "body"]) {
      if (!schemas[part]) continue;
      const result = schemas[part].safeParse(req[part] ?? {});
      if (result.success) valid[part] = result.data;
      else Object.assign(errors, z.flattenError(result.error).fieldErrors);
    }
    if (Object.keys(errors).length) return res.status(400).json({ error: "Invalid request", fields: errors });
    res.locals.valid = valid;
    next();
  };
}

const app = express();
app.get(
  "/tutors/:id/slots",
  validate({
    params: z.object({ id: z.string().regex(/^[a-z]+$/, "Lowercase letters only") }),
    query: z.object({ days: z.coerce.number().int().min(1).max(14, "At most 14 days").default(7) }),
  }),
  (req, res) => res.json(res.locals.valid)
);

async function main() {
  for (const url of ["/tutors/rina/slots", "/tutors/rina/slots?days=3", "/tutors/Rina!/slots?days=30"]) {
    const r = await request(app).get(url);
    console.log(r.status, JSON.stringify(r.body));
  }
}
main();
`) },
    md(
      "This little `validate` is all most apps need. Libraries exist for it too, and Chapter 6 shows frameworks that take schemas directly and also generate OpenAPI docs from them. The rule is the same everywhere: **never use `req.body`, `req.query` or `req.params` directly in your logic; use the validated copy.**"
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Validate a booking and a search",
      intro: "`main` sends a good booking, a bad one, a good search and a bad one. " + GUIDED_TAIL,
      starterCode: [VAL_TOP, js(`
// Steps 1–3
`), VAL_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "The booking schema",
          instructions: "Write a schema `Booking`: `tutorId` a non-empty string, `time` a non-empty string (both with the message `Required`, also when missing: `z.string({ error: \"Required\" })`), and `email` an email with the message `Not a valid email`. Add `POST /bookings`: `safeParse` the body; on failure answer **400** with `{ fields: <fieldErrors> }`, otherwise **201** with the parsed data. Lines 1–2 become `201 {…}` and `400 {\"fields\":{\"time\":[\"Required\"],\"email\":[\"Not a valid email\"]}}`.",
          codeChecks: [{ pattern: "safeParse\\(", message: "Use safeParse." }],
          hints: ["const result = Booking.safeParse(req.body);", "if (!result.success) return res.status(400).json({ fields: z.flattenError(result.error).fieldErrors });"],
          solution: [VAL_TOP, js(`
const Booking = z.object({
  tutorId: z.string({ error: "Required" }).min(1, "Required"),
  time: z.string({ error: "Required" }).min(1, "Required"),
  email: z.email("Not a valid email"),
});

app.post("/bookings", (req, res) => {
  const result = Booking.safeParse(req.body);
  if (!result.success) return res.status(400).json({ fields: z.flattenError(result.error).fieldErrors });
  res.status(201).json(result.data);
});
`), VAL_MAIN].join("\n\n"),
        },
        {
          title: "The search query",
          instructions: "Write `TutorQuery`: `level` coerced to a whole number from 1 to 3 (message `Level is 1-3` for both ends), optional; `limit` coerced, 1 to 50, default 20. Add `GET /tutors` that validates `req.query` the same way and answers 200 with the parsed query. Lines 3–4 become **200 {\"level\":2,\"limit\":5}** and **400 {\"fields\":{\"level\":[\"Level is 1-3\"]}}**.",
          codeChecks: [{ pattern: "z\\.coerce\\.number\\(\\)", message: "Coerce the query values with z.coerce.number()." }],
          hints: ["level: z.coerce.number().int().min(1, \"Level is 1-3\").max(3, \"Level is 1-3\").optional(),", "limit: z.coerce.number().int().min(1).max(50).default(20),"],
          solution: [VAL_TOP, js(`
const Booking = z.object({
  tutorId: z.string({ error: "Required" }).min(1, "Required"),
  time: z.string({ error: "Required" }).min(1, "Required"),
  email: z.email("Not a valid email"),
});

app.post("/bookings", (req, res) => {
  const result = Booking.safeParse(req.body);
  if (!result.success) return res.status(400).json({ fields: z.flattenError(result.error).fieldErrors });
  res.status(201).json(result.data);
});

const TutorQuery = z.object({
  level: z.coerce.number().int().min(1, "Level is 1-3").max(3, "Level is 1-3").optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

app.get("/tutors", (req, res) => {
  const result = TutorQuery.safeParse(req.query);
  if (!result.success) return res.status(400).json({ fields: z.flattenError(result.error).fieldErrors });
  res.json(result.data);
});
`), VAL_MAIN].join("\n\n"),
        },
        {
          title: "One validate middleware",
          instructions: "The two routes repeat themselves. Write `validate(part, schema)`, which returns a middleware that checks `req[part]` (400 with `{ fields }` on failure) and stores the data in `res.locals[part]`. Rewrite both routes to use it: `app.post(\"/bookings\", validate(\"body\", Booking), (req, res) => res.status(201).json(res.locals.body))`. The output stays the same.",
          codeChecks: [
            { pattern: "function\\s+validate\\s*\\(", message: "Write function validate(part, schema)." },
            { pattern: "validate\\(\\s*\"query\"", message: "Use validate(\"query\", TutorQuery) in GET /tutors." },
          ],
          hints: [
            "return (req, res, next) => { const result = schema.safeParse(req[part]); … };",
            "res.locals[part] = result.data; next();",
          ],
          solution: [VAL_TOP, js(`
function validate(part, schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req[part]);
    if (!result.success) return res.status(400).json({ fields: z.flattenError(result.error).fieldErrors });
    res.locals[part] = result.data;
    next();
  };
}

const Booking = z.object({
  tutorId: z.string({ error: "Required" }).min(1, "Required"),
  time: z.string({ error: "Required" }).min(1, "Required"),
  email: z.email("Not a valid email"),
});

const TutorQuery = z.object({
  level: z.coerce.number().int().min(1, "Level is 1-3").max(3, "Level is 1-3").optional(),
  limit: z.coerce.number().int().min(1).max(50).default(20),
});

app.post("/bookings", validate("body", Booking), (req, res) => res.status(201).json(res.locals.body));
app.get("/tutors", validate("query", TutorQuery), (req, res) => res.json(res.locals.query));
`), VAL_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Summary",
      "",
      "- Validate the body, query and params of every request before using them.",
      "- `safeParse` → 400 with `z.flattenError(error).fieldErrors` (one message list per field).",
      "- `z.coerce.number()` for query and params; `.default()` and `.optional()` for missing values; unknown fields are stripped.",
      "- Keep checked values in `res.locals` (Express 5's `req.query` is read-only); use only the checked copy."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "output",
      code: js(`
const { z } = require("zod");
const User = z.object({ name: z.string() });
console.log(User.parse({ name: "Ana", admin: true }));
`),
      options: ["{ name: 'Ana' }", "{ name: 'Ana', admin: true }", ERROR, "{}"],
      explanation: "z.object strips keys it doesn't know.",
      hints: ["admin isn't in the schema.", "Unknown keys are removed by default."],
    },
    {
      kind: "output",
      code: js(`
const { z } = require("zod");
const r = z.object({ age: z.number() }).safeParse({ age: "21" });
console.log(r.success);
`),
      options: ["false", "true", ERROR, "undefined"],
      explanation: "\"21\" is a string, not a number. Use z.coerce.number() for values that arrive as text.",
      hints: ["Is \"21\" a number?", "No coercion here."],
    },
    {
      kind: "choice",
      prompt: "Which status does a failed body validation usually get?",
      options: ["200", "400 (or 422)", "404", "500"],
      answer: 1,
      explanation: "Bad input is the client's mistake: 400 (some APIs use 422).",
      hints: ["Whose mistake is it?", "A 4xx."],
    },
    {
      kind: "output",
      code: js(`
const { z } = require("zod");
const Q = z.object({ page: z.coerce.number().int().min(1).default(1) });
console.log(Q.parse({}).page, Q.parse({ page: "3" }).page, Q.safeParse({ page: "0" }).success);
`),
      options: ["1 3 false", "1 '3' false", "undefined 3 false", "1 3 true"],
      explanation: "Missing → default 1; \"3\" → 3; 0 is below the minimum.",
      hints: ["default fills a missing value.", "min(1) rejects 0."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const { z } = require("zod");
const S = z.object({ name: z.string().min(2, "Too short"), email: z.email("Bad email") });
const r = S.safeParse({ name: "A", email: "x" });
console.log(z.flattenError(r.error).fieldErrors);
`),
      options: ["{ name: [ 'Too short' ], email: [ 'Bad email' ] }", "{ name: 'Too short', email: 'Bad email' }", "[ 'Too short', 'Bad email' ]", "{ name: [ 'Too short' ] }"],
      explanation: "fieldErrors maps each field to an array of its messages.",
    },
    {
      kind: "output",
      code: js(`
const { z } = require("zod");
const S = z.object({ name: z.string().trim().toLowerCase() });
console.log(JSON.stringify(S.parse({ name: "  RINA " }).name));
`),
      options: ["\"rina\"", "\"  RINA \"", "\"RINA\"", "\" rina \""],
      explanation: "trim and toLowerCase transform the value as it's parsed.",
    },
    {
      kind: "choice",
      prompt: "Why validate route params and query strings, not just bodies?",
      options: [
        "They can't be wrong",
        "They come from the client too: anything can be in them, and they're always strings",
        "Express validates bodies already",
        "Only for GET requests",
      ],
      answer: 1,
      explanation: "Every part of the request is untrusted input.",
    },
    {
      kind: "choice",
      prompt: "In Express 5, where should a validate middleware put the parsed query?",
      options: ["req.query = result.data", "res.locals (or a new property like req.valid)", "app.locals", "A global variable"],
      answer: 1,
      explanation: "req.query is a getter in Express 5, so assigning it doesn't work. res.locals is per request.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const { z } = require("zod");
const app = express();
app.use(express.json());
const Body = z.object({ qty: z.number().int().positive() });
app.post("/cart", (req, res) => {
  const r = Body.safeParse(req.body);
  if (!r.success) return res.status(400).json(Object.keys(z.flattenError(r.error).fieldErrors));
  res.json(r.data);
});
async function main() {
  for (const body of [{ qty: 2 }, { qty: -1 }, { qty: 1.5 }, {}]) {
    const r = await request(app).post("/cart").send(body);
    console.log(r.status, JSON.stringify(r.body));
  }
}
main();
`),
      options: [
        "200 {\"qty\":2}\n400 [\"qty\"]\n400 [\"qty\"]\n400 [\"qty\"]",
        "200 {\"qty\":2}\n400 [\"qty\"]\n200 {\"qty\":1.5}\n400 [\"qty\"]",
        "200 {\"qty\":2}\n200 {\"qty\":-1}\n400 [\"qty\"]\n400 []",
        "200 {\"qty\":2}\n400 [\"qty\"]\n400 [\"qty\"]\n200 {}",
      ],
      explanation: "Negative fails positive(), 1.5 fails int(), and a missing qty fails the number check.",
    },
    {
      kind: "mistake",
      code: js(`
const express = require("express");
const request = require("supertest");
const { z } = require("zod");
const app = express();
app.use(express.json());
const Review = z.object({ stars: z.number().int().min(1).max(5) });
app.post("/reviews", (req, res) => {
  const r = Review.safeParse(req.body);
  if (!r.success) return res.status(400).json({ error: "invalid" });
  res.status(201).json({ stars: req.body.stars, note: req.body.note });
});
request(app).post("/reviews").send({ stars: 5, note: "<script>" }).then((r) => console.log(r.body));
`),
      wrongLine: 10,
      fixed: "  res.status(201).json({ stars: r.data.stars, note: r.data.note });",
      explanation: "It validates, then uses req.body anyway, so the unchecked note slips through. Use the parsed data (where note doesn't exist).",
    },
    {
      kind: "write",
      prompt: "Write a Zod schema `Signup` for `{ email, password, age }`: an email, a password of at least 8 characters, and an age coerced to a whole number of at least 13. Then `check(input)` returns `\"ok\"` or the sorted list of failing field names joined with commas.",
      starter: js(`
const { z } = require("zod");

const Signup = null; // your schema

function check(input) {
  // your code
}
`) + "\n",
      solution: js(`
const { z } = require("zod");

const Signup = z.object({
  email: z.email(),
  password: z.string().min(8),
  age: z.coerce.number().int().min(13),
});

function check(input) {
  const r = Signup.safeParse(input);
  if (r.success) return "ok";
  return Object.keys(z.flattenError(r.error).fieldErrors).sort().join(",");
}
`),
      tests: [
        { call: 'console.log(check({ email: "a@b.co", password: "longenough", age: "20" }));' },
        { call: 'console.log(check({ email: "nope", password: "short", age: "20" }));' },
        { call: 'console.log(check({ email: "a@b.co", password: "longenough", age: "12" }), check({}));', hidden: true },
      ],
      explanation: "One schema describes every rule; safeParse reports each failing field.",
    },
    {
      kind: "output",
      code: js(`
const { z } = require("zod");
const Filter = z.object({ subject: z.enum(["maths", "physics", "python"]).optional() });
const results = [{}, { subject: "python" }, { subject: "Python" }].map((q) => Filter.safeParse(q).success);
console.log(results);
`),
      options: ["[ true, true, false ]", "[ false, true, true ]", "[ true, true, true ]", "[ false, true, false ]"],
      explanation: "A missing optional value is fine; enums are case-sensitive.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const APP_TOP = js(`
const express = require("express");
const request = require("supertest");
`);
const APP_MAIN = js(`
// A fake repository, as a test would pass in.
const fakeRepo = {
  async list() {
    return [{ id: "rina" }, { id: "budi" }];
  },
  async find(id) {
    return id === "rina" ? { id: "rina", rate: 120 } : null;
  },
};

const show = (r) => console.log(r.status, JSON.stringify(r.body));
async function main() {
  const app = createApp({ tutors: fakeRepo });
  show(await request(app).get("/api/tutors"));
  show(await request(app).get("/api/tutors/rina"));
  show(await request(app).get("/api/tutors/zed"));
  show(await request(app).get("/api/nope"));
}
main();
`);

const L5: LessonSource = {
  title: "5. Structuring an Express App",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Express doesn't tell you where anything goes. That's freedom for a 50-line app and chaos for a 5,000-line one. A few conventions make an app easy to find your way around, easy to test, and ready for the database in Chapter 4.",
      "",
      "**You will learn:**",
      "- a folder layout that scales",
      "- separating the app from the server, so tests need no port",
      "- an app factory that takes its dependencies",
      "- the order of everything in `app.js`, and shutting down cleanly"
    ),
    md(
      "## A layout",
      "",
      "```text",
      "tutorbook-api/",
      "  src/",
      "    config.js            Zod-checked settings (Chapter 1)",
      "    app.js               createApp(): middleware, routers, 404, errors. No listen.",
      "    server.js            imports createApp, calls listen, handles shutdown",
      "    routes/",
      "      tutors.js          a Router: URLs → handlers, validation",
      "      bookings.js",
      "    services/",
      "      bookings.js        the rules: \"a slot can't be booked twice\"",
      "    repositories/",
      "      tutors.js          talks to the database (Prisma, Chapter 4)",
      "    lib/",
      "      http-error.js  validate.js  logger.js",
      "  test/",
      "    tutors.test.js       supertest against createApp()",
      "  .env.example  package.json",
      "```",
      "",
      "- **Routes** know about HTTP: paths, status codes, `req` and `res`. They're thin.",
      "- **Services** hold the business rules and know nothing about HTTP, so a background job or a script can reuse them.",
      "- **Repositories** are the only code that talks to the database.",
      "",
      "Chapter 6 goes deeper into these layers and when they're worth it. For now: keep HTTP in the routes, rules in services, and SQL out of both."
    ),
    md(
      "## The app and the server",
      "",
      "`app.js` builds and **exports** the app; it never calls `listen`. `server.js` is the only file that opens a port. Tests import the app and use supertest, with no port, no running server and no clash with your dev server:",
      "",
      "```js",
      "// src/server.js",
      "import { createApp } from \"./app.js\";",
      "import { config } from \"./config.js\";",
      "import { tutorsRepo } from \"./repositories/tutors.js\";",
      "",
      "const app = createApp({ tutors: tutorsRepo });",
      "const server = app.listen(config.PORT, () => console.log(`API on :${config.PORT}`));",
      "",
      "// Finish in-flight requests before exiting (deploys send SIGTERM).",
      "process.on(\"SIGTERM\", () => server.close(() => process.exit(0)));",
      "```",
      "",
      "Passing the dependencies in (`createApp({ tutors: … })`) instead of importing them inside is a light form of **dependency injection**: production passes the Prisma repository, a test passes a fake one. Chapter 8 builds on it."
    ),
    md(
      "## The order inside app.js",
      "",
      "```js",
      "export function createApp(deps) {",
      "  const app = express();",
      "  app.disable(\"x-powered-by\");        // don't advertise Express",
      "  app.use(helmet());                    // security headers",
      "  app.use(cors({ origin: config.WEB_ORIGIN }));",
      "  app.use(pinoHttp());                  // request logs",
      "  app.use(express.json({ limit: \"100kb\" }));",
      "",
      "  app.get(\"/health\", (req, res) => res.json({ ok: true }));",
      "  app.use(\"/api/tutors\", tutorsRouter(deps));",
      "  app.use(\"/api/bookings\", bookingsRouter(deps));",
      "",
      "  app.use(notFound);                    // JSON 404",
      "  app.use(handleErrors);                // last",
      "  return app;",
      "}",
      "```",
      "",
      "A `/health` route lets your host check the app is alive. A body `limit` stops someone sending a 1 GB JSON body."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "An app factory",
      intro: "You'll write `createApp(deps)` for the tutors API, and try it with a fake repository, the way a test will. " + GUIDED_TAIL,
      starterCode: [APP_TOP, js(`
function createApp(deps) {
  const app = express();
  // Steps 1–3
  return app;
}
`), APP_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "A router factory",
          instructions: "Write `tutorsRouter(repo)`, returning a router with `GET /` (await `repo.list()`, answer the list) and `GET /:id` (await `repo.find(id)`, answer it). In `createApp`, mount `tutorsRouter(deps.tutors)` at `/api/tutors`. Lines 1–2 become **200 [{\"id\":\"rina\"},{\"id\":\"budi\"}]** and **200 {\"id\":\"rina\",\"rate\":120}**.",
          codeChecks: [{ pattern: "function\\s+tutorsRouter\\s*\\(", message: "Write function tutorsRouter(repo)." }],
          hints: ["const router = express.Router(); router.get(\"/\", async (req, res) => res.json(await repo.list()));", "app.use(\"/api/tutors\", tutorsRouter(deps.tutors));"],
          solution: [APP_TOP, js(`
function tutorsRouter(repo) {
  const router = express.Router();
  router.get("/", async (req, res) => res.json(await repo.list()));
  router.get("/:id", async (req, res) => res.json(await repo.find(req.params.id)));
  return router;
}

function createApp(deps) {
  const app = express();
  app.use("/api/tutors", tutorsRouter(deps.tutors));
  return app;
}
`), APP_MAIN].join("\n\n"),
        },
        {
          title: "Errors",
          instructions: "Add `HttpError` (status + message). In `GET /:id`, throw `new HttpError(404, \"No such tutor\")` when `find` returns null. In `createApp`, after the router, add an error handler that answers an `HttpError` with its status and `{ error: err.message }`, and anything else with 500 `{ error: \"Something went wrong\" }`. Line 3 becomes **404 {\"error\":\"No such tutor\"}**.",
          codeChecks: [{ pattern: "class\\s+HttpError", message: "Write class HttpError." }],
          hints: ["class HttpError extends Error { constructor(status, message) { super(message); this.status = status; } }", "app.use((err, req, res, next) => { … });"],
          solution: [APP_TOP, js(`
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function tutorsRouter(repo) {
  const router = express.Router();
  router.get("/", async (req, res) => res.json(await repo.list()));
  router.get("/:id", async (req, res) => {
    const tutor = await repo.find(req.params.id);
    if (!tutor) throw new HttpError(404, "No such tutor");
    res.json(tutor);
  });
  return router;
}

function createApp(deps) {
  const app = express();
  app.use("/api/tutors", tutorsRouter(deps.tutors));
  app.use((err, req, res, next) => {
    if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
    res.status(500).json({ error: "Something went wrong" });
  });
  return app;
}
`), APP_MAIN].join("\n\n"),
        },
        {
          title: "Health and 404",
          instructions: "In `createApp`, add `GET /health` answering `{ ok: true }` before the router, and a JSON 404 catch-all (`{ error: \"Not found\" }`) between the router and the error handler. Add `show(await request(app).get(\"/health\"));` at the end of `main`. Line 4 becomes **404 {\"error\":\"Not found\"}** and the new line **200 {\"ok\":true}**.",
          codeChecks: [{ pattern: "\"/health\"", message: "Add GET /health." }],
          hints: ["app.get(\"/health\", (req, res) => res.json({ ok: true }));", "app.use((req, res) => res.status(404).json({ error: \"Not found\" }));"],
          solution: [APP_TOP, js(`
class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function tutorsRouter(repo) {
  const router = express.Router();
  router.get("/", async (req, res) => res.json(await repo.list()));
  router.get("/:id", async (req, res) => {
    const tutor = await repo.find(req.params.id);
    if (!tutor) throw new HttpError(404, "No such tutor");
    res.json(tutor);
  });
  return router;
}

function createApp(deps) {
  const app = express();
  app.get("/health", (req, res) => res.json({ ok: true }));
  app.use("/api/tutors", tutorsRouter(deps.tutors));
  app.use((req, res) => res.status(404).json({ error: "Not found" }));
  app.use((err, req, res, next) => {
    if (err instanceof HttpError) return res.status(err.status).json({ error: err.message });
    res.status(500).json({ error: "Something went wrong" });
  });
  return app;
}
`), js(`
// A fake repository, as a test would pass in.
const fakeRepo = {
  async list() {
    return [{ id: "rina" }, { id: "budi" }];
  },
  async find(id) {
    return id === "rina" ? { id: "rina", rate: 120 } : null;
  },
};

const show = (r) => console.log(r.status, JSON.stringify(r.body));
async function main() {
  const app = createApp({ tutors: fakeRepo });
  show(await request(app).get("/api/tutors"));
  show(await request(app).get("/api/tutors/rina"));
  show(await request(app).get("/api/tutors/zed"));
  show(await request(app).get("/api/nope"));
  show(await request(app).get("/health"));
}
main();
`)].join("\n\n"),
        },
      ],
    },
    md(
      "## On your laptop: TutorBook API v0",
      "",
      "Build the first version of the API you'll grow through this course, in the `tutorbook-api` project from Chapter 1. Keep the data in memory for now; Chapter 4 moves it to Postgres with Prisma.",
      "",
      "1. **Layout:** `src/config.js`, `src/app.js` (`createApp`), `src/server.js`, `src/routes/tutors.js`, `src/routes/bookings.js`, `src/lib/http-error.js`, `src/lib/validate.js`.",
      "2. **Routes:** `GET /api/tutors` (filter by `level`, paginate with `page`/`limit`), `GET /api/tutors/:id`, `GET /api/tutors/:id/slots`, `POST /api/bookings` (201 + `Location`; 409 for a taken slot), `GET /api/bookings/:id`, `DELETE /api/bookings/:id` (204).",
      "3. **Validation** with Zod on every body, query and param; **errors** through one handler, in one JSON shape.",
      "4. **Run it:** `npm run dev`, then try every route with `curl -i` (or the REST Client extension in VS Code, or Bruno).",
      "5. **Commit** with a short README listing the routes.",
      "",
      "**Done when:** every route answers with the status from Chapter 2's tables, and broken JSON, a bad level, an unknown tutor and a double booking each get a clear 4xx in the same JSON shape."
    ),
    md(
      "## Summary",
      "",
      "- Thin routes (HTTP), services (rules), repositories (database).",
      "- `app.js` exports the app; only `server.js` listens. Tests use supertest on the app.",
      "- `createApp(deps)` takes its dependencies, so tests can pass fakes.",
      "- Order: security and logging → body parsing → health and routers → 404 → error handler. Close the server on `SIGTERM`."
    ),
  ],
};

const P5: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "choice",
      prompt: "Why does app.js export the app instead of calling app.listen?",
      options: [
        "listen is deprecated",
        "So tests (and server.js) can use the app without opening a port",
        "Express can't listen from app.js",
        "To make the app faster",
      ],
      answer: 1,
      explanation: "supertest takes the app itself; only server.js needs a real port.",
      hints: ["What does a test need?", "No running server."],
    },
    {
      kind: "choice",
      prompt: "Where does the rule \"a slot can't be booked twice\" belong?",
      options: ["In the route handler", "In a service", "In the error handler", "In server.js"],
      answer: 1,
      explanation: "Business rules go in services, which don't depend on HTTP and can be reused.",
      hints: ["Is it about HTTP?", "Rules live in services."],
    },
    {
      kind: "choice",
      prompt: "createApp({ tutors: repo }) takes its repository as an argument. What does that make easy?",
      options: ["Deploying", "Testing with a fake repository", "Adding routes", "Logging"],
      answer: 1,
      explanation: "A test passes a fake; production passes the real one. That's dependency injection.",
      hints: ["Who might pass a different repository?", "A test."],
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
function createApp({ greeting }) {
  const app = express();
  app.get("/", (req, res) => res.json(greeting));
  return app;
}
async function main() {
  const a = await request(createApp({ greeting: "hello" })).get("/");
  const b = await request(createApp({ greeting: "test" })).get("/");
  console.log(a.body, b.body);
}
main();
`),
      options: ["hello test", "hello hello", "test test", ERROR],
      explanation: "Each call builds a separate app with its own dependencies.",
      hints: ["Two separate apps.", "Each has its own greeting."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "Which file is the only one that should call app.listen?",
      options: ["app.js", "server.js", "routes/tutors.js", "config.js"],
      answer: 1,
      explanation: "server.js starts the server; everything else just builds it.",
    },
    {
      kind: "choice",
      prompt: "A deploy sends your server SIGTERM. What should server.js do?",
      options: [
        "Exit immediately",
        "Stop accepting new connections, let in-flight requests finish (server.close), then exit",
        "Ignore it",
        "Restart itself",
      ],
      answer: 1,
      explanation: "A graceful shutdown means no request is cut off halfway.",
    },
    {
      kind: "multi",
      prompt: "Which belong in a route handler (the HTTP layer)?",
      options: ["Reading req.params and the validated body", "Choosing the status code", "The SQL query", "The rule that bookings close 24 hours ahead"],
      answer: [0, 1],
      explanation: "HTTP details stay in routes; SQL goes in repositories and rules in services.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
function createApp() {
  const app = express();
  app.use((req, res) => res.status(404).json({ error: "Not found" }));
  app.get("/health", (req, res) => res.json({ ok: true }));
  return app;
}
request(createApp()).get("/health").then((r) => console.log(r.status, r.body));
`),
      options: ["404 { error: 'Not found' }", "200 { ok: true }", "500 {}", "404 {}"],
      explanation: "The catch-all is first, so it answers everything; /health is never reached.",
    },
    {
      kind: "choice",
      prompt: "Why set express.json({ limit: \"100kb\" })?",
      options: [
        "To speed up parsing",
        "So a client can't make the server read and parse a huge body",
        "JSON bodies can't be bigger anyway",
        "To compress responses",
      ],
      answer: 1,
      explanation: "Large bodies cost memory and CPU; anything over the limit gets a 413.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
function bookingsRouter(service) {
  const r = express.Router();
  r.post("/", async (req, res) => res.status(201).json(await service.book(req.body.slot)));
  return r;
}
const calls = [];
const fakeService = { book: async (slot) => (calls.push(slot), { id: "b1", slot }) };
const app = express();
app.use(express.json());
app.use("/api/bookings", bookingsRouter(fakeService));
request(app).post("/api/bookings").send({ slot: "Mon 10:00" }).then((r) => console.log(r.status, r.body, calls));
`),
      options: ["201 { id: 'b1', slot: 'Mon 10:00' } [ 'Mon 10:00' ]", "201 { id: 'b1', slot: 'Mon 10:00' } []", "200 { id: 'b1', slot: 'Mon 10:00' } [ 'Mon 10:00' ]", "404 {} []"],
      explanation: "The router calls the service it was given: the fake records the call.",
    },
    {
      kind: "choice",
      prompt: "What's a /health route for?",
      options: ["Showing users the server's CPU", "Letting the host or a load balancer check that the app is up", "Restarting the app", "Health insurance data"],
      answer: 1,
      explanation: "Hosts call it regularly and restart or stop sending traffic to an instance that fails.",
    },
    {
      kind: "write",
      prompt: "Write `createApp(clock)` returning an Express app with `GET /time` that answers `{ now: clock() }`. The tests pass fake clocks.",
      starter: js(`
const express = require("express");
const request = require("supertest");

function createApp(clock) {
  // your code
}
`) + "\n",
      solution: js(`
const express = require("express");
const request = require("supertest");

function createApp(clock) {
  const app = express();
  app.get("/time", (req, res) => res.json({ now: clock() }));
  return app;
}
`),
      tests: [
        { call: 'request(createApp(() => "2026-12-19T10:00")).get("/time").then((r) => console.log(r.status, r.body));' },
        { call: 'request(createApp(() => 0)).get("/time").then((r) => console.log(r.body.now + 1));' },
        { call: 'request(createApp(() => "x")).get("/nope").then((r) => console.log(r.status));', hidden: true },
      ],
      explanation: "Pass the clock in, and tests control time: no real dates, no flaky tests.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/courses/:courseId/lessons/:n", (req, res) => res.json(req.params.n + 1));
request(app).get("/courses/py/lessons/2").then((r) => console.log(r.body));
`),
    options: ["21", "3", "NaN", ERROR],
    explanation: "Route parameters are strings, so + 1 joins text.",
  },
  {
    kind: "choice",
    prompt: "Which Express 5 pattern matches /files/a/b/c.txt and gives all the segments?",
    options: ["/files/*", "/files/*path", "/files/:path", "/files/(.*)"],
    answer: 1,
    explanation: "Express 5 wildcards need a name: *path gives an array of segments.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/tutors/new", (req, res) => res.json("form"));
app.get("/tutors/:id", (req, res) => res.json("tutor " + req.params.id));
async function main() {
  console.log((await request(app).get("/tutors/new")).body, (await request(app).get("/tutors/rina")).body);
}
main();
`),
    options: ["form tutor rina", "tutor new tutor rina", "form form", "tutor new form"],
    explanation: "The fixed path is first, so it wins for /tutors/new; /tutors/rina falls through to the pattern.",
  },
  {
    kind: "choice",
    prompt: "What does app.use(\"/api/bookings\", bookingsRouter) do?",
    options: [
      "Runs bookingsRouter for every request",
      "Sends requests whose path starts with /api/bookings to the router, with the prefix removed",
      "Copies the router's routes into the app with no prefix",
      "Starts a second server",
    ],
    answer: 1,
    explanation: "Mounting: the router sees the rest of the path.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", (req, res) => res.json("x"));
request(app).get("/y").then((r) => console.log(r.status, r.text.includes("Cannot GET /y")));
`),
    options: ["404 true", "404 false", "200 false", "500 true"],
    explanation: "With no matching route and no 404 handler of your own, Express answers its HTML page \"Cannot GET /y\".",
  },
  {
    kind: "choice",
    prompt: "A middleware does neither res.json(…) nor next(). What happens to the request?",
    options: ["Express answers 404", "It hangs until the client gives up", "Express calls next automatically", "Express answers 500"],
    answer: 1,
    explanation: "Nobody answers and nothing moves on: the request waits forever.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
const log = [];
app.use((req, res, next) => { log.push("all"); next(); });
app.use("/admin", (req, res, next) => { log.push("admin"); next(); });
app.get("/admin/users", (req, res) => { log.push("route"); res.end(); });
app.get("/home", (req, res) => { log.push("home"); res.end(); });
async function main() {
  await request(app).get("/admin/users");
  await request(app).get("/home");
  console.log(log.join(" "));
}
main();
`),
    options: ["all admin route all home", "all admin route home", "admin route all home", "all route all home"],
    explanation: "The global middleware runs for both; the /admin one only for the first.",
  },
  {
    kind: "multi",
    prompt: "Which ways of attaching middleware run it only for some requests?",
    options: ["app.use(fn)", "app.use(\"/api\", fn)", "app.get(\"/me\", fn, handler)", "router.use(fn), with the router mounted at /admin"],
    answer: [1, 2, 3],
    explanation: "A path prefix, a single route, or a mounted router limit where it runs. app.use(fn) runs for all.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps in this middleware that stops requests without a user.",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
function requireUser(req, res, [___]) {
  if (!req.get("Authorization")) [___] res.status(401).json({ error: "Sign in first" });
  [___]();
}
app.get("/me", requireUser, (req, res) => res.json("me"));
request(app).get("/me").then((r) => console.log(r.status, r.body));
`),
    answers: [["next"], ["return"], ["next"]],
    explanation: "Take next as the third parameter, return after answering, and call next() otherwise.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use((req, res, next) => { res.locals.user = "ana"; next(); });
app.get("/hi", (req, res) => res.json("hi " + res.locals.user));
request(app).get("/hi").then((r) => console.log(r.body));
`),
    options: ["hi ana", "hi undefined", ERROR, "hi"],
    explanation: "res.locals carries data from middleware to the handler for this request.",
  },
  {
    kind: "choice",
    prompt: "In Express 5, an async route handler awaits a database call that rejects. What happens?",
    options: [
      "The request hangs",
      "The rejection goes to the error-handling middleware",
      "The server crashes",
      "Express retries the handler",
    ],
    answer: 1,
    explanation: "Express 5 catches rejected promises from handlers. (Express 4 didn't.)",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", () => { throw new Error("boom"); });
app.use((err, req, res, next) => res.status(500).json({ msg: err.message.toUpperCase() }));
request(app).get("/x").then((r) => console.log(r.status, r.body));
`),
    options: ["500 { msg: 'BOOM' }", "500 { msg: 'boom' }", "200 { msg: 'BOOM' }", "500 {}"],
    explanation: "The thrown error reaches the four-parameter handler.",
  },
  {
    kind: "choice",
    prompt: "In what order should these go in app.js? (a) error handler (b) routers (c) express.json() (d) JSON 404",
    options: ["c, b, d, a", "a, c, b, d", "b, c, d, a", "c, b, a, d"],
    answer: 0,
    explanation: "Parse bodies, then routes, then the 404 for anything unmatched, then the error handler last.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
const app = express();
app.get("/b/:id", (req, res) => {
  if (req.params.id !== "1") throw new HttpError(404, "No such booking");
  res.json({ id: 1 });
});
app.use((err, req, res, next) => res.status(err.status ?? 500).json({ error: err.message }));
request(app).get("/b/2").then((r) => console.log(r.status, r.body));
`),
    options: ["404 { error: 'No such booking' }", "500 { error: 'No such booking' }", "200 { id: 1 }", "404 {}"],
    explanation: "The HttpError carries its status to the handler.",
  },
  {
    kind: "mistake",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", () => { throw new Error("boom"); });
app.use((err, req, res, next) => res.status(500).json({ error: err.stack }));
request(app).get("/x").then((r) => console.log(r.status, r.body.error.split("\\n")[0]));
`),
    wrongLine: 5,
    fixed: "app.use((err, req, res, next) => res.status(500).json({ error: \"Something went wrong\" }));",
    explanation: "Sending err.stack to the client leaks your code's internals. Log it; send a plain message.",
  },
  {
    kind: "output",
    code: js(`
const { z } = require("zod");
const S = z.object({ level: z.coerce.number().int().min(1).max(3) });
console.log(["2", "5", "abc", "1.5"].map((level) => S.safeParse({ level }).success));
`),
    options: ["[ true, false, false, false ]", "[ true, true, false, false ]", "[ true, false, true, false ]", "[ true, false, false, true ]"],
    explanation: "\"2\" passes; 5 is too big; \"abc\" is NaN; 1.5 isn't an integer.",
  },
  {
    kind: "output",
    code: js(`
const { z } = require("zod");
const S = z.object({ name: z.string(), role: z.enum(["student", "tutor"]).default("student") });
console.log(S.parse({ name: "Ana", isAdmin: true }));
`),
    options: ["{ name: 'Ana', role: 'student' }", "{ name: 'Ana', isAdmin: true, role: 'student' }", "{ name: 'Ana' }", ERROR],
    explanation: "The default fills role; the unknown isAdmin is stripped.",
  },
  {
    kind: "choice",
    prompt: "What does z.flattenError(error).fieldErrors give you?",
    options: [
      "One string with every error",
      "An object mapping each field name to an array of its messages",
      "The first error only",
      "The stack trace",
    ],
    answer: 1,
    explanation: "Exactly the shape a form needs to show each message next to its field.",
  },
  {
    kind: "write",
    prompt: "Write `validate(schema)` that returns a middleware: safeParse `req.body`; on failure answer 400 with `{ fields: <fieldErrors> }`; on success put the data in `res.locals.body` and call next().",
    starter: js(`
const express = require("express");
const request = require("supertest");
const { z } = require("zod");

function validate(schema) {
  // your code
}

const app = express();
app.use(express.json());
app.post("/notes", validate(z.object({ text: z.string().min(1, "Empty") })), (req, res) => res.status(201).json(res.locals.body));
`) + "\n",
    solution: js(`
const express = require("express");
const request = require("supertest");
const { z } = require("zod");

function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) return res.status(400).json({ fields: z.flattenError(result.error).fieldErrors });
    res.locals.body = result.data;
    next();
  };
}

const app = express();
app.use(express.json());
app.post("/notes", validate(z.object({ text: z.string().min(1, "Empty") })), (req, res) => res.status(201).json(res.locals.body));
`),
    tests: [
      { call: 'request(app).post("/notes").send({ text: "hi", extra: 1 }).then((r) => console.log(r.status, r.body));' },
      { call: 'request(app).post("/notes").send({ text: "" }).then((r) => console.log(r.status, r.body));' },
      { call: 'request(app).post("/notes").send({}).then((r) => console.log(r.status, Object.keys(r.body.fields)));', hidden: true },
    ],
    explanation: "Check once at the edge; the handler only ever sees clean data.",
  },
  {
    kind: "choice",
    prompt: "Why use z.coerce.number() for query values but usually z.number() for JSON bodies?",
    options: [
      "Coercion is slower",
      "Query values always arrive as strings; JSON already has real numbers, and \"5\" there is a client bug worth rejecting",
      "Bodies can't contain numbers",
      "There's no difference",
    ],
    answer: 1,
    explanation: "Coerce where text is the only option; be strict where types exist.",
  },
  {
    kind: "choice",
    prompt: "Why doesn't app.js call app.listen?",
    options: [
      "Express forbids it",
      "Tests and other entry points can use the app without opening a port; only server.js listens",
      "listen is async",
      "It's slower",
    ],
    answer: 1,
    explanation: "Building the app and running the server are separate jobs.",
  },
  {
    kind: "multi",
    prompt: "Which belong in a service rather than a route?",
    options: ["A booking can't be made less than 2 hours ahead", "Answering 201 with a Location header", "A tutor can't have two bookings at once", "Reading the Authorization header"],
    answer: [0, 2],
    explanation: "Business rules go in services; HTTP details (status codes, headers) stay in routes.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
function createApp({ store }) {
  const app = express();
  app.get("/count", (req, res) => res.json(store.count()));
  return app;
}
const fake = { n: 0, count() { return ++this.n; } };
async function main() {
  const app = createApp({ store: fake });
  await request(app).get("/count");
  const r = await request(app).get("/count");
  console.log(r.body, fake.n);
}
main();
`),
    options: ["2 2", "1 1", "1 2", "2 1"],
    explanation: "The app uses the store it was given; two requests, two calls.",
  },
  {
    kind: "choice",
    prompt: "What does a /health route usually answer when the app is fine?",
    options: ["A full HTML page", "200 with a tiny body like { ok: true }", "204 for errors", "The server's environment variables"],
    answer: 1,
    explanation: "Small and fast: hosts call it often.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const reviews = express.Router({ mergeParams: true });
reviews.get("/", (req, res) => res.json({ tutor: req.params.tutorId }));
const app = express();
app.use("/tutors/:tutorId/reviews", reviews);
request(app).get("/tutors/rina/reviews").then((r) => console.log(r.body));
`),
    options: ["{ tutor: 'rina' }", "{}", "{ tutor: undefined }", "404"],
    explanation: "mergeParams gives the router the mount path's parameters.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/a", (req, res, next) => {
  if (req.query.skip) return next();
  res.json("first");
});
app.get("/a", (req, res) => res.json("second"));
async function main() {
  console.log((await request(app).get("/a")).body, (await request(app).get("/a?skip=1")).body);
}
main();
`),
    options: ["first second", "first first", "second second", "first 404"],
    explanation: "A route handler can call next() to pass the request to the next matching route.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", (req, res, next) => next("route"));
app.use((err, req, res, next) => res.json("error handler"));
request(app).get("/x").then((r) => console.log(r.status));
`),
    options: ["404", "200", "500", ERROR],
    explanation: "next(\"route\") is special: it skips to the next route, not the error handler. There's none, so Express answers 404.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
const order = [];
app.use((req, res, next) => { order.push(1); next(); });
app.use((err, req, res, next) => { order.push("E"); res.status(500).end(); });
app.get("/x", (req, res, next) => { order.push(2); next(new Error("x")); });
app.use((err, req, res, next) => { order.push("F"); res.status(500).end(); });
request(app).get("/x").then(() => console.log(order.join(" ")));
`),
    options: ["1 2 F", "1 E 2 F", "1 2 E", "1 2 E F"],
    explanation: "Error handlers are skipped while there's no error; after next(err), Express goes to the next error handler after the route: F.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/r{/:year{/:month}}", (req, res) => res.json(Object.values(req.params).filter(Boolean)));
async function main() {
  for (const url of ["/r", "/r/2026", "/r/2026/12"]) console.log((await request(app).get(url)).body);
}
main();
`),
    options: ["[]\n[ '2026' ]\n[ '2026', '12' ]", "404\n[ '2026' ]\n[ '2026', '12' ]", "[]\n[]\n[ '2026', '12' ]", "[]\n[ '2026' ]\n404"],
    explanation: "Optional parts can nest: each one may be left out.",
  },
  {
    kind: "mistake",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/data", async () => {
  throw new Error("db down");
});
app.use((err, req, res, next) => res.json({ error: "Something went wrong" }));
request(app).get("/data").then((r) => console.log(r.status, r.body));
`),
    wrongLine: 7,
    fixed: "app.use((err, req, res, next) => res.status(500).json({ error: \"Something went wrong\" }));",
    explanation: "Without a status, the error goes out as 200 OK, so clients and monitoring think it worked. Set 500.",
  },
  {
    kind: "choice",
    prompt: "A validate middleware does `req.query = result.data` in Express 5. What happens?",
    options: [
      "It works as in Express 4",
      "The assignment has no effect (req.query is a getter), so handlers still see the raw strings",
      "Express throws at start-up",
      "It deletes the query",
    ],
    answer: 1,
    explanation: "In Express 5, req.query is computed by a getter. Keep validated values in res.locals.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const { z } = require("zod");
const app = express();
const Q = z.object({ tags: z.array(z.string()).default([]) });
app.get("/search", (req, res) => {
  const raw = req.query.tags;
  const r = Q.safeParse({ tags: raw === undefined ? undefined : [].concat(raw) });
  res.json(r.success ? r.data.tags : "bad");
});
async function main() {
  for (const q of ["", "?tags=a", "?tags=a&tags=b"]) console.log((await request(app).get("/search" + q)).body);
}
main();
`),
    options: ["[]\n[ 'a' ]\n[ 'a', 'b' ]", "[]\na\n[ 'a', 'b' ]", "bad\n[ 'a' ]\n[ 'a', 'b' ]", "[]\n[ 'a' ]\n[ 'b' ]"],
    explanation: "A repeated key arrives as an array, a single one as a string; [].concat makes both arrays.",
  },
  {
    kind: "write",
    prompt: "Write `requireAny(...roles)` returning a middleware: 401 `{ error: \"Sign in first\" }` with no `req.user`, 403 `{ error: \"Forbidden\" }` when `req.user.role` isn't one of `roles`, else next(). The starter sets `req.user` from an `X-Role` header.",
    starter: js(`
const express = require("express");
const request = require("supertest");

function requireAny(...roles) {
  // your code
}

const app = express();
app.use((req, res, next) => {
  const role = req.get("X-Role");
  req.user = role ? { role } : undefined;
  next();
});
app.get("/reports", requireAny("tutor", "admin"), (req, res) => res.json("reports"));
`) + "\n",
    solution: js(`
const express = require("express");
const request = require("supertest");

function requireAny(...roles) {
  return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: "Sign in first" });
    if (!roles.includes(req.user.role)) return res.status(403).json({ error: "Forbidden" });
    next();
  };
}

const app = express();
app.use((req, res, next) => {
  const role = req.get("X-Role");
  req.user = role ? { role } : undefined;
  next();
});
app.get("/reports", requireAny("tutor", "admin"), (req, res) => res.json("reports"));
`),
    tests: [
      { call: 'request(app).get("/reports").then((r) => console.log(r.status, r.body));' },
      { call: 'request(app).get("/reports").set("X-Role", "student").then((r) => console.log(r.status, r.body));' },
      { call: 'request(app).get("/reports").set("X-Role", "admin").then((r) => console.log(r.status, r.body));' },
      { call: 'request(app).get("/reports").set("X-Role", "tutor").then((r) => console.log(r.status, r.body));', hidden: true },
    ],
    explanation: "Rest parameters collect the allowed roles; 401 for nobody, 403 for the wrong person.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json());
app.post("/x", (req, res) => res.json(typeof req.body));
app.use((err, req, res, next) => res.status(err.status).json(err.type));
async function main() {
  const a = await request(app).post("/x").set("Content-Type", "application/json").send('"just a string"');
  const b = await request(app).post("/x").set("Content-Type", "application/json").send("[1, 2]");
  console.log(a.status, a.body, "|", b.status, b.body);
}
main();
`),
    options: [
      "400 entity.parse.failed | 200 object",
      "200 string | 200 object",
      "400 entity.parse.failed | 400 entity.parse.failed",
      "200 string | 200 array",
    ],
    explanation: "express.json() is strict by default: only objects and arrays are accepted at the top level. An array's typeof is \"object\".",
  },
  {
    kind: "choice",
    prompt: "Your error handler logs every error with console.log(err). In production, what's better?",
    options: [
      "Nothing: console.log is enough",
      "A structured logger (like pino) that records the error with the request's id, method and path, and only for unexpected errors at error level",
      "Sending errors to the client",
      "Not logging at all",
    ],
    answer: 1,
    explanation: "Structured logs with context are searchable; 404s and validation errors don't need error-level logs.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const { z } = require("zod");
const Slot = z.object({
  start: z.coerce.number().int(),
  end: z.coerce.number().int(),
}).refine((s) => s.end > s.start, { message: "end must be after start", path: ["end"] });
const app = express();
app.get("/slots", (req, res) => {
  const r = Slot.safeParse(req.query);
  res.status(r.success ? 200 : 400).json(r.success ? r.data : z.flattenError(r.error).fieldErrors);
});
async function main() {
  console.log((await request(app).get("/slots?start=9&end=11")).body);
  console.log((await request(app).get("/slots?start=11&end=9")).body);
}
main();
`),
    options: [
      "{ start: 9, end: 11 }\n{ end: [ 'end must be after start' ] }",
      "{ start: '9', end: '11' }\n{ end: [ 'end must be after start' ] }",
      "{ start: 9, end: 11 }\n{ start: [ 'end must be after start' ] }",
      "{ start: 9, end: 11 }\n{ start: 11, end: 9 }",
    ],
    explanation: "refine checks across fields; path puts the message on end.",
  },
  {
    kind: "multi",
    prompt: "Which of these are true in Express 5 but not Express 4?",
    options: [
      "Rejected promises from async handlers reach the error handler",
      "Wildcards need a name, like *path",
      "Optional parameters use braces, like {/:id}",
      "Middleware is called with (req, res, next)",
    ],
    answer: [0, 1, 2],
    explanation: "(req, res, next) hasn't changed; the other three are Express 5 changes.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use("/api", (req, res, next) => {
  res.locals.seen = req.path;
  next();
});
app.get("/api/tutors/:id", (req, res) => res.json({ inMiddleware: res.locals.seen, inRoute: req.path }));
request(app).get("/api/tutors/rina?x=1").then((r) => console.log(r.body));
`),
    options: [
      "{ inMiddleware: '/tutors/rina', inRoute: '/api/tutors/rina' }",
      "{ inMiddleware: '/api/tutors/rina', inRoute: '/api/tutors/rina' }",
      "{ inMiddleware: '/tutors/rina?x=1', inRoute: '/api/tutors/rina' }",
      "{ inMiddleware: '/tutors/rina', inRoute: '/tutors/rina' }",
    ],
    explanation: "Middleware mounted at /api sees the path without the prefix; the route on the app sees the full path. Neither includes the query.",
  },
  {
    kind: "choice",
    prompt: "A route handler calls an external payment API that sometimes takes 30 seconds. What should the API do?",
    options: [
      "Wait as long as it takes",
      "Set a timeout on the outgoing call and answer 504/503 (or move the work to a background job) when it's exceeded",
      "Return 200 straight away and hope",
      "Retry forever",
    ],
    answer: 1,
    explanation: "Never let a slow dependency hold your requests open indefinitely. Chapter 7 covers background jobs.",
  },
  {
    kind: "write",
    prompt: "Write `notFound` and `handleErrors` for the starter app. `notFound` answers 404 `{ error: { code: \"NOT_FOUND\", message: \"No route for \" + req.method + \" \" + req.path } }`. `handleErrors` answers an `HttpError` with its status and `{ error: { code: err.code, message: err.message } }`, anything else with 500 `{ error: { code: \"INTERNAL\", message: \"Something went wrong\" } }`.",
    starter: js(`
const express = require("express");
const request = require("supertest");
class HttpError extends Error {
  constructor(status, code, message) { super(message); this.status = status; this.code = code; }
}

function notFound(req, res) {
  // your code (replace this line)
  res.status(501).json("not written yet");
}
function handleErrors(err, req, res, next) {
  // your code (replace this line)
  res.status(501).json("not written yet");
}

const app = express();
app.get("/tutors/:id", (req, res) => {
  if (req.params.id === "boom") throw new TypeError("x is undefined");
  throw new HttpError(404, "TUTOR_NOT_FOUND", "No such tutor");
});
app.use(notFound);
app.use(handleErrors);
`) + "\n",
    solution: js(`
const express = require("express");
const request = require("supertest");
class HttpError extends Error {
  constructor(status, code, message) { super(message); this.status = status; this.code = code; }
}

function notFound(req, res) {
  res.status(404).json({ error: { code: "NOT_FOUND", message: "No route for " + req.method + " " + req.path } });
}
function handleErrors(err, req, res, next) {
  if (err instanceof HttpError) return res.status(err.status).json({ error: { code: err.code, message: err.message } });
  res.status(500).json({ error: { code: "INTERNAL", message: "Something went wrong" } });
}

const app = express();
app.get("/tutors/:id", (req, res) => {
  if (req.params.id === "boom") throw new TypeError("x is undefined");
  throw new HttpError(404, "TUTOR_NOT_FOUND", "No such tutor");
});
app.use(notFound);
app.use(handleErrors);
`),
    tests: [
      { call: 'request(app).get("/tutors/zed").then((r) => console.log(r.status, JSON.stringify(r.body)));' },
      { call: 'request(app).get("/tutors/boom").then((r) => console.log(r.status, JSON.stringify(r.body)));' },
      { call: 'request(app).delete("/nope").then((r) => console.log(r.status, JSON.stringify(r.body)));', hidden: true },
    ],
    explanation: "Every failure, expected or not, comes out in the same JSON shape.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
let calls = 0;
const once = (req, res, next) => { calls++; next(); };
const api = express.Router();
api.use(once);
api.get("/a", (req, res) => res.end());
app.use("/api", api);
app.use("/api", api);
async function main() {
  await request(app).get("/api/a");
  await request(app).get("/api/b");
  console.log(calls);
}
main();
`),
    options: ["3", "2", "4", "1"],
    explanation: "Mounted twice: /api/a is answered by the first mount (1 call); /api/b matches no route, so it runs through both mounts' middleware (2 more).",
  },
  {
    kind: "choice",
    prompt: "Why might you validate a route parameter like :id with a regex or z.uuid()?",
    options: [
      "It's required by Express",
      "So a malformed id gets a clear 400 (or 404) before it reaches the database, instead of a database error turning into a 500",
      "To make URLs shorter",
      "Ids can't be strings",
    ],
    answer: 1,
    explanation: "Postgres rejects a malformed uuid with an error: catch it at the edge.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", (req, res) => {
  res.status(201);
  res.set("X-A", "1");
  res.json({ sent: res.headersSent });
});
request(app).get("/x").then((r) => console.log(r.status, r.headers["x-a"], r.body));
`),
    options: ["201 1 { sent: false }", "201 1 { sent: true }", "200 1 { sent: false }", "201 undefined { sent: false }"],
    explanation: "status and set only prepare the response; headersSent is still false while json builds its body.",
  },
  {
    kind: "choice",
    prompt: "A test file imports createApp and passes a fake repository. Which bug can it NOT find?",
    options: [
      "A wrong status code",
      "A missing validation rule",
      "A wrong SQL query in the real repository",
      "The 404 for an unknown tutor",
    ],
    answer: 2,
    explanation: "The fake replaces the real repository, so its queries aren't run. Chapter 8 adds tests against a real database for that.",
  },
  {
    kind: "mistake",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json());
app.post("/tutors", (req, res) => res.status(201).json({ name: req.body.name }));
app.use(express.json({ limit: "1kb" }));
request(app).post("/tutors").send({ name: "x".repeat(5000) }).then((r) => console.log(r.status));
`),
    wrongLine: 4,
    fixed: "app.use(express.json({ limit: \"1kb\" }));",
    explanation: "The first express.json() (default limit 100kb) parses the body before the route; the limited one after the route never runs. Configure the limit on the parser that runs first.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const { z } = require("zod");
const app = express();
app.use(express.json());
const Patch = z.object({ name: z.string().min(2).optional(), level: z.number().int().min(1).max(3).optional() })
  .refine((p) => Object.keys(p).length > 0, { message: "Nothing to change" });
app.patch("/tutors/rina", (req, res) => {
  const r = Patch.safeParse(req.body);
  res.status(r.success ? 200 : 400).json(r.success ? r.data : z.flattenError(r.error).formErrors);
});
async function main() {
  for (const body of [{ level: 2 }, {}, { nickname: "R" }]) {
    const r = await request(app).patch("/tutors/rina").send(body);
    console.log(r.status, JSON.stringify(r.body));
  }
}
main();
`),
    options: [
      "200 {\"level\":2}\n400 [\"Nothing to change\"]\n400 [\"Nothing to change\"]",
      "200 {\"level\":2}\n400 [\"Nothing to change\"]\n200 {}",
      "200 {\"level\":2}\n200 {}\n200 {}",
      "200 {\"level\":2}\n400 []\n400 [\"Nothing to change\"]",
    ],
    explanation: "A refine without a path is a form-level error. The unknown nickname is stripped first, so that body is empty too.",
  },
  {
    kind: "choice",
    prompt: "server.js gets SIGTERM while three requests are in progress. Which is right?",
    options: [
      "process.exit(0) at once",
      "server.close(() => process.exit(0)): stop taking new connections, finish the three, then exit",
      "Ignore SIGTERM",
      "Restart Express inside the same process",
    ],
    answer: 1,
    explanation: "A graceful shutdown finishes in-flight work; the host sends traffic to the new instance meanwhile.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/users/:id", (req, res) => res.json(req.params.id));
async function main() {
  for (const url of ["/users/ana", "/users/ana%20lee", "/users/ana/extra", "/users/"]) {
    const r = await request(app).get(url);
    console.log(r.status, r.status === 200 ? r.body : "-");
  }
}
main();
`),
    options: [
      "200 ana\n200 ana lee\n404 -\n404 -",
      "200 ana\n200 ana%20lee\n404 -\n404 -",
      "200 ana\n200 ana lee\n200 ana\n404 -",
      "200 ana\n200 ana lee\n404 -\n200 ",
    ],
    explanation: "The parameter is decoded; a parameter matches exactly one non-empty segment.",
  },
  {
    kind: "choice",
    prompt: "Where should the code that turns a Zod error into a 400 response live?",
    options: [
      "Copied into every route",
      "In one validate middleware (or in the error handler, if you throw a ValidationError), so every route answers the same way",
      "In the repository",
      "In server.js",
    ],
    answer: 1,
    explanation: "One place means one response shape, and one place to change it.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json({ limit: "1kb" }));
app.post("/notes", (req, res) => res.status(201).json({ length: req.body.text.length }));
app.use((err, req, res, next) => res.status(err.status ?? 500).json({ type: err.type ?? "other" }));
async function main() {
  for (const n of [10, 2000]) {
    const r = await request(app).post("/notes").send({ text: "x".repeat(n) });
    console.log(r.status, JSON.stringify(r.body));
  }
}
main();
`),
    options: [
      "201 {\"length\":10}\n413 {\"type\":\"entity.too.large\"}",
      "201 {\"length\":10}\n201 {\"length\":2000}",
      "201 {\"length\":10}\n400 {\"type\":\"entity.parse.failed\"}",
      "201 {\"length\":10}\n500 {\"type\":\"other\"}",
    ],
    explanation: "A body over the limit never reaches the route: express.json() raises a 413 marked entity.too.large.",
  },
];

export const BACKEND_CH3: JsChapter = {
  course: COURSE_B,
  chapterTitle: "Chapter 3: Express",
  lessons: [P1, P2, P3, P4, P5],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
