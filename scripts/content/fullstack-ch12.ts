/**
 * Front End Development with React and Next.js — Chapter 12: Advanced Next.js
 * (Dec 2026). Four lessons, each with a Warm-up and a Check, then the Unit Test
 * and the Challenge Test. Built by scripts/setup-fullstack-chapter.ts 12.
 *
 * Like Chapter 11, this is laptop + reading code: each lesson adds to the
 * student's tutor-booking site. Questions that run code use plain JavaScript
 * models of what Next.js does: a Server Action is an async function of
 * (previous state, FormData); proxy is a function of a Request that returns a
 * Response; a tagged cache is a Map.
 *
 * Written against Next.js 16 with Cache Components (`cacheComponents: true`,
 * the create-next-app default): "use cache" + cacheLife/cacheTag,
 * revalidateTag(tag, "max"), updateTag (Server Actions only), refresh(),
 * proxy.ts, next/image `preload` (priority is deprecated).
 */
import { md, js, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

/** A prompt followed by a file of code (shown, not run). */
const withFile = (prompt: string, file: string, code: string, lang = "tsx") => `${prompt}\n\n\`\`\`${lang}\n// ${file}\n${code.trim()}\n\`\`\``;

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Caching and Revalidation",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "In Chapter 11 every page fetched its data again on every request. For a tutor's profile that changes once a month, that's wasted work: every visitor waits for the same database query. **Caching** stores a result so later requests reuse it; **revalidation** decides when a cached result is out of date. Getting this right is what makes a Next.js site both fast and correct.",
      "",
      "**You will learn:**",
      "- turning on Cache Components",
      "- `\"use cache\"` for data and for UI, and what goes into the cache key",
      "- `cacheLife`: how long a result stays fresh",
      "- `cacheTag` with `revalidateTag` and `updateTag`, and `revalidatePath`",
      "- what can't be cached, and the static shell",
      "",
      "## Turning it on",
      "",
      "New apps from `create-next-app` already have it. In an older app, set it in `next.config.ts`:",
      "",
      "```ts",
      "import type { NextConfig } from \"next\";",
      "",
      "const nextConfig: NextConfig = {",
      "  cacheComponents: true,",
      "  partialPrefetching: true,",
      "};",
      "",
      "export default nextConfig;",
      "```",
      "",
      "## \"use cache\"",
      "",
      "Put the `\"use cache\"` directive at the top of an async function, and Next.js stores what it returns:",
      "",
      "```ts",
      "// lib/tutors.ts",
      "import { cacheLife, cacheTag } from \"next/cache\";",
      "",
      "export async function getTutor(id: string) {",
      "  \"use cache\";",
      "  cacheLife(\"hours\");",
      "  cacheTag(\"tutors\", `tutor-${id}`);",
      "  return db.tutor.findUnique({ where: { id } });",
      "}",
      "```",
      "",
      "The function's **arguments become part of the cache key**, so `getTutor(\"7\")` and `getTutor(\"8\")` are cached separately. You can also put `\"use cache\"` at the top of a component, or a whole page or layout, to cache its rendered output (*UI-level caching*), or at the top of a file to cache every export.",
      "",
      "This is different from Chapter 11's request memoization: that lasted one request; this cache is shared between requests and users.",
      "",
      "## How long: cacheLife",
      "",
      "Pair every `\"use cache\"` with `cacheLife`. It takes a profile name (or `{ stale, revalidate, expire }` in seconds):",
      "",
      "| Profile | `stale` | `revalidate` | `expire` |",
      "| --- | --- | --- | --- |",
      "| `seconds` | 30s | 1s | 60s |",
      "| `minutes` | 5m | 1m | 1h |",
      "| `hours` | 5m | 1h | 1d |",
      "| `days` | 5m | 1d | 1w |",
      "| `weeks` | 5m | 1w | 30d |",
      "| `max` | 5m | 30d | 1y |",
      "",
      "- **stale**: how long the browser may reuse the result without asking the server;",
      "- **revalidate**: after this, the next request still gets the cached result at once, and a fresh one is made in the background (*stale-while-revalidate*);",
      "- **expire**: after this with no requests, the entry is thrown away and the next request waits for a fresh one.",
      "",
      "Without `cacheLife`, the `default` profile applies (5m / 15m / never).",
      "",
      "## On demand: tags",
      "",
      "Time-based revalidation is fine for a list of tutors, but when a tutor edits their bio they expect to see the change. Tag the cached data with `cacheTag`, then, after a change, invalidate every entry with that tag:",
      "",
      "| | `updateTag(tag)` | `revalidateTag(tag, \"max\")` |",
      "| --- | --- | --- |",
      "| Where | Server Actions only | Server Actions and route handlers |",
      "| Effect | expires the entry now: the next read waits for fresh data | marks it stale: the next read gets the old data while fresh data is made |",
      "| Use for | read-your-own-writes: the user who made the change sees it | background updates where a short delay is fine (a webhook from a CMS) |",
      "",
      "`revalidatePath(\"/tutors\")` invalidates everything cached for a route when you don't know its tags. Prefer tags: they're more precise.",
      "",
      "Here is a small model of a tagged cache, to see how keys and tags interact:"
    ),
    {
      kind: "example",
      code: js(`
const store = new Map(); // key → { value, tags }
let queries = 0;

function cached(name, fn, tags) {
  return (...args) => {
    const key = name + JSON.stringify(args);          // arguments are part of the key
    if (store.has(key)) return store.get(key).value;
    const value = fn(...args);
    store.set(key, { value, tags: tags(...args) });
    return value;
  };
}

function updateTag(tag) {
  for (const [key, entry] of store) if (entry.tags.includes(tag)) store.delete(key);
}

const bios = { 7: "Maths tutor", 8: "Physics tutor" };
const getTutor = cached("getTutor", (id) => { queries++; return bios[id]; }, (id) => ["tutors", "tutor-" + id]);

getTutor(7); getTutor(7); getTutor(8);
console.log("queries after 3 reads:", queries);

bios[7] = "Maths and Python tutor";
console.log("before updateTag:", getTutor(7));
updateTag("tutor-7");
console.log("after updateTag:", getTutor(7), "| queries:", queries);
getTutor(8);
console.log("tutor 8 untouched, queries still", queries);
`),
    },
    md(
      "## What can't be cached",
      "",
      "A cached result is shared, so it mustn't depend on who's asking. Inside `\"use cache\"` you can't call the **runtime APIs** `cookies()`, `headers()`, or read `searchParams`: read them outside and pass the value in as an argument (it then becomes part of the key). For per-user data, don't cache, or use `\"use cache: private\"`.",
      "",
      "## The static shell",
      "",
      "With Cache Components, when you run `npm run build` Next.js **prerenders** each route as far as it can: static markup and cached results become a **static shell** of HTML, served instantly from the edge. Anything that reads request data or uncached data must sit inside `<Suspense>`: its fallback goes into the shell, and the real content streams in at request time. This mix of a static shell with dynamic holes is called **Partial Prerendering**. Lesson 3 comes back to it.",
      "",
      "## On your laptop",
      "",
      "1. Check that `next.config.ts` has `cacheComponents: true`.",
      "2. Add `\"use cache\"`, `cacheLife(\"hours\")` and `cacheTag(\"tutors\")` to `getTutors()`. Log something inside it, and reload the tutors page a few times: the log appears once.",
      "3. Give `getTutor(id)` the tags `\"tutors\"` and `` `tutor-${id}` ``.",
      "4. Run `npm run build` and read the route table it prints: which routes are fully static, and which are partly prerendered?"
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "choice",
      prompt: "What does `\"use cache\"` at the top of an async function do?",
      options: [
        "Stores its return value and reuses it for later calls with the same arguments, across requests",
        "Caches it for the current request only",
        "Stores the result in the browser's localStorage",
        "Makes the function run at build time only",
      ],
      answer: 0,
      explanation: "It's a shared cache, keyed by the arguments. Per-request memoization is React's cache.",
      hints: ["How long does it last?", "What makes two calls share a result?"],
    },
    {
      kind: "output",
      code: js(`
const store = new Map();
let runs = 0;
const getCourse = (id) => {
  const key = "getCourse" + JSON.stringify([id]);
  if (!store.has(key)) { runs++; store.set(key, "Course " + id); }
  return store.get(key);
};
getCourse(1); getCourse(2); getCourse(1); getCourse(1);
console.log(runs);
`),
      options: ["2", "1", "4", "3"],
      explanation: "The arguments are part of the key: one run for id 1, one for id 2.",
      hints: ["How many different ids?", "When does runs go up?"],
    },
    {
      kind: "choice",
      prompt: "A tutor saves a new bio and must see it immediately on their profile. Which call belongs in the Server Action?",
      options: ["updateTag(`tutor-${id}`)", "revalidateTag(`tutor-${id}`, \"max\")", "cacheLife(\"seconds\")", "Nothing: caches update themselves"],
      answer: 0,
      explanation: "updateTag expires the entry at once, so the user reads their own write. revalidateTag would serve the old bio once more.",
      hints: ["Who needs to see the change?", "Which one is stale-while-revalidate?"],
    },
    {
      kind: "choice",
      prompt: "What's in a `\"use cache\"` function's cache key?",
      options: ["Its arguments (and values it captures from outer scope)", "The current user", "The time of day", "Nothing: it has one entry"],
      answer: 0,
      explanation: "Different inputs make separate entries.",
      hints: ["getTutor(7) vs getTutor(8)?", "What makes calls different?"],
    },
    {
      kind: "choice",
      prompt: "With `cacheLife(\"hours\")`, a request arrives 2 hours after the result was cached. What happens?",
      options: [
        "The cached result is served at once and a fresh one is made in the background",
        "The request waits for a fresh result",
        "The entry has expired, so the page errors",
        "The cached result is served forever",
      ],
      answer: 0,
      explanation: "Past revalidate (1h) but before expire (1d): stale-while-revalidate.",
      hints: ["Check the profile table.", "revalidate is 1h, expire is 1d."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: withFile("What's wrong here?", "lib/greeting.ts", `
import { cookies } from "next/headers";

export async function getGreeting() {
  "use cache";
  cacheLife("days");
  const name = (await cookies()).get("name")?.value;
  return \`Welcome back, \${name}\`;
}`),
      options: [
        "A cached result is shared, so it can't read cookies(); read the cookie outside and pass the name as an argument",
        "cacheLife must come before \"use cache\"",
        "cookies() isn't async",
        "Nothing",
      ],
      answer: 0,
      explanation: "Runtime APIs can't be used inside \"use cache\". Passing the value in makes it part of the key.",
    },
    {
      kind: "output",
      code: js(`
const store = new Map();
let queries = 0;
function get(key, tags, load) {
  if (!store.has(key)) { queries++; store.set(key, { value: load(), tags }); }
  return store.get(key).value;
}
function updateTag(tag) {
  for (const [k, e] of store) if (e.tags.includes(tag)) store.delete(k);
}
get("list", ["tutors"], () => "list");
get("t7", ["tutors", "tutor-7"], () => "Rina");
get("t8", ["tutors", "tutor-8"], () => "Budi");
updateTag("tutor-7");
get("list", ["tutors"], () => "list"); get("t7", ["tutors", "tutor-7"], () => "Rina"); get("t8", ["tutors", "tutor-8"], () => "Budi");
updateTag("tutors");
get("t8", ["tutors", "tutor-8"], () => "Budi");
console.log(queries);
`),
      options: ["5", "4", "6", "3"],
      explanation: "3 first loads; updateTag(\"tutor-7\") drops one entry (1 reload); updateTag(\"tutors\") drops all three, and one is read again (1 reload).",
    },
    {
      kind: "choice",
      prompt: "A headless CMS calls your webhook route handler when an article changes. Which is right in the handler?",
      options: [
        "revalidateTag(\"articles\", \"max\")",
        "updateTag(\"articles\")",
        "refresh()",
        "cacheLife(\"seconds\")",
      ],
      answer: 0,
      explanation: "updateTag only works in Server Actions; in a route handler use revalidateTag, which suits background updates anyway.",
    },
    {
      kind: "multi",
      prompt: "Which of these are good to cache with `\"use cache\"` and a long `cacheLife`?",
      options: ["The list of courses on the home page", "A blog post from the CMS, tagged for revalidation", "The logged-in student's unread messages", "Today's exchange rate, refreshed hourly"],
      answer: [0, 1, 3],
      explanation: "Shared data with a known freshness suits caching. Per-user data mustn't go in a shared cache.",
    },
    {
      kind: "mistake",
      prompt: "The cache should keep a separate entry per course, but every course shows the first one's title. Which line is wrong?",
      code: js(`
const store = new Map();
function getCourse(id) {
  const key = "getCourse";
  if (!store.has(key)) store.set(key, "Course " + id);
  return store.get(key);
}
console.log(getCourse(1), getCourse(2));
`),
      wrongLine: 3,
      fixed: "  const key = \"getCourse\" + JSON.stringify([id]);",
      explanation: "The arguments must be part of the key; \"use cache\" does this for you.",
    },
    {
      kind: "blanks",
      prompt: "Fill the gaps in this model of `revalidateTag(tag, \"max\")`: entries are marked stale, a stale read returns the old value once and refreshes in the background.",
      code: js(`
const entry = { value: "old bio", stale: false };
const load = () => "new bio";
function revalidateTag() { entry.stale = [___]; }
function read() {
  const v = entry.value;
  if (entry.stale) { entry.value = load(); entry.stale = false; }
  return [___];
}
revalidateTag();
console.log(read(), "/", read());
`),
      answers: [["true"], ["v"]],
      explanation: "Stale-while-revalidate: the first read after invalidation still gets \"old bio\"; the next gets the fresh one.",
    },
    {
      kind: "choice",
      prompt: "What does `revalidatePath(\"/tutors\")` do, and why prefer tags?",
      options: [
        "Invalidates what's cached for that route; tags are more precise and avoid throwing away unrelated data",
        "Reloads the user's browser",
        "Deletes the /tutors page",
        "Nothing in Next.js 16",
      ],
      answer: 0,
      explanation: "Path-based revalidation is coarse; a tag targets exactly the data that changed.",
    },
    {
      kind: "choice",
      prompt: "During `npm run build`, what goes into a route's static shell?",
      options: [
        "Static markup, \"use cache\" results with a long enough life, and the Suspense fallbacks for dynamic parts",
        "Everything, including each user's cookies",
        "Only the root layout",
        "Nothing: all pages render at request time",
      ],
      answer: 0,
      explanation: "Partial Prerendering: the shell is served instantly; dynamic parts stream in.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Server Actions and Forms",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Reading data on the server is half the story; the booking site also has to **change** data: book a session, edit a bio. In a classic React app you'd write an API route, then `fetch` it from the form with JSON and loading flags. In Next.js you write a **Server Action**: an async function that runs on the server, which a form can call directly.",
      "",
      "**You will learn:**",
      "- `\"use server\"` and writing a Server Action",
      "- calling it from a `<form action>`, with `FormData`",
      "- validation, errors and pending state with `useActionState` and `useFormStatus`",
      "- updating the page afterwards: `updateTag`, `refresh`, `redirect`",
      "- why every action must check who's calling",
      "",
      "## A Server Action",
      "",
      "Put `\"use server\"` at the top of a file (or at the top of an async function inside a server component). Every exported async function becomes a Server Action:",
      "",
      "```ts",
      "// app/actions.ts",
      "\"use server\";",
      "",
      "import { updateTag } from \"next/cache\";",
      "import { redirect } from \"next/navigation\";",
      "",
      "export async function bookSession(formData: FormData) {",
      "  const tutorId = String(formData.get(\"tutorId\"));",
      "  const slot = String(formData.get(\"slot\"));",
      "  await db.booking.create({ data: { tutorId, slot } });",
      "  updateTag(`tutor-${tutorId}`);",
      "  redirect(`/tutors/${tutorId}?booked=1`);",
      "}",
      "```",
      "",
      "Pass it to a form's `action`. The form's fields arrive as `FormData`:",
      "",
      "```tsx",
      "<form action={bookSession}>",
      "  <input type=\"hidden\" name=\"tutorId\" value={tutor.id} />",
      "  <select name=\"slot\">…</select>",
      "  <button>Book</button>",
      "</form>",
      "```",
      "",
      "Next.js turns the action into an HTTP endpoint and the form into a `POST` to it. In a server component the form even works **before JavaScript loads** (progressive enhancement). A client component can import the action too and call it like a normal async function, in an event handler for example.",
      "",
      "## Errors and pending state",
      "",
      "Expected problems (a missing field, a taken slot) should be **returned**, not thrown (Chapter 11). With React's `useActionState` (Chapter 9) the action gets the previous state as its first argument and returns the next one:",
      "",
      "```ts",
      "export async function bookSession(prev: { error?: string }, formData: FormData) {",
      "  const slot = formData.get(\"slot\");",
      "  if (!slot) return { error: \"Pick a time\" };",
      "  if (await isTaken(slot)) return { error: \"That slot was just taken\" };",
      "  // ... create the booking, updateTag, redirect",
      "}",
      "```",
      "",
      "```tsx",
      "\"use client\";",
      "const [state, formAction, pending] = useActionState(bookSession, {});",
      "return (",
      "  <form action={formAction}>",
      "    …",
      "    {state.error && <p role=\"alert\">{state.error}</p>}",
      "    <button disabled={pending}>{pending ? \"Booking…\" : \"Book\"}</button>",
      "  </form>",
      ");",
      "```",
      "",
      "For a reusable submit button inside any form, `useFormStatus()` from `react-dom` gives `{ pending }` for the form it's in.",
      "",
      "Run this model of an action with `useActionState`: the action is just a function of the previous state and the form data."
    ),
    {
      kind: "example",
      code: js(`
const taken = new Set(["Mon 10:00"]);

async function bookSession(prev, formData) {
  const slot = formData.get("slot");
  if (!slot) return { error: "Pick a time", tries: prev.tries + 1 };
  if (taken.has(slot)) return { error: "That slot was just taken", tries: prev.tries + 1 };
  taken.add(slot);
  return { booked: slot, tries: prev.tries + 1 };
}

function form(fields) {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) fd.append(k, v);
  return fd;
}

(async () => {
  let state = { tries: 0 };
  for (const fields of [{}, { slot: "Mon 10:00" }, { slot: "Tue 09:00" }]) {
    state = await bookSession(state, form(fields));
    console.log(JSON.stringify(state));
  }
})();
`),
    },
    md(
      "## After the change",
      "",
      "Once the data has changed, the page must show it:",
      "",
      "- `updateTag(tag)` expires the cached data, and the page re-renders with fresh data;",
      "- `refresh()` (from `next/cache`) re-renders the current page with fresh uncached data, for changes that weren't cached;",
      "- `redirect(url)` sends the user to another page (call it last: it throws, like `notFound`).",
      "",
      "## Security: an action is a public endpoint",
      "",
      "Anyone can find a Server Action's endpoint and `POST` to it with any data, not just through your form. Hiding the button for students who aren't signed in protects nothing. **Inside every action**, check who's calling and whether they may do this, and validate the input (Zod, from Chapter 10, is common):",
      "",
      "```ts",
      "export async function cancelBooking(formData: FormData) {",
      "  const session = await auth();",
      "  if (!session) throw new Error(\"Not signed in\");",
      "  const id = z.string().parse(formData.get(\"id\"));",
      "  const booking = await db.booking.findUnique({ where: { id } });",
      "  if (booking?.studentId !== session.userId) throw new Error(\"Not your booking\");",
      "  // ... cancel it",
      "}",
      "```",
      "",
      "## On your laptop",
      "",
      "1. Keep bookings in an array in `lib/bookings.ts` (a database comes in Course B). Add `app/actions.ts` with a `bookSession` action that adds one.",
      "2. On each tutor page, add a client `BookingForm` with `useActionState`: a select of three slots and a Book button that shows \"Booking…\" while pending (add a 1-second wait in the action to see it).",
      "3. Return `{ error }` for a slot that's already booked, and show it.",
      "4. Show the tutor's booked slots on the page from a cached, tagged function, and call `updateTag` in the action so a booking appears at once.",
      "5. Turn off JavaScript in DevTools and submit the form again. Does it still work?"
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "choice",
      prompt: "What does `\"use server\"` at the top of `app/actions.ts` do?",
      options: [
        "Makes each exported async function a Server Action that runs on the server and can be called from forms and client components",
        "Makes the file a server component",
        "Caches the functions",
        "Hides the file from the build",
      ],
      answer: 0,
      explanation: "\"use server\" marks Server Functions; \"use client\" marks client components. Server components need no directive.",
      hints: ["Not the same as server components.", "What can call these functions?"],
    },
    {
      kind: "output",
      code: js(`
const fd = new FormData();
fd.append("tutorId", "7");
fd.append("slot", "Mon 10:00");
async function bookSession(formData) {
  return "Booked tutor " + formData.get("tutorId") + " at " + formData.get("slot") + " (" + formData.get("note") + ")";
}
bookSession(fd).then(console.log);
`),
      options: ["Booked tutor 7 at Mon 10:00 (null)", "Booked tutor 7 at Mon 10:00 (undefined)", "Booked tutor 7 at Mon 10:00 ()", "TypeError"],
      explanation: "A form's fields arrive as FormData; get returns null for a field that isn't there.",
      hints: ["What does FormData.get return for a missing key?", "It's not undefined."],
    },
    {
      kind: "choice",
      prompt: "With `useActionState(action, initial)`, what does the action receive?",
      options: ["The previous state, then the FormData", "Only the FormData", "The event", "The initial state only"],
      answer: 0,
      explanation: "It returns the next state, which the component shows.",
      hints: ["The state flows through the action.", "Two arguments."],
    },
    {
      kind: "choice",
      prompt: "The Book button is only shown to signed-in students. Does the Server Action still need to check the session?",
      options: [
        "Yes: the action is a public endpoint anyone can POST to, with any data",
        "No: the hidden button protects it",
        "No: Server Actions are only callable from your site's pages",
        "Only in development",
      ],
      answer: 0,
      explanation: "Always authenticate, authorize and validate inside the action itself.",
      hints: ["Can someone call the endpoint directly?", "Is hiding a button security?"],
    },
    {
      kind: "choice",
      prompt: "Which hook tells a submit button inside a form whether that form is being sent?",
      options: ["useFormStatus (from react-dom)", "useState", "useTransition", "useRouter"],
      answer: 0,
      explanation: "useFormStatus reads the pending state of the enclosing form.",
      hints: ["It's from react-dom.", "It reads the status of the form."],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
async function updateBio(prev, formData) {
  const bio = String(formData.get("bio") ?? "").trim();
  if (bio.length < 10) return { ...prev, error: "Write at least 10 characters" };
  return { bio, error: null, saves: prev.saves + 1 };
}
const fd = (bio) => { const f = new FormData(); f.append("bio", bio); return f; };
(async () => {
  let s = { bio: "Hi", error: null, saves: 0 };
  s = await updateBio(s, fd("  short "));
  console.log(s.bio, "|", s.error, "|", s.saves);
  s = await updateBio(s, fd("I teach maths and Python"));
  console.log(s.bio, "|", s.error, "|", s.saves);
})();
`),
      options: [
        "Hi | Write at least 10 characters | 0\nI teach maths and Python | null | 1",
        "short | Write at least 10 characters | 0\nI teach maths and Python | null | 1",
        "Hi | Write at least 10 characters | 1\nI teach maths and Python | null | 2",
        "Hi | null | 0\nI teach maths and Python | null | 1",
      ],
      explanation: "An invalid submit keeps the previous bio and adds an error; a valid one replaces the state.",
    },
    {
      kind: "mistake",
      prompt: "A taken slot should come back as a message under the form, but the whole page is replaced by error.tsx. Which line is wrong?",
      code: js(`
const taken = new Set(["Mon 10:00"]);
async function book(prev, formData) {
  const slot = formData.get("slot");
  if (taken.has(slot)) throw new Error("That slot was just taken");
  taken.add(slot);
  return { booked: slot };
}
const f = new FormData(); f.append("slot", "Mon 10:00");
book({}, f).then((s) => console.log(JSON.stringify(s)), (e) => console.log("error.tsx:", e.message));
`),
      wrongLine: 4,
      fixed: '  if (taken.has(slot)) return { error: "That slot was just taken" };',
      explanation: "Expected errors are returned as state; throwing sends them to the error boundary.",
    },
    {
      kind: "choice",
      prompt: withFile("What's the security bug?", "app/actions.ts", `
"use server";

export async function deleteReview(formData: FormData) {
  const id = String(formData.get("id"));
  await db.review.delete({ where: { id } });
  updateTag("reviews");
}`),
      options: [
        "It never checks who is calling: anyone can POST any review id and delete it",
        "FormData can't hold ids",
        "updateTag must come first",
        "Nothing: only the delete button calls it",
      ],
      answer: 0,
      explanation: "Check the session and that the review belongs to the caller (or that they're an admin) before deleting.",
    },
    {
      kind: "multi",
      prompt: "After a Server Action changes data, which can update what the user sees?",
      options: ["updateTag(\"bookings\") for cached data", "refresh() to re-render the page with fresh uncached data", "redirect(\"/bookings\")", "cacheLife(\"seconds\") inside the action"],
      answer: [0, 1, 2],
      explanation: "cacheLife belongs inside a \"use cache\" function, not an action.",
    },
    {
      kind: "choice",
      prompt: "Why does a form with `action={serverAction}` in a server component work even before JavaScript has loaded?",
      options: [
        "It's a real HTML form that POSTs to the action's endpoint; JavaScript only improves it",
        "Server components don't need JavaScript ever",
        "The browser caches the action",
        "It doesn't work without JavaScript",
      ],
      answer: 0,
      explanation: "Progressive enhancement: the form works as plain HTML, then React takes over.",
    },
    {
      kind: "blanks",
      prompt: "Fill the gaps so the action reads the slot from the form and returns an error when it's missing.",
      code: js(`
async function book(prev, formData) {
  const slot = formData.[___]("slot");
  if (!slot) return { [___]: "Pick a time" };
  return { booked: slot };
}
book({}, new FormData()).then((s) => console.log(s.error));
`),
      answers: [["get"], ["error"]],
      explanation: "FormData.get reads a field; the returned object becomes the new state.",
    },
    {
      kind: "choice",
      prompt: withFile("Where's the problem?", "app/actions.ts", `
export async function saveNote(prev, formData) {
  "use server";
  try {
    await db.note.create({ data: { text: String(formData.get("text")) } });
    redirect("/notes");
  } catch (e) {
    return { error: "Couldn't save" };
  }
}`),
      options: [
        "redirect throws a special error that the catch swallows, so the user sees \"Couldn't save\" after a successful save; move redirect after the try/catch",
        "\"use server\" must be the first line of the file",
        "db calls can't be awaited",
        "Nothing",
      ],
      answer: 0,
      explanation: "redirect and notFound throw to work; keep them outside your own try/catch.",
    },
    {
      kind: "choice",
      prompt: "A client component calls a Server Action from an `onClick` (no form). Is that allowed?",
      options: [
        "Yes: import the action and await it like any async function, often inside startTransition",
        "No: actions only work with forms",
        "Only in route handlers",
        "Only if the component is a server component",
      ],
      answer: 0,
      explanation: "Forms are the usual way, but event handlers can call actions too.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. Rendering Strategies and Proxy",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Every route sits somewhere between \"the same HTML for everyone, made once at build time\" and \"made fresh for each request\". Where it sits decides how fast it loads and how fresh it is. This lesson covers how Next.js 16 decides, how to steer it, and **proxy**: code that runs before a request reaches any page, for redirects and quick checks.",
      "",
      "**You will learn:**",
      "- static, dynamic and partially prerendered routes",
      "- runtime APIs (`cookies`, `headers`, `searchParams`) and `connection()`",
      "- `generateStaticParams` for dynamic segments",
      "- `proxy.ts`: redirects, rewrites, headers and the `matcher`",
      "- what proxy is not for",
      "",
      "## Three kinds of route",
      "",
      "| | Made | Good for |",
      "| --- | --- | --- |",
      "| **Static** | once, at build time (or on first visit, then cached) | pages that are the same for everyone: home, about, docs |",
      "| **Dynamic** | for every request | pages that depend on the request: a dashboard, search results |",
      "| **Partially prerendered** | a static shell at build time, dynamic holes streamed per request | most real pages: a product page with a personal \"in your cart\" box |",
      "",
      "With Cache Components you don't pick one per route: Next.js prerenders what it can. Static markup and `\"use cache\"` results go into the shell. Anything that needs the request must be inside `<Suspense>`, and its fallback goes into the shell.",
      "",
      "## Runtime APIs",
      "",
      "These read the incoming request, so the code that calls them runs at request time:",
      "",
      "```tsx",
      "import { cookies, headers } from \"next/headers\";",
      "",
      "async function Greeting() {",
      "  const name = (await cookies()).get(\"name\")?.value ?? \"there\";",
      "  return <p>Hi {name}!</p>;",
      "}",
      "",
      "export default function Home() {",
      "  return (",
      "    <>",
      "      <h1>Find a tutor</h1>                              {/* static shell */}",
      "      <Suspense fallback={<p>Hi!</p>}>",
      "        <Greeting />                                   {/* streamed per request */}",
      "      </Suspense>",
      "    </>",
      "  );",
      "}",
      "```",
      "",
      "`cookies()`, `headers()`, `params` and `searchParams` are all async. Forget the `<Suspense>`, and the development overlay explains that the route is *blocking* and suggests adding it.",
      "",
      "Values that differ on every call, such as `Math.random()`, `Date.now()` or `crypto.randomUUID()`, would be frozen into the shell at build time. Either `await connection()` (from `next/server`) first, inside a Suspense boundary, to make that part run per request, or cache the value on purpose.",
      "",
      "## generateStaticParams",
      "",
      "A dynamic segment like `[id]` has endless possible values. Tell Next.js which ones to prerender at build time:",
      "",
      "```tsx",
      "// app/tutors/[id]/page.tsx",
      "export async function generateStaticParams() {",
      "  const tutors = await getTutors();",
      "  return tutors.map((t) => ({ id: String(t.id) }));",
      "}",
      "```",
      "",
      "Those pages are ready at build time; other ids are rendered on their first visit and cached for the next visitor.",
      "",
      "## proxy.ts",
      "",
      "A `proxy.ts` in the project root (next to `app/`) runs **before** a request is handled. (Before Next.js 16 it was called `middleware.ts`; it works the same.) It can redirect, rewrite to another page, set headers, or answer directly:",
      "",
      "```ts",
      "// proxy.ts",
      "import { NextResponse, type NextRequest } from \"next/server\";",
      "",
      "export function proxy(request: NextRequest) {",
      "  const signedIn = request.cookies.has(\"session\");",
      "  if (!signedIn) return NextResponse.redirect(new URL(\"/login\", request.url));",
      "  return NextResponse.next();",
      "}",
      "",
      "export const config = {",
      "  matcher: [\"/dashboard/:path*\", \"/bookings/:path*\"],",
      "};",
      "```",
      "",
      "Without a `matcher`, proxy runs on **every** request, including images, CSS and JavaScript files, so a sign-in redirect could block your own stylesheet. `:path*` matches zero or more segments after it.",
      "",
      "Here's a model you can run: a proxy is a function of a `Request` that returns a `Response` (or nothing, to carry on):"
    ),
    {
      kind: "example",
      code: js(`
function proxy(request) {
  const url = new URL(request.url);
  const cookie = request.headers.get("cookie") ?? "";
  if (url.pathname.startsWith("/dashboard") && !cookie.includes("session=")) {
    return Response.redirect(new URL("/login?next=" + url.pathname, url), 307);
  }
  return null; // carry on to the page
}

const visit = (path, cookie) => {
  const headers = cookie ? { cookie } : {};
  const res = proxy(new Request("http://localhost:3000" + path, { headers }));
  console.log(path, cookie ? "(signed in)" : "(signed out)", "→", res ? res.status + " " + res.headers.get("location") : "page");
};

visit("/dashboard", "");
visit("/dashboard/bookings", "session=abc");
visit("/tutors", "");
`),
    },
    md(
      "## What proxy is for, and not for",
      "",
      "Proxy runs on every matching request, before anything else, so keep it **fast**: read a cookie, check a header, redirect. It's fine for an *optimistic* check (\"no session cookie, send to login\"), but it's **not** where security lives: a page or Server Action must still check the session properly, with the database, itself. Proxy isn't for slow data fetching, and `\"use cache\"` has no effect there. For fixed redirects (an old URL to a new one), use `redirects` in `next.config.ts` instead.",
      "",
      "## On your laptop",
      "",
      "1. Add `generateStaticParams` to the tutor page and run `npm run build`: the tutor pages are listed as prerendered.",
      "2. Add a greeting that reads a `name` cookie on the home page, inside `<Suspense>`. Set the cookie in DevTools → Application and reload.",
      "3. Add `proxy.ts` that redirects `/bookings` to `/login` when there's no `session` cookie, with a matcher. Check `/tutors` isn't affected.",
      "4. Remove the matcher and watch the Network tab: proxy now runs for every file too. Put it back."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "choice",
      prompt: "Which page is a good fit for being fully static?",
      options: ["An \"About us\" page that's the same for everyone", "A student's dashboard", "Search results for the query in the URL", "A page showing the current user's cart"],
      answer: 0,
      explanation: "Static pages are made once and served instantly to everyone. The others depend on the request.",
      hints: ["Same for everyone?", "Does it read the request?"],
    },
    {
      kind: "choice",
      prompt: "What's the Next.js 16 name for the file that used to be `middleware.ts`?",
      options: ["proxy.ts", "edge.ts", "interceptor.ts", "server.ts"],
      answer: 0,
      explanation: "Middleware was renamed to proxy in Next.js 16; it works the same.",
      hints: ["It sits between the request and the page.", "Think of a network term."],
    },
    {
      kind: "output",
      code: js(`
function proxy(request) {
  const url = new URL(request.url);
  if (url.pathname === "/old-tutors") return Response.redirect(new URL("/tutors", url), 308);
  return null;
}
const res = proxy(new Request("http://localhost:3000/old-tutors"));
console.log(res.status, res.headers.get("location"));
`),
      options: ["308 http://localhost:3000/tutors", "308 /tutors", "200 http://localhost:3000/tutors", "null"],
      explanation: "A redirect response carries the new address in its Location header, as a full URL.",
      hints: ["What does new URL(\"/tutors\", url) become?", "Which status was passed?"],
    },
    {
      kind: "choice",
      prompt: "A component reads `await cookies()`. Where must it be placed so the rest of the page can still be prerendered?",
      options: ["Inside a <Suspense> boundary", "In the root layout", "Inside a \"use cache\" function", "In proxy.ts"],
      answer: 0,
      explanation: "Its fallback goes into the static shell and the component streams in per request.",
      hints: ["Cookies come with the request.", "What lets part of a page arrive later?"],
    },
    {
      kind: "choice",
      prompt: "What does `generateStaticParams` in `app/tutors/[id]/page.tsx` do?",
      options: [
        "Lists the ids to prerender at build time",
        "Validates the id in the URL",
        "Makes the page dynamic",
        "Generates random ids",
      ],
      answer: 0,
      explanation: "Other ids still work: they're rendered on first visit and cached.",
      hints: ["\"Static\" is in the name.", "When does the build run?"],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: withFile("Why is this a problem?", "proxy.ts", `
export function proxy(request: NextRequest) {
  if (!request.cookies.has("session")) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}
// no config.matcher`),
      options: [
        "Without a matcher it runs on every request, so signed-out visitors are redirected even for /login itself, CSS and images",
        "Proxy can't read cookies",
        "NextResponse.next() is wrong in Next.js 16",
        "Nothing",
      ],
      answer: 0,
      explanation: "/login redirects to /login forever, and assets are blocked. Limit proxy with a matcher.",
    },
    {
      kind: "output",
      code: js(`
function proxy(request) {
  const url = new URL(request.url);
  const lang = (request.headers.get("accept-language") ?? "en").slice(0, 2);
  if (url.pathname === "/" ) return Response.redirect(new URL("/" + (lang === "id" ? "id" : "en"), url), 307);
  return null;
}
for (const h of ["id-ID,id;q=0.9", "en-GB", ""]) {
  const res = proxy(new Request("http://site.test/", { headers: h ? { "accept-language": h } : {} }));
  console.log(new URL(res.headers.get("location")).pathname);
}
`),
      options: ["/id\n/en\n/en", "/id\n/en\n/id", "/id-ID\n/en-GB\n/en", "/id\n/en\n/"],
      explanation: "Proxy can read request headers and redirect; with no header it falls back to \"en\".",
    },
    {
      kind: "multi",
      prompt: "Which belong in proxy?",
      options: [
        "Redirecting signed-out users away from /dashboard by checking for a session cookie",
        "Adding a security header to every page response",
        "Loading the user's bookings from the database",
        "The only check that a user may cancel a booking",
      ],
      answer: [0, 1],
      explanation: "Proxy is for fast, optimistic work. Data loading and real authorization belong in pages and Server Actions.",
    },
    {
      kind: "choice",
      prompt: withFile("Built with Cache Components, what's wrong with this page?", "app/page.tsx", `
export default function Home() {
  const tip = TIPS[Math.floor(Math.random() * TIPS.length)];
  return <p>Tip of the moment: {tip}</p>;
}`),
      options: [
        "Math.random() would be frozen into the build; call await connection() first inside Suspense (or cache the choice on purpose)",
        "Pages can't use Math",
        "TIPS must be fetched",
        "Nothing",
      ],
      answer: 0,
      explanation: "Next.js asks you to decide: a new value per request, or a cached one.",
    },
    {
      kind: "choice",
      prompt: "A product page shows the product (same for everyone, cached) and a \"you viewed this 3 times\" box (from a cookie). With Partial Prerendering, what arrives first?",
      options: [
        "The static shell with the product and the box's fallback; the box streams in",
        "Nothing until the cookie is read",
        "The box, then the product",
        "The whole page is dynamic because it reads a cookie",
      ],
      answer: 0,
      explanation: "Reading a cookie in one Suspense boundary no longer makes the whole route dynamic.",
    },
    {
      kind: "output",
      code: js(`
// A model of a proxy matcher like "/dashboard/:path*"
function matches(pattern, path) {
  const base = pattern.replace("/:path*", "");
  return path === base || path.startsWith(base + "/");
}
const paths = ["/dashboard", "/dashboard/bookings/3", "/dashboards", "/tutors"];
console.log(paths.filter((p) => matches("/dashboard/:path*", p)).join(" "));
`),
      options: ["/dashboard /dashboard/bookings/3", "/dashboard/bookings/3", "/dashboard /dashboard/bookings/3 /dashboards", "/dashboard"],
      explanation: ":path* matches zero or more segments after /dashboard, but /dashboards is a different segment.",
    },
    {
      kind: "mistake",
      prompt: "Signed-out users should be sent to /login, but signed-in users are too. Which line is wrong?",
      code: js(`
function proxy(request) {
  const cookie = request.headers.get("cookie") ?? "";
  if (cookie.includes("session=")) return Response.redirect(new URL("/login", request.url), 307);
  return null;
}
const res = proxy(new Request("http://x/dashboard", { headers: { cookie: "session=abc" } }));
console.log(res ? "redirected" : "page");
`),
      wrongLine: 3,
      fixed: '  if (!cookie.includes("session=")) return Response.redirect(new URL("/login", request.url), 307);',
      explanation: "The condition is inverted: redirect when there's no session cookie.",
    },
    {
      kind: "choice",
      prompt: "An old URL `/teachers/:id` should always go to `/tutors/:id`. What's simplest?",
      options: ["A redirects entry in next.config.ts", "A proxy.ts with custom code", "A page at /teachers/[id] that calls redirect", "A route handler"],
      answer: 0,
      explanation: "Fixed redirects belong in config; proxy is for redirects that depend on the request.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. Metadata, Images, Performance and Deploying",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A site isn't finished when it works on your laptop. It needs titles and previews for search engines and chat apps, images that don't slow it down, measurements of how fast it feels, and a real address on the internet. This lesson covers the last mile: metadata, `next/image` and `next/font`, Core Web Vitals, and deploying to Vercel.",
      "",
      "**You will learn:**",
      "- the `metadata` object, `generateMetadata`, and title templates",
      "- `next/image`: sizes, layout shift, `preload`",
      "- `next/font`",
      "- Core Web Vitals: LCP, INP and CLS",
      "- deploying to Vercel, and environment variables in production",
      "",
      "## Metadata",
      "",
      "Export a `metadata` object from a layout or page to set the `<title>`, description and social preview:",
      "",
      "```tsx",
      "// app/layout.tsx",
      "import type { Metadata } from \"next\";",
      "",
      "export const metadata: Metadata = {",
      "  title: { template: \"%s | TutorBook\", default: \"TutorBook\" },",
      "  description: \"Book a session with a tutor.\",",
      "};",
      "```",
      "",
      "A page that sets `title: \"Tutors\"` gets `Tutors | TutorBook`. For a page whose title depends on data, export `generateMetadata` instead; it receives `params` like the page (a Promise), and a fetch it shares with the page is memoized:",
      "",
      "```tsx",
      "export async function generateMetadata({ params }: PageProps<\"/tutors/[id]\">): Promise<Metadata> {",
      "  const { id } = await params;",
      "  const tutor = await getTutor(id);",
      "  return { title: tutor.name, openGraph: { images: [tutor.photo] } };",
      "}",
      "```",
      "",
      "Metadata from a page merges over its layouts', key by key. An `opengraph-image.png` (or `.tsx` that draws one) in a route folder becomes that route's preview image.",
      "",
      "## Images",
      "",
      "Use `<Image>` from `next/image` instead of `<img>`:",
      "",
      "```tsx",
      "import Image from \"next/image\";",
      "",
      "<Image src={tutor.photo} alt={`Photo of ${tutor.name}`} width={320} height={320} sizes=\"(max-width: 640px) 100vw, 320px\" />",
      "```",
      "",
      "It resizes the image for each screen, converts it to a modern format, lazy-loads images below the fold, and, because it knows the **width and height**, reserves the space before the image arrives so the page doesn't jump. Remote images need their host listed in `images.remotePatterns` in `next.config.ts`. For the big image at the top of a page (often the largest thing on screen), add `preload` so it loads first. (In Next.js 16, `preload` replaces the old `priority` prop.) Use `fill` with a sized parent when you don't know the dimensions.",
      "",
      "## Fonts",
      "",
      "`next/font` downloads a font at build time and serves it from your own site, with no request to Google at runtime, and sizes the fallback font to match so text doesn't jump when the font loads:",
      "",
      "```tsx",
      "import { Geist } from \"next/font/google\";",
      "const geist = Geist({ subsets: [\"latin\"] });",
      "// <html className={geist.className}>",
      "```",
      "",
      "## Core Web Vitals",
      "",
      "Google measures how a page feels to real users with three numbers, the **Core Web Vitals**, and uses them in search ranking:",
      "",
      "| Metric | Measures | Good | Poor |",
      "| --- | --- | --- | --- |",
      "| **LCP**, Largest Contentful Paint | when the main content (largest image or text block) appears | ≤ 2.5 s | > 4 s |",
      "| **INP**, Interaction to Next Paint | how quickly the page responds to clicks and typing | ≤ 200 ms | > 500 ms |",
      "| **CLS**, Cumulative Layout Shift | how much things jump around while loading | ≤ 0.1 | > 0.25 |",
      "",
      "Between good and poor is \"needs improvement\". What you've learned maps onto them: a static shell, streaming and `preload` on the hero image help LCP; small client bundles and transitions help INP; image dimensions, `next/font` and skeleton fallbacks help CLS. Measure with Lighthouse in Chrome DevTools, or Vercel Speed Insights for real users.",
      "",
      "## Deploying to Vercel",
      "",
      "Vercel (made by the team behind Next.js) builds and hosts Next.js apps with no configuration:",
      "",
      "1. Push your project to a GitHub repository.",
      "2. On vercel.com, **Add New → Project**, import the repository and press Deploy. Vercel runs `next build` and serves the result.",
      "3. Every push to `main` deploys to production; every other branch or pull request gets its own **preview deployment** with its own URL, perfect for showing a change before merging.",
      "",
      "Set environment variables in the project's settings, separately for Production and Preview. `NEXT_PUBLIC_` variables are put into the JavaScript **at build time**, so after changing one you must redeploy. Other hosts work too (`next build` + `next start` on any Node server, or a Docker image), but Vercel is the easiest start.",
      "",
      "## On your laptop",
      "",
      "1. Add a title template to the root layout and `generateMetadata` to the tutor page. Check the browser tab titles.",
      "2. Replace any `<img>` with `<Image>`, and give the home page's hero image `preload`.",
      "3. Run Lighthouse (DevTools → Lighthouse → Analyze page load) on the production build (`npm run build && npm start`) and note LCP and CLS.",
      "4. Push the project to GitHub and deploy it on Vercel. Open a pull request with a small change and visit its preview URL.",
      "",
      "That completes the front-end course. Course B adds a real back end: Node, Express and a database with Prisma."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "output",
      code: js(`
const template = "%s | TutorBook";
const titleFor = (page) => (page ? template.replace("%s", page) : "TutorBook");
console.log(titleFor("Tutors"));
console.log(titleFor(undefined));
`),
      options: ["Tutors | TutorBook\nTutorBook", "Tutors\nTutorBook", "%s | TutorBook\nTutorBook", "Tutors | TutorBook\nundefined | TutorBook"],
      explanation: "A title template fills %s with the page's title; with none, the default is used.",
      hints: ["What replaces %s?", "What if the page sets no title?"],
    },
    {
      kind: "choice",
      prompt: "Why give `<Image>` a `width` and `height`?",
      options: [
        "So the browser reserves the space before the image loads, and the page doesn't jump (CLS)",
        "To crop the image",
        "Because images can't be responsive",
        "Only for SEO",
      ],
      answer: 0,
      explanation: "Known dimensions give the aspect ratio up front. Use fill when they're unknown.",
      hints: ["What happens to text below an image that arrives late?", "Which Web Vital is about jumping?"],
    },
    {
      kind: "choice",
      prompt: "Which Core Web Vital measures how quickly the page reacts when the user clicks a button?",
      options: ["INP (Interaction to Next Paint)", "LCP", "CLS", "TTFB"],
      answer: 0,
      explanation: "INP is about responsiveness; LCP about loading; CLS about visual stability.",
      hints: ["Interaction…", "…to next paint."],
    },
    {
      kind: "choice",
      prompt: "A page title depends on the tutor in the URL. What do you export?",
      options: ["An async generateMetadata function", "A metadata object with a template", "A <title> tag inside the page component", "A route handler"],
      answer: 0,
      explanation: "generateMetadata receives params like the page and can load data.",
      hints: ["The title needs data.", "A static object can't load data."],
    },
    {
      kind: "choice",
      prompt: "What does a Vercel preview deployment give you?",
      options: [
        "Its own URL for a branch or pull request, so a change can be checked before it goes to production",
        "A faster production site",
        "A local copy of the site",
        "A backup of the database",
      ],
      answer: 0,
      explanation: "Every push to a non-production branch is built and deployed separately.",
      hints: ["It's per branch.", "Before merging…"],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
function rate(metric, value) {
  const limits = { LCP: [2500, 4000], INP: [200, 500], CLS: [0.1, 0.25] };
  const [good, poor] = limits[metric];
  return value <= good ? "good" : value > poor ? "poor" : "needs improvement";
}
console.log(rate("LCP", 3100), rate("INP", 120), rate("CLS", 0.3));
`),
      options: ["needs improvement good poor", "poor good poor", "needs improvement good needs improvement", "good good poor"],
      explanation: "3.1 s LCP is between 2.5 and 4 s; 120 ms INP is good; 0.3 CLS is over 0.25.",
    },
    {
      kind: "output",
      code: js(`
// Metadata merges from the root layout down to the page, key by key.
const layout = { title: "TutorBook", description: "Book a tutor", robots: "index" };
const tutorsLayout = { description: "All our tutors" };
const page = { title: "Rina" };
const merged = { ...layout, ...tutorsLayout, ...page };
console.log(merged.title + " / " + merged.description + " / " + merged.robots);
`),
      options: ["Rina / All our tutors / index", "TutorBook / Book a tutor / index", "Rina / Book a tutor / index", "Rina / All our tutors / undefined"],
      explanation: "Deeper segments override the keys they set; others are inherited.",
    },
    {
      kind: "choice",
      prompt: "A page's LCP is poor: the largest element is the hero image, which starts loading late. What helps most?",
      options: ["Add preload to the hero <Image>", "Add preload to every image", "Make the page a client component", "Remove the width and height"],
      answer: 0,
      explanation: "preload (formerly priority) tells the browser to fetch that image first. Preloading everything defeats the point.",
    },
    {
      kind: "multi",
      prompt: "Which reduce layout shift (CLS)?",
      options: [
        "width and height (or fill in a sized box) on images",
        "next/font, which sizes the fallback font to match",
        "Suspense fallbacks shaped like the content (skeletons)",
        "Inserting a banner above the content after it loads",
      ],
      answer: [0, 1, 2],
      explanation: "Content that appears above what the user is reading pushes it down: that's exactly what CLS measures.",
    },
    {
      kind: "choice",
      prompt: "You changed `NEXT_PUBLIC_API_URL` in Vercel's settings, but the live site still uses the old value. Why?",
      options: [
        "NEXT_PUBLIC_ values are put into the JavaScript at build time; redeploy to rebuild with the new value",
        "Vercel caches environment variables for a day",
        "Public variables can't be changed",
        "The browser needs a hard refresh",
      ],
      answer: 0,
      explanation: "Server-only variables are read at runtime; public ones are baked into the bundle.",
    },
    {
      kind: "choice",
      prompt: "`<Image src=\"https://images.example.com/rina.jpg\" … />` fails with an error about the host. What's needed?",
      options: [
        "Add images.example.com to images.remotePatterns in next.config.ts",
        "Use <img> instead, always",
        "Download the image into app/",
        "Add \"use client\"",
      ],
      answer: 0,
      explanation: "Next.js optimizes remote images only from hosts you allow.",
    },
    {
      kind: "mistake",
      prompt: "This should print a page title from a template, but it prints the template itself. Which line is wrong?",
      code: js(`
const metadata = { title: { template: "%s | TutorBook", default: "TutorBook" } };
function titleFor(pageTitle) {
  if (!pageTitle) return metadata.title.default;
  return metadata.title.template.replace("%d", pageTitle);
}
console.log(titleFor("Bookings"));
`),
      wrongLine: 4,
      fixed: '  return metadata.title.template.replace("%s", pageTitle);',
      explanation: "The placeholder in a Next.js title template is %s.",
    },
    {
      kind: "choice",
      prompt: "Which order makes sense for shipping a change to the booking site?",
      options: [
        "Push a branch → check its preview deployment → merge to main → production deploys",
        "Edit the files on the production server",
        "Merge to main, then test on production",
        "Deploy from your laptop with no Git",
      ],
      answer: 0,
      explanation: "Preview deployments let you and others check a change at a real URL before it reaches users.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "choice",
    prompt: "Which config turns on `\"use cache\"`, `cacheLife` and Partial Prerendering in an older Next.js 16 app?",
    options: ["cacheComponents: true (with partialPrefetching) in next.config.ts", "export const dynamic = \"force-static\"", "experimental.ppr: true", "Nothing: it's always on"],
    answer: 0,
    explanation: "New apps have it by default; experimental.ppr was removed in favour of cacheComponents.",
  },
  {
    kind: "choice",
    prompt: "`getTutor(id)` has `\"use cache\"`. Which calls share one cache entry?",
    options: ["getTutor(\"7\") on Monday and getTutor(\"7\") on Tuesday (still fresh)", "getTutor(\"7\") and getTutor(\"8\")", "Every call, whatever the id", "None: each call is new"],
    answer: 0,
    explanation: "The arguments are the key; the entry is shared across requests until it's revalidated.",
  },
  {
    kind: "choice",
    prompt: "With `cacheLife(\"days\")` (stale 5m, revalidate 1d, expire 1w), nobody visits for 2 weeks. What does the next visitor get?",
    options: ["They wait for a fresh result: the entry has expired", "The 2-week-old result, refreshed in the background", "An error", "The result from the build"],
    answer: 0,
    explanation: "Past expire, the entry is gone; between revalidate and expire it would be served stale.",
  },
  {
    kind: "output",
    code: js(`
const store = new Map();
let loads = 0;
const read = (key, tags) => {
  if (!store.has(key)) { loads++; store.set(key, tags); }
};
const expireTag = (tag) => { for (const [k, tags] of store) if (tags.includes(tag)) store.delete(k); };

read("courses", ["courses"]);
read("course-1", ["courses", "course-1"]);
read("course-2", ["courses", "course-2"]);
read("reviews-1", ["reviews", "course-1"]);
expireTag("course-1");
["courses", "course-1", "course-2", "reviews-1"].forEach((k) => read(k, k === "reviews-1" ? ["reviews", "course-1"] : ["courses", k]));
console.log(loads, store.size);
`),
    options: ["6 4", "4 4", "8 4", "6 2"],
    explanation: "4 first loads; expiring course-1 drops two entries (course-1 and reviews-1), which load again: 6 loads, 4 entries.",
  },
  {
    kind: "choice",
    prompt: "Where can `updateTag` be called?",
    options: ["Only in Server Actions", "In route handlers and Server Actions", "Anywhere, including client components", "Only inside \"use cache\""],
    answer: 0,
    explanation: "It's for read-your-own-writes after a user's action. Use revalidateTag in route handlers.",
  },
  {
    kind: "choice",
    prompt: withFile("What's wrong with this cached function?", "lib/feed.ts", `
export async function getFeed() {
  "use cache";
  cacheLife("hours");
  const userId = (await headers()).get("x-user-id");
  return db.post.findMany({ where: { authorId: userId } });
}`),
    options: [
      "It reads headers() inside \"use cache\"; read it outside and pass userId in (or use \"use cache: private\")",
      "cacheLife(\"hours\") is too long",
      "findMany can't be cached",
      "Nothing",
    ],
    answer: 0,
    explanation: "A shared cache can't depend on the request unless the value is part of the key.",
  },
  {
    kind: "multi",
    prompt: "Which are true about Server Actions?",
    options: [
      "They're marked with \"use server\"",
      "A form can call one with action={myAction}, and its fields arrive as FormData",
      "Anyone can call their endpoint directly, so they must check the session",
      "They run in the browser",
    ],
    answer: [0, 1, 2],
    explanation: "Server Actions run on the server; the browser only sends the request.",
  },
  {
    kind: "output",
    code: js(`
async function enroll(prev, formData) {
  const code = String(formData.get("code") ?? "");
  if (!/^[A-Z]{3}-\\d{2}$/.test(code)) return { ...prev, error: "Codes look like ABC-12" };
  return { enrolled: [...prev.enrolled, code], error: null };
}
const f = (code) => { const d = new FormData(); d.append("code", code); return d; };
(async () => {
  let s = { enrolled: [], error: null };
  for (const c of ["MTH-01", "py-02", "PYT-02"]) s = await enroll(s, f(c));
  console.log(s.enrolled.join(","), "|", s.error);
})();
`),
    options: ["MTH-01,PYT-02 | null", "MTH-01 | Codes look like ABC-12", "MTH-01,py-02,PYT-02 | null", "PYT-02 | null"],
    explanation: "The invalid code returns an error but keeps the enrolled list; the next valid one adds to it and clears the error.",
  },
  {
    kind: "choice",
    prompt: "Which hook gives you `[state, formAction, pending]` for a form that calls a Server Action?",
    options: ["useActionState", "useFormStatus", "useOptimistic", "useReducer"],
    answer: 0,
    explanation: "useFormStatus gives the pending state to a component inside the form.",
  },
  {
    kind: "mistake",
    prompt: "The action should only let a student cancel their own booking, but anyone can cancel any booking. Which line is wrong?",
    code: js(`
const bookings = { b1: { studentId: "ana" }, b2: { studentId: "budi" } };
async function cancel(session, formData) {
  const id = formData.get("id");
  if (!session) return { error: "Sign in first" };
  delete bookings[id];
  return { ok: true };
}
const f = new FormData(); f.append("id", "b2");
cancel({ userId: "ana" }, f).then((r) => console.log(JSON.stringify(r), Object.keys(bookings).join(",")));
`),
    wrongLine: 4,
    fixed: '  if (!session || bookings[id]?.studentId !== session.userId) return { error: "Not your booking" };',
    explanation: "Being signed in isn't enough: check the booking belongs to the caller.",
  },
  {
    kind: "choice",
    prompt: "After a successful booking, the action should take the user to their bookings page. What's correct?",
    options: [
      "Call redirect(\"/bookings\") after the try/catch, as the last step",
      "Call redirect inside the try block",
      "Return { redirect: \"/bookings\" }",
      "Set window.location in the action",
    ],
    answer: 0,
    explanation: "redirect throws to work, so keep it out of your own try/catch.",
  },
  {
    kind: "choice",
    prompt: "Which route is a good fit for Partial Prerendering?",
    options: [
      "A course page that's the same for everyone except a \"continue where you left off\" box from a cookie",
      "A fully static terms page",
      "An API route",
      "A page that's different for every user from top to bottom",
    ],
    answer: 0,
    explanation: "Most of it goes in the static shell; the personal box streams in.",
  },
  {
    kind: "choice",
    prompt: "What does `await connection()` before `Math.random()` in a component do?",
    options: [
      "Makes that part render per request instead of being frozen into the build (it must be inside Suspense)",
      "Opens a database connection",
      "Caches the random number",
      "Makes the whole site dynamic",
    ],
    answer: 0,
    explanation: "It marks the component as needing a real request.",
  },
  {
    kind: "output",
    code: js(`
function proxy(request) {
  const { pathname } = new URL(request.url);
  const signedIn = (request.headers.get("cookie") ?? "").includes("session=");
  if (pathname.startsWith("/admin") && !signedIn) return Response.redirect(new URL("/login", request.url), 307);
  if (pathname === "/login" && signedIn) return Response.redirect(new URL("/admin", request.url), 307);
  return null;
}
const go = (p, c) => { const r = proxy(new Request("http://x" + p, { headers: c ? { cookie: c } : {} })); return r ? new URL(r.headers.get("location")).pathname : "page"; };
console.log(go("/admin", ""), go("/login", "session=1"), go("/login", ""), go("/admin/users", "session=1"));
`),
    options: ["/login /admin page page", "/login /admin /login page", "page /admin page page", "/login page page page"],
    explanation: "Signed-out visitors to /admin go to /login; signed-in visitors to /login go to /admin; the rest carry on.",
  },
  {
    kind: "choice",
    prompt: "Why give proxy a `matcher`?",
    options: [
      "Without one it runs on every request, including images, CSS and JavaScript files",
      "Proxy doesn't run at all without one",
      "To make it run at build time",
      "To cache its responses",
    ],
    answer: 0,
    explanation: "Limit it to the paths that need it.",
  },
  {
    kind: "choice",
    prompt: "Where should the real check that a user may see `/admin` live?",
    options: [
      "In the admin pages and Server Actions themselves (proxy can do a quick optimistic redirect too)",
      "Only in proxy.ts",
      "In a client component that hides the link",
      "In next.config.ts",
    ],
    answer: 0,
    explanation: "Proxy is a fast first filter, not the security boundary.",
  },
  {
    kind: "choice",
    prompt: "A page sets `title: \"Bookings\"` and the root layout has `title: { template: \"%s | TutorBook\", default: \"TutorBook\" }`. What's the tab title?",
    options: ["Bookings | TutorBook", "TutorBook", "Bookings", "%s | TutorBook"],
    answer: 0,
    explanation: "The template wraps titles from pages below it.",
  },
  {
    kind: "choice",
    prompt: "Which `next/image` prop should the main hero image get in Next.js 16?",
    options: ["preload", "priority", "eager", "lazy={false}"],
    answer: 0,
    explanation: "priority was deprecated in favour of preload.",
  },
  {
    kind: "output",
    code: js(`
const limits = { LCP: [2500, 4000], INP: [200, 500], CLS: [0.1, 0.25] };
const rate = (m, v) => (v <= limits[m][0] ? "good" : v > limits[m][1] ? "poor" : "needs improvement");
const report = { LCP: 2400, INP: 650, CLS: 0.12 };
console.log(Object.entries(report).map(([m, v]) => m + ": " + rate(m, v)).join(", "));
`),
    options: [
      "LCP: good, INP: poor, CLS: needs improvement",
      "LCP: needs improvement, INP: poor, CLS: poor",
      "LCP: good, INP: needs improvement, CLS: needs improvement",
      "LCP: good, INP: poor, CLS: good",
    ],
    explanation: "2.4 s LCP is good; 650 ms INP is over 500; 0.12 CLS is between 0.1 and 0.25.",
  },
  {
    kind: "choice",
    prompt: "What happens when you push a new branch to a GitHub repository connected to Vercel?",
    options: ["Vercel builds it as a preview deployment with its own URL", "Production is updated", "Nothing until you merge", "The branch is deleted"],
    answer: 0,
    explanation: "Only the production branch (usually main) deploys to production.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps in this model of a cached function: the arguments make the key, and a miss stores the result.",
    code: js(`
const store = new Map();
function getLesson(id) {
  const key = "getLesson" + JSON.[___]([id]);
  if (!store.[___](key)) store.set(key, { id, title: "Lesson " + id });
  return store.get(key);
}
console.log(getLesson(1) === getLesson(1), getLesson(1) === getLesson(2));
`),
    answers: [["stringify"], ["has"]],
    explanation: "Same arguments, same entry (the same object); different arguments, a new one.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps so the action reads the bio field and returns an error state when it's empty.",
    code: js(`
async function saveBio(prev, formData) {
  const bio = String(formData.[___]("bio") ?? "").trim();
  if (!bio) return { ...prev, [___]: "Bio can't be empty" };
  return { bio, error: null };
}
const f = new FormData(); f.append("bio", "   ");
saveBio({ bio: "Old" }, f).then((s) => console.log(s.bio, "|", s.error));
`),
    answers: [["get"], ["error"]],
    explanation: "Returning the previous state plus an error keeps what was there and shows the message.",
  },
  {
    kind: "mistake",
    prompt: "The proxy should only run for `/dashboard` and pages under it, but it also catches `/dashboards-info`. Which line is wrong?",
    code: js(`
function matches(path) {
  return path.startsWith("/dashboard");
}
console.log(["/dashboard", "/dashboard/stats", "/dashboards-info"].map(matches).join(" "));
`),
    wrongLine: 2,
    fixed: '  return path === "/dashboard" || path.startsWith("/dashboard/");',
    explanation: "Match the segment, not the text: /dashboard itself or anything below /dashboard/.",
  },
  {
    kind: "write",
    prompt: "Write a Server Action model `addReview(prev, formData)`. Read `rating` and `text`. Return `{ ...prev, error: \"Rating must be 1 to 5\" }` unless `rating` is a whole number from 1 to 5; return `{ ...prev, error: \"Write at least 20 characters\" }` if the trimmed text is shorter than 20. Otherwise return `{ reviews: [...prev.reviews, { rating, text }], error: null }` with `rating` as a number and `text` trimmed.",
    starter: "async function addReview(prev, formData) {\n  \n}\n",
    solution: js(`
async function addReview(prev, formData) {
  const rating = Number(formData.get("rating"));
  const text = String(formData.get("text") ?? "").trim();
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return { ...prev, error: "Rating must be 1 to 5" };
  if (text.length < 20) return { ...prev, error: "Write at least 20 characters" };
  return { reviews: [...prev.reviews, { rating, text }], error: null };
}
`),
    tests: [
      { call: 'const f = new FormData(); f.append("rating", "5"); f.append("text", "  Very patient and clear tutor  "); addReview({ reviews: [], error: null }, f).then((s) => console.log(JSON.stringify(s)));' },
      { call: 'const f = new FormData(); f.append("rating", "6"); f.append("text", "Very patient and clear tutor"); addReview({ reviews: [], error: null }, f).then((s) => console.log(s.error, s.reviews.length));' },
      { call: 'const f = new FormData(); f.append("rating", "4"); f.append("text", "Good"); addReview({ reviews: [{ rating: 3, text: "x" }], error: null }, f).then((s) => console.log(s.error, s.reviews.length));' },
      { call: 'const f = new FormData(); f.append("text", "Long enough text for the check"); addReview({ reviews: [], error: null }, f).then((s) => console.log(s.error));', hidden: true },
      { call: 'const f = new FormData(); f.append("rating", "2.5"); f.append("text", "Long enough text for the check"); addReview({ reviews: [], error: null }, f).then((s) => console.log(s.error));', hidden: true },
    ],
    explanation: "Form values are strings (or null); convert and validate before trusting them, and return expected errors as state.",
  },
  {
    kind: "write",
    prompt: "Write `rate(metric, value)` for Core Web Vitals. Limits: LCP good ≤ 2500 ms, poor > 4000; INP good ≤ 200 ms, poor > 500; CLS good ≤ 0.1, poor > 0.25. Return `\"good\"`, `\"needs improvement\"` or `\"poor\"`. For an unknown metric, return `\"unknown\"`.",
    starter: "function rate(metric, value) {\n  \n}\n",
    solution: js(`
function rate(metric, value) {
  const limits = { LCP: [2500, 4000], INP: [200, 500], CLS: [0.1, 0.25] };
  if (!(metric in limits)) return "unknown";
  const [good, poor] = limits[metric];
  if (value <= good) return "good";
  if (value > poor) return "poor";
  return "needs improvement";
}
`),
    tests: [
      { call: 'console.log(rate("LCP", 2500), rate("LCP", 2501), rate("LCP", 4001));' },
      { call: 'console.log(rate("INP", 150), rate("INP", 500), rate("CLS", 0.3));' },
      { call: 'console.log(rate("FID", 10), rate("CLS", 0.1));', hidden: true },
    ],
    explanation: "\"Good\" includes its limit; \"poor\" starts above its limit.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "choice",
    prompt: withFile("A student edits their display name. They save, the page reloads, and still shows the old name once. Why?", "app/actions.ts", `
"use server";

export async function rename(formData: FormData) {
  await db.user.update({ where: { id: me() }, data: { name: String(formData.get("name")) } });
  revalidateTag("profile", "max");
}`),
    options: [
      "revalidateTag is stale-while-revalidate: the next read still gets the old value; use updateTag for read-your-own-writes",
      "The database update failed",
      "revalidateTag needs await",
      "FormData lost the name",
    ],
    answer: 0,
    explanation: "updateTag expires the entry at once, so the user sees their change.",
  },
  {
    kind: "output",
    code: js(`
const entry = { value: "v1", stale: false };
let version = 1;
const load = () => "v" + ++version;
const revalidateTag = () => { entry.stale = true; };
const updateTag = () => { entry.value = load(); entry.stale = false; };
const read = () => { const v = entry.value; if (entry.stale) { entry.value = load(); entry.stale = false; } return v; };

const seen = [read()];
revalidateTag(); seen.push(read(), read());
updateTag(); seen.push(read());
console.log(seen.join(" "));
`),
    options: ["v1 v1 v2 v3", "v1 v2 v2 v3", "v1 v1 v2 v2", "v1 v2 v3 v4"],
    explanation: "After revalidateTag, one more read gets v1 while v2 is made; updateTag makes v3 before the next read.",
  },
  {
    kind: "choice",
    prompt: withFile("Two students open this page. What goes wrong?", "app/me/page.tsx", `
async function MyBookings({ userId }: { userId: string }) {
  "use cache";
  cacheLife("hours");
  return <BookingList items={await db.booking.findMany({ where: { userId } })} />;
}

export default async function Page() {
  const userId = (await cookies()).get("uid")!.value;
  return <Suspense fallback={<p>Loading…</p>}><MyBookings userId={userId} /></Suspense>;
}`),
    options: [
      "Nothing leaks: userId is an argument, so each student has their own entry; but a new booking won't show for up to an hour without a tag and updateTag",
      "Both students see the first student's bookings",
      "cookies() can't be called in a page",
      "\"use cache\" can't be used in a component",
    ],
    answer: 0,
    explanation: "Arguments are part of the key, so entries are per user. Freshness after a change needs a tag.",
  },
  {
    kind: "multi",
    prompt: "Which are true in Next.js 16 with Cache Components?",
    options: [
      "fetch results aren't cached unless you use \"use cache\"",
      "Reading cookies() inside a Suspense boundary doesn't make the whole route dynamic",
      "revalidateTag should be given a second argument such as \"max\"",
      "Proxy can cache its responses with \"use cache\"",
    ],
    answer: [0, 1, 2],
    explanation: "Directives like \"use cache\" have no effect in proxy.",
  },
  {
    kind: "choice",
    prompt: "A Server Action that saves a bio calls `refresh()` instead of `updateTag`. When is that enough?",
    options: [
      "When the bio isn't read from a \"use cache\" function: refresh re-renders the page with fresh uncached data",
      "Always: refresh clears every cache",
      "Never: refresh only works in route handlers",
      "Only in development",
    ],
    answer: 0,
    explanation: "refresh doesn't expire cached entries; cached data needs updateTag (or revalidateTag).",
  },
  {
    kind: "mistake",
    prompt: "This action should save and then redirect, but it always reports \"Couldn't save\" even when the save worked. Which line is wrong?",
    code: js(`
const REDIRECT = Symbol("redirect");
const redirect = (url) => { throw { [REDIRECT]: url }; };
async function save() {
  try { redirect("/notes"); } catch (e) { return { error: "Couldn't save" }; }
}
save().then((r) => console.log(JSON.stringify(r)), (e) => console.log("redirect to", e[REDIRECT]));
`),
    wrongLine: 4,
    fixed: '  redirect("/notes");',
    explanation: "This model throws like the real redirect: a catch around it swallows the redirect. Save inside try/catch, redirect after it.",
  },
  {
    kind: "output",
    code: js(`
const calls = [];
async function action(prev, formData) {
  calls.push(formData.get("slot"));
  await new Promise((r) => setTimeout(r, 10));
  return { last: formData.get("slot"), count: prev.count + 1 };
}
const f = (s) => { const d = new FormData(); d.append("slot", s); return d; };
(async () => {
  let state = { count: 0 };
  state = await action(state, f("A"));
  state = await action(state, f("B"));
  console.log(calls.join(""), state.last, state.count);
})();
`),
    options: ["AB B 2", "AB A 2", "BA B 2", "AB B 1"],
    explanation: "Each submission gets the state the previous one returned.",
  },
  {
    kind: "choice",
    prompt: "Why is `useFormStatus` used in a separate `SubmitButton` component rather than in the component that renders the `<form>`?",
    options: [
      "It reads the status of the form it's inside; the component that renders the form isn't inside it",
      "Hooks can't be used next to forms",
      "It only works in server components",
      "It's faster",
    ],
    answer: 0,
    explanation: "Render <SubmitButton /> inside the <form>, and it sees that form's pending state.",
  },
  {
    kind: "mistake",
    prompt: "Visitors without a session should go to /login, but they get stuck in a redirect loop. Which line is wrong?",
    code: js(`
let hops = 0;
function proxy(path, signedIn) {
  if (!signedIn) return "/login";
  return null;
}
let path = "/dashboard";
while (path && hops < 5) { path = proxy(path, false); hops++; }
console.log(hops < 5 ? "landed after " + hops : "redirect loop");
`),
    wrongLine: 3,
    fixed: '  if (!signedIn && path !== "/login") return "/login";',
    explanation: "Never redirect the login page to itself; a matcher that excludes /login does the same job.",
  },
  {
    kind: "choice",
    prompt: "A tutor directory has 50 tutors, each with a page at `/tutors/[id]`. New tutors join every week. Best setup?",
    options: [
      "generateStaticParams for today's tutors, cached and tagged data, and updateTag when a tutor is added or edited; new ids render on first visit",
      "Make every tutor page dynamic",
      "Rebuild the site every time a tutor joins",
      "Fetch tutors in the browser",
    ],
    answer: 0,
    explanation: "Prerender what you know, render the rest on demand, and invalidate precisely on change.",
  },
  {
    kind: "choice",
    prompt: withFile("What does a signed-out visitor to `/dashboard` see, and is the dashboard safe?", "proxy.ts", `
export function proxy(request: NextRequest) {
  if (!request.cookies.has("session")) return NextResponse.redirect(new URL("/login", request.url));
}
export const config = { matcher: ["/dashboard/:path*"] };`),
    options: [
      "They're sent to /login; but anyone can set a fake session cookie, so the dashboard page must still verify the session",
      "The login page; the dashboard is fully safe",
      "An error: proxy must always return a response",
      "The dashboard",
    ],
    answer: 0,
    explanation: "Proxy only checks that a cookie exists. Verification belongs where the data is read.",
  },
  {
    kind: "output",
    code: js(`
function proxy(request) {
  const url = new URL(request.url);
  if (url.pathname.startsWith("/_next") || url.pathname.includes(".")) return null;
  if (!url.pathname.startsWith("/en") && !url.pathname.startsWith("/id")) {
    return Response.redirect(new URL("/en" + url.pathname, url), 307);
  }
  return null;
}
const where = (p) => { const r = proxy(new Request("http://x" + p)); return r ? new URL(r.headers.get("location")).pathname : "-"; };
console.log(["/tutors", "/id/tutors", "/logo.png", "/_next/static/a.js"].map(where).join(" "));
`),
    options: ["/en/tutors - - -", "/en/tutors /en/id/tutors - -", "/en/tutors - /en/logo.png /en/_next/static/a.js", "- - - -"],
    explanation: "Files and Next.js assets are skipped; paths already in a language are left alone.",
  },
  {
    kind: "choice",
    prompt: "A page's LCP is 4.6 s. Its hero image is preloaded and small. The HTML itself arrives after 4 s because the page awaits a slow, personalised query at the top. What fixes LCP?",
    options: [
      "Move the personalised part into a component inside <Suspense> so the static shell (with the hero) is sent at once",
      "Make the image smaller still",
      "Add more preload props",
      "Use a client component for the whole page",
    ],
    answer: 0,
    explanation: "Nothing can paint until HTML arrives; streaming the slow part unblocks the rest.",
  },
  {
    kind: "multi",
    prompt: "Which improve INP (responsiveness to clicks and typing)?",
    options: [
      "Keeping \"use client\" low so less JavaScript has to load and hydrate",
      "Wrapping a slow state update in startTransition",
      "Memoizing an expensive list that re-renders on every keystroke",
      "Adding width and height to images",
    ],
    answer: [0, 1, 2],
    explanation: "Image dimensions help CLS, not INP.",
  },
  {
    kind: "output",
    code: js(`
const root = { title: { template: "%s | TutorBook", default: "TutorBook" }, description: "Book a tutor" };
const pages = [{ title: "Tutors" }, {}, { title: "Rina", description: "Maths tutor" }];
function resolve(layout, page) {
  const title = page.title ? layout.title.template.replace("%s", page.title) : layout.title.default;
  return title + " — " + (page.description ?? layout.description);
}
console.log(pages.map((p) => resolve(root, p)).join("\\n"));
`),
    options: [
      "Tutors | TutorBook — Book a tutor\nTutorBook — Book a tutor\nRina | TutorBook — Maths tutor",
      "Tutors — Book a tutor\nTutorBook — Book a tutor\nRina — Maths tutor",
      "Tutors | TutorBook — Book a tutor\n%s | TutorBook — Book a tutor\nRina | TutorBook — Maths tutor",
      "Tutors | TutorBook — Book a tutor\nTutorBook — undefined\nRina | TutorBook — Maths tutor",
    ],
    explanation: "Pages without a title get the default; descriptions fall back to the layout's.",
  },
  {
    kind: "choice",
    prompt: "A `generateMetadata` and the page both call `getTutor(id)`, which uses `fetch`. How many requests per page view?",
    options: ["One: identical fetches are memoized across generateMetadata and the page", "Two", "Zero", "One per layout"],
    answer: 0,
    explanation: "Request memoization covers metadata too; for a database call, wrap it in React's cache.",
  },
  {
    kind: "choice",
    prompt: "Your Vercel production build fails, but `npm run dev` works locally. What do you run first?",
    options: [
      "npm run build locally, to see the same type and build errors Vercel sees",
      "Push again and hope",
      "Delete node_modules on Vercel",
      "Switch to another host",
    ],
    answer: 0,
    explanation: "The dev server doesn't type-check or prerender everything; the build does.",
  },
  {
    kind: "choice",
    prompt: "Which keeps a secret Stripe key safe on Vercel?",
    options: [
      "STRIPE_SECRET_KEY set in Vercel's environment settings, read only in server code",
      "NEXT_PUBLIC_STRIPE_SECRET_KEY",
      "Commit it in .env to the repository",
      "Put it in next.config.ts",
    ],
    answer: 0,
    explanation: "Never prefix secrets with NEXT_PUBLIC_, and never commit them.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps in this model of `revalidateTag` and `updateTag`: one marks the entry stale, the other expires it now.",
    code: js(`
const cache = new Map([["bio", { value: "old", stale: false }]]);
function revalidateTag(key) { cache.get(key).stale = [___]; }
function updateTag(key) { cache.[___](key); }
revalidateTag("bio");
console.log(cache.get("bio").value, cache.get("bio").stale);
updateTag("bio");
console.log(cache.has("bio"));
`),
    answers: [["true"], ["delete"]],
    explanation: "A stale entry is still served once; an expired one is gone and must be loaded again.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps so the proxy model redirects with the right status and reads the cookie header.",
    code: js(`
function proxy(request) {
  const cookie = request.headers.[___]("cookie") ?? "";
  if (!cookie.includes("session=")) return Response.redirect(new URL("/login", request.url), [___]);
  return null;
}
console.log(proxy(new Request("http://x/dashboard")).status);
`),
    answers: [["get"], ["307"]],
    explanation: "307 Temporary Redirect keeps the request method; it's what NextResponse.redirect uses by default.",
  },
  {
    kind: "choice",
    prompt: "A student's \"recommended for you\" list depends on their cookies, is slow to compute, and may be a few minutes old. What fits?",
    options: [
      "\"use cache: private\" with a short cacheLife, inside <Suspense>",
      "\"use cache\" with cookies() read inside it",
      "Compute it in proxy.ts on every request",
      "Put it in the static shell at build time",
    ],
    answer: 0,
    explanation: "\"use cache: private\" gives per-user, request-dependent data a lifetime without sharing it between users.",
  },
  {
    kind: "choice",
    prompt: "Which `next/font` benefit matters for CLS?",
    options: [
      "It adjusts the fallback font's size to match, so text doesn't jump when the real font loads",
      "It makes fonts load from Google at runtime",
      "It removes all fonts",
      "It turns fonts into images",
    ],
    answer: 0,
    explanation: "It also self-hosts the font, so there's no extra request to another site.",
  },
  {
    kind: "write",
    prompt: "Write `tagCache()` returning `{ get(key, tags, load), updateTag(tag), revalidateTag(tag) }`. `get` returns a stored value, or calls `load()`, stores the value with its tags and returns it. `updateTag` deletes every entry with that tag. `revalidateTag` marks every entry with that tag stale: the next `get` of a stale entry returns the old value and then stores a fresh `load()` result for the get after it.",
    starter: "function tagCache() {\n  \n}\n",
    solution: js(`
function tagCache() {
  const entries = new Map();
  return {
    get(key, tags, load) {
      const e = entries.get(key);
      if (!e) {
        const value = load();
        entries.set(key, { value, tags, stale: false });
        return value;
      }
      if (e.stale) {
        const old = e.value;
        entries.set(key, { value: load(), tags, stale: false });
        return old;
      }
      return e.value;
    },
    updateTag(tag) {
      for (const [k, e] of entries) if (e.tags.includes(tag)) entries.delete(k);
    },
    revalidateTag(tag) {
      for (const e of entries.values()) if (e.tags.includes(tag)) e.stale = true;
    },
  };
}
`),
    tests: [
      { call: 'const c = tagCache(); let n = 0; const load = () => "v" + ++n; console.log(c.get("a", ["t"], load), c.get("a", ["t"], load), n);' },
      { call: 'const c = tagCache(); let n = 0; const load = () => "v" + ++n; c.get("a", ["t"], load); c.updateTag("t"); console.log(c.get("a", ["t"], load));' },
      { call: 'const c = tagCache(); let n = 0; const load = () => "v" + ++n; c.get("a", ["t"], load); c.revalidateTag("t"); console.log(c.get("a", ["t"], load), c.get("a", ["t"], load));' },
      { call: 'const c = tagCache(); let n = 0; const load = () => "v" + ++n; c.get("a", ["x"], load); c.get("b", ["y"], load); c.updateTag("x"); console.log(c.get("a", ["x"], load), c.get("b", ["y"], load));', hidden: true },
    ],
    explanation: "updateTag: the next read waits for fresh data. revalidateTag: the next read is instant but old, and refreshes the entry.",
  },
  {
    kind: "write",
    prompt: "Write `matches(matcher, path)` for proxy matchers. A matcher is a path like `\"/about\"` (matches exactly) or ends in `/:path*` like `\"/dashboard/:path*\"` (matches `/dashboard` and anything under `/dashboard/`). `matcher` may also be an array of these: then match if any matches.",
    starter: "function matches(matcher, path) {\n  \n}\n",
    solution: js(`
function matches(matcher, path) {
  if (Array.isArray(matcher)) return matcher.some((m) => matches(m, path));
  if (matcher.endsWith("/:path*")) {
    const base = matcher.slice(0, -"/:path*".length);
    return path === base || path.startsWith(base + "/");
  }
  return path === matcher;
}
`),
    tests: [
      { call: 'console.log(matches("/dashboard/:path*", "/dashboard"), matches("/dashboard/:path*", "/dashboard/a/b"), matches("/dashboard/:path*", "/dashboards"));' },
      { call: 'console.log(matches("/about", "/about"), matches("/about", "/about/team"));' },
      { call: 'console.log(matches(["/about", "/admin/:path*"], "/admin/users"), matches(["/about", "/admin/:path*"], "/tutors"));' },
      { call: 'console.log(matches([], "/x"), matches(["/a/:path*"], "/a"));', hidden: true },
    ],
    explanation: ":path* means zero or more segments after the base, never a longer word.",
  },
  {
    kind: "write",
    prompt: "Write `resolveMetadata(chain)`: `chain` is an array of metadata objects from the root layout down to the page. Merge them key by key (later wins). The `title` is special: a layout may set `title: { template, default }`. The final title is the page's (last) string title placed into the nearest template above it (replace `%s`), or that template's `default` if no string title comes after it. A string title with no template above it is used as is. Return `{ ...merged, title }` with `title` as a string.",
    starter: "function resolveMetadata(chain) {\n  \n}\n",
    solution: js(`
function resolveMetadata(chain) {
  let template = null;
  let title;
  const merged = {};
  for (const meta of chain) {
    Object.assign(merged, meta);
    if (meta.title && typeof meta.title === "object") {
      template = meta.title.template;
      title = meta.title.default;
    } else if (typeof meta.title === "string") {
      title = template ? template.replace("%s", meta.title) : meta.title;
    }
  }
  return { ...merged, title };
}
`),
    tests: [
      { call: 'console.log(JSON.stringify(resolveMetadata([{ title: { template: "%s | TutorBook", default: "TutorBook" }, description: "Book" }, { title: "Rina" }])));' },
      { call: 'console.log(resolveMetadata([{ title: { template: "%s | TB", default: "TB" } }, { description: "x" }]).title, resolveMetadata([{ title: "Plain" }]).title);' },
      { call: 'console.log(resolveMetadata([{ title: { template: "%s | TB", default: "TB" } }, { title: { template: "%s · Tutors | TB", default: "Tutors | TB" } }, { title: "Rina" }]).title);' },
      { call: 'console.log(JSON.stringify(resolveMetadata([{ robots: "index", description: "a" }, { description: "b" }])));', hidden: true },
    ],
    explanation: "Each layout can set a template for the pages below it; the nearest one wins.",
  },
];

export const FULLSTACK_CH12: JsChapter = {
  chapterTitle: "Chapter 12: Advanced Next.js",
  lessons: [P1, P2, P3, P4],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
