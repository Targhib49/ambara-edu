/**
 * Backend Development with Node.js, Express and Prisma — Chapter 2: HTTP and
 * REST API Design (Dec 2026). Built by scripts/setup-fullstack-chapter.ts b2.
 *
 * Programs that serve requests use `require("express")` and try the app with
 * `request(app)` from `require("supertest")` (change G: a small Express 5 and
 * supertest in the browser, real ones in Node; the build checks both print
 * the same). Conventions as Chapter 1, plus:
 *   - print a response's status, body and chosen headers only (not every
 *     header: real Express adds ETag and Date);
 *   - never print the body of Express's default 500 page (it holds a stack trace);
 *   - no app.listen in programs: request(app) needs no port.
 */
import { ERROR, GUIDED_TAIL, COURSE_B, js, md, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const REQUEST_NOTE =
  "In these boxes, `request(app).get(\"/tutors\")` sends a pretend request straight to your app and gives back the response, as the supertest package does on your laptop (you'll use it for tests in Chapter 8). No port, no server to start.";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. HTTP Messages",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Everything a backend does arrives and leaves as an HTTP message. Frameworks hide the details, until something goes wrong: a body that isn't parsed, a missing header, a status code the front end doesn't expect. Reading raw HTTP is the skill that makes those bugs quick to find.",
      "",
      "**You will learn:**",
      "- the parts of a request and a response",
      "- the headers that matter most: `Content-Type`, `Accept`, `Authorization`, `Location`",
      "- query strings and URL encoding",
      "- `Request` and `Response` objects in JavaScript"
    ),
    md(
      "## A request",
      "",
      "A request is plain text: a **request line** (method, path with query string, version), **headers** (`Name: value`, one per line), a blank line, then an optional **body**.",
      "",
      "```http",
      "POST /api/bookings?notify=email HTTP/1.1",
      "Host: tutorbook.example.com",
      "Content-Type: application/json",
      "Accept: application/json",
      "Authorization: Bearer eyJhbGciOi...",
      "Content-Length: 61",
      "",
      "{\"tutorId\":\"rina\",\"time\":\"Mon 10:00\",\"email\":\"ana@example.test\"}",
      "```",
      "",
      "- **Method:** what to do: `GET` (read), `POST` (create), `PUT`/`PATCH` (update), `DELETE`.",
      "- **Path and query:** which resource (`/api/bookings`) and options (`?notify=email`).",
      "- **Headers:** facts about the request. `Content-Type` says what the body is; `Accept` what the client wants back; `Authorization` who's asking.",
      "- **Body:** the data, for methods that send some (`POST`, `PUT`, `PATCH`).",
      "",
      "(HTTP/2 and HTTP/3 send the same information in binary frames, but every tool shows it to you in this form.)"
    ),
    md(
      "## A response",
      "",
      "```http",
      "HTTP/1.1 201 Created",
      "Content-Type: application/json; charset=utf-8",
      "Location: /api/bookings/b_42",
      "Content-Length: 72",
      "",
      "{\"id\":\"b_42\",\"tutorId\":\"rina\",\"time\":\"Mon 10:00\",\"email\":\"ana@example.test\"}",
      "```",
      "",
      "A **status line** (version, code, reason), headers, a blank line and the body. The status code is the first thing a client checks (lesson 3). `Location` points at the resource that was just created."
    ),
    md(
      "## Query strings and encoding",
      "",
      "Characters with special meaning in a URL (spaces, `&`, `=`, `?`, `#`, non-ASCII letters) must be **percent-encoded**: a space is `%20` (or `+` in a query string), `&` is `%26`. `URLSearchParams` does it for you; never glue query strings together by hand."
    ),
    { kind: "example", code: js(`
const params = new URLSearchParams({ q: "maths & physics", level: "2" });
console.log(params.toString());

const url = new URL("/api/tutors?" + params, "https://tutorbook.example.com");
console.log(url.href);
console.log(url.searchParams.get("q"), url.searchParams.get("missing"));
`) },
    md(
      "## Requests and responses in JavaScript",
      "",
      "Node and browsers share the `Request`, `Response` and `Headers` classes that `fetch` uses (Next.js route handlers are built on them too). Header names are case-insensitive, and a body can be read once, as text or JSON:"
    ),
    { kind: "example", code: js(`
async function main() {
  const req = new Request("https://api.example.com/bookings", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ tutorId: "rina", time: "Mon 10:00" }),
  });
  console.log(req.method, new URL(req.url).pathname, req.headers.get("Content-Type"));
  const data = await req.json();
  console.log(data.tutorId, req.bodyUsed);

  const res = Response.json({ id: "b_1" }, { status: 201, headers: { Location: "/bookings/b_1" } });
  console.log(res.status, res.ok, res.headers.get("location"));
  console.log(await res.text());
}
main();
`) },
    md(
      "## On your laptop",
      "",
      "`curl` shows the whole exchange; `-i` prints the response's headers, `-v` everything:",
      "",
      "```bash",
      "curl -i https://api.github.com/repos/nodejs/node",
      "curl -i -X POST http://localhost:3001/api/bookings \\",
      "  -H \"Content-Type: application/json\" \\",
      "  -d '{\"tutorId\":\"rina\",\"time\":\"Mon 10:00\"}'",
      "```",
      "",
      "Your browser's DevTools → Network tab shows the same for every request a page makes. Click one and look at Headers, Payload and Response."
    ),
    {
      kind: "mistake",
      title: "Building a query string by hand",
      code: js(`
const search = "C++ & Java";
const url = "/api/tutors?q=" + search + "&level=2";
const parsed = new URL(url, "https://x.test");
console.log(parsed.searchParams.get("q"));
`),
      explain: "The + becomes a space and the & ends the value early, so the server sees q = \"C  \". Let URLSearchParams encode it.",
      fix: js(`
const search = "C++ & Java";
const url = "/api/tutors?" + new URLSearchParams({ q: search, level: "2" });
const parsed = new URL(url, "https://x.test");
console.log(parsed.searchParams.get("q"));
`),
    },
    md("## Try it yourself"),
    {
      kind: "try",
      title: "Read a request",
      task: "Make a `Request` for `GET https://api.example.com/tutors?subject=python&level=3` and print its method, its path, and the level as a number: `GET /tutors 3`.",
      starterCode: js(`
const req = new Request("https://api.example.com/tutors?subject=python&level=3");
`) + "\n",
      solution: js(`
const req = new Request("https://api.example.com/tutors?subject=python&level=3");
const url = new URL(req.url);
console.log(req.method, url.pathname, Number(url.searchParams.get("level")));
`),
    },
    md(
      "## Summary",
      "",
      "- A request: method, path and query, headers, blank line, optional body. A response: status, headers, blank line, body.",
      "- `Content-Type` describes the body sent; `Accept` the body wanted; `Authorization` who's asking; `Location` where a new resource lives.",
      "- Encode query strings with `URLSearchParams`.",
      "- `Request`, `Response` and `Headers` work the same in Node and browsers; a body is read once."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "choice",
      prompt: "In the request line `GET /api/tutors?level=2 HTTP/1.1`, what is `level=2`?",
      options: ["A header", "The query string", "The body", "The method"],
      answer: 1,
      explanation: "Everything after ? in the path is the query string.",
      hints: ["Where does the ? start?", "Headers come on their own lines."],
    },
    {
      kind: "choice",
      prompt: "Which header tells the server that the body is JSON?",
      options: ["Accept: application/json", "Content-Type: application/json", "Authorization: application/json", "Location: application/json"],
      answer: 1,
      explanation: "Content-Type describes the body being sent. Accept is what the client wants back.",
      hints: ["Which one describes the content?", "Accept is about the response."],
    },
    {
      kind: "output",
      code: js(`
const p = new URLSearchParams({ q: "a&b", page: "2" });
console.log(p.toString());
`),
      options: ["q=a%26b&page=2", "q=a&b&page=2", "q=a+b&page=2", "?q=a%26b&page=2"],
      explanation: "The & inside the value is encoded as %26, so it can't be mistaken for a separator.",
      hints: ["& separates pairs.", "So an & inside a value must be encoded."],
    },
    {
      kind: "output",
      code: js(`
const res = Response.json({ ok: true }, { status: 201 });
console.log(res.status, res.ok, res.headers.get("content-type"));
`),
      options: ["201 true application/json", "201 false application/json", "200 true application/json", "201 true text/plain"],
      explanation: "Response.json sets the JSON content type; ok is true for any 2xx status.",
      hints: ["ok means 200–299.", "Response.json sets Content-Type."],
    },
  ],
  check: [
    {
      kind: "multi",
      prompt: "Which are parts of an HTTP response?",
      options: ["A status code", "Headers", "A body", "A request method"],
      answer: [0, 1, 2],
      explanation: "The method belongs to the request.",
    },
    {
      kind: "choice",
      prompt: "A response to a POST that created a booking includes `Location: /api/bookings/b_42`. What does it tell the client?",
      options: ["Where the server is", "The URL of the new booking", "Where to send the next POST", "The booking's time zone"],
      answer: 1,
      explanation: "Location points at the newly created resource.",
    },
    {
      kind: "output",
      code: js(`
const url = new URL("https://x.test/api/tutors?subject=web%20design&level=2&level=3");
console.log(url.searchParams.get("subject"), url.searchParams.getAll("level"));
`),
      options: ["web design [ '2', '3' ]", "web%20design [ '2', '3' ]", "web design 2", "web design [ 2, 3 ]"],
      explanation: "searchParams decodes %20; getAll returns every value, as strings.",
    },
    {
      kind: "output",
      code: js(`
const h = new Headers({ "Content-Type": "application/json" });
console.log(h.get("content-type"), h.has("CONTENT-TYPE"), h.get("accept"));
`),
      options: ["application/json true null", "application/json false null", "null true null", "application/json true undefined"],
      explanation: "Header names are case-insensitive; a missing header gives null.",
    },
    {
      kind: "output",
      code: js(`
async function main() {
  const req = new Request("https://x.test/a", { method: "POST", body: '{"n":1}' });
  const first = await req.json();
  console.log(first.n);
  try {
    await req.json();
  } catch (err) {
    console.log(err.name);
  }
}
main();
`),
      options: ["1\nTypeError", "1\n1", "1\nSyntaxError", "TypeError"],
      explanation: "A body is a stream that can be read once; reading it again throws a TypeError.",
    },
    {
      kind: "choice",
      prompt: "Which command shows a response's status line and headers as well as its body?",
      options: ["curl https://api.example.com", "curl -i https://api.example.com", "curl -X https://api.example.com", "curl -d https://api.example.com"],
      answer: 1,
      explanation: "-i includes the response headers. -v shows the request too.",
    },
    {
      kind: "write",
      prompt: "Write `parseRequestLine(line)` that takes a request line like `GET /api/tutors?level=2 HTTP/1.1` and returns `{ method, path, query }`, where query is an object of the query parameters (empty when there are none).",
      starter: js(`
function parseRequestLine(line) {
  // your code
}
`) + "\n",
      solution: js(`
function parseRequestLine(line) {
  const [method, target] = line.split(" ");
  const url = new URL(target, "http://x");
  return { method, path: url.pathname, query: Object.fromEntries(url.searchParams) };
}
`),
      tests: [
        { call: 'console.log(parseRequestLine("GET /api/tutors?level=2&q=maths HTTP/1.1"));' },
        { call: 'console.log(parseRequestLine("DELETE /api/bookings/b_9 HTTP/1.1"));' },
        { call: 'console.log(parseRequestLine("GET /search?q=c%2B%2B HTTP/2"));', hidden: true },
      ],
      explanation: "Split off the method, then let URL parse the path and decode the query.",
    },
    {
      kind: "choice",
      prompt: "Why do JSON APIs answer with `Content-Type: application/json; charset=utf-8`?",
      options: [
        "So the client knows how to read the body: as JSON, in UTF-8",
        "Browsers refuse other types",
        "It makes the response smaller",
        "It's required for status 200",
      ],
      answer: 0,
      explanation: "It describes the body, so the client parses it correctly.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const CRUD_TOP = js(`
const express = require("express");
const request = require("supertest");

const tutors = [
  { id: "rina", name: "Rina", level: 2 },
  { id: "budi", name: "Budi", level: 3 },
];
const app = express();
app.use(express.json());
`);
const CRUD_SHOW = js(`
const show = (r) => console.log(r.status, JSON.stringify(r.body));
`);

const L2: LessonSource = {
  title: "2. Resources and Methods",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "REST is a set of conventions for HTTP APIs: URLs name **resources** (things), methods say **what to do** with them. Follow the conventions and anyone, including your future self and the front end, can guess how your API works without reading its code.",
      "",
      "**You will learn:**",
      "- naming resources: collections, items and nested resources",
      "- what `GET`, `POST`, `PUT`, `PATCH` and `DELETE` mean",
      "- safe and idempotent methods, and why retries depend on them",
      "- a first Express app that follows the conventions"
    ),
    md(
      "## Resources and URLs",
      "",
      "A URL names a thing, with **nouns**, usually plural: a **collection** (`/tutors`) and an **item** in it (`/tutors/rina`). Things that belong to another thing nest under it, one level deep: `/tutors/rina/slots`. The action goes in the method, not the URL.",
      "",
      "| Good | Avoid |",
      "| --- | --- |",
      "| `GET /tutors` | `GET /getTutors` |",
      "| `POST /bookings` | `POST /createBooking` |",
      "| `DELETE /bookings/b_42` | `POST /bookings/b_42/delete` |",
      "| `GET /tutors/rina/slots` | `GET /slots?tutor=rina&type=tutorSlots` (fine as a filter, but the nested form is clearer when it's always one tutor's) |",
      "",
      "Use the same id in URLs that the data uses, lowercase words joined by hyphens (`/booking-requests`), and keep verbs for the rare real actions that aren't create/read/update/delete: `POST /bookings/b_42/cancel` is acceptable when cancelling does more than delete."
    ),
    md(
      "## The methods",
      "",
      "| Method | On a collection | On an item | Safe | Idempotent |",
      "| --- | --- | --- | --- | --- |",
      "| `GET` | list | read one | ✓ | ✓ |",
      "| `POST` | create a new item | (an action) | | |",
      "| `PUT` | | replace it entirely (or create it at that URL) | | ✓ |",
      "| `PATCH` | | change some fields | | (usually not) |",
      "| `DELETE` | | remove it | | ✓ |",
      "",
      "- **Safe** means it changes nothing: a `GET` may be repeated, cached or prefetched freely. Never change data in a `GET` handler.",
      "- **Idempotent** means doing it twice has the same effect as once. `DELETE /bookings/b_42` twice: the booking is gone either way (the second may answer 404, but the state is the same). `PUT` with the same body twice: same result. `POST /bookings` twice: **two** bookings.",
      "",
      "Idempotency matters because networks fail: when a request times out, a client (or a proxy) can safely retry an idempotent one. A `POST` needs care (lesson 5 shows idempotency keys)."
    ),
    md("## A first REST API", "", REQUEST_NOTE),
    { kind: "example", code: js(`
const express = require("express");
const request = require("supertest");

const tutors = [
  { id: "rina", name: "Rina", level: 2 },
  { id: "budi", name: "Budi", level: 3 },
];
const app = express();
app.use(express.json()); // parse JSON bodies into req.body

app.get("/tutors", (req, res) => res.json(tutors));
app.get("/tutors/:id", (req, res) => {
  const tutor = tutors.find((t) => t.id === req.params.id);
  if (!tutor) return res.status(404).json({ error: "No such tutor" });
  res.json(tutor);
});
app.post("/tutors", (req, res) => {
  const tutor = { id: req.body.name.toLowerCase(), ...req.body };
  tutors.push(tutor);
  res.status(201).location("/tutors/" + tutor.id).json(tutor);
});

async function main() {
  let r = await request(app).get("/tutors/rina");
  console.log(r.status, r.body);
  r = await request(app).post("/tutors").send({ name: "Sari", level: 1 });
  console.log(r.status, r.headers.location, r.body);
  r = await request(app).get("/tutors");
  console.log(r.body.map((t) => t.id));
  r = await request(app).get("/tutors/nobody");
  console.log(r.status, r.body);
}
main();
`) },
    md(
      "`:id` in a route is a **route parameter**: Express puts the matching part of the URL in `req.params.id`. `express.json()` reads a JSON body into `req.body`. `res.status(…)` sets the code, `res.json(…)` sends JSON. You'll learn Express properly in Chapter 3; here it's just enough to try REST ideas."
    ),
    {
      kind: "mistake",
      title: "Changing data in a GET",
      code: js(`
const express = require("express");
const request = require("supertest");
const bookings = [{ id: "b1" }, { id: "b2" }];
const app = express();
app.get("/bookings/:id/delete", (req, res) => {
  const i = bookings.findIndex((b) => b.id === req.params.id);
  if (i !== -1) bookings.splice(i, 1);
  res.json(bookings);
});
request(app).get("/bookings/b1/delete").then((r) => console.log(r.body));
`),
      explain: "A GET must be safe: browsers prefetch links, crawlers follow them, caches replay them. Any of those would delete bookings. Use DELETE on the item.",
      fix: js(`
const express = require("express");
const request = require("supertest");
const bookings = [{ id: "b1" }, { id: "b2" }];
const app = express();
app.delete("/bookings/:id", (req, res) => {
  const i = bookings.findIndex((b) => b.id === req.params.id);
  if (i !== -1) bookings.splice(i, 1);
  res.status(204).end();
});
request(app).delete("/bookings/b1").then((r) => console.log(r.status, bookings));
`),
    },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Update and delete a tutor",
      intro: "You'll finish a tutors API with PATCH, PUT and DELETE. " + GUIDED_TAIL,
      starterCode: [CRUD_TOP, js(`
app.get("/tutors/:id", (req, res) => {
  const tutor = tutors.find((t) => t.id === req.params.id);
  if (!tutor) return res.status(404).json({ error: "No such tutor" });
  res.json(tutor);
});

// Step 1: PATCH /tutors/:id
`), CRUD_SHOW, js(`
async function main() {
  // the requests for each step go here
}
main();
`)].join("\n\n") + "\n",
      steps: [
        {
          title: "PATCH changes some fields",
          instructions: "Add `PATCH /tutors/:id`: find the tutor (404 with `{ error: \"No such tutor\" }` if missing), copy every field from `req.body` onto it with `Object.assign`, and answer with the tutor. In `main`, send `PATCH /tutors/rina` with `{ level: 3 }` and `show` the response: **200 {\"id\":\"rina\",\"name\":\"Rina\",\"level\":3}**.",
          codeChecks: [{ pattern: "app\\.patch\\(", message: "Add app.patch(\"/tutors/:id\", …)." }],
          hints: ["Object.assign(tutor, req.body); res.json(tutor);", "show(await request(app).patch(\"/tutors/rina\").send({ level: 3 }));"],
          solution: [CRUD_TOP, js(`
app.get("/tutors/:id", (req, res) => {
  const tutor = tutors.find((t) => t.id === req.params.id);
  if (!tutor) return res.status(404).json({ error: "No such tutor" });
  res.json(tutor);
});

app.patch("/tutors/:id", (req, res) => {
  const tutor = tutors.find((t) => t.id === req.params.id);
  if (!tutor) return res.status(404).json({ error: "No such tutor" });
  Object.assign(tutor, req.body);
  res.json(tutor);
});
`), CRUD_SHOW, js(`
async function main() {
  show(await request(app).patch("/tutors/rina").send({ level: 3 }));
}
main();
`)].join("\n\n"),
        },
        {
          title: "PUT replaces it",
          instructions: "Add `PUT /tutors/:id`: replace the whole tutor with `{ id: req.params.id, ...req.body }` (fields not sent are gone), creating it if it doesn't exist. Answer 200 with the tutor. Then, in `main`, send `PUT /tutors/budi` with `{ name: \"Budi S.\" }` and show it: **200 {\"id\":\"budi\",\"name\":\"Budi S.\"}**.",
          codeChecks: [{ pattern: "app\\.put\\(", message: "Add app.put(\"/tutors/:id\", …)." }],
          hints: ["const i = tutors.findIndex((t) => t.id === req.params.id);", "if (i === -1) tutors.push(tutor); else tutors[i] = tutor;"],
          solution: [CRUD_TOP, js(`
app.get("/tutors/:id", (req, res) => {
  const tutor = tutors.find((t) => t.id === req.params.id);
  if (!tutor) return res.status(404).json({ error: "No such tutor" });
  res.json(tutor);
});

app.patch("/tutors/:id", (req, res) => {
  const tutor = tutors.find((t) => t.id === req.params.id);
  if (!tutor) return res.status(404).json({ error: "No such tutor" });
  Object.assign(tutor, req.body);
  res.json(tutor);
});

app.put("/tutors/:id", (req, res) => {
  const tutor = { id: req.params.id, ...req.body };
  const i = tutors.findIndex((t) => t.id === req.params.id);
  if (i === -1) tutors.push(tutor);
  else tutors[i] = tutor;
  res.json(tutor);
});
`), CRUD_SHOW, js(`
async function main() {
  show(await request(app).patch("/tutors/rina").send({ level: 3 }));
  show(await request(app).put("/tutors/budi").send({ name: "Budi S." }));
}
main();
`)].join("\n\n"),
        },
        {
          title: "DELETE, twice",
          instructions: "Add `DELETE /tutors/:id`: remove the tutor and answer **204** with no body, or 404 when it isn't there. In `main`, delete `rina` twice and show both: **204 {}** then **404 {\"error\":\"No such tutor\"}**. The state after both is the same: that's idempotent.",
          codeChecks: [{ pattern: "app\\.delete\\(", message: "Add app.delete(\"/tutors/:id\", …)." }],
          hints: ["tutors.splice(i, 1); res.status(204).end();", "A 204 response has no body; supertest gives an empty object."],
          solution: [CRUD_TOP, js(`
app.get("/tutors/:id", (req, res) => {
  const tutor = tutors.find((t) => t.id === req.params.id);
  if (!tutor) return res.status(404).json({ error: "No such tutor" });
  res.json(tutor);
});

app.patch("/tutors/:id", (req, res) => {
  const tutor = tutors.find((t) => t.id === req.params.id);
  if (!tutor) return res.status(404).json({ error: "No such tutor" });
  Object.assign(tutor, req.body);
  res.json(tutor);
});

app.put("/tutors/:id", (req, res) => {
  const tutor = { id: req.params.id, ...req.body };
  const i = tutors.findIndex((t) => t.id === req.params.id);
  if (i === -1) tutors.push(tutor);
  else tutors[i] = tutor;
  res.json(tutor);
});

app.delete("/tutors/:id", (req, res) => {
  const i = tutors.findIndex((t) => t.id === req.params.id);
  if (i === -1) return res.status(404).json({ error: "No such tutor" });
  tutors.splice(i, 1);
  res.status(204).end();
});
`), CRUD_SHOW, js(`
async function main() {
  show(await request(app).patch("/tutors/rina").send({ level: 3 }));
  show(await request(app).put("/tutors/budi").send({ name: "Budi S." }));
  show(await request(app).delete("/tutors/rina"));
  show(await request(app).delete("/tutors/rina"));
}
main();
`)].join("\n\n"),
        },
      ],
    },
    md(
      "## Summary",
      "",
      "- URLs are nouns: collections (`/tutors`), items (`/tutors/rina`), nested resources (`/tutors/rina/slots`).",
      "- `GET` reads, `POST` creates, `PUT` replaces, `PATCH` changes some fields, `DELETE` removes.",
      "- `GET` is safe (never change data in it). `GET`, `PUT` and `DELETE` are idempotent; `POST` isn't.",
      "- A create answers `201` with a `Location`; a delete often `204` with no body."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "choice",
      prompt: "Which URL fits REST conventions for one booking?",
      options: ["/getBooking?id=b_42", "/bookings/b_42", "/booking/get/b_42", "/bookings?action=read&id=b_42"],
      answer: 1,
      explanation: "A plural collection noun, then the item's id. The method says what to do.",
      hints: ["Nouns, not verbs.", "Collection, then id."],
    },
    {
      kind: "choice",
      prompt: "Which method changes only some fields of a tutor?",
      options: ["GET", "PUT", "PATCH", "POST"],
      answer: 2,
      explanation: "PATCH sends just the changes; PUT replaces the whole thing.",
      hints: ["Which one is a partial update?", "PUT replaces everything."],
    },
    {
      kind: "choice",
      prompt: "Which method is NOT idempotent?",
      options: ["GET", "PUT", "DELETE", "POST"],
      answer: 3,
      explanation: "Sending the same POST twice creates two things.",
      hints: ["Repeat each one twice: which changes the result?", "Creating twice makes two."],
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/tutors/:id/slots", (req, res) => res.json({ tutor: req.params.id }));
request(app).get("/tutors/sari/slots").then((r) => console.log(r.status, r.body));
`),
      options: ["200 { tutor: 'sari' }", "200 { tutor: ':id' }", "404 {}", "200 { tutor: 'slots' }"],
      explanation: ":id matches \"sari\", and Express puts it in req.params.id.",
      hints: ["What part of the URL does :id match?", "The segment between /tutors/ and /slots."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "What does \"safe\" mean for an HTTP method?",
      options: ["It needs authentication", "It doesn't change anything on the server", "It's encrypted", "It can't fail"],
      answer: 1,
      explanation: "Safe methods (GET, HEAD) only read, so they can be cached, prefetched and repeated.",
    },
    {
      kind: "choice",
      prompt: "A client's DELETE /bookings/b_7 times out. It doesn't know if the booking was deleted. Can it just send the same request again?",
      options: [
        "No, it might delete two bookings",
        "Yes: DELETE is idempotent, so the end state is the same either way",
        "Only if it changes the method to POST",
        "Only after waiting 24 hours",
      ],
      answer: 1,
      explanation: "Deleting the same booking again leaves it deleted. The second answer may be 404, which is fine.",
    },
    {
      kind: "multi",
      prompt: "Which are good REST URLs?",
      options: ["GET /tutors/rina/reviews", "POST /createReview", "DELETE /reviews/r_9", "GET /tutors/rina/deleteReview/r_9"],
      answer: [0, 2],
      explanation: "Nouns with the action in the method. createReview and deleteReview put verbs in the URL.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const items = [];
const app = express();
app.use(express.json());
app.post("/items", (req, res) => {
  items.push(req.body.name);
  res.status(201).json({ count: items.length });
});
async function main() {
  await request(app).post("/items").send({ name: "pen" });
  const r = await request(app).post("/items").send({ name: "pen" });
  console.log(r.status, r.body, items);
}
main();
`),
      options: ["201 { count: 2 } [ 'pen', 'pen' ]", "201 { count: 1 } [ 'pen' ]", "200 { count: 2 } [ 'pen', 'pen' ]", "409 {} [ 'pen' ]"],
      explanation: "POST isn't idempotent: the same request twice made two items.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const tutor = { id: "rina", name: "Rina", level: 2, rate: 120 };
const app = express();
app.use(express.json());
app.put("/tutors/rina", (req, res) => res.json({ id: "rina", ...req.body }));
app.patch("/tutors/rina", (req, res) => res.json({ ...tutor, ...req.body }));
async function main() {
  const put = await request(app).put("/tutors/rina").send({ level: 3 });
  const patch = await request(app).patch("/tutors/rina").send({ level: 3 });
  console.log(Object.keys(put.body).length, Object.keys(patch.body).length);
}
main();
`),
      options: ["2 4", "4 4", "4 2", "2 2"],
      explanation: "PUT replaced the tutor with just id and level; PATCH kept every field and changed level.",
    },
    {
      kind: "mistake",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json());
app.post("/bookings", (req, res) => {
  const booking = { id: "b_1", ...req.body };
  res.json(booking);
});
request(app).post("/bookings").send({ tutor: "rina" })
  .then((r) => console.log(r.status, r.body.id));
`),
      wrongLine: 7,
      fixed: "  res.status(201).location(\"/bookings/\" + booking.id).json(booking);",
      explanation: "A successful create answers 201 Created, with a Location header pointing at the new booking, not a plain 200.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.delete("/x/:id", (req, res) => res.status(204).end());
request(app).delete("/x/1").then((r) => console.log(r.status, JSON.stringify(r.text), r.body));
`),
      options: ["204 \"\" {}", "204 undefined undefined", "200 \"\" {}", "204 \"\" null"],
      explanation: "204 means No Content: the body is empty, and supertest gives an empty object for body.",
    },
    {
      kind: "write",
      prompt: "The starter has a tutors API. Add `GET /tutors/:id/slots` that answers with that tutor's `slots` array, or 404 with `{ error: \"No such tutor\" }`.",
      starter: js(`
const express = require("express");
const request = require("supertest");
const tutors = [
  { id: "rina", slots: ["Mon 10:00", "Tue 09:00"] },
  { id: "budi", slots: [] },
];
const app = express();

// your route here
`) + "\n",
      solution: js(`
const express = require("express");
const request = require("supertest");
const tutors = [
  { id: "rina", slots: ["Mon 10:00", "Tue 09:00"] },
  { id: "budi", slots: [] },
];
const app = express();

app.get("/tutors/:id/slots", (req, res) => {
  const tutor = tutors.find((t) => t.id === req.params.id);
  if (!tutor) return res.status(404).json({ error: "No such tutor" });
  res.json(tutor.slots);
});
`),
      tests: [
        { call: 'request(app).get("/tutors/rina/slots").then((r) => console.log(r.status, r.body));' },
        { call: 'request(app).get("/tutors/zed/slots").then((r) => console.log(r.status, r.body));' },
        { call: 'request(app).get("/tutors/budi/slots").then((r) => console.log(r.status, r.body));', hidden: true },
      ],
      explanation: "A nested route: find the parent, 404 if it's missing, otherwise return its slots.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const BOOK_TOP = js(`
const express = require("express");
const request = require("supertest");

const SLOTS = { rina: ["Mon 10:00", "Mon 13:00"] };
const bookings = [];
const app = express();
app.use(express.json());
`);
const BOOK_MAIN = js(`
const show = (r) => console.log(r.status, JSON.stringify(r.body));
async function main() {
  show(await request(app).post("/bookings").send({ tutorId: "rina", time: "Mon 10:00" }));
  show(await request(app).post("/bookings").send({ tutorId: "rina" }));
  show(await request(app).post("/bookings").send({ tutorId: "zed", time: "Mon 10:00" }));
  show(await request(app).post("/bookings").send({ tutorId: "rina", time: "Mon 10:00" }));
}
main();
`);

const L3: LessonSource = {
  title: "3. Status Codes and Error Responses",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "The status code is the first, and often the only, thing a client checks. Answer every failure with `200` and an `{ \"error\": … }` body, and every client has to dig through bodies to find out what happened; caches, monitoring and retries all get it wrong too. Pick the right code and a consistent error body, and failures handle themselves.",
      "",
      "**You will learn:**",
      "- the five classes of status code, and the dozen you'll use daily",
      "- `400` vs `422`, `401` vs `403`, `404` vs `409`",
      "- a consistent error body (problem details)",
      "- why a server never shows its stack trace"
    ),
    md(
      "## The classes",
      "",
      "| Class | Meaning | Who should act |",
      "| --- | --- | --- |",
      "| `1xx` | informational (rare) | |",
      "| `2xx` | success | nobody |",
      "| `3xx` | redirection: look elsewhere | the client follows `Location` |",
      "| `4xx` | **the client's** mistake: don't repeat the same request | the client fixes it |",
      "| `5xx` | **the server's** fault: the request may be fine | the server's team; a retry may help |",
      "",
      "## The ones you'll use",
      "",
      "| Code | When |",
      "| --- | --- |",
      "| `200 OK` | a successful read or update, with a body |",
      "| `201 Created` | something was created; add `Location` |",
      "| `204 No Content` | success, nothing to send (a delete) |",
      "| `301`/`308` · `302`/`307` | moved permanently · temporarily (`307`/`308` keep the method) |",
      "| `304 Not Modified` | the client's cached copy is still good (lesson 5) |",
      "| `400 Bad Request` | can't be understood: broken JSON, a missing or wrongly typed field |",
      "| `401 Unauthorized` | not signed in (no or bad credentials) |",
      "| `403 Forbidden` | signed in, but not allowed |",
      "| `404 Not Found` | no such resource (also used to hide ones you may not see) |",
      "| `409 Conflict` | clashes with the current state: the slot is taken, the email is in use |",
      "| `422 Unprocessable Content` | well-formed but breaks a rule: a date in the past |",
      "| `429 Too Many Requests` | rate limit hit; add `Retry-After` |",
      "| `500 Internal Server Error` | a bug or crash in your code |",
      "| `502`/`503`/`504` | a service behind you failed, is down, or timed out |",
      "",
      "Many APIs use `400` for every validation failure and keep `422` for business rules; others use `422` for all of them. Either is fine. Pick one and be consistent."
    ),
    md(
      "## A consistent error body",
      "",
      "Give every error the same shape, so clients can show it without special cases. The standard one is **problem details** (RFC 9457), sent as `application/problem+json`:",
      "",
      "```json",
      "{",
      "  \"type\": \"https://tutorbook.example.com/errors/slot-taken\",",
      "  \"title\": \"Slot already booked\",",
      "  \"status\": 409,",
      "  \"detail\": \"Rina's Mon 10:00 slot was booked a moment ago.\"",
      "}",
      "```",
      "",
      "You can add fields, such as `errors` with one message per field for validation failures. Simpler shapes like `{ \"error\": { \"code\": \"SLOT_TAKEN\", \"message\": \"…\" } }` are common too. What matters is **one** shape for the whole API, and a machine-readable code (`type` or `code`) the front end can switch on, separate from the human message."
    ),
    { kind: "example", code: js(`
const express = require("express");
const request = require("supertest");
const app = express();

function problem(res, status, title, detail) {
  res.status(status).type("application/problem+json").json({ status, title, detail });
}
app.get("/tutors/:id", (req, res) => problem(res, 404, "Tutor not found", "No tutor " + req.params.id));

request(app).get("/tutors/zed").then((r) => console.log(r.status, r.type, r.body));
`) },
    md(
      "## Never leak internals",
      "",
      "A `500` response must not include stack traces, SQL or file paths: they tell an attacker what you run and where it breaks. Log the details on the server, with an id, and send the client a generic message plus that id. Express's built-in error page shows the stack only while `NODE_ENV` isn't `production`, one more reason to set it in production (Chapter 9) and to write your own error handler (Chapter 3)."
    ),
    {
      kind: "mistake",
      title: "Everything is 200",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/tutors/:id", (req, res) => {
  if (req.params.id !== "rina") return res.json({ ok: false, error: "not found" });
  res.json({ ok: true, tutor: { id: "rina" } });
});
request(app).get("/tutors/zed").then((r) => console.log(r.status, r.ok));
`),
      explain: "The client, its cache and your monitoring all see 200 and think it worked. Say what happened in the status.",
      fix: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/tutors/:id", (req, res) => {
  if (req.params.id !== "rina") return res.status(404).json({ error: "not found" });
  res.json({ id: "rina" });
});
request(app).get("/tutors/zed").then((r) => console.log(r.status, r.ok));
`),
    },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Every outcome of a booking",
      intro: "You'll give `POST /bookings` the right status for each outcome. `main` already sends four requests: a good one, one with no time, one for an unknown tutor, and the first one again. " + GUIDED_TAIL,
      starterCode: [BOOK_TOP, js(`
app.post("/bookings", (req, res) => {
  const booking = { id: "b" + (bookings.length + 1), ...req.body };
  bookings.push(booking);
  res.json(booking);
});
`), BOOK_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "201 and 400",
          instructions: "Answer a successful booking with **201**. Before saving, if `tutorId` or `time` is missing, answer **400** with `{ error: \"tutorId and time are required\" }`. The first two lines become `201 {\"id\":\"b1\",…}` and `400 {\"error\":\"tutorId and time are required\"}`.",
          codeChecks: [{ pattern: "status\\(400\\)", message: "Answer missing fields with res.status(400)." }],
          hints: ["const { tutorId, time } = req.body;", "if (!tutorId || !time) return res.status(400).json({ error: \"tutorId and time are required\" });"],
          solution: [BOOK_TOP, js(`
app.post("/bookings", (req, res) => {
  const { tutorId, time } = req.body;
  if (!tutorId || !time) return res.status(400).json({ error: "tutorId and time are required" });
  const booking = { id: "b" + (bookings.length + 1), tutorId, time };
  bookings.push(booking);
  res.status(201).json(booking);
});
`), BOOK_MAIN].join("\n\n"),
        },
        {
          title: "404 for an unknown tutor",
          instructions: "If `SLOTS[tutorId]` doesn't exist, answer **404** with `{ error: \"No such tutor\" }`. Also answer 404 with `{ error: \"No such slot\" }` when the time isn't one of the tutor's slots.",
          codeChecks: [{ pattern: "status\\(404\\)", message: "Answer an unknown tutor with res.status(404)." }],
          hints: ["const slots = SLOTS[tutorId];", "if (!slots) return res.status(404).json({ error: \"No such tutor\" });"],
          solution: [BOOK_TOP, js(`
app.post("/bookings", (req, res) => {
  const { tutorId, time } = req.body;
  if (!tutorId || !time) return res.status(400).json({ error: "tutorId and time are required" });
  const slots = SLOTS[tutorId];
  if (!slots) return res.status(404).json({ error: "No such tutor" });
  if (!slots.includes(time)) return res.status(404).json({ error: "No such slot" });
  const booking = { id: "b" + (bookings.length + 1), tutorId, time };
  bookings.push(booking);
  res.status(201).json(booking);
});
`), BOOK_MAIN].join("\n\n"),
        },
        {
          title: "409 for a taken slot",
          instructions: "If a booking already exists for that tutor and time, answer **409** with `{ error: \"Slot already booked\" }`, and add `Location` pointing at `/bookings/<id>` to the 201. The last line becomes `409 {\"error\":\"Slot already booked\"}`.",
          codeChecks: [{ pattern: "status\\(409\\)", message: "Answer a taken slot with res.status(409)." }],
          hints: ["bookings.some((b) => b.tutorId === tutorId && b.time === time)", "res.status(201).location(\"/bookings/\" + booking.id).json(booking);"],
          solution: [BOOK_TOP, js(`
app.post("/bookings", (req, res) => {
  const { tutorId, time } = req.body;
  if (!tutorId || !time) return res.status(400).json({ error: "tutorId and time are required" });
  const slots = SLOTS[tutorId];
  if (!slots) return res.status(404).json({ error: "No such tutor" });
  if (!slots.includes(time)) return res.status(404).json({ error: "No such slot" });
  if (bookings.some((b) => b.tutorId === tutorId && b.time === time)) {
    return res.status(409).json({ error: "Slot already booked" });
  }
  const booking = { id: "b" + (bookings.length + 1), tutorId, time };
  bookings.push(booking);
  res.status(201).location("/bookings/" + booking.id).json(booking);
});
`), BOOK_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "## Summary",
      "",
      "- 2xx success, 3xx look elsewhere, 4xx the client's mistake, 5xx the server's.",
      "- `201` + `Location` for creates, `204` for empty success, `400`/`422` for bad input, `401` not signed in, `403` not allowed, `404` missing, `409` conflicts, `429` too many.",
      "- One error shape for the whole API, with a machine-readable code; problem details is the standard.",
      "- Never send stack traces to clients."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "choice",
      prompt: "A request for /tutors/zed, a tutor who doesn't exist. Which status?",
      options: ["200", "400", "404", "500"],
      answer: 2,
      explanation: "No such resource: 404 Not Found.",
      hints: ["The request is well-formed.", "The thing isn't there."],
    },
    {
      kind: "choice",
      prompt: "Which class of status code means the server is at fault?",
      options: ["2xx", "3xx", "4xx", "5xx"],
      answer: 3,
      explanation: "5xx: the server failed; the request itself may be fine.",
      hints: ["4xx is the client's mistake.", "The other error class."],
    },
    {
      kind: "choice",
      prompt: "A user is signed in but tries to cancel someone else's booking. Which status?",
      options: ["401 Unauthorized", "403 Forbidden", "404 Not Found", "409 Conflict"],
      answer: 1,
      explanation: "They're known (so not 401) but not allowed: 403. (Some APIs answer 404 to hide that the booking exists.)",
      hints: ["Is the server unsure who they are?", "It knows who; it says no."],
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.post("/bookings", (req, res) => res.status(409).json({ error: "taken" }));
request(app).post("/bookings").then((r) => console.log(r.status, r.ok, r.clientError));
`),
      options: ["409 false true", "409 true false", "200 true false", "409 false false"],
      explanation: "409 is a 4xx: not ok, and a client error.",
      hints: ["ok means 2xx.", "4xx is a client error."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "The body of a POST is `{\"name\": \"Ana\",` (cut off). Which status?",
      options: ["400 Bad Request", "404 Not Found", "422 Unprocessable Content", "500 Internal Server Error"],
      answer: 0,
      explanation: "Broken JSON can't be understood at all: 400.",
    },
    {
      kind: "choice",
      prompt: "Someone signs up with an email that's already registered. Which status fits best?",
      options: ["400", "401", "409", "500"],
      answer: 2,
      explanation: "The request is fine; it conflicts with the current state: 409 Conflict.",
    },
    {
      kind: "choice",
      prompt: "A client has made 200 requests in a minute and your limit is 100. Which status and header?",
      options: ["403 with Location", "429 with Retry-After", "503 with Location", "400 with Retry-After"],
      answer: 1,
      explanation: "429 Too Many Requests, with Retry-After saying when to try again.",
    },
    {
      kind: "multi",
      prompt: "Which belong in a good error response to the client?",
      options: ["A machine-readable code or type", "A human-readable message", "The stack trace", "The SQL query that failed"],
      answer: [0, 1],
      explanation: "Codes and messages help the client. Internals help attackers: log them on the server instead.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/old-tutors", (req, res) => res.redirect(301, "/tutors"));
request(app).get("/old-tutors").then((r) => console.log(r.status, r.headers.location));
`),
      options: ["301 /tutors", "302 /tutors", "200 /tutors", "301 undefined"],
      explanation: "res.redirect(301, url) sets the status and the Location header. supertest doesn't follow redirects.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/a", (req, res) => res.sendStatus(403));
request(app).get("/a").then((r) => console.log(r.status, r.text));
`),
      options: ["403 Forbidden", "403 Unauthorized", "403 ", "200 Forbidden"],
      explanation: "sendStatus sets the code and sends its standard reason as the body.",
    },
    {
      kind: "mistake",
      code: js(`
const express = require("express");
const request = require("supertest");
const tutors = { rina: { id: "rina" } };
const app = express();
app.get("/tutors/:id", (req, res) => {
  const tutor = tutors[req.params.id];
  if (!tutor) return res.json({ error: "No such tutor" });
  res.json(tutor);
});
request(app).get("/tutors/zed").then((r) => console.log(r.status, r.body));
`),
      wrongLine: 7,
      fixed: "  if (!tutor) return res.status(404).json({ error: \"No such tutor\" });",
      explanation: "The error goes out as 200 OK, so the client thinks it worked. A missing tutor is 404.",
    },
    {
      kind: "write",
      prompt: "Write `statusFor(outcome)` that maps an outcome string to a status code: \"created\" → 201, \"deleted\" → 204, \"invalid\" → 400, \"not-signed-in\" → 401, \"forbidden\" → 403, \"missing\" → 404, \"taken\" → 409, anything else → 500.",
      starter: js(`
function statusFor(outcome) {
  // your code
}
`) + "\n",
      solution: js(`
const CODES = { created: 201, deleted: 204, invalid: 400, "not-signed-in": 401, forbidden: 403, missing: 404, taken: 409 };
function statusFor(outcome) {
  return CODES[outcome] ?? 500;
}
`),
      tests: [
        { call: 'console.log(statusFor("created"), statusFor("taken"), statusFor("missing"));' },
        { call: 'console.log(statusFor("not-signed-in"), statusFor("forbidden"));' },
        { call: 'console.log(statusFor("deleted"), statusFor("invalid"), statusFor("exploded"));', hidden: true },
      ],
      explanation: "A lookup table with a default of 500 for anything unexpected.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const LIST_TOP = js(`
const express = require("express");
const request = require("supertest");

const TUTORS = [
  { id: "ana", name: "Ana", level: 1, rate: 90 },
  { id: "arif", name: "Arif", level: 3, rate: 140 },
  { id: "budi", name: "Budi", level: 3, rate: 150 },
  { id: "dewi", name: "Dewi", level: 2, rate: 110 },
  { id: "rina", name: "Rina", level: 2, rate: 120 },
  { id: "sari", name: "Sari", level: 1, rate: 100 },
];
const app = express();
`);
const LIST_SHOW = js(`
const show = (r) => console.log(r.status, JSON.stringify(r.body));
`);

const L4: LessonSource = {
  title: "4. Filtering, Sorting and Pagination",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "`GET /tutors` is fine with six tutors. With six thousand, sending them all is slow for the server, the network and the phone that has to render them. Every list endpoint needs three things: **filtering** (only what I asked for), **sorting** (in a stable order), and **pagination** (a page at a time).",
      "",
      "**You will learn:**",
      "- filters and sort orders in the query string",
      "- offset pagination, and where it breaks",
      "- cursor pagination",
      "- checking and limiting what clients ask for"
    ),
    md(
      "## Filtering and sorting",
      "",
      "Filters are query parameters named after fields: `GET /tutors?level=3&subject=python`. A common sort convention is `sort=rate` for ascending and `sort=-rate` for descending. Remember that **query values are strings** (`req.query.level` is `\"3\"`), and a parameter can be missing or repeated."
    ),
    { kind: "example", code: js(`
const express = require("express");
const request = require("supertest");
const TUTORS = [
  { id: "rina", level: 2, rate: 120 },
  { id: "budi", level: 3, rate: 150 },
  { id: "arif", level: 3, rate: 140 },
];
const app = express();
app.get("/tutors", (req, res) => {
  let list = TUTORS;
  if (req.query.level) list = list.filter((t) => t.level === Number(req.query.level));
  if (req.query.sort) {
    const desc = req.query.sort.startsWith("-");
    const field = desc ? req.query.sort.slice(1) : req.query.sort;
    list = [...list].sort((a, b) => (desc ? b[field] - a[field] : a[field] - b[field]));
  }
  res.json(list.map((t) => t.id));
});
async function main() {
  console.log((await request(app).get("/tutors?level=3")).body);
  console.log((await request(app).get("/tutors?sort=-rate")).body);
  console.log((await request(app).get("/tutors?level=3&sort=rate")).body);
}
main();
`) },
    md(
      "Only sort by fields you allow: `?sort=password` shouldn't work, and in a database an unindexed sort can be very slow. Check the field against a list."
    ),
    md(
      "## Offset pagination",
      "",
      "The simplest kind: `?page=2&limit=20` (or `?offset=20&limit=20`). The server skips `(page - 1) × limit` items and returns `limit`. Send back what the client needs to show page links:",
      "",
      "```json",
      "{ \"data\": [ … ], \"page\": 2, \"limit\": 20, \"total\": 143 }",
      "```",
      "",
      "Two problems at scale: the database still has to walk past every skipped row (page 5,000 is slow), and if items are added or removed while someone pages, they see an item twice or miss one."
    ),
    md(
      "## Cursor pagination",
      "",
      "Instead of \"skip N\", the client says \"after this one\": `?limit=20&after=rina`. The server returns the next 20 items **after** that item in the sort order, plus a cursor for the next page:",
      "",
      "```json",
      "{ \"data\": [ … ], \"nextCursor\": \"sari\" }",
      "```",
      "",
      "It's fast at any depth (the database jumps straight to the cursor with an index) and stable while data changes. The price: no \"jump to page 37\". Feeds and infinite scroll use cursors; admin tables with page numbers often use offsets. The cursor is often an encoded value of the sort field plus the id, so it's unique."
    ),
    md(
      "## Limit what clients can ask for",
      "",
      "Never trust `limit=1000000`. Give it a default and a maximum, and reject (or clamp) nonsense like `page=-1` or `limit=abc`. Chapter 3 does this with Zod: `z.coerce.number().int().min(1).max(100).default(20)`."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A paginated tutor list",
      intro: "You'll build `GET /tutors` with a level filter, then offset and then cursor pagination. The tutors are sorted by id. " + GUIDED_TAIL,
      starterCode: [LIST_TOP, js(`
app.get("/tutors", (req, res) => {
  res.json({ data: TUTORS });
});
`), LIST_SHOW, js(`
async function main() {
  show(await request(app).get("/tutors?level=3"));
}
main();
`)].join("\n\n") + "\n",
      steps: [
        {
          title: "Filter by level",
          instructions: "When `req.query.level` is given, keep only tutors at that level, and send only their ids in `data`. Expected: **200 {\"data\":[\"arif\",\"budi\"]}**.",
          hints: ["Query values are strings: compare with Number(req.query.level).", "res.json({ data: list.map((t) => t.id) });"],
          solution: [LIST_TOP, js(`
app.get("/tutors", (req, res) => {
  let list = TUTORS;
  if (req.query.level) list = list.filter((t) => t.level === Number(req.query.level));
  res.json({ data: list.map((t) => t.id) });
});
`), LIST_SHOW, js(`
async function main() {
  show(await request(app).get("/tutors?level=3"));
}
main();
`)].join("\n\n"),
        },
        {
          title: "Pages",
          instructions: "Add `page` (default 1) and `limit` (default 2, at most 3): return that page of the list as `data`, plus `page`, `limit` and `total` (the filtered count). Replace the request in `main` with `/tutors?page=2&limit=2`: **200 {\"data\":[\"budi\",\"dewi\"],\"page\":2,\"limit\":2,\"total\":6}**. Then add a request for `/tutors?limit=50&page=2`: the limit is capped at 3, **{\"data\":[\"dewi\",\"rina\",\"sari\"],\"page\":2,\"limit\":3,\"total\":6}**.",
          codeChecks: [{ pattern: "slice\\(", message: "Use slice to cut out the page." }],
          hints: ["const limit = Math.min(Number(req.query.limit ?? 2), 3);", "list.slice((page - 1) * limit, page * limit)"],
          solution: [LIST_TOP, js(`
app.get("/tutors", (req, res) => {
  let list = TUTORS;
  if (req.query.level) list = list.filter((t) => t.level === Number(req.query.level));
  const page = Number(req.query.page ?? 1);
  const limit = Math.min(Number(req.query.limit ?? 2), 3);
  const data = list.slice((page - 1) * limit, page * limit).map((t) => t.id);
  res.json({ data, page, limit, total: list.length });
});
`), LIST_SHOW, js(`
async function main() {
  show(await request(app).get("/tutors?page=2&limit=2"));
  show(await request(app).get("/tutors?limit=50&page=2"));
}
main();
`)].join("\n\n"),
        },
        {
          title: "Cursors",
          instructions: "Add `GET /tutors/feed` with cursor pagination: take `limit` (default 2) tutors whose id comes after `req.query.after` (all of them when there's no `after`), and return `{ data, nextCursor }`, where `nextCursor` is the last id returned, or `null` when there are no more. Add three requests to `main`: `/tutors/feed`, `/tutors/feed?after=arif`, and `/tutors/feed?after=rina`. The last gives **200 {\"data\":[\"sari\"],\"nextCursor\":null}**.",
          codeChecks: [{ pattern: "nextCursor", message: "Return nextCursor." }],
          hints: [
            "const rest = req.query.after ? TUTORS.filter((t) => t.id > req.query.after) : TUTORS;",
            "const page = rest.slice(0, limit); const nextCursor = rest.length > limit ? page[page.length - 1].id : null;",
          ],
          solution: [LIST_TOP, js(`
app.get("/tutors", (req, res) => {
  let list = TUTORS;
  if (req.query.level) list = list.filter((t) => t.level === Number(req.query.level));
  const page = Number(req.query.page ?? 1);
  const limit = Math.min(Number(req.query.limit ?? 2), 3);
  const data = list.slice((page - 1) * limit, page * limit).map((t) => t.id);
  res.json({ data, page, limit, total: list.length });
});

app.get("/tutors/feed", (req, res) => {
  const limit = Number(req.query.limit ?? 2);
  const rest = req.query.after ? TUTORS.filter((t) => t.id > req.query.after) : TUTORS;
  const page = rest.slice(0, limit);
  const nextCursor = rest.length > limit ? page[page.length - 1].id : null;
  res.json({ data: page.map((t) => t.id), nextCursor });
});
`), LIST_SHOW, js(`
async function main() {
  show(await request(app).get("/tutors?page=2&limit=2"));
  show(await request(app).get("/tutors?limit=50&page=2"));
  show(await request(app).get("/tutors/feed"));
  show(await request(app).get("/tutors/feed?after=arif"));
  show(await request(app).get("/tutors/feed?after=rina"));
}
main();
`)].join("\n\n"),
        },
      ],
    },
    md(
      "Notice that `/tutors/feed` was added **after** `/tutors`, and they don't clash: routes match whole path segments. But `/tutors/:id` registered before `/tutors/feed` would catch `feed` as an id. Order specific routes first (Chapter 3)."
    ),
    md(
      "## Summary",
      "",
      "- Filters are query parameters (`?level=3`); sorting often `?sort=-rate`. Query values are strings.",
      "- Only allow known fields to filter and sort on.",
      "- Offset pagination (`page`, `limit`, `total`) is simple and supports page numbers, but slows down deep and shifts when data changes.",
      "- Cursor pagination (`after`, `nextCursor`) is fast and stable; it suits feeds and infinite scroll.",
      "- Default and cap `limit`; reject nonsense values."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/t", (req, res) => res.json({ type: typeof req.query.level, value: req.query.level }));
request(app).get("/t?level=3").then((r) => console.log(r.body));
`),
      options: ["{ type: 'string', value: '3' }", "{ type: 'number', value: 3 }", "{ type: 'undefined' }", "{ type: 'string', value: 3 }"],
      explanation: "Query values are always strings. Convert them yourself.",
      hints: ["What type is everything in a URL?", "Text."],
    },
    {
      kind: "choice",
      prompt: "With ?page=3&limit=10, how many items does offset pagination skip?",
      options: ["3", "10", "20", "30"],
      answer: 2,
      explanation: "(page − 1) × limit = 2 × 10 = 20.",
      hints: ["Page 1 skips none.", "(page − 1) × limit"],
    },
    {
      kind: "choice",
      prompt: "Which is cursor pagination?",
      options: ["GET /posts?page=4", "GET /posts?offset=60&limit=20", "GET /posts?after=p_812&limit=20", "GET /posts?all=true"],
      answer: 2,
      explanation: "\"After this item\" is a cursor.",
      hints: ["A cursor points at an item.", "Not a number of items to skip."],
    },
    {
      kind: "choice",
      prompt: "A client asks for ?limit=100000. What should the API do?",
      options: ["Send all 100,000", "Cap it at your maximum (or reject it with 400)", "Crash", "Ignore limit and send 1"],
      answer: 1,
      explanation: "Default and cap the limit: one request shouldn't be able to overload the server.",
      hints: ["Who decides how much a request may cost?", "The server sets the maximum."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/t", (req, res) => res.json(req.query));
request(app).get("/t?subject=maths&subject=physics&level=2").then((r) => console.log(r.body));
`),
      options: ["{ subject: [ 'maths', 'physics' ], level: '2' }", "{ subject: 'physics', level: '2' }", "{ subject: 'maths', level: 2 }", "{ subject: 'maths,physics', level: '2' }"],
      explanation: "A repeated parameter becomes an array; single ones stay strings.",
    },
    {
      kind: "choice",
      prompt: "Why does offset pagination get slow on page 10,000?",
      options: [
        "The URL gets too long",
        "The database still reads past every skipped row",
        "JSON can't hold big numbers",
        "Browsers limit page numbers",
      ],
      answer: 1,
      explanation: "OFFSET 199980 means walking past 199,980 rows first. A cursor jumps straight there with an index.",
    },
    {
      kind: "choice",
      prompt: "While a user pages through new posts with offset pagination, three new posts are added at the top. What can happen on their next page?",
      options: ["Nothing changes", "They see some posts from the previous page again", "The API errors", "The new posts are hidden forever"],
      answer: 1,
      explanation: "Everything shifted down by three, so the next offset starts three items too early.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const ids = ["a", "b", "c", "d", "e"];
const app = express();
app.get("/x", (req, res) => {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 2);
  res.json(ids.slice((page - 1) * limit, page * limit));
});
request(app).get("/x?page=3").then((r) => console.log(r.body));
`),
      options: ["[ 'e' ]", "[ 'e', undefined ]", "[ 'c', 'd' ]", "[]"],
      explanation: "Page 3 of 2 is slice(4, 6): only e is left.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", (req, res) => res.json({ limit: Math.min(Number(req.query.limit ?? 20), 100) }));
async function main() {
  const a = await request(app).get("/x");
  const b = await request(app).get("/x?limit=500");
  const c = await request(app).get("/x?limit=abc");
  console.log(a.body.limit, b.body.limit, c.body.limit);
}
main();
`),
      options: ["20 100 null", "20 100 NaN", "20 500 null", "20 100 20"],
      explanation: "Number(\"abc\") is NaN, Math.min with NaN is NaN, and JSON turns NaN into null. That's why you validate input instead of just converting it.",
    },
    {
      kind: "choice",
      prompt: "Why must a cursor's sort order be unique (for example, sort by createdAt and then id)?",
      options: [
        "So the URL is shorter",
        "Otherwise items with the same value could be skipped or repeated between pages",
        "Databases require it",
        "So it can be cached",
      ],
      answer: 1,
      explanation: "\"After 10:00\" is ambiguous when several items share 10:00. Adding the id breaks ties.",
    },
    {
      kind: "write",
      prompt: "Write `sortBy(list, sort)`: `sort` is a field name, optionally starting with `-` for descending. Return a new sorted array (don't change `list`). Numbers compare as numbers.",
      starter: js(`
function sortBy(list, sort) {
  // your code
}
const T = [{ id: "a", rate: 120 }, { id: "b", rate: 90 }, { id: "c", rate: 150 }];
`) + "\n",
      solution: js(`
function sortBy(list, sort) {
  const desc = sort.startsWith("-");
  const field = desc ? sort.slice(1) : sort;
  return [...list].sort((x, y) => (desc ? y[field] - x[field] : x[field] - y[field]));
}
const T = [{ id: "a", rate: 120 }, { id: "b", rate: 90 }, { id: "c", rate: 150 }];
`),
      tests: [
        { call: 'console.log(sortBy(T, "rate").map((t) => t.id));' },
        { call: 'console.log(sortBy(T, "-rate").map((t) => t.id), T.map((t) => t.id));' },
        { call: 'console.log(sortBy([], "-rate"));', hidden: true },
      ],
      explanation: "Strip the -, copy the array, and flip the comparison for descending.",
    },
    {
      kind: "choice",
      prompt: "An admin table needs \"Page 1 2 3 … 37\" links. A mobile feed needs infinite scroll over fast-changing posts. Which pagination for each?",
      options: ["Cursor for both", "Offset for both", "Offset for the admin table, cursor for the feed", "Cursor for the admin table, offset for the feed"],
      answer: 2,
      explanation: "Page numbers need offsets; a changing feed needs the stability and speed of cursors.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const PAY_TOP = js(`
const express = require("express");
const request = require("supertest");

const payments = [];
const app = express();
app.use(express.json());
`);
const PAY_MAIN = js(`
const show = (r) => console.log(r.status, JSON.stringify(r.body), r.headers["idempotent-replayed"] ?? "-");
async function main() {
  const pay = () => request(app).post("/payments").set("Idempotency-Key", "k-123").send({ amount: 150 });
  show(await pay());
  show(await pay());
  show(await request(app).post("/payments").send({ amount: 90 }));
  console.log("payments made:", payments.length);
}
main();
`);

const L5: LessonSource = {
  title: "5. Versioning, Caching and Documentation",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Once an API has users (your own front end, a mobile app, other teams) you can't change it freely: an app installed last year still calls it. And some requests are made far more often than they need to be. This lesson is about living with an API over time: changing it safely, letting clients cache it, making retries safe, and describing it so others can use it.",
      "",
      "**You will learn:**",
      "- breaking and non-breaking changes, and versioning",
      "- `Cache-Control` and conditional requests (`ETag`, `304`)",
      "- idempotency keys, so a retried `POST` doesn't pay twice",
      "- describing an API with OpenAPI"
    ),
    md(
      "## Breaking changes",
      "",
      "| Non-breaking (safe) | Breaking |",
      "| --- | --- |",
      "| adding a new endpoint | removing or renaming an endpoint or field |",
      "| adding an optional request field | adding a **required** request field |",
      "| adding a field to a response | changing a field's type (`\"120\"` → `120`) or meaning |",
      "| accepting more values | accepting fewer values, or new validation rules |",
      "",
      "Clients must therefore ignore response fields they don't know. When a breaking change is unavoidable, add a **new version** and keep the old one running for a while:",
      "",
      "- **In the URL:** `/v1/tutors`, `/v2/tutors`. Obvious and easy to route; the most common.",
      "- **In a header:** `Accept: application/vnd.tutorbook.v2+json`, or a date like Stripe's `Stripe-Version: 2025-06-30`.",
      "",
      "Announce the end of an old version with `Deprecation` and `Sunset` headers on its responses, and in your docs. In Express, each version is a router mounted at its prefix:"
    ),
    { kind: "example", code: js(`
const express = require("express");
const request = require("supertest");

const v1 = express.Router();
v1.get("/tutors/:id", (req, res) => {
  res.set("Deprecation", "true").set("Sunset", "Wed, 30 Jun 2027 00:00:00 GMT");
  res.json({ id: req.params.id, rate: "120k" });
});
const v2 = express.Router();
v2.get("/tutors/:id", (req, res) => res.json({ id: req.params.id, rate: { amount: 120000, currency: "IDR" } }));

const app = express();
app.use("/v1", v1);
app.use("/v2", v2);

async function main() {
  const old = await request(app).get("/v1/tutors/rina");
  console.log(old.body, old.headers.sunset);
  console.log((await request(app).get("/v2/tutors/rina")).body);
}
main();
`) },
    md(
      "## Caching",
      "",
      "The fastest request is one that's never made. `Cache-Control` on a response tells browsers, CDNs and proxies how long they may reuse it:",
      "",
      "| Header | Means |",
      "| --- | --- |",
      "| `Cache-Control: public, max-age=300` | anyone may store it for 5 minutes (a public tutor list) |",
      "| `Cache-Control: private, max-age=60` | only the user's own browser, for a minute (their profile) |",
      "| `Cache-Control: no-store` | never store it (bookings, payments, anything sensitive) |",
      "",
      "When the time is up, the client can **revalidate** instead of downloading again. The server sends an `ETag` (a fingerprint of the body, Express adds one automatically); the client sends it back in `If-None-Match`; if nothing changed, the server answers **`304 Not Modified`** with no body:",
      "",
      "```http",
      "GET /tutors HTTP/1.1                      HTTP/1.1 200 OK",
      "                                          ETag: W/\"1f-4kQ…\"",
      "                                          Cache-Control: public, max-age=60",
      "",
      "GET /tutors HTTP/1.1                      HTTP/1.1 304 Not Modified",
      "If-None-Match: W/\"1f-4kQ…\"               (no body: use your copy)",
      "```",
      "",
      "Only cache `GET` responses, and never let a shared cache (`public`) store anything personal."
    ),
    { kind: "example", code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/tutors", (req, res) => {
  res.set("Cache-Control", "public, max-age=300");
  res.json([{ id: "rina" }]);
});
app.get("/me/bookings", (req, res) => {
  res.set("Cache-Control", "no-store");
  res.json([]);
});
async function main() {
  for (const path of ["/tutors", "/me/bookings"]) {
    const r = await request(app).get(path);
    console.log(path, "→", r.headers["cache-control"]);
  }
}
main();
`) },
    md(
      "## Idempotency keys",
      "",
      "A payment request times out. Did it go through? Retrying a `POST` might charge twice. The fix, used by Stripe and most payment APIs: the client generates a unique **idempotency key** per operation (`crypto.randomUUID()`) and sends it in a header. The server remembers the response for each key; a retry with the same key gets the **stored** response instead of a second payment. Keys expire after a day or so."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A payment that can be retried",
      intro: "`main` sends the same payment twice with the key `k-123`, then one with no key. Right now it charges twice and accepts the keyless one. " + GUIDED_TAIL,
      starterCode: [PAY_TOP, js(`
app.post("/payments", (req, res) => {
  const payment = { id: "pay_" + (payments.length + 1), amount: req.body.amount };
  payments.push(payment);
  res.status(201).json(payment);
});
`), PAY_MAIN].join("\n\n") + "\n",
      steps: [
        {
          title: "Require a key",
          instructions: "If the request has no `Idempotency-Key` header, answer **400** with `{ error: \"Idempotency-Key header required\" }` before charging. The third line becomes `400 {\"error\":\"Idempotency-Key header required\"} -` and only 2 payments are made.",
          codeChecks: [{ pattern: "req\\.get\\(", message: "Read the header with req.get(\"Idempotency-Key\")." }],
          hints: ["const key = req.get(\"Idempotency-Key\");", "if (!key) return res.status(400).json({ error: \"Idempotency-Key header required\" });"],
          solution: [PAY_TOP, js(`
app.post("/payments", (req, res) => {
  const key = req.get("Idempotency-Key");
  if (!key) return res.status(400).json({ error: "Idempotency-Key header required" });
  const payment = { id: "pay_" + (payments.length + 1), amount: req.body.amount };
  payments.push(payment);
  res.status(201).json(payment);
});
`), PAY_MAIN].join("\n\n"),
        },
        {
          title: "Remember the response",
          instructions: "Keep a `Map` from key to `{ status, body }`. After charging, store the response under the key. When a key is already in the map, send the stored status and body again **without charging**. Now only **1** payment is made, and both answers are `201 {\"id\":\"pay_1\",\"amount\":150}`.",
          codeChecks: [{ pattern: "new Map\\(", message: "Store responses in a new Map()." }],
          hints: ["const seen = new Map(); above the route.", "if (seen.has(key)) { const { status, body } = seen.get(key); return res.status(status).json(body); }"],
          solution: [PAY_TOP, js(`
const seen = new Map();
app.post("/payments", (req, res) => {
  const key = req.get("Idempotency-Key");
  if (!key) return res.status(400).json({ error: "Idempotency-Key header required" });
  if (seen.has(key)) {
    const { status, body } = seen.get(key);
    return res.status(status).json(body);
  }
  const payment = { id: "pay_" + (payments.length + 1), amount: req.body.amount };
  payments.push(payment);
  seen.set(key, { status: 201, body: payment });
  res.status(201).json(payment);
});
`), PAY_MAIN].join("\n\n"),
        },
        {
          title: "Say it was replayed",
          instructions: "On a replayed response, set the header `Idempotent-Replayed: true`, so the client can tell. The second line ends in **true** instead of `-`.",
          codeChecks: [{ pattern: "Idempotent-Replayed", message: "Set the Idempotent-Replayed header." }],
          hints: ["res.set(\"Idempotent-Replayed\", \"true\")", "Set it only in the replay branch."],
          solution: [PAY_TOP, js(`
const seen = new Map();
app.post("/payments", (req, res) => {
  const key = req.get("Idempotency-Key");
  if (!key) return res.status(400).json({ error: "Idempotency-Key header required" });
  if (seen.has(key)) {
    const { status, body } = seen.get(key);
    return res.set("Idempotent-Replayed", "true").status(status).json(body);
  }
  const payment = { id: "pay_" + (payments.length + 1), amount: req.body.amount };
  payments.push(payment);
  seen.set(key, { status: 201, body: payment });
  res.status(201).json(payment);
});
`), PAY_MAIN].join("\n\n"),
        },
      ],
    },
    md(
      "A real version stores keys in the database or Redis (they must survive restarts and be shared between servers), with an expiry, and also checks that a reused key comes with the same body."
    ),
    md(
      "## Describing an API: OpenAPI",
      "",
      "An API nobody can understand doesn't get used. **OpenAPI** (formerly Swagger) is the standard way to describe one, in YAML or JSON: every path, method, parameter, request body and response, with their schemas. From it, tools generate interactive docs (Swagger UI, Scalar, Redoc), client code (`openapi-typescript`), mock servers and tests.",
      "",
      "```yaml",
      "openapi: 3.1.0",
      "info: { title: TutorBook API, version: 1.0.0 }",
      "paths:",
      "  /tutors/{id}:",
      "    get:",
      "      summary: Get one tutor",
      "      parameters:",
      "        - { name: id, in: path, required: true, schema: { type: string } }",
      "      responses:",
      "        \"200\":",
      "          description: The tutor",
      "          content:",
      "            application/json:",
      "              schema: { $ref: \"#/components/schemas/Tutor\" }",
      "        \"404\": { description: No such tutor }",
      "components:",
      "  schemas:",
      "    Tutor:",
      "      type: object",
      "      required: [id, name, level]",
      "      properties:",
      "        id: { type: string }",
      "        name: { type: string }",
      "        level: { type: integer, minimum: 1, maximum: 3 }",
      "```",
      "",
      "You can write it by hand (\"design first\") or generate it from your code: with Zod schemas, `zod-openapi` or the frameworks in Chapter 6 produce it for you, so the docs can't drift from the code."
    ),
    md(
      "## Summary",
      "",
      "- Adding is safe; removing, renaming, retyping or requiring more breaks clients. Version breaking changes (`/v2`), and deprecate the old one with `Deprecation`/`Sunset`.",
      "- `Cache-Control` says who may cache and how long; `ETag` + `If-None-Match` → `304` saves resending unchanged data. Never let shared caches store personal data.",
      "- Idempotency keys make retried `POST`s safe.",
      "- Describe the API with OpenAPI; generate docs, clients and mocks from it."
    ),
  ],
};

const P5: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "choice",
      prompt: "Which change to GET /tutors/:id is non-breaking?",
      options: ["Renaming name to fullName", "Adding a new field, photoUrl", "Changing rate from a string to a number", "Removing the bio field"],
      answer: 1,
      explanation: "Clients ignore fields they don't know, so adding one is safe.",
      hints: ["Which one can't break code that already works?", "Adding, not changing or removing."],
    },
    {
      kind: "choice",
      prompt: "Which Cache-Control fits a user's list of bookings?",
      options: ["public, max-age=3600", "public, max-age=60", "no-store", "max-age=86400"],
      answer: 2,
      explanation: "Personal and changes often: don't store it anywhere.",
      hints: ["Is it personal?", "public lets shared caches store it."],
    },
    {
      kind: "choice",
      prompt: "What does 304 Not Modified tell the client?",
      options: ["The resource was deleted", "Its cached copy is still current: use it", "It must log in again", "The server couldn't change the resource"],
      answer: 1,
      explanation: "The ETag still matches, so there's no body to send.",
      hints: ["The client sent If-None-Match.", "Nothing changed."],
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const v1 = express.Router();
v1.get("/ping", (req, res) => res.json({ version: 1, path: req.baseUrl }));
const app = express();
app.use("/v1", v1);
request(app).get("/v1/ping").then((r) => console.log(r.body));
`),
      options: ["{ version: 1, path: '/v1' }", "{ version: 1, path: '/v1/ping' }", "{ version: 1, path: '' }", "404"],
      explanation: "A mounted router sees the mount path in req.baseUrl.",
      hints: ["The router is mounted at /v1.", "baseUrl is where it was mounted."],
    },
  ],
  check: [
    {
      kind: "multi",
      prompt: "Which are breaking changes?",
      options: ["Making an optional request field required", "Adding a new endpoint", "Removing a response field", "Returning dates as numbers instead of strings"],
      answer: [0, 2, 3],
      explanation: "Requiring more, removing, and changing types all break existing clients. A new endpoint doesn't.",
    },
    {
      kind: "choice",
      prompt: "A mobile app's payment request times out, and it retries. How does the API avoid charging twice?",
      options: [
        "It uses PUT instead of POST",
        "The client sends the same Idempotency-Key with both; the server returns the stored response for a repeated key",
        "It refuses all retries",
        "It charges twice and refunds later",
      ],
      answer: 1,
      explanation: "The key identifies the operation, so the server can tell a retry from a new payment.",
    },
    {
      kind: "choice",
      prompt: "What's in an ETag?",
      options: ["The user's id", "A fingerprint of the response body", "The time until expiry", "The server's name"],
      answer: 1,
      explanation: "It changes when the content changes, so matching tags mean the copy is current.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/a", (req, res) => res.set({ "Cache-Control": "private, max-age=60", "X-Version": 2 }).json({}));
request(app).get("/a").then((r) => console.log(r.headers["cache-control"], typeof r.headers["x-version"]));
`),
      options: ["private, max-age=60 string", "private, max-age=60 number", "undefined string", "private, max-age=60 undefined"],
      explanation: "res.set accepts an object; header values travel as text, so 2 arrives as \"2\".",
    },
    {
      kind: "choice",
      prompt: "In the OpenAPI snippet `- { name: id, in: path, required: true, schema: { type: string } }`, what is described?",
      options: ["A query parameter", "A path parameter called id", "A request body", "A response header"],
      answer: 1,
      explanation: "in: path means it's part of the URL path, like /tutors/{id}.",
    },
    {
      kind: "multi",
      prompt: "What can you generate from an OpenAPI document?",
      options: ["Interactive documentation", "Typed client code", "A mock server", "Your database's data"],
      answer: [0, 1, 2],
      explanation: "Docs, clients and mocks all come from the description. Data doesn't.",
    },
    {
      kind: "write",
      prompt: "Write `isBreaking(oldFields, newFields)`: each is an object of response field names to type names (like `{ id: \"string\", rate: \"number\" }`). Return true when any old field was removed or changed type; added fields are fine.",
      starter: js(`
function isBreaking(oldFields, newFields) {
  // your code
}
`) + "\n",
      solution: js(`
function isBreaking(oldFields, newFields) {
  return Object.entries(oldFields).some(([name, type]) => newFields[name] !== type);
}
`),
      tests: [
        { call: 'console.log(isBreaking({ id: "string" }, { id: "string", photo: "string" }));' },
        { call: 'console.log(isBreaking({ id: "string", rate: "string" }, { id: "string", rate: "number" }));' },
        { call: 'console.log(isBreaking({ id: "string", bio: "string" }, { id: "string" }));', hidden: true },
      ],
      explanation: "Every old field must still exist with the same type; new fields don't matter.",
    },
    {
      kind: "output",
      code: js(`
const express = require("express");
const request = require("supertest");
const seen = new Map();
let charges = 0;
const app = express();
app.post("/pay", (req, res) => {
  const key = req.get("idempotency-key");
  if (!seen.has(key)) seen.set(key, { id: ++charges });
  res.json(seen.get(key));
});
async function main() {
  for (const k of ["a", "b", "a"]) await request(app).post("/pay").set("Idempotency-Key", k);
  console.log(charges, seen.get("a"));
}
main();
`),
      options: ["2 { id: 1 }", "3 { id: 3 }", "3 { id: 1 }", "2 { id: 3 }"],
      explanation: "The repeated key a reuses its stored result: two charges, and a's is the first. Header names are case-insensitive.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "choice",
    prompt: "In an HTTP request, what separates the headers from the body?",
    options: ["A comma", "A blank line", "The word BODY", "A semicolon"],
    answer: 1,
    explanation: "Headers end at the first empty line; the body follows.",
  },
  {
    kind: "choice",
    prompt: "A client wants JSON back. Which request header says so?",
    options: ["Content-Type: application/json", "Accept: application/json", "Location: application/json", "Host: application/json"],
    answer: 1,
    explanation: "Accept is what the client wants to receive.",
  },
  {
    kind: "output",
    code: js(`
const url = new URL("https://x.test/search?q=tutor%20maths&page=2");
console.log(url.searchParams.get("q"), url.searchParams.get("page") + 1);
`),
    options: ["tutor maths 21", "tutor maths 3", "tutor%20maths 21", "tutor maths NaN"],
    explanation: "The %20 is decoded to a space; page is a string, so + 1 joins text.",
  },
  {
    kind: "choice",
    prompt: "Which REST call creates a new review for tutor rina?",
    options: ["GET /tutors/rina/reviews/create", "POST /tutors/rina/reviews", "PUT /createReview?tutor=rina", "PATCH /reviews"],
    answer: 1,
    explanation: "POST to the collection creates an item in it.",
  },
  {
    kind: "multi",
    prompt: "Which methods are idempotent?",
    options: ["GET", "POST", "PUT", "DELETE"],
    answer: [0, 2, 3],
    explanation: "Repeating GET, PUT or DELETE gives the same end state. POST creates again.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json());
app.post("/echo", (req, res) => res.status(201).json({ got: req.body }));
request(app).post("/echo").send({ a: 1 }).then((r) => console.log(r.status, r.body));
`),
    options: ["201 { got: { a: 1 } }", "200 { got: { a: 1 } }", "201 { got: undefined }", "201 {}"],
    explanation: "express.json() parsed the JSON body; the handler echoes it with 201.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.post("/echo", (req, res) => res.json({ got: req.body ?? "nothing" }));
request(app).post("/echo").send({ a: 1 }).then((r) => console.log(r.body));
`),
    options: ["{ got: 'nothing' }", "{ got: { a: 1 } }", "{ got: '{\"a\":1}' }", ERROR],
    explanation: "Without express.json(), Express doesn't parse the body, so req.body is undefined.",
  },
  {
    kind: "choice",
    prompt: "Not signed in at all, a user calls GET /me/bookings. Which status?",
    options: ["401", "403", "404", "400"],
    answer: 0,
    explanation: "No credentials: 401 Unauthorized (really \"unauthenticated\").",
  },
  {
    kind: "choice",
    prompt: "Your code throws an unexpected TypeError while handling a request. Which status should the client get?",
    options: ["400", "404", "500", "200 with an error field"],
    answer: 2,
    explanation: "A bug on the server is a 500. The client did nothing wrong.",
  },
  {
    kind: "choice",
    prompt: "A booking for a date in the past: the JSON is valid and has every field. Which status do many APIs use?",
    options: ["404", "409", "422", "500"],
    answer: 2,
    explanation: "Well-formed but breaks a rule: 422 Unprocessable Content (some APIs use 400 for all validation).",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", (req, res) => res.status(201).location("/x/9").json({ id: 9 }));
request(app).get("/x").then((r) => console.log(r.status, r.get("Location"), r.body.id));
`),
    options: ["201 /x/9 9", "201 undefined 9", "200 /x/9 9", "201 /x/9 undefined"],
    explanation: "status, location and json chain; r.get reads a response header.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/tutors", (req, res) => res.json([]));
request(app).post("/tutors").then((r) => console.log(r.status, r.type));
`),
    options: ["404 text/html", "405 text/html", "200 application/json", "404 application/json"],
    explanation: "No route matches POST /tutors, so Express's default handler answers 404 with an HTML page.",
  },
  {
    kind: "choice",
    prompt: "In ?sort=-createdAt, what does the minus usually mean?",
    options: ["Exclude createdAt", "Descending order: newest first", "Subtract a day", "An error"],
    answer: 1,
    explanation: "A common convention: a leading - means descending.",
  },
  {
    kind: "output",
    code: js(`
const list = ["a", "b", "c", "d", "e", "f", "g"];
const page = (p, limit) => list.slice((p - 1) * limit, p * limit);
console.log(page(2, 3), page(3, 3));
`),
    options: ["[ 'd', 'e', 'f' ] [ 'g' ]", "[ 'c', 'd', 'e' ] [ 'f', 'g' ]", "[ 'd', 'e', 'f' ] []", "[ 'b', 'c', 'd' ] [ 'e', 'f', 'g' ]"],
    explanation: "Page 2 is slice(3, 6); page 3 is slice(6, 9), which has only g.",
  },
  {
    kind: "choice",
    prompt: "Which response best supports an infinite-scroll feed?",
    options: ["{ data: [...], page: 4, total: 9120 }", "{ data: [...], nextCursor: \"p_8812\" }", "[...] with every post", "{ data: [...], offset: 60 }"],
    answer: 1,
    explanation: "A cursor lets the client ask for the next batch, fast and stable while posts are added.",
  },
  {
    kind: "write",
    prompt: "Write `pageInfo(total, page, limit)` returning `{ pages, hasNext, hasPrev }`: the number of pages (at least 1), and whether there's a page after and before `page`.",
    starter: js(`
function pageInfo(total, page, limit) {
  // your code
}
`) + "\n",
    solution: js(`
function pageInfo(total, page, limit) {
  const pages = Math.max(1, Math.ceil(total / limit));
  return { pages, hasNext: page < pages, hasPrev: page > 1 };
}
`),
    tests: [
      { call: "console.log(pageInfo(143, 2, 20));" },
      { call: "console.log(pageInfo(40, 2, 20));" },
      { call: "console.log(pageInfo(0, 1, 20));", hidden: true },
    ],
    explanation: "pages = ceil(total / limit), but at least 1; next exists below the last page, previous above the first.",
  },
  {
    kind: "choice",
    prompt: "Which Cache-Control lets a CDN serve the public tutor list for 5 minutes?",
    options: ["private, max-age=300", "public, max-age=300", "no-store", "no-cache, max-age=5"],
    answer: 1,
    explanation: "public allows shared caches; max-age is in seconds.",
  },
  {
    kind: "choice",
    prompt: "Where does URL versioning put the version?",
    options: ["In the body", "In the path, like /v2/tutors", "In a cookie", "In the status code"],
    answer: 1,
    explanation: "/v1, /v2 prefixes in the path.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", (req, res) => res.sendStatus(204));
request(app).get("/x").then((r) => console.log(r.status, JSON.stringify(r.text)));
`),
    options: ["204 \"\"", "204 \"No Content\"", "200 \"\"", "204 undefined"],
    explanation: "A 204 response never has a body, even with sendStatus.",
  },
  {
    kind: "mistake",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/tutors/:id", (req, res) => {
  const level = req.query.level;
  res.json({ id: req.params.id, nextLevel: level + 1 });
});
request(app).get("/tutors/rina?level=2").then((r) => console.log(r.body));
`),
    wrongLine: 5,
    fixed: "  const level = Number(req.query.level);",
    explanation: "Query values are strings, so level + 1 is \"21\". Convert to a number first.",
  },
  {
    kind: "choice",
    prompt: "Why should an API answer an unexpected crash with a generic message and an error id rather than the error's details?",
    options: [
      "Details make the response too big",
      "Stack traces and SQL tell attackers about your system; the id lets you find the details in your logs",
      "Clients can't read error details",
      "HTTP forbids details in 500 responses",
    ],
    answer: 1,
    explanation: "Log the details server-side; give the client just enough to report it.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps so a successful create answers 201 with a Location header.",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json());
app.post("/tutors", (req, res) => {
  const tutor = { id: "t1", ...req.body };
  res.[___](201).[___]("/tutors/" + tutor.id).[___](tutor);
});
request(app).post("/tutors").send({ name: "Ana" }).then((r) => console.log(r.status, r.headers.location));
`),
    answers: [["status"], ["location"], ["json"]],
    explanation: "res.status(201).location(url).json(body).",
  },
  {
    kind: "output",
    code: js(`
const p = new URLSearchParams("level=2&level=3&q=");
console.log(p.getAll("level").length, JSON.stringify(p.get("q")), p.has("sort"));
`),
    options: ["2 \"\" false", "2 null false", "1 \"\" false", "2 \"\" true"],
    explanation: "Two level values; q is present but empty; sort isn't there.",
  },
  {
    kind: "choice",
    prompt: "What's the main benefit of one error shape (like problem details) across the whole API?",
    options: [
      "Smaller responses",
      "Clients can handle every error the same way, switching on a machine-readable code",
      "It makes errors cacheable",
      "It hides errors from monitoring",
    ],
    answer: 1,
    explanation: "Consistency: one piece of front-end code shows every error.",
  },
  {
    kind: "choice",
    prompt: "Which request header carries an idempotency key, by the usual convention?",
    options: ["Authorization", "Idempotency-Key", "If-None-Match", "Cache-Control"],
    answer: 1,
    explanation: "Idempotency-Key, as Stripe and the IETF draft name it.",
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
app.use(express.json());
app.post("/t", (req, res) => res.json(req.body));
request(app).post("/t").set("Content-Type", "application/json").send('{"name": "Ana",')
  .then((r) => console.log(r.status, r.type));
`),
    options: ["400 text/html", "500 text/html", "200 application/json", "422 application/json"],
    explanation: "express.json() fails to parse the broken body and passes a 400 error on; with no error handler of your own, Express answers with its HTML error page.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/tutors/:id", (req, res) => res.json({ id: req.params.id }));
app.get("/tutors/feed", (req, res) => res.json({ feed: true }));
request(app).get("/tutors/feed").then((r) => console.log(r.body));
`),
    options: ["{ id: 'feed' }", "{ feed: true }", "404", "{ id: 'feed', feed: true }"],
    explanation: "Routes are tried in order; /tutors/:id matches first, with id \"feed\".",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/r/:name", (req, res) => res.json(req.params.name));
request(app).get("/r/C%2B%2B%20basics").then((r) => console.log(r.body));
`),
    options: ["C++ basics", "C%2B%2B%20basics", "C  basics", "C++%20basics"],
    explanation: "Express decodes route parameters.",
  },
  {
    kind: "choice",
    prompt: "A PUT /tutors/rina body leaves out bio. What happens to rina's bio, by REST conventions?",
    options: ["It's kept", "It's removed: PUT replaces the whole resource", "The request is rejected with 409", "It's set to the old value plus the new one"],
    answer: 1,
    explanation: "PUT sends the complete new state. For a partial change, use PATCH.",
  },
  {
    kind: "multi",
    prompt: "A client gets these after a request times out. For which may it safely retry the exact same request?",
    options: ["GET /tutors", "DELETE /bookings/b_4", "POST /payments with no idempotency key", "PUT /tutors/rina"],
    answer: [0, 1, 3],
    explanation: "Idempotent methods are safe to repeat. The keyless POST might pay twice.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const bookings = [{ id: "b1", tutor: "rina", time: "Mon 10:00" }];
const app = express();
app.use(express.json());
app.post("/bookings", (req, res) => {
  const clash = bookings.find((b) => b.tutor === req.body.tutor && b.time === req.body.time);
  if (clash) return res.status(409).json({ error: "taken", existing: clash.id });
  res.status(201).json({ id: "b2" });
});
async function main() {
  const a = await request(app).post("/bookings").send({ tutor: "rina", time: "Mon 10:00" });
  const b = await request(app).post("/bookings").send({ tutor: "rina", time: "Tue 09:00" });
  console.log(a.status, a.body.existing, b.status);
}
main();
`),
    options: ["409 b1 201", "201 undefined 409", "409 undefined 201", "400 b1 201"],
    explanation: "The first clashes with b1; the second is a free slot.",
  },
  {
    kind: "choice",
    prompt: "A list endpoint lets clients choose ?sort=<any field>. Why is that risky?",
    options: [
      "Sort fields can't be strings",
      "Clients could sort by fields they shouldn't see (and infer them), or by unindexed fields that make the query very slow",
      "Sorting is not part of REST",
      "It breaks caching",
    ],
    answer: 1,
    explanation: "Allow a fixed list of sortable fields.",
  },
  {
    kind: "write",
    prompt: "Write `cursorPage(items, after, limit)`: `items` is sorted by `id`. Return `{ data, nextCursor }` with up to `limit` items whose id is greater than `after` (all items when `after` is null), and nextCursor the last returned id when more remain, else null.",
    starter: js(`
function cursorPage(items, after, limit) {
  // your code
}
const ITEMS = ["a", "b", "c", "d", "e"].map((id) => ({ id }));
`) + "\n",
    solution: js(`
function cursorPage(items, after, limit) {
  const rest = after === null ? items : items.filter((x) => x.id > after);
  const data = rest.slice(0, limit);
  const nextCursor = rest.length > limit ? data[data.length - 1].id : null;
  return { data: data.map((x) => x.id), nextCursor };
}
const ITEMS = ["a", "b", "c", "d", "e"].map((id) => ({ id }));
`),
    tests: [
      { call: "console.log(cursorPage(ITEMS, null, 2));" },
      { call: 'console.log(cursorPage(ITEMS, "b", 2));' },
      { call: 'console.log(cursorPage(ITEMS, "c", 2), cursorPage(ITEMS, "e", 2));', hidden: true },
    ],
    explanation: "Skip to after the cursor, take limit, and only give a next cursor when something is left.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
const v2 = express.Router();
v2.get("/tutors", (req, res) => res.json({ base: req.baseUrl, url: req.url, original: req.originalUrl }));
app.use("/api/v2", v2);
request(app).get("/api/v2/tutors?level=1").then((r) => console.log(Object.values(r.body).join(" | ")));
`),
    options: [
      "/api/v2 | /tutors?level=1 | /api/v2/tutors?level=1",
      "/api/v2 | /api/v2/tutors?level=1 | /api/v2/tutors?level=1",
      " | /tutors?level=1 | /tutors?level=1",
      "/api/v2/tutors | ?level=1 | /api/v2/tutors?level=1",
    ],
    explanation: "Inside a mounted router, baseUrl is the mount path and url is the rest; originalUrl never changes.",
  },
  {
    kind: "choice",
    prompt: "Your API changes the field rate from \"120k\" (a string) to { amount: 120000, currency: \"IDR\" }. Old mobile apps still call it. What's the safe plan?",
    options: [
      "Change it in place; users will update their apps",
      "Ship it under /v2, keep /v1 unchanged with Deprecation and Sunset headers, and remove v1 after the sunset date",
      "Send both in the same field",
      "Return 410 Gone to old apps",
    ],
    answer: 1,
    explanation: "A type change is breaking, so it needs a new version and a deprecation period.",
  },
  {
    kind: "choice",
    prompt: "Why must a user's profile response not use Cache-Control: public?",
    options: [
      "It's slower",
      "A shared cache (a CDN or proxy) could store it and serve it to other users",
      "Browsers ignore public",
      "Profiles change every second",
    ],
    answer: 1,
    explanation: "public lets shared caches keep it. Personal data is private (or no-store).",
  },
  {
    kind: "output",
    code: js(`
async function main() {
  const res = new Response(JSON.stringify({ error: "taken" }), {
    status: 409,
    headers: { "Content-Type": "application/problem+json" },
  });
  console.log(res.ok, res.status, res.headers.get("content-type"));
  const body = await res.json();
  console.log(body.error);
}
main();
`),
    options: ["false 409 application/problem+json\ntaken", "true 409 application/problem+json\ntaken", "false 409 application/json\ntaken", "false 409 application/problem+json\nundefined"],
    explanation: "409 isn't ok; the header is as set; json() parses the body whatever its exact JSON type.",
  },
  {
    kind: "choice",
    prompt: "What does the server need to keep for idempotency keys to work across several API servers?",
    options: [
      "Nothing: each server's memory is enough",
      "A shared store (database or Redis) of key → response, with an expiry",
      "A cookie on the client",
      "A longer timeout",
    ],
    answer: 1,
    explanation: "A retry may reach a different server, so they must share the stored responses.",
  },
  {
    kind: "mistake",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
const ALLOWED = ["rate", "level"];
app.get("/tutors", (req, res) => {
  const field = req.query.sort ?? "level";
  if (ALLOWED.includes(field)) return res.status(400).json({ error: "bad sort" });
  res.json({ sortedBy: field });
});
request(app).get("/tutors?sort=rate").then((r) => console.log(r.status, r.body));
`),
    wrongLine: 7,
    fixed: "  if (!ALLOWED.includes(field)) return res.status(400).json({ error: \"bad sort\" });",
    explanation: "The check is inverted: it rejects the allowed fields. Reject the ones not in the list.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/a", (req, res) => res.redirect("/b"));
app.get("/b", (req, res) => res.json({ here: "b" }));
request(app).get("/a").then((r) => console.log(r.status, r.headers.location, JSON.stringify(r.body)));
`),
    options: ["302 /b {}", "200 undefined {\"here\":\"b\"}", "301 /b {}", "302 /b {\"here\":\"b\"}"],
    explanation: "res.redirect defaults to 302. supertest doesn't follow it, and the redirect's body is text, so body is {}.",
  },
  {
    kind: "choice",
    prompt: "In OpenAPI, what's `components/schemas` for?",
    options: [
      "Database migrations",
      "Reusable data shapes (like Tutor) that paths refer to with $ref",
      "The server's environment variables",
      "Test cases",
    ],
    answer: 1,
    explanation: "Define a schema once and $ref it from every request and response that uses it.",
  },
  {
    kind: "write",
    prompt: "The starter has an Express app. Add `GET /tutors` that supports `?level=` (a filter) and `?limit=` (default 2, at most 5, and 400 with `{ error: \"limit must be 1-5\" }` for anything that isn't a whole number from 1 to 5), answering with an array of ids.",
    starter: js(`
const express = require("express");
const request = require("supertest");
const TUTORS = [
  { id: "ana", level: 1 }, { id: "arif", level: 3 }, { id: "budi", level: 3 },
  { id: "dewi", level: 2 }, { id: "rina", level: 2 }, { id: "sari", level: 1 },
];
const app = express();
`) + "\n",
    solution: js(`
const express = require("express");
const request = require("supertest");
const TUTORS = [
  { id: "ana", level: 1 }, { id: "arif", level: 3 }, { id: "budi", level: 3 },
  { id: "dewi", level: 2 }, { id: "rina", level: 2 }, { id: "sari", level: 1 },
];
const app = express();

app.get("/tutors", (req, res) => {
  const limit = req.query.limit === undefined ? 2 : Number(req.query.limit);
  if (!Number.isInteger(limit) || limit < 1 || limit > 5) return res.status(400).json({ error: "limit must be 1-5" });
  let list = TUTORS;
  if (req.query.level) list = list.filter((t) => t.level === Number(req.query.level));
  res.json(list.slice(0, limit).map((t) => t.id));
});
`),
    tests: [
      { call: 'request(app).get("/tutors").then((r) => console.log(r.status, r.body));' },
      { call: 'request(app).get("/tutors?level=1&limit=5").then((r) => console.log(r.status, r.body));' },
      { call: 'request(app).get("/tutors?limit=9").then((r) => console.log(r.status, r.body));' },
      { call: 'request(app).get("/tutors?limit=2.5").then((r) => console.log(r.status, r.body));', hidden: true },
    ],
    explanation: "Validate limit before using it; filter, then cut to the limit.",
  },
  {
    kind: "choice",
    prompt: "GET /bookings/b_9 belongs to another user. Some APIs answer 404 instead of 403. Why?",
    options: [
      "404 is faster",
      "403 would confirm that b_9 exists, which leaks information",
      "403 is deprecated",
      "Browsers retry 403s",
    ],
    answer: 1,
    explanation: "Answering \"not found\" hides whether a resource you may not see exists at all.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/x", (req, res) => res.send({ n: 1 }));
app.get("/y", (req, res) => res.send("<b>hi</b>"));
async function main() {
  const x = await request(app).get("/x");
  const y = await request(app).get("/y");
  console.log(x.type, y.type);
}
main();
`),
    options: ["application/json text/html", "text/html text/html", "application/json text/plain", "text/plain text/html"],
    explanation: "res.send with an object sends JSON; with a string it defaults to HTML.",
  },
  {
    kind: "choice",
    prompt: "A client sends `If-None-Match: \"v7\"` and the resource's current ETag is \"v7\". What's the best answer?",
    options: ["200 with the full body", "304 Not Modified with no body", "409 Conflict", "412 Precondition Failed"],
    answer: 1,
    explanation: "The client's copy is current: 304, no body.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.get("/stats", (req, res) => {
  const n = Number(req.query.n);
  res.json({ n, ok: Number.isInteger(n) });
});
async function main() {
  for (const q of ["n=4", "n=", "n=1e2", ""]) {
    const r = await request(app).get("/stats?" + q);
    console.log(JSON.stringify(r.body));
  }
}
main();
`),
    options: [
      "{\"n\":4,\"ok\":true}\n{\"n\":0,\"ok\":true}\n{\"n\":100,\"ok\":true}\n{\"n\":null,\"ok\":false}",
      "{\"n\":4,\"ok\":true}\n{\"n\":null,\"ok\":false}\n{\"n\":100,\"ok\":true}\n{\"n\":null,\"ok\":false}",
      "{\"n\":4,\"ok\":true}\n{\"n\":0,\"ok\":true}\n{\"n\":null,\"ok\":false}\n{\"n\":null,\"ok\":false}",
      "{\"n\":4,\"ok\":true}\n{\"n\":0,\"ok\":true}\n{\"n\":100,\"ok\":true}\n{\"n\":0,\"ok\":true}",
    ],
    explanation: "Number(\"\") is 0 and Number(\"1e2\") is 100, both integers; a missing n is undefined → NaN → null in JSON. Number() accepts surprising input: validate properly (Chapter 3).",
  },
  {
    kind: "choice",
    prompt: "Which status fits a POST /bookings whose request is fine, but the payment service you call is down?",
    options: ["400", "409", "502 or 503", "404"],
    answer: 2,
    explanation: "A service behind you failed: 502 Bad Gateway (bad answer) or 503 Service Unavailable (down).",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.put("/settings", (req, res) => res.sendStatus(204));
async function main() {
  const r = await request(app).get("/settings");
  console.log(r.status, r.text.includes("Cannot GET /settings"));
}
main();
`),
    options: ["404 true", "405 true", "204 false", "404 false"],
    explanation: "Only PUT is routed; a GET finds no route and gets Express's 404 page.",
  },
  {
    kind: "choice",
    prompt: "What is the main reason to describe an API in OpenAPI rather than only in a wiki page?",
    options: [
      "It's required by HTTP",
      "It's machine-readable, so docs, clients, mocks and tests can be generated and checked against it",
      "It's shorter",
      "Wikis can't hold code",
    ],
    answer: 1,
    explanation: "Tools can read it, so the description becomes something you can generate from and test against.",
  },
  {
    kind: "output",
    code: js(`
const express = require("express");
const request = require("supertest");
const app = express();
app.use(express.json());
app.patch("/tutors/:id", (req, res) => res.json({ id: req.params.id, changes: Object.keys(req.body ?? {}) }));
async function main() {
  const a = await request(app).patch("/tutors/rina").send({ level: 3, rate: 130 });
  const b = await request(app).patch("/tutors/rina").send("level=3");
  console.log(a.body.changes, b.body.changes);
}
main();
`),
    options: ["[ 'level', 'rate' ] []", "[ 'level', 'rate' ] [ 'level' ]", "[ 'level', 'rate' ] [ 'level=3' ]", ERROR],
    explanation: "The second body is sent as a form (a string), not JSON, so express.json() leaves req.body undefined.",
  },
];

export const BACKEND_CH2: JsChapter = {
  course: COURSE_B,
  chapterTitle: "Chapter 2: HTTP and REST API Design",
  lessons: [P1, P2, P3, P4, P5],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
