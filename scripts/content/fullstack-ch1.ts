/**
 * Front End Development with React and Next.js — Chapter 1: How the Web Works
 * (Dec 2026). Four lessons, each with a Warm-up and a Check, then the Unit
 * Test and the Challenge Test. Built by scripts/setup-fullstack-chapter.ts 1.
 *
 * Requests and responses are shown with the browser's own URL, Request,
 * Response and Headers objects, so every example runs (in Node and in the
 * app's runner) without a network. Lesson 4's pages are checked in Chrome.
 */
import { ERROR, GUIDED_TAIL, js, md, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const html = js;
const SCRATCH_NOTE = "The box below runs JavaScript in your browser. Press **Run ▶** (or Ctrl/⌘ + Enter) and the output appears underneath.";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Clients, Servers and URLs",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Every web app is a conversation: a **client** (usually a browser) asks, a **server** answers. Before writing any front-end code it pays to know exactly what is being asked for, and that starts with the address: the **URL**.",
      "",
      "**You will learn:**",
      "- what clients, servers, DNS and IP addresses do",
      "- the parts of a URL: scheme, host, port, path, query and fragment",
      "- reading and building URLs in JavaScript with `URL` and `URLSearchParams`",
      "- why some characters have to be encoded",
      "",
      "## Client and server",
      "",
      "When you type `https://shop.example.com/items` into a browser:",
      "",
      "1. The browser asks **DNS** (the internet's phone book) for the IP address of `shop.example.com`, for example `93.184.215.14`.",
      "2. It opens a connection to that address. With `https` the connection is encrypted (TLS) before anything is sent.",
      "3. It sends an **HTTP request**: \"GET /items\".",
      "4. The server sends back an **HTTP response**: a status (200 OK), some headers and a body, here an HTML page.",
      "",
      "The browser is the client. The server can be a single machine, a fleet behind a load balancer, or a CDN edge near you; from the outside it looks the same. A front end you build in this course is code that runs in the client and talks to servers this way.",
      "",
      "## The parts of a URL",
      "",
      "```text",
      "https://shop.example.com:8080/items/42?color=red&size=m#reviews",
      "└─┬─┘   └───────┬──────┘ └┬─┘└───┬───┘└───────┬───────┘└──┬───┘",
      "scheme        host      port  path        query       fragment",
      "```",
      "",
      "- **scheme**: how to talk: `https` (encrypted) or `http`.",
      "- **host**: which server. A **port** is only written when it isn't the default (443 for https, 80 for http).",
      "- **path**: which resource on that server.",
      "- **query**: extra `key=value` pairs after `?`, joined with `&`. Search terms, filters, page numbers.",
      "- **fragment**: after `#`, a place *inside* the page. It is never sent to the server; the browser keeps it.",
      "",
      "JavaScript has a built-in `URL` class that splits a URL for you:"
    ),
    { kind: "example", code: js(`
const url = new URL("https://shop.example.com:8080/items/42?color=red&size=m#reviews");
console.log(url.protocol);
console.log(url.hostname);
console.log(url.port);
console.log(url.pathname);
console.log(url.search);
console.log(url.hash);
console.log(url.origin);
`) },
    md(
      "The **origin** is scheme + host + port. Browsers use it for security: a page may freely talk to its own origin, but a different origin has to allow it (that's CORS, which you will meet in the backend course).",
      "",
      "## Default ports disappear",
      "",
      "`443` is the default port for `https`, so the `URL` class drops it:"
    ),
    { kind: "example", code: js(`
const a = new URL("https://example.com:443/docs");
const b = new URL("http://localhost:3000/");
console.log(a.port === "", a.href);
console.log(b.port, b.host);
`) },
    md(
      "`localhost` is your own computer. When you run a Next.js app on your laptop it answers at `http://localhost:3000`.",
      "",
      "## The query string: URLSearchParams",
      "",
      "`url.searchParams` reads and writes the query part. `get` returns `null` when a key is missing, and a key can appear more than once:"
    ),
    { kind: "example", code: js(`
const url = new URL("https://shop.example.com/search?q=shoes&tag=sale&tag=new");
console.log(url.searchParams.get("q"));
console.log(url.searchParams.get("page"));
console.log(url.searchParams.getAll("tag"));
url.searchParams.set("page", "2");
console.log(url.href);
`) },
    md(
      "## Encoding",
      "",
      "Spaces, `&`, `?`, `#` and non-English letters can't sit in a URL as they are: they would be confused with the URL's own punctuation. They are **percent-encoded** (`%20` is a space, `%26` is `&`). `URLSearchParams` encodes for you, and writes a space as `+`. For a single piece of a URL, use `encodeURIComponent`."
    ),
    { kind: "example", code: js(`
const params = new URLSearchParams({ q: "red shoes & bags", city: "Jakarta" });
console.log(params.toString());
console.log(encodeURIComponent("a b/c?d"));
console.log(decodeURIComponent("caf%C3%A9"));
`) },
    {
      kind: "mistake",
      title: "Gluing a query by hand",
      code: js(`
const term = "salt & pepper";
const url = "https://recipes.example.com/search?q=" + term;
console.log(new URL(url).searchParams.get("q"));
`),
      explain: "The `&` in the search term starts a new parameter, so the server sees `q=salt ` and a stray parameter ` pepper`. Never paste user input into a URL as it is.",
      fix: js(`
const term = "salt & pepper";
const url = new URL("https://recipes.example.com/search");
url.searchParams.set("q", term);
console.log(url.searchParams.get("q"));
`),
    },
    md(
      "## Relative URLs",
      "",
      "Inside a page, links are often **relative**: `/about` or `../img/logo.png`. The browser resolves them against the page's own URL. `new URL(relative, base)` does the same:"
    ),
    { kind: "example", code: js(`
const page = "https://site.example.com/blog/2026/post.html";
console.log(new URL("/about", page).href);
console.log(new URL("photo.jpg", page).href);
console.log(new URL("../index.html", page).href);
`) },
    { kind: "crash", lead: "A string that isn't a full URL, with no base, can't be parsed:", code: js(`
console.log("parsing...");
const url = new URL("shop.example.com/items");
console.log(url.hostname);
`) },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "A search link",
      intro: "You'll build the link a shop's search box sends you to, piece by piece. " + GUIDED_TAIL,
      starterCode: js(`
const base = "https://shop.example.com/search";
// Step 1: make a URL from base and print its pathname
`) + "\n",
      steps: [
        {
          title: "Parse the base",
          instructions: "Create `const url = new URL(base);` and print `url.pathname`.",
          hints: ["`new URL(base)` splits the address.", "`console.log(url.pathname);`"],
          solution: js(`
const base = "https://shop.example.com/search";
const url = new URL(base);
console.log(url.pathname);
`),
        },
        {
          title: "Add the search",
          instructions: "Set two query parameters: `q` to `\"running shoes\"` and `page` to `\"1\"`. Then print `url.href`.",
          hints: ["`url.searchParams.set(name, value)`", "A space becomes `+` in the query."],
          codeChecks: [{ pattern: "searchParams\\.set", message: "Use url.searchParams.set to add the parameters" }],
          solution: js(`
const base = "https://shop.example.com/search";
const url = new URL(base);
console.log(url.pathname);
url.searchParams.set("q", "running shoes");
url.searchParams.set("page", "1");
console.log(url.href);
`),
        },
        {
          title: "Next page",
          instructions: "Read `page`, add 1 to it (it's a string: convert it with `Number`), set it back, and print `url.search`.",
          hints: ["`Number(url.searchParams.get(\"page\")) + 1`", "`set` turns the number back into a string."],
          solution: js(`
const base = "https://shop.example.com/search";
const url = new URL(base);
console.log(url.pathname);
url.searchParams.set("q", "running shoes");
url.searchParams.set("page", "1");
console.log(url.href);
const next = Number(url.searchParams.get("page")) + 1;
url.searchParams.set("page", String(next));
console.log(url.search);
`),
        },
      ],
    },
    md("## Try it yourself", "", SCRATCH_NOTE),
    {
      kind: "try",
      title: "Where does this link go?",
      task: "Print the hostname, the path and the value of `ref` for `https://news.example.org/world/asia?ref=home#top`.",
      starterCode: js(`
const link = "https://news.example.org/world/asia?ref=home#top";
`) + "\n",
      solution: js(`
const link = new URL("https://news.example.org/world/asia?ref=home#top");
console.log(link.hostname);
console.log(link.pathname);
console.log(link.searchParams.get("ref"));
`),
    },
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "output",
      code: js(`
const url = new URL("https://maps.example.com/place/monas?zoom=15#photos");
console.log(url.hostname);
`),
      options: ["maps.example.com", "https://maps.example.com", "maps.example.com/place/monas", "example.com"],
      explanation: "hostname is just the server's name, with no scheme, port or path.",
      hints: ["Which part of the URL names the server?", "Leave out https:// and everything after the first /."],
    },
    {
      kind: "choice",
      prompt: "In `https://shop.example.com/cart#summary`, which part is never sent to the server?",
      options: ["#summary", "/cart", "shop.example.com", "https"],
      answer: 0,
      explanation: "The fragment (after #) stays in the browser. It points to a place inside the page.",
      hints: ["One part only matters once the page has arrived.", "It starts with #."],
    },
    {
      kind: "output",
      code: js(`
const url = new URL("https://api.example.com/users?role=admin");
console.log(url.searchParams.get("role"), url.searchParams.get("limit"));
`),
      options: ["admin null", "admin undefined", "role=admin null", "admin \"\""],
      explanation: "get returns the value for a key, or null when the key isn't in the query.",
      hints: ["Is there a limit in the URL?", "A missing key gives null, not undefined."],
    },
    {
      kind: "choice",
      prompt: "What does DNS do?",
      options: ["Turns a host name like example.com into an IP address", "Encrypts the connection", "Stores the website's files", "Decides which HTML to send"],
      answer: 0,
      explanation: "DNS is a lookup from names to addresses. Encryption is TLS, and the files come from the server.",
      hints: ["Computers connect to numeric addresses.", "Names are for people; something has to translate them."],
    },
    {
      kind: "output",
      code: js(`
const url = new URL("https://example.com:443/");
console.log(url.port === "" ? "default" : url.port);
`),
      options: ["default", "443", ":443", ERROR],
      explanation: "443 is https's default port, so the URL class leaves the port empty.",
      hints: ["What is the default port for https?", "Default ports aren't kept."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const url = new URL("https://shop.example.com/items/42?color=red#reviews");
console.log(url.pathname + url.search);
`),
      options: ["/items/42?color=red", "/items/42", "items/42?color=red", "/items/42?color=red#reviews"],
      explanation: "pathname is /items/42 and search includes the ? but not the fragment.",
    },
    {
      kind: "output",
      code: js(`
const params = new URLSearchParams({ q: "nasi goreng", page: "2" });
console.log(params.toString());
`),
      options: ["q=nasi+goreng&page=2", "q=nasi goreng&page=2", "q=nasi%20goreng&page=2", "?q=nasi+goreng&page=2"],
      explanation: "URLSearchParams encodes a space as + and doesn't add the ?.",
    },
    {
      kind: "output",
      code: js(`
const url = new URL("https://site.example.com/docs/guide/intro.html");
console.log(new URL("../api.html", url).pathname);
`),
      options: ["/docs/api.html", "/docs/guide/api.html", "/api.html", "/docs/guide/../api.html"],
      explanation: "intro.html lives in /docs/guide/; .. goes up to /docs/, so the result is /docs/api.html.",
    },
    {
      kind: "error",
      code: js(`
const url = new URL("www.example.com/about");
console.log(url.pathname);
`),
      options: ["TypeError", "SyntaxError", "RangeError", "ReferenceError"],
      explanation: "With no scheme and no base, it isn't a valid URL; the URL constructor throws a TypeError (\"Invalid URL\").",
    },
    {
      kind: "choice",
      prompt: "What is the origin of `https://app.example.com:8443/dashboard?tab=2`?",
      options: ["https://app.example.com:8443", "app.example.com", "https://app.example.com:8443/dashboard", "https://app.example.com"],
      answer: 0,
      explanation: "Origin = scheme + host + port. The port isn't the default, so it stays.",
    },
    {
      kind: "output",
      code: js(`
const url = new URL("https://blog.example.com/?tag=css&tag=html&tag=js");
console.log(url.searchParams.getAll("tag").length, url.searchParams.get("tag"));
`),
      options: ["3 css", "3 js", "1 css", "3 css,html,js"],
      explanation: "getAll returns every value; get returns only the first.",
    },
    {
      kind: "mistake",
      prompt: "This should print the search term exactly as typed. One line is wrong. Which one?",
      code: js(`
const term = "fish & chips";
const url = new URL("https://food.example.com/search");
url.search = "?q=" + term;
console.log(url.searchParams.get("q"));
`),
      wrongLine: 3,
      fixed: 'url.searchParams.set("q", term);',
      explanation: "Pasting the term by hand lets & start a new parameter. searchParams.set encodes it.",
    },
    {
      kind: "multi",
      prompt: "Which of these are sent to the server when the browser requests `https://shop.example.com/cart?coupon=SAVE10#total`?",
      options: ["The host shop.example.com", "The path /cart", "The query coupon=SAVE10", "The fragment #total"],
      answer: [0, 1, 2],
      explanation: "Everything except the fragment is part of the request.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. HTTP Requests and Responses",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Every image, stylesheet, API call and page load is an HTTP request with an HTTP response. When something in your app doesn't load, the answer is almost always in one of the two.",
      "",
      "**You will learn:**",
      "- the shape of a request: method, URL, headers and body",
      "- the shape of a response: status, headers and body",
      "- the methods GET, POST, PUT, PATCH and DELETE, and which are safe to repeat",
      "- the status code families, and the codes you'll see every day",
      "",
      "## What a request looks like",
      "",
      "HTTP is plain text (HTTP/2 and HTTP/3 pack it more tightly, but the meaning is the same):",
      "",
      "```http",
      "POST /api/bookings HTTP/1.1",
      "Host: tutor.example.com",
      "Content-Type: application/json",
      "Authorization: Bearer eyJhbGciOi...",
      "",
      "{\"date\":\"2026-12-20\",\"slot\":\"10:00\"}",
      "```",
      "",
      "- The first line has the **method** (`POST`) and the **path**.",
      "- Then **headers**, one `Name: value` per line: who it's for, what the body is, who is asking.",
      "- After a blank line, the **body** (if any).",
      "",
      "And the response:",
      "",
      "```http",
      "HTTP/1.1 201 Created",
      "Content-Type: application/json",
      "Location: /api/bookings/381",
      "",
      "{\"id\":381,\"date\":\"2026-12-20\",\"slot\":\"10:00\"}",
      "```",
      "",
      "## Request and Response in JavaScript",
      "",
      "Browsers (and Node) have `Request`, `Response` and `Headers` objects. `fetch` sends a `Request` and gives you a `Response`. You can also make them yourself, which lets us look at them here without any network:"
    ),
    { kind: "example", code: js(`
const req = new Request("https://tutor.example.com/api/bookings", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ date: "2026-12-20", slot: "10:00" }),
});
console.log(req.method, new URL(req.url).pathname);
console.log(req.headers.get("content-type"));
`) },
    md(
      "Header names are **case-insensitive**: `Content-Type` and `content-type` are the same header.",
      "",
      "## Methods",
      "",
      "| Method | Meaning | Body? | Safe to repeat? |",
      "|---|---|---|---|",
      "| `GET` | read a resource | no | yes |",
      "| `POST` | create something / run an action | yes | **no**: twice may create two |",
      "| `PUT` | replace a resource with this one | yes | yes |",
      "| `PATCH` | change part of a resource | yes | usually not guaranteed |",
      "| `DELETE` | remove a resource | rarely | yes |",
      "",
      "\"Safe to repeat\" is called **idempotent**: doing it twice leaves the same result as doing it once. That's why browsers warn before re-sending a form (a POST) when you refresh, but happily reload a GET.",
      "",
      "A GET can't carry a body; the browser refuses to build one:"
    ),
    { kind: "crash", code: js(`
console.log("building the request...");
const req = new Request("https://api.example.com/search", { method: "GET", body: "q=shoes" });
console.log(req.method);
`) },
    md(
      "## Status codes",
      "",
      "The first digit tells you the family:",
      "",
      "- **2xx success**: `200 OK`, `201 Created`, `204 No Content` (success, empty body).",
      "- **3xx redirect**: `301 Moved Permanently`, `302 Found`, `304 Not Modified` (use your cached copy).",
      "- **4xx the client's fault**: `400 Bad Request`, `401 Unauthorized` (not signed in), `403 Forbidden` (signed in, not allowed), `404 Not Found`, `409 Conflict`, `422 Unprocessable Content` (validation failed), `429 Too Many Requests`.",
      "- **5xx the server's fault**: `500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable`.",
      "",
      "`response.ok` is `true` exactly for 200–299:"
    ),
    { kind: "example", code: js(`
const created = new Response('{"id":381}', { status: 201 });
const empty = new Response(null, { status: 204 });
const missing = new Response("Not found", { status: 404 });
const broken = new Response("Oops", { status: 500 });
for (const res of [created, empty, missing, broken]) {
  console.log(res.status, res.ok);
}
`) },
    {
      kind: "mistake",
      title: "Treating every response as success",
      code: js(`
async function main() {
  const res = new Response('{"error":"Slot already taken"}', { status: 409 });
  const data = await res.json();
  console.log("Booked:", data.id);
}
main();
`),
      explain: "`fetch` only fails on network errors. A 409 or a 500 still arrives as a normal response, so code that doesn't check `res.ok` (or `res.status`) carries on with an error body as if it were data.",
      fix: js(`
async function main() {
  const res = new Response('{"error":"Slot already taken"}', { status: 409 });
  const data = await res.json();
  if (!res.ok) {
    console.log("Failed (" + res.status + "):", data.error);
    return;
  }
  console.log("Booked:", data.id);
}
main();
`),
    },
    md(
      "## Headers you will meet",
      "",
      "- `Content-Type`: what the body is: `text/html`, `application/json`, `image/png`…",
      "- `Accept`: what the client would like back.",
      "- `Authorization`: who is asking (a token).",
      "- `Cookie` / `Set-Cookie`: small values the browser stores and sends back with every request to that site (sign-in sessions live here).",
      "- `Cache-Control`: how long the response may be reused, e.g. `max-age=3600`.",
      "- `Location`: where a redirect (3xx) or a newly created resource (201) is."
    ),
    { kind: "example", code: js(`
const res = new Response("<h1>Hi</h1>", {
  status: 200,
  headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "max-age=3600" },
});
console.log(res.headers.get("CACHE-CONTROL"));
console.log(res.headers.has("set-cookie"));
`) },
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Reading a response",
      intro: "You'll write the function every front end needs: look at a response and decide what to tell the user. " + GUIDED_TAIL,
      starterCode: js(`
function describe(res) {
  // Step 1: return "success" for a 2xx response, otherwise "failure"
}
console.log(describe(new Response(null, { status: 204 })));
console.log(describe(new Response("x", { status: 404 })));
`) + "\n",
      steps: [
        {
          title: "Success or not",
          instructions: "Make `describe` return `\"success\"` when `res.ok` is true, otherwise `\"failure\"`.",
          hints: ["`res.ok` is a boolean.", "`return res.ok ? \"success\" : \"failure\";`"],
          solution: js(`
function describe(res) {
  return res.ok ? "success" : "failure";
}
console.log(describe(new Response(null, { status: 204 })));
console.log(describe(new Response("x", { status: 404 })));
`),
        },
        {
          title: "Whose fault?",
          instructions: "Split failures: return `\"client error\"` for 400–499 and `\"server error\"` for 500 and above. Add a third call with status `503`.",
          hints: ["Check `res.status >= 500` first, or test the 4xx range.", "`console.log(describe(new Response(\"x\", { status: 503 })));`"],
          solution: js(`
function describe(res) {
  if (res.ok) return "success";
  if (res.status >= 500) return "server error";
  return "client error";
}
console.log(describe(new Response(null, { status: 204 })));
console.log(describe(new Response("x", { status: 404 })));
console.log(describe(new Response("x", { status: 503 })));
`),
        },
        {
          title: "Sign in again",
          instructions: "A `401` means the user isn't signed in. Return `\"please sign in\"` for it, before the other client errors. Add a fourth call with status `401`.",
          hints: ["Test `res.status === 401` before the generic client-error return."],
          solution: js(`
function describe(res) {
  if (res.ok) return "success";
  if (res.status >= 500) return "server error";
  if (res.status === 401) return "please sign in";
  return "client error";
}
console.log(describe(new Response(null, { status: 204 })));
console.log(describe(new Response("x", { status: 404 })));
console.log(describe(new Response("x", { status: 503 })));
console.log(describe(new Response("x", { status: 401 })));
`),
        },
      ],
    },
    md("## Try it yourself", "", SCRATCH_NOTE),
    {
      kind: "try",
      title: "Build a PATCH request",
      task: "Make a `Request` to `https://api.example.com/users/7` with method `PATCH`, a JSON content type and the body `{\"name\":\"Dewi\"}`. Print its method and its content type.",
      starterCode: "\n",
      solution: js(`
const req = new Request("https://api.example.com/users/7", {
  method: "PATCH",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ name: "Dewi" }),
});
console.log(req.method);
console.log(req.headers.get("content-type"));
`),
    },
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "output",
      code: js(`
const res = new Response("Not found", { status: 404 });
console.log(res.status, res.ok);
`),
      options: ["404 false", "404 true", "200 false", "Not found false"],
      explanation: "ok is true only for 200–299.",
      hints: ["Is 404 between 200 and 299?", "ok is a yes/no for success."],
    },
    {
      kind: "choice",
      prompt: "Which method should a \"Delete my account\" button send?",
      options: ["DELETE", "GET", "PUT", "HEAD"],
      answer: 0,
      explanation: "DELETE removes a resource. A GET must never change anything: browsers and crawlers send GETs freely.",
      hints: ["The method names describe the action.", "GET only reads."],
    },
    {
      kind: "output",
      code: js(`
const req = new Request("https://api.example.com/items", { method: "post" });
console.log(req.method);
`),
      options: ["POST", "post", "GET", ERROR],
      explanation: "The standard methods are normalised to upper case.",
      hints: ["Method names are written in capitals.", "The Request fixes the case for you."],
    },
    {
      kind: "choice",
      prompt: "A user is signed in but opens another user's private page. Which status fits best?",
      options: ["403 Forbidden", "401 Unauthorized", "404 Not Found", "500 Internal Server Error"],
      answer: 0,
      explanation: "401 means \"we don't know who you are\"; 403 means \"we know, and you're not allowed\". (Some sites answer 404 to hide that the page exists, but 403 is the meaning.)",
      hints: ["Is the server unsure who the user is?", "Known user, no permission."],
    },
    {
      kind: "output",
      code: js(`
const res = new Response("{}", { headers: { "Content-Type": "application/json" } });
console.log(res.headers.get("content-type"), res.status);
`),
      options: ["application/json 200", "null 200", "application/json undefined", "Content-Type 200"],
      explanation: "Header names ignore case, and a Response defaults to status 200.",
      hints: ["Does the case of a header name matter?", "No status given: what's the default?"],
    },
  ],
  check: [
    {
      kind: "error",
      code: js(`
const req = new Request("https://api.example.com/users", { method: "GET", body: "{}" });
console.log(req.method);
`),
      options: ["TypeError", "SyntaxError", "RangeError", "ReferenceError"],
      explanation: "A GET (or HEAD) request can't have a body, so the constructor throws a TypeError.",
    },
    {
      kind: "output",
      code: js(`
const codes = [200, 201, 204, 301, 404, 500];
console.log(codes.map((s) => (s === 204 ? new Response(null, { status: s }) : new Response("x", { status: s }))).filter((r) => r.ok).length);
`),
      options: ["3", "2", "4", "6"],
      explanation: "200, 201 and 204 are 2xx; 301, 404 and 500 are not ok.",
    },
    {
      kind: "multi",
      prompt: "Which methods are idempotent (sending twice leaves the same result as once)?",
      options: ["GET", "PUT", "DELETE", "POST"],
      answer: [0, 1, 2],
      explanation: "POST usually creates something new each time, so sending it twice can create two.",
    },
    {
      kind: "choice",
      prompt: "A form sends an email address that isn't valid. Which status should the API return?",
      options: ["422 Unprocessable Content (or 400 Bad Request)", "500 Internal Server Error", "201 Created", "301 Moved Permanently"],
      answer: 0,
      explanation: "Bad input is the client's fault, so it's a 4xx. 422 says \"I understood it, but it failed validation\".",
    },
    {
      kind: "output",
      code: js(`
const res = new Response("ok", { headers: { "Set-Cookie": "session=abc; HttpOnly" } });
console.log(res.headers.has("set-cookie"), res.headers.has("cookie"));
`),
      options: ["true false", "true true", "false false", "false true"],
      explanation: "The server sets cookies with Set-Cookie; the browser sends them back with Cookie. They are different headers.",
    },
    {
      kind: "mistake",
      prompt: "This should report the error message from a failed request, and the data otherwise. One line is wrong. Which one?",
      code: js(`
async function show(res) {
  const body = await res.json();
  if (res.status > 200) return "Error: " + body.error;
  return "Data: " + body.name;
}
show(new Response('{"name":"Rina"}', { status: 201 })).then(console.log);
`),
      wrongLine: 3,
      fixed: '  if (!res.ok) return "Error: " + body.error;',
      explanation: "201 is a success, but > 200 treats it as an error. Use res.ok, which covers the whole 2xx range.",
    },
    {
      kind: "choice",
      prompt: "Your app shows stale data after the server changed it, and DevTools shows the response came \"from disk cache\". Which header controls that?",
      options: ["Cache-Control", "Content-Type", "Authorization", "Location"],
      answer: 0,
      explanation: "Cache-Control (e.g. max-age=3600) says how long a response may be reused without asking the server.",
    },
    {
      kind: "output",
      code: js(`
async function main() {
  const res = new Response(JSON.stringify({ slot: "10:00", free: false }), { status: 409 });
  const data = await res.json();
  console.log(res.ok ? "booked " + data.slot : "taken " + data.slot);
}
main();
`),
      options: ["taken 10:00", "booked 10:00", "taken undefined", ERROR],
      explanation: "A 409 still has a readable body; ok is false, so it prints \"taken\".",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. JSON and APIs",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Almost every API speaks **JSON**: your front end sends JSON and reads JSON back. It looks like a JavaScript object, but it is text, with stricter rules, and the conversion in both directions has surprises.",
      "",
      "**You will learn:**",
      "- JSON's rules, and how they differ from JavaScript objects",
      "- `JSON.stringify` and `JSON.parse`, and what gets lost on the way",
      "- reading a JSON response with `await res.json()`",
      "- what a REST-style API looks like",
      "",
      "## JSON's rules",
      "",
      "```json",
      "{",
      "  \"id\": 381,",
      "  \"student\": { \"name\": \"Dewi\", \"level\": 2 },",
      "  \"subjects\": [\"math\", \"python\"],",
      "  \"paid\": false,",
      "  \"note\": null",
      "}",
      "```",
      "",
      "- Keys are always in **double quotes**. Strings too: no single quotes.",
      "- Values are strings, numbers, `true`/`false`, `null`, arrays or objects. No `undefined`, functions, dates or comments.",
      "- No trailing comma after the last item.",
      "",
      "## stringify and parse"
    ),
    { kind: "example", code: js(`
const booking = { id: 381, subjects: ["math", "python"], paid: false };
const text = JSON.stringify(booking);
console.log(text);
console.log(typeof text);
const back = JSON.parse(text);
console.log(back.subjects[1], back.paid);
`) },
    md("Pass `null, 2` to indent it for people to read:"),
    { kind: "example", code: js(`
console.log(JSON.stringify({ name: "Dewi", level: 2 }, null, 2));
`) },
    md(
      "## What gets lost",
      "",
      "`stringify` drops what JSON can't hold: `undefined` and functions vanish from objects, become `null` in arrays, and a `Date` turns into a string. `NaN` and `Infinity` become `null`."
    ),
    { kind: "example", code: js(`
const data = { a: 1, b: undefined, c: () => 1, d: NaN, when: new Date(Date.UTC(2026, 11, 20)) };
console.log(JSON.stringify(data));
console.log(JSON.stringify([1, undefined, 3]));
const parsed = JSON.parse(JSON.stringify(data));
console.log(typeof parsed.when);
`) },
    md("The other way, `parse` is strict. Text that isn't valid JSON throws a `SyntaxError`:"),
    { kind: "crash", code: js(`
console.log("parsing...");
const config = JSON.parse("{'theme': 'dark'}");
console.log(config.theme);
`) },
    {
      kind: "mistake",
      title: "Parsing without a safety net",
      code: js(`
function readSettings(text) {
  return JSON.parse(text);
}
console.log(readSettings('{"theme":"dark"}').theme);
console.log(readSettings("").theme);
`),
      explain: "Data from outside (a response, a file, `localStorage`) can be empty or broken. An uncaught `SyntaxError` crashes the whole script. Wrap the parse in `try`/`catch` and fall back to a default.",
      fix: js(`
function readSettings(text) {
  try {
    return JSON.parse(text);
  } catch {
    return { theme: "light" };
  }
}
console.log(readSettings('{"theme":"dark"}').theme);
console.log(readSettings("").theme);
`),
    },
    md(
      "## JSON over HTTP",
      "",
      "A response body is just bytes. `await res.json()` reads it and parses it in one go; `await res.text()` gives you the raw string. Both return promises (they wait for the body to arrive), so we use `await` inside an `async` function. You'll learn promises properly in Chapter 5; for now, `await` means \"wait for this value\"."
    ),
    { kind: "example", code: js(`
async function main() {
  const res = new Response('{"tutor":"Ms. Rina","slots":["09:00","10:00","13:00"]}', {
    headers: { "Content-Type": "application/json" },
  });
  const data = await res.json();
  console.log(data.tutor, "has", data.slots.length, "free slots");
}
main();
`) },
    md(
      "## REST-style APIs",
      "",
      "Most APIs you'll call are organised around **resources** (things) and use the method for the action:",
      "",
      "| Request | Means |",
      "|---|---|",
      "| `GET /api/bookings` | list bookings |",
      "| `GET /api/bookings/381` | one booking |",
      "| `POST /api/bookings` | create a booking (JSON body) |",
      "| `PATCH /api/bookings/381` | change part of it |",
      "| `DELETE /api/bookings/381` | cancel it |",
      "| `GET /api/bookings?status=paid&page=2` | a filtered, paged list |",
      "",
      "Paths are nouns, not verbs (`/bookings`, not `/createBooking`), and filters go in the query string. You'll design APIs like this yourself in the backend course."
    ),
    md("## Guided exercise"),
    {
      kind: "guided",
      title: "Summarise an API reply",
      intro: "A tutoring API sent this list of sessions as text. You'll parse it and summarise it. " + GUIDED_TAIL,
      starterCode: js(`
const body = '[{"id":1,"subject":"math","minutes":60,"paid":true},{"id":2,"subject":"python","minutes":90,"paid":false},{"id":3,"subject":"math","minutes":45,"paid":false}]';
// Step 1: parse body and print how many sessions there are
`) + "\n",
      steps: [
        {
          title: "Parse it",
          instructions: "Parse `body` into `const sessions` and print `sessions.length`.",
          hints: ["`JSON.parse(body)` gives an array of objects."],
          solution: js(`
const body = '[{"id":1,"subject":"math","minutes":60,"paid":true},{"id":2,"subject":"python","minutes":90,"paid":false},{"id":3,"subject":"math","minutes":45,"paid":false}]';
const sessions = JSON.parse(body);
console.log(sessions.length);
`),
        },
        {
          title: "Total time",
          instructions: "Add up `minutes` across all sessions and print it.",
          hints: ["`sessions.reduce((sum, s) => sum + s.minutes, 0)`"],
          solution: js(`
const body = '[{"id":1,"subject":"math","minutes":60,"paid":true},{"id":2,"subject":"python","minutes":90,"paid":false},{"id":3,"subject":"math","minutes":45,"paid":false}]';
const sessions = JSON.parse(body);
console.log(sessions.length);
console.log(sessions.reduce((sum, s) => sum + s.minutes, 0));
`),
        },
        {
          title: "Send back the unpaid ones",
          instructions: "Make a JSON string of the `id`s of the unpaid sessions, as `{\"unpaid\":[...]}`, and print it.",
          hints: ["`sessions.filter((s) => !s.paid).map((s) => s.id)`", "`JSON.stringify({ unpaid: ids })`"],
          solution: js(`
const body = '[{"id":1,"subject":"math","minutes":60,"paid":true},{"id":2,"subject":"python","minutes":90,"paid":false},{"id":3,"subject":"math","minutes":45,"paid":false}]';
const sessions = JSON.parse(body);
console.log(sessions.length);
console.log(sessions.reduce((sum, s) => sum + s.minutes, 0));
const ids = sessions.filter((s) => !s.paid).map((s) => s.id);
console.log(JSON.stringify({ unpaid: ids }));
`),
        },
      ],
    },
    md("## Try it yourself", "", SCRATCH_NOTE),
    {
      kind: "try",
      title: "Pretty-print a response",
      task: "Read the response below with `await res.json()` and print it indented by 2 spaces.",
      starterCode: js(`
async function main() {
  const res = new Response('{"name":"Budi","courses":["Python","CSS"]}');
  // your code here
}
main();
`) + "\n",
      solution: js(`
async function main() {
  const res = new Response('{"name":"Budi","courses":["Python","CSS"]}');
  const data = await res.json();
  console.log(JSON.stringify(data, null, 2));
}
main();
`),
    },
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "output",
      code: js(`
console.log(JSON.stringify({ city: "Bogor", rainy: true }));
`),
      options: ['{"city":"Bogor","rainy":true}', "{ city: 'Bogor', rainy: true }", "{city:Bogor,rainy:true}", '{"city":"Bogor","rainy":"true"}'],
      explanation: "JSON puts keys and strings in double quotes, with no spaces by default.",
      hints: ["JSON is text with double quotes everywhere.", "true stays a boolean, without quotes."],
    },
    {
      kind: "multi",
      prompt: "Which of these are valid JSON?",
      options: ['{"a": [1, 2, 3]}', '"just a string"', "{'a': 1}", '{"a": 1,}'],
      answer: [0, 1],
      explanation: "Single quotes and trailing commas aren't allowed. A lone string (in double quotes) is valid JSON.",
      hints: ["Which quote marks does JSON use?", "Can there be a comma after the last item?"],
    },
    {
      kind: "output",
      code: js(`
const back = JSON.parse('{"count":"5"}');
console.log(back.count + 1);
`),
      options: ["51", "6", "\"5\"1", ERROR],
      explanation: "\"5\" is a string in the JSON, so + joins text.",
      hints: ["Look at the quotes around 5.", "string + number joins them."],
    },
    {
      kind: "error",
      code: js(`
const data = JSON.parse("{name: \\"Ana\\"}");
console.log(data.name);
`),
      options: ["SyntaxError", "TypeError", "ReferenceError", "RangeError"],
      explanation: "JSON keys need double quotes; the parse fails with a SyntaxError.",
      hints: ["Is the key quoted?", "Badly formed text is a syntax problem."],
    },
    {
      kind: "choice",
      prompt: "Which request lists the second page of paid bookings, REST-style?",
      options: ["GET /api/bookings?status=paid&page=2", "POST /api/getPaidBookings/2", "GET /api/bookings/paid/page/2/list", "DELETE /api/bookings?status=paid"],
      answer: 0,
      explanation: "The resource is /bookings; filters and paging belong in the query string, and reading is a GET.",
      hints: ["Reading is which method?", "Filters go after ?."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
console.log(JSON.stringify({ a: 1, b: undefined, c: null }));
`),
      options: ['{"a":1,"c":null}', '{"a":1,"b":undefined,"c":null}', '{"a":1,"b":null,"c":null}', '{"a":1}'],
      explanation: "undefined properties are dropped; null is kept.",
    },
    {
      kind: "output",
      code: js(`
console.log(JSON.stringify(["x", undefined, () => 1]));
`),
      options: ['["x",null,null]', '["x"]', '["x",undefined,null]', '["x",null]'],
      explanation: "In arrays, positions can't vanish, so undefined and functions become null.",
    },
    {
      kind: "output",
      code: js(`
const original = { when: new Date(Date.UTC(2026, 0, 5)) };
const copy = JSON.parse(JSON.stringify(original));
console.log(typeof copy.when, copy.when.slice(0, 10));
`),
      options: ["string 2026-01-05", "object 2026-01-05", "string 2026-00-05", ERROR],
      explanation: "A Date is written as an ISO string and comes back as a string, not a Date.",
    },
    {
      kind: "output",
      code: js(`
async function main() {
  const res = new Response('{"items":[{"price":15000},{"price":27500}]}');
  const data = await res.json();
  console.log(data.items.map((i) => i.price).reduce((a, b) => a + b));
}
main();
`),
      options: ["42500", "1500027500", "[15000,27500]", ERROR],
      explanation: "json() parses the numbers as numbers, so they add up.",
    },
    {
      kind: "mistake",
      prompt: "This should print the theme saved earlier, or \"light\" if nothing valid was saved. One line is wrong. Which one?",
      code: js(`
function savedTheme(text) {
  try {
    return JSON.parse(text).theme;
  } catch {
    return text;
  }
}
console.log(savedTheme("not json"));
`),
      wrongLine: 5,
      fixed: '    return "light";',
      explanation: "When parsing fails, the fallback should be the default, not the broken text.",
    },
    {
      kind: "choice",
      prompt: "Why does `await res.json()` need `await`?",
      options: ["The body may still be arriving, so reading and parsing it returns a promise", "JSON.parse is slow", "Without await the JSON keys aren't quoted", "Only POST responses need await"],
      answer: 0,
      explanation: "A response's headers arrive first; the body streams in after. json() waits for all of it, then parses.",
    },
    {
      kind: "blanks",
      prompt: "Fill the gaps so this prints the settings indented by two spaces.",
      code: "const settings = { theme: \"dark\", size: 14 };\nconsole.log(JSON.[___](settings, null, [___]));",
      answers: [["stringify"], ["2"]],
      explanation: "JSON.stringify(value, null, 2) indents by 2 spaces.",
    },
    {
      kind: "choice",
      prompt: "Which request should create a new booking?",
      options: ["POST /api/bookings with a JSON body", "GET /api/bookings/new", "PUT /api/createBooking", "GET /api/bookings?create=true"],
      answer: 0,
      explanation: "Creating is a POST to the collection; the details go in the body.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. The Browser and DevTools",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Your front-end code runs inside a browser. Knowing what the browser does with the HTML, CSS and JavaScript it receives, and how to look inside it with **DevTools**, turns \"it doesn't work\" into a specific problem you can fix.",
      "",
      "**You will learn:**",
      "- how a page goes from a response to pixels",
      "- where scripts run, and why their place in the page matters",
      "- the DevTools panels you'll use every day: Elements, Console, Network, Application",
      "",
      "## From response to pixels",
      "",
      "1. The browser reads the HTML from top to bottom and builds the **DOM**: a tree of elements you can change from JavaScript.",
      "2. Each `<link rel=\"stylesheet\">`, `<script src>` and `<img>` it meets is another request.",
      "3. CSS is applied to the DOM to work out how every element looks (the **CSSOM** and *style*).",
      "4. **Layout** works out where everything goes; **paint** draws it.",
      "5. JavaScript can change the DOM at any time, and the browser redoes style, layout and paint as needed.",
      "",
      "A plain `<script>` runs as soon as the parser reaches it, so it can only see the elements above it. That's why scripts usually go at the end of `<body>`, or get `defer`, which waits for the whole document.",
      "",
      "The editor below is a real page. Its script runs after the HTML, so it can count the list items. Its `console.log` output appears under the preview, just like DevTools' Console:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<h1>Today's sessions</h1>
<ul id="sessions">
  <li>09:00 Math with Dewi</li>
  <li>10:30 Python with Budi</li>
  <li>13:00 CSS with Rina</li>
</ul>
`),
        "script.js": js(`
const items = document.querySelectorAll("#sessions li");
console.log("sessions today:", items.length);
console.log("first:", items[0].textContent);
document.querySelector("h1").textContent += " (" + items.length + ")";
`),
      },
    },
    md(
      "Try changing the list, or adding a fourth `<li>`, and watch both the page and the console.",
      "",
      "## DevTools",
      "",
      "Open them with **F12**, or **Ctrl+Shift+I** (Windows/Linux) / **⌘+⌥+I** (Mac), or right-click → *Inspect*.",
      "",
      "- **Elements**: the live DOM and the CSS applied to each element. You can edit both on the spot (changes are lost on reload). The *Computed* tab shows the final value of every style.",
      "- **Console**: `console.log` output and errors, with the file and line. You can also type JavaScript here, and `$0` is the element selected in Elements.",
      "- **Network**: every request the page made: method, URL, status, type, size and time. Click one to see its headers, payload and response. Tick *Disable cache* while developing.",
      "- **Application**: what the site stores in your browser: cookies, `localStorage`, `sessionStorage`.",
      "- **Lighthouse / Performance**: speed and accessibility reports. You'll use them in Chapter 12.",
      "",
      "## Reading an error",
      "",
      "When a script fails, the Console shows the error and where it happened. The rest of that script doesn't run, but the page stays up. Here the script asks for an element that doesn't exist:"
    ),
    {
      kind: "web",
      mode: "web",
      files: {
        "index.html": html(`
<h1>Profile</h1>
<p id="name">Dewi</p>
`),
        "script.js": js(`
console.log("script started");
const el = document.querySelector("#email");
console.log("found:", el);
el.textContent = "dewi@example.com";
console.log("this line never runs");
`),
      },
      expectError: true,
    },
    md(
      "`querySelector` returns `null` when nothing matches, and reading a property of `null` throws a `TypeError`. The fix is to use the right selector (or add the element), and to check for `null` when an element may be missing.",
      "",
      "## A debugging routine",
      "",
      "When something doesn't show up or doesn't work:",
      "",
      "1. **Console**: is there a red error? Click the file link to jump to the line.",
      "2. **Network**: did the request go out? What status came back? What's in the response?",
      "3. **Elements**: is the element in the DOM? Which CSS rule is winning (crossed-out rules lost)?",
      "4. Add `console.log` before and after the suspicious line to see how far the code got.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "Talk to the console",
      intro: "You'll write a small script that reports on the page, the way you'll often debug from the Console. Each **✓ Check step** loads your page and checks what it printed.",
      starterFiles: {
        "index.html": html(`
<h1>Booking</h1>
<p class="slot">Mon 09:00</p>
<p class="slot">Wed 13:00</p>
<p class="slot full">Fri 10:00</p>
`),
        "script.js": "// Step 1: log the heading's text\n",
      },
      steps: [
        {
          title: "Log the heading",
          instructions: "In `script.js`, print the text of the `<h1>` with `console.log(document.querySelector(\"h1\").textContent);`.",
          hints: ["`document.querySelector(\"h1\")` finds the heading.", "`.textContent` is its text."],
          domChecks: [{ test: 'return logs.some((l) => l.text === "Booking");', message: "The console should show the heading's text: Booking" }],
          solution: {
            "index.html": html(`
<h1>Booking</h1>
<p class="slot">Mon 09:00</p>
<p class="slot">Wed 13:00</p>
<p class="slot full">Fri 10:00</p>
`),
            "script.js": 'console.log(document.querySelector("h1").textContent);\n',
          },
        },
        {
          title: "Count the slots",
          instructions: "Print how many elements have the class `slot`, as `slots: 3`.",
          hints: ["`document.querySelectorAll(\".slot\").length`", "`console.log(\"slots:\", count);` prints `slots: 3`."],
          domChecks: [{ test: 'return logs.some((l) => l.text === "slots: 3");', message: "The console should show slots: 3" }],
          solution: {
            "index.html": html(`
<h1>Booking</h1>
<p class="slot">Mon 09:00</p>
<p class="slot">Wed 13:00</p>
<p class="slot full">Fri 10:00</p>
`),
            "script.js": js(`
console.log(document.querySelector("h1").textContent);
console.log("slots:", document.querySelectorAll(".slot").length);
`) + "\n",
          },
        },
        {
          title: "Free slots only",
          instructions: "The slot with the class `full` is taken. Print how many slots are free, as `free: 2`. The selector `.slot:not(.full)` matches slots without `full`.",
          hints: ["`document.querySelectorAll(\".slot:not(.full)\").length`"],
          domChecks: [{ test: 'return logs.some((l) => l.text === "free: 2");', message: "The console should show free: 2" }],
          solution: {
            "index.html": html(`
<h1>Booking</h1>
<p class="slot">Mon 09:00</p>
<p class="slot">Wed 13:00</p>
<p class="slot full">Fri 10:00</p>
`),
            "script.js": js(`
console.log(document.querySelector("h1").textContent);
console.log("slots:", document.querySelectorAll(".slot").length);
console.log("free:", document.querySelectorAll(".slot:not(.full)").length);
`) + "\n",
          },
        },
      ],
    },
  ],
};

const SLOT_PAGE = {
  "index.html": html(`
<h2>Tutors</h2>
<ul>
  <li class="tutor">Rina</li>
  <li class="tutor away">Budi</li>
  <li class="tutor">Sari</li>
</ul>
`),
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "pageConsole",
      files: {
        ...SLOT_PAGE,
        "script.js": js(`
console.log(document.querySelectorAll(".tutor").length);
`),
      },
      options: ["3", "2", "1", "0"],
      explanation: "Three li elements have the class tutor (one also has away).",
      hints: ["Count the elements with class=\"tutor\" in them.", "An element can have several classes."],
    },
    {
      kind: "choice",
      prompt: "Which DevTools panel shows the status code of every request the page made?",
      options: ["Network", "Elements", "Console", "Application"],
      answer: 0,
      explanation: "Network lists each request with its method, status, size and time.",
      hints: ["Requests travel over the…", "Status codes belong to HTTP responses."],
    },
    {
      kind: "pageConsole",
      files: {
        ...SLOT_PAGE,
        "script.js": js(`
console.log(document.querySelector(".away").textContent);
`),
      },
      options: ["Budi", "Rina", "away", "null"],
      explanation: "querySelector returns the first element with the class away: Budi's li.",
      hints: ["Which li has the class away?", "textContent is the text inside."],
    },
    {
      kind: "choice",
      prompt: "Where would you look to see the cookies a site has stored in your browser?",
      options: ["Application", "Console", "Elements", "Lighthouse"],
      answer: 0,
      explanation: "The Application panel shows cookies, localStorage and sessionStorage.",
      hints: ["It's the browser's storage for the site.", "Not the page's elements or its logs."],
    },
    {
      kind: "choice",
      prompt: "A script in the head says `document.querySelector(\"#menu\").hidden = true;` and the console shows \"Cannot read properties of null\". The #menu element is further down the page. Why?",
      options: ["The script ran before the parser reached #menu, so it wasn't in the DOM yet", "#menu is spelled wrong", "hidden isn't a real property", "Scripts in the head can't use document"],
      answer: 0,
      explanation: "A plain script runs as soon as it's reached. Move it to the end of the body, or add defer.",
      hints: ["When does a plain script run?", "Could the element exist yet?"],
    },
  ],
  check: [
    {
      kind: "pageConsole",
      files: {
        ...SLOT_PAGE,
        "script.js": js(`
const names = [...document.querySelectorAll(".tutor:not(.away)")].map((li) => li.textContent);
console.log(names.join(", "));
`),
      },
      options: ["Rina, Sari", "Rina, Budi, Sari", "Budi", "Rina"],
      explanation: ":not(.away) leaves out Budi.",
    },
    {
      kind: "pageConsole",
      files: {
        "index.html": html(`
<p id="a">first</p>
<p id="b">second</p>
`),
        "script.js": js(`
console.log("start");
document.querySelector("#c").textContent = "third";
console.log("end");
`),
      },
      prompt: "This script has a bug. What does console.log print before the error stops it?",
      expectError: true,
      options: ["start", "start\nend", "end", "(nothing)"],
      explanation: "There's no #c, so querySelector returns null and the next line throws. The script stops after \"start\".",
    },
    {
      kind: "pageQuery",
      prompt: "After this page loads, what is the text of the h1?",
      files: {
        "index.html": "<h1>Cart</h1>\n<p class=\"item\">Pen</p>\n<p class=\"item\">Notebook</p>",
        "script.js": 'document.querySelector("h1").textContent += " (" + document.querySelectorAll(".item").length + ")";',
      },
      expression: 'document.querySelector("h1").textContent',
      options: ["Cart (2)", "Cart", "Cart (0)", "(2)"],
      explanation: "The script runs after the paragraphs exist, counts 2, and appends it.",
    },
    {
      kind: "choice",
      prompt: "In the Elements panel a CSS rule appears crossed out. What does that mean?",
      options: ["Another rule overrides it", "The rule has a syntax error and was deleted", "The CSS file failed to download", "The element is hidden"],
      answer: 0,
      explanation: "A crossed-out declaration lost to a more specific or later rule (Chapter 3 explains the cascade).",
    },
    {
      kind: "multi",
      prompt: "The page loads but a list stays empty. Which are sensible first checks?",
      options: ["Console: is there a red error?", "Network: did the data request succeed, and what did it return?", "Elements: is the list element in the DOM?", "Reinstall the browser"],
      answer: [0, 1, 2],
      explanation: "Errors, requests and the DOM are where nearly every front-end bug shows itself.",
    },
    {
      kind: "choice",
      prompt: "What does `defer` on `<script src=\"app.js\" defer>` do?",
      options: ["Downloads the script without stopping the parser and runs it once the document has been parsed", "Skips the script on slow connections", "Runs the script only when the user clicks", "Loads the script from the cache only"],
      answer: 0,
      explanation: "A deferred script sees the whole DOM, wherever the tag is.",
    },
    {
      kind: "pageConsole",
      files: {
        "index.html": "<button>Save</button>\n<button>Cancel</button>",
        "script.js": js(`
const buttons = document.querySelectorAll("button");
console.log(buttons.length, buttons[1].textContent);
`),
      },
      options: ["2 Cancel", "2 Save", "1 Cancel", "2 undefined"],
      explanation: "Two buttons; index 1 is the second one.",
    },
    {
      kind: "choice",
      prompt: "You changed a CSS file, but the browser keeps showing the old styles. Which DevTools setting helps while you develop?",
      options: ["Network → Disable cache", "Console → Preserve log", "Elements → Show user agent shadow DOM", "Application → Clear cookies"],
      answer: 0,
      explanation: "With DevTools open, Disable cache makes the browser fetch every file fresh.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Tests

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "output",
    code: js(`
const url = new URL("https://www.example.com/products/shoes?size=42&color=black");
console.log(url.searchParams.get("size"), url.pathname.split("/").length);
`),
    options: ["42 3", "42 2", "size=42 3", "42 4"],
    explanation: "/products/shoes split on / gives [\"\", \"products\", \"shoes\"]: 3 parts.",
  },
  {
    kind: "choice",
    prompt: "In `http://localhost:3000/dashboard`, what is 3000?",
    options: ["The port", "The process id", "The path", "The IP address"],
    answer: 0,
    explanation: "After the host and a colon comes the port. Dev servers often use 3000.",
  },
  {
    kind: "output",
    code: js(`
const url = new URL("https://shop.example.com/a?x=1");
url.searchParams.append("x", "2");
url.searchParams.set("y", "3");
console.log(url.search);
`),
    options: ["?x=1&x=2&y=3", "?x=2&y=3", "?x=1&y=3", "?x=1,2&y=3"],
    explanation: "append adds another x; set adds y (or replaces it if it existed).",
  },
  {
    kind: "output",
    code: js(`
console.log(encodeURIComponent("rock & roll"));
`),
    options: ["rock%20%26%20roll", "rock+&+roll", "rock & roll", "rock+%26+roll"],
    explanation: "encodeURIComponent writes a space as %20 and & as %26.",
  },
  {
    kind: "output",
    code: js(`
const base = "https://docs.example.com/guide/start/";
console.log(new URL("setup", base).pathname, new URL("/setup", base).pathname);
`),
    options: ["/guide/start/setup /setup", "/setup /setup", "/guide/start/setup /guide/start/setup", "/guide/setup /setup"],
    explanation: "A relative path joins the base's folder; one starting with / starts from the root.",
  },
  {
    kind: "choice",
    prompt: "Which status code means \"you're not signed in\"?",
    options: ["401", "403", "404", "500"],
    answer: 0,
    explanation: "401 Unauthorized: the server doesn't know who you are. 403 is \"known, but not allowed\".",
  },
  {
    kind: "output",
    code: js(`
const statuses = [200, 302, 404, 503];
console.log(statuses.map((s) => Math.floor(s / 100) + "xx").join(" "));
`),
    options: ["2xx 3xx 4xx 5xx", "2xx 3xx 4xx 4xx", "200xx 302xx 404xx 503xx", "2 3 4 5"],
    explanation: "The first digit is the family.",
  },
  {
    kind: "choice",
    prompt: "A user double-clicks \"Pay\" and is charged twice. Which fact explains it?",
    options: ["POST isn't idempotent: each request creates a new payment", "GET requests are cached", "The 201 status code means \"created twice\"", "JSON can't represent money"],
    answer: 0,
    explanation: "Repeating a POST repeats the action. Disable the button while sending (and servers often use idempotency keys).",
  },
  {
    kind: "output",
    code: js(`
const res = new Response(null, { status: 204 });
console.log(res.ok, res.status);
`),
    options: ["true 204", "false 204", "true 200", ERROR],
    explanation: "204 No Content is a success with an empty body.",
  },
  {
    kind: "output",
    code: js(`
const req = new Request("https://api.example.com/x", { headers: { Accept: "application/json" } });
console.log(req.method, req.headers.get("accept"));
`),
    options: ["GET application/json", "POST application/json", "GET null", "undefined application/json"],
    explanation: "A Request defaults to GET, and header names ignore case.",
  },
  {
    kind: "choice",
    prompt: "Which header tells the server that the request body is JSON?",
    options: ["Content-Type: application/json", "Accept: application/json", "Authorization: application/json", "Cache-Control: json"],
    answer: 0,
    explanation: "Content-Type describes the body being sent. Accept says what you'd like back.",
  },
  {
    kind: "output",
    code: js(`
console.log(JSON.stringify({ n: NaN, inf: Infinity, ok: true }));
`),
    options: ['{"n":null,"inf":null,"ok":true}', '{"n":NaN,"inf":Infinity,"ok":true}', '{"ok":true}', '{"n":"NaN","inf":"Infinity","ok":true}'],
    explanation: "JSON has no NaN or Infinity; stringify writes null.",
  },
  {
    kind: "output",
    code: js(`
const text = JSON.stringify({ tags: ["a", "b"] });
console.log(text.length, JSON.parse(text).tags.length);
`),
    options: ["18 2", "16 2", "18 1", "2 2"],
    explanation: "The text {\"tags\":[\"a\",\"b\"]} is 18 characters; parsed, tags has 2 items.",
  },
  {
    kind: "error",
    code: js(`
const settings = JSON.parse('{"theme":"dark",}');
console.log(settings.theme);
`),
    options: ["SyntaxError", "TypeError", "RangeError", "ReferenceError"],
    explanation: "A trailing comma isn't allowed in JSON.",
  },
  {
    kind: "output",
    code: js(`
async function main() {
  const res = new Response('{"user":{"name":"Sari","roles":["tutor","admin"]}}');
  const { user } = await res.json();
  console.log(user.roles.includes("admin") ? user.name + " is an admin" : user.name);
}
main();
`),
    options: ["Sari is an admin", "Sari", "undefined is an admin", ERROR],
    explanation: "Destructuring pulls user out; roles includes \"admin\".",
  },
  {
    kind: "choice",
    prompt: "Which REST request changes only the time of booking 381?",
    options: ["PATCH /api/bookings/381 with {\"slot\":\"11:00\"}", "POST /api/bookings/381/changeTime", "GET /api/bookings/381?slot=11:00", "DELETE /api/bookings/381"],
    answer: 0,
    explanation: "PATCH changes part of one resource. A GET must never change data.",
  },
  {
    kind: "pageConsole",
    files: {
      "index.html": "<ul>\n  <li>Math</li>\n  <li class=\"new\">Python</li>\n  <li class=\"new\">CSS</li>\n</ul>",
      "script.js": 'console.log(document.querySelectorAll(".new").length, document.querySelector("li").textContent);',
    },
    options: ["2 Math", "2 Python", "3 Math", "1 Python"],
    explanation: "Two items have the class new; querySelector(\"li\") is the first li.",
  },
  {
    kind: "choice",
    prompt: "Your API call works in Postman but fails from your page. Which DevTools panel shows the exact request the page sent, with its headers and response?",
    options: ["Network", "Elements", "Application", "Sources"],
    answer: 0,
    explanation: "Click the request in Network to see its headers, payload, response and timing.",
  },
  {
    kind: "pageQuery",
    prompt: "What does the paragraph say after the page loads?",
    files: {
      "index.html": '<p id="status">Loading…</p>',
      "script.js": js(`
const body = '{"open":true,"until":"17:00"}';
const data = JSON.parse(body);
document.querySelector("#status").textContent = data.open ? "Open until " + data.until : "Closed";
`),
    },
    expression: 'document.querySelector("#status").textContent',
    options: ["Open until 17:00", "Loading…", "Closed", "Open until undefined"],
    explanation: "The script parses the JSON and replaces the text.",
  },
  {
    kind: "multi",
    prompt: "Which of these does the browser fetch with separate HTTP requests?",
    options: ["A stylesheet in <link rel=\"stylesheet\" href=\"site.css\">", "An image in <img src=\"logo.png\">", "A script in <script src=\"app.js\">", "The #section part of a link to the same page"],
    answer: [0, 1, 2],
    explanation: "Every external file is its own request. A fragment never goes to the server.",
  },
  {
    kind: "fix",
    prompt: "`searchUrl` should build a search URL for any term, even one with spaces or &. It breaks on special characters. Fix it.",
    starter: js(`
function searchUrl(term) {
  return "https://shop.example.com/search?q=" + term;
}
`) + "\n",
    solution: js(`
function searchUrl(term) {
  const url = new URL("https://shop.example.com/search");
  url.searchParams.set("q", term);
  return url.href;
}
`),
    tests: [{ call: 'console.log(searchUrl("pens"));' }, { call: 'console.log(searchUrl("pens & pencils"));' }, { call: 'console.log(searchUrl("50% off"));', hidden: true }],
    explanation: "Let URLSearchParams encode the term: searchParams.set(\"q\", term).",
  },
  {
    kind: "write",
    prompt: "Write `statusFamily(status)` that returns \"success\" for 200–299, \"redirect\" for 300–399, \"client error\" for 400–499 and \"server error\" for 500–599.",
    starter: "function statusFamily(status) {\n  \n}\n",
    solution: js(`
function statusFamily(status) {
  if (status >= 500) return "server error";
  if (status >= 400) return "client error";
  if (status >= 300) return "redirect";
  return "success";
}
`),
    tests: [{ call: "console.log(statusFamily(201));" }, { call: "console.log(statusFamily(302));" }, { call: "console.log(statusFamily(404), statusFamily(503));" }, { call: "console.log(statusFamily(299), statusFamily(400));", hidden: true }],
    explanation: "Check the ranges from the top down, or by the first digit.",
  },
  {
    kind: "write",
    prompt: "Write `queryToObject(href)` that returns the URL's query parameters as a plain object (each key once, with its first value).",
    starter: "function queryToObject(href) {\n  \n}\n",
    solution: js(`
function queryToObject(href) {
  const result = {};
  for (const [key, value] of new URL(href).searchParams) {
    if (!(key in result)) result[key] = value;
  }
  return result;
}
`),
    tests: [{ call: 'console.log(queryToObject("https://x.example.com/?a=1&b=two"));' }, { call: 'console.log(queryToObject("https://x.example.com/p"));' }, { call: 'console.log(queryToObject("https://x.example.com/?q=a+b&q=c"));', hidden: true }],
    explanation: "Loop over url.searchParams (it yields [key, value] pairs) and keep the first value of each key.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps so this prints only the failed responses' statuses.",
    code: "const all = [new Response(\"a\", { status: 200 }), new Response(\"b\", { status: 404 }), new Response(\"c\", { status: 500 })];\nconsole.log(all.filter((r) => [___]r.[___]).map((r) => r.status));",
    answers: [["!"], ["ok"]],
    explanation: "!r.ok keeps responses outside 200–299.",
  },
  {
    kind: "mistake",
    prompt: "This should print the name from the response. One line is wrong. Which one?",
    code: js(`
async function main() {
  const res = new Response('{"name":"Rina"}');
  const data = res.json();
  console.log(data.name);
}
main();
`),
    wrongLine: 3,
    fixed: "  const data = await res.json();",
    explanation: "Without await, data is a promise, and a promise has no name property (it prints undefined).",
  },
];

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "output",
    code: js(`
const url = new URL("https://user:pw@api.example.com:8443/v2/items/?limit=10#x");
console.log(url.host, url.pathname);
`),
    options: ["api.example.com:8443 /v2/items/", "api.example.com /v2/items/", "user:pw@api.example.com:8443 /v2/items/", "api.example.com:8443 /v2/items"],
    explanation: "host includes a non-default port; the path keeps its trailing slash.",
  },
  {
    kind: "output",
    code: js(`
const a = new URL("http://example.com:80/");
const b = new URL("https://example.com:80/");
console.log(a.origin, b.origin);
`),
    options: ["http://example.com https://example.com:80", "http://example.com:80 https://example.com:80", "http://example.com https://example.com", "http://example.com:80 https://example.com"],
    explanation: "80 is http's default, so it disappears; for https it isn't the default, so it stays.",
  },
  {
    kind: "output",
    code: js(`
const params = new URLSearchParams("q=caf%C3%A9&sort=new&sort=old");
console.log(params.get("q"), [...params.keys()].length, params.getAll("sort").join("|"));
`),
    options: ["café 3 new|old", "caf%C3%A9 3 new|old", "café 2 new|old", "café 3 new"],
    explanation: "Values are decoded; keys() lists every key, duplicates included.",
  },
  {
    kind: "output",
    code: js(`
const url = new URL("https://shop.example.com/search?q=a");
url.searchParams.delete("q");
url.hash = "results";
console.log(url.href);
`),
    options: ["https://shop.example.com/search#results", "https://shop.example.com/search?#results", "https://shop.example.com/search?q=#results", "https://shop.example.com/search"],
    explanation: "With no parameters left the ? disappears; the hash is added.",
  },
  {
    kind: "output",
    code: js(`
console.log(new URL("../../x.png", "https://cdn.example.com/a/b/c/page.html").pathname);
`),
    options: ["/a/x.png", "/a/b/x.png", "/x.png", "/a/b/c/x.png"],
    explanation: "page.html is in /a/b/c/; up twice is /a/.",
  },
  {
    kind: "choice",
    prompt: "An API returns 200 with the body {\"error\":\"not found\"}. What's wrong with that design?",
    options: ["Clients checking res.ok treat the error as success; it should be a 404", "Nothing: errors always use 200", "JSON can't contain the word error", "200 responses can't have a body"],
    answer: 0,
    explanation: "Status codes are how HTTP clients, caches and monitoring tell success from failure.",
  },
  {
    kind: "multi",
    prompt: "Which statements about cookies are true?",
    options: ["The server sets them with the Set-Cookie response header", "The browser sends them back in the Cookie request header", "They are visible in DevTools' Application panel", "They are sent only with POST requests"],
    answer: [0, 1, 2],
    explanation: "Cookies go out with every matching request, whatever the method.",
  },
  {
    kind: "output",
    code: js(`
const res = new Response("hi", { status: 301, headers: { Location: "/new-home" } });
console.log(res.ok, res.headers.get("location"));
`),
    options: ["false /new-home", "true /new-home", "false null", "true null"],
    explanation: "301 is a redirect, not 2xx; Location says where to go.",
  },
  {
    kind: "error",
    code: js(`
const res = new Response("x", { status: 99 });
console.log(res.status);
`),
    options: ["RangeError", "TypeError", "SyntaxError", "ReferenceError"],
    explanation: "A status must be 200–599; 99 is out of range, a RangeError.",
  },
  {
    kind: "output",
    code: js(`
async function main() {
  const res = new Response('{"a":1}');
  console.log(res.bodyUsed);
  await res.json();
  console.log(res.bodyUsed);
  try {
    await res.text();
  } catch (err) {
    console.log(err.name);
  }
}
main();
`),
    options: ["false\ntrue\nTypeError", "false\ntrue\n{\"a\":1}", "false\nfalse\n{\"a\":1}", "true\ntrue\nTypeError"],
    explanation: "A body can be read only once; reading it again throws a TypeError.",
  },
  {
    kind: "choice",
    prompt: "Which response tells the browser it may reuse its cached copy because nothing changed?",
    options: ["304 Not Modified", "204 No Content", "302 Found", "410 Gone"],
    answer: 0,
    explanation: "304 has no body: the browser uses the copy it already has.",
  },
  {
    kind: "output",
    code: js(`
const nested = { a: { b: { c: [1, { d: undefined }] } } };
console.log(JSON.stringify(nested));
`),
    options: ['{"a":{"b":{"c":[1,{}]}}}', '{"a":{"b":{"c":[1,{"d":null}]}}}', '{"a":{"b":{"c":[1,null]}}}', '{"a":{"b":{"c":[1]}}}'],
    explanation: "Inside an object, undefined is dropped, leaving {}.",
  },
  {
    kind: "output",
    code: js(`
const item = { name: "Pen", price: 5000, toJSON() { return { label: this.name } } };
console.log(JSON.stringify(item));
`),
    options: ['{"label":"Pen"}', '{"name":"Pen","price":5000}', '{"name":"Pen","price":5000,"label":"Pen"}', ERROR],
    explanation: "If an object has a toJSON method, stringify uses what it returns. Date does this too.",
  },
  {
    kind: "output",
    code: js(`
const text = '{"amount": 1e3, "tags": [], "ok": null}';
const v = JSON.parse(text);
console.log(v.amount, v.tags.length, v.ok ?? "none");
`),
    options: ["1000 0 none", "1e3 0 none", "1000 0 null", ERROR],
    explanation: "1e3 is a valid JSON number (1000); null ?? \"none\" gives \"none\".",
  },
  {
    kind: "mistake",
    prompt: "This should print \"Saved 2 slots\". One line is wrong. Which one?",
    code: js(`
async function save() {
  const req = new Request("https://api.example.com/slots", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: ["09:00", "10:00"],
  });
  const sent = JSON.parse(await req.text());
  console.log("Saved", sent.length, "slots");
}
save().catch((err) => console.log(err.name));
`),
    wrongLine: 5,
    fixed: '    body: JSON.stringify(["09:00", "10:00"]),',
    explanation: "A body must be text: the array is turned into \"09:00,10:00\", which isn't JSON. Use JSON.stringify.",
  },
  {
    kind: "pageQuery",
    prompt: "How many list items are on the page once the script has run?",
    files: {
      "index.html": '<ul id="slots"></ul>',
      "script.js": js(`
const data = JSON.parse('{"slots":["09:00","10:00","13:00"],"taken":["10:00"]}');
for (const s of data.slots) {
  if (data.taken.includes(s)) continue;
  const li = document.createElement("li");
  li.textContent = s;
  document.querySelector("#slots").append(li);
}
`),
    },
    expression: 'document.querySelectorAll("#slots li").length',
    options: ["2", "3", "1", "0"],
    explanation: "10:00 is taken and skipped, so two items are added.",
  },
  {
    kind: "pageConsole",
    files: {
      "index.html": '<script>console.log("head:", document.querySelectorAll("p").length);</script>\n<p>one</p>\n<p>two</p>',
      "script.js": 'console.log("end:", document.querySelectorAll("p").length);',
    },
    options: ["head: 0\nend: 2", "head: 2\nend: 2", "end: 2\nhead: 0", "head: 0\nend: 0"],
    explanation: "The inline script runs when the parser reaches it, before the paragraphs exist; script.js runs at the end.",
  },
  {
    kind: "choice",
    prompt: "Why does a page's `#fragment` change not reach the server?",
    options: ["Browsers strip the fragment before sending the request; it only scrolls or routes inside the page", "Servers ignore everything after ?", "Fragments are encrypted", "Fragments are sent as a cookie"],
    answer: 0,
    explanation: "That's why single-page apps once used #/routes: changing them never reloaded the page.",
  },
  {
    kind: "multi",
    prompt: "You see `GET /api/sessions 500` in the Network panel. Which are true?",
    options: ["The request reached the server", "Something failed on the server", "fetch's promise still resolves with a Response", "The user's internet connection is down"],
    answer: [0, 1, 2],
    explanation: "A 500 is a real response from the server. Network failures have no status at all.",
  },
  {
    kind: "choice",
    prompt: "Which origin can a page at `https://app.example.com` call without any CORS permission?",
    options: ["https://app.example.com/api", "https://api.example.com", "http://app.example.com", "https://app.example.com:8443"],
    answer: 0,
    explanation: "Same scheme, host and port is the same origin. Changing any one of them makes it cross-origin.",
  },
  {
    kind: "write",
    prompt: "Write `withPage(href, page)` that returns the URL with its `page` parameter set to `page` (replacing any existing one) and the other parameters kept.",
    starter: "function withPage(href, page) {\n  \n}\n",
    solution: js(`
function withPage(href, page) {
  const url = new URL(href);
  url.searchParams.set("page", String(page));
  return url.href;
}
`),
    tests: [{ call: 'console.log(withPage("https://x.example.com/list?sort=new", 2));' }, { call: 'console.log(withPage("https://x.example.com/list?page=1&q=a", 5));' }, { call: 'console.log(withPage("https://x.example.com/", 1));', hidden: true }],
    explanation: "searchParams.set replaces the value and keeps the rest.",
  },
  {
    kind: "write",
    prompt: "Write `async function readJson(res)` that returns the parsed body when `res.ok`, and otherwise returns `{ error: <status> }`, without reading the body.",
    starter: "async function readJson(res) {\n  \n}\n",
    solution: js(`
async function readJson(res) {
  if (!res.ok) return { error: res.status };
  return res.json();
}
`),
    tests: [
      { call: 'readJson(new Response(\'{"a":1}\')).then(console.log);' },
      { call: 'readJson(new Response("nope", { status: 404 })).then(console.log);' },
      { call: 'readJson(new Response(\'[1,2]\', { status: 201 })).then(console.log);', hidden: true },
    ],
    explanation: "Check res.ok first; only then read and parse the body.",
  },
  {
    kind: "fix",
    prompt: "`safeParse` should return the parsed value, or null for text that isn't valid JSON. It crashes instead. Fix it.",
    starter: js(`
function safeParse(text) {
  const value = JSON.parse(text);
  return value;
}
`) + "\n",
    solution: js(`
function safeParse(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
`),
    tests: [{ call: 'console.log(safeParse(\'{"a":1}\'));' }, { call: 'console.log(safeParse("{oops"));' }, { call: 'console.log(safeParse("[]"), safeParse(""));', hidden: true }],
    explanation: "JSON.parse throws a SyntaxError on bad input; catch it and return null.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps so this sends the booking as JSON with the right method for creating it.",
    code: "const req = new Request(\"https://api.example.com/bookings\", {\n  method: \"[___]\",\n  headers: { \"Content-Type\": \"application/[___]\" },\n  body: JSON.stringify({ slot: \"10:00\" }),\n});\nconsole.log(req.method, req.headers.get(\"content-type\"));",
    answers: [["POST"], ["json"]],
    explanation: "Creating is a POST; a JSON body is application/json.",
  },
  {
    kind: "pageMistake",
    prompt: "This page should show how many of the three tutors are available (2). One line of script.js is wrong. Which one?",
    files: {
      "index.html": '<ul>\n  <li class="tutor">Rina</li>\n  <li class="tutor away">Budi</li>\n  <li class="tutor">Sari</li>\n</ul>\n<p id="count"></p>',
      "script.js": js(`
const all = document.querySelectorAll(".tutor");
const free = document.querySelectorAll(".away");
document.querySelector("#count").textContent = free.length + " available";
`),
    },
    file: "script.js",
    wrongLine: 2,
    fixed: 'const free = document.querySelectorAll(".tutor:not(.away)");',
    check: 'return document.querySelector("#count").textContent === "2 available";',
    explanation: ".away selects the one who is away; the available ones are .tutor:not(.away).",
  },
];

export const FULLSTACK_CH1: JsChapter = {
  chapterTitle: "Chapter 1: How the Web Works",
  lessons: [P1, P2, P3, P4],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
