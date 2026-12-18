/**
 * Front End Development with React and Next.js — Chapter 13: Project:
 * TutorBook (Dec 2026). The course project: a tutor-booking site's front end,
 * built in Next.js and deployed. Built by scripts/setup-fullstack-chapter.ts 13.
 *
 * A project chapter: five lessons with no Warm-up or Check, then one hand-in
 * quiz of WORKED submission questions that Targhib marks against a rubric.
 * Lessons 2 and 3 build the front end in the browser first, as step-checked
 * practice (React, TanStack Query, React Hook Form + Zod, against a pretend
 * server); lessons 4 and 5 are milestones on the student's laptop: move it to
 * Next.js, polish, test, and deploy to Vercel. The marking scheme in lesson 1
 * is the hand-in's rubric, word for word.
 */
import { md, js, type ProjectChapter, type LessonSource } from "./fullstack-quiz";

const jsx = js;
const css = js;
const WEB_TAIL =
  "Do one step, then press **✓ Check step**: your component is rendered, the checker clicks and types the way a user would, and looks at the page and the console. Once it passes, the next step opens and you keep building on the same files. Your work is saved as you go.";

/** The Chapter 8–10 check helpers, plus pick(select, value) for a <select>'s onChange. */
const SETTLE =
  "const tick = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); }); " +
  "const settle = async () => { for (let i = 0; i < 5; i++) await tick(); }; " +
  "const click = async (el) => { el.click(); await settle(); }; " +
  'const type = async (el, v) => { Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value").set.call(el, v); el.dispatchEvent(new Event("input", { bubbles: true })); await settle(); }; ' +
  'const pick = async (el, v) => { el.value = v; el.dispatchEvent(new Event("change", { bubbles: true })); await settle(); }; ' +
  "const btn = (t) => [...document.querySelectorAll(\"button\")].find((b) => b.textContent.trim() === t); " +
  "const lines = () => logs.map((l) => l.text); " +
  "const until = async (f, ms = 3500) => { const end = Date.now() + ms; while (Date.now() < end) { if (f()) return true; await wait(50); } return f(); };";
const chk = (body: string) => SETTLE + " " + body;
const names = 'const names = () => [...document.querySelectorAll(".card h3")].map((e) => e.textContent).join(", ");';

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. The Brief",
  blocks: [
    md(
      "## Why this project",
      "",
      "Twelve chapters gave you the pieces: HTML and CSS, JavaScript and TypeScript, React from the lifecycle to its advanced patterns, the libraries real teams use, and Next.js. A project is where they meet. You'll build **TutorBook**, a site where students find a tutor and book a session, and put it on a real address you can show people.",
      "",
      "It's the front end of the app you'll keep building through the Full Stack path: Course B gives it a real API and database, Course C designs that database properly, and the capstone joins them up. Here the data lives in memory on the server, which is enough to build every page and action properly.",
      "",
      "## How it runs",
      "",
      "1. **The brief** (this lesson): what to build, and how it's marked.",
      "2. **In the browser, part 1:** the tutor list with search and filters, step by step, checked as you go.",
      "3. **In the browser, part 2:** booking a session: free slots, a validated form, and your bookings.",
      "4. **On your laptop:** move it to Next.js, milestone by milestone.",
      "5. **Polish and ship:** metadata, images, accessibility, tests, performance, and Vercel.",
      "",
      "Then you hand it in: links, a short write-up per part, and your reflection. Your tutor marks it against the scheme below and replies with feedback. You have two attempts: hand in, read the feedback, improve, and hand in again if you want to.",
      "",
      "The browser exercises are practice: they're checked but not graded, and you can copy your finished code from them into the Next.js project. The grade is the hand-in.",
      "",
      "## What to build",
      "",
      "| Page | URL | What it does |",
      "| --- | --- | --- |",
      "| Home | `/` | What TutorBook is, and a link to the tutors |",
      "| Tutors | `/tutors?q=python&level=2` | All tutors as cards; search by name or subject and filter by level, kept in the URL |",
      "| Tutor | `/tutors/[id]` | One tutor: bio, subjects, rate, photo, and their free slots; book a slot with your name and email |",
      "| Sign in | `/login` | Enter your email to see your bookings (a simple cookie, no password: real sign-in comes in Course B) |",
      "| My bookings | `/bookings` | Your bookings; only for signed-in visitors |",
      "",
      "Plus: a 404 page for an unknown tutor, a loading state while a tutor page loads, and an error page with Try again.",
      "",
      "## The data",
      "",
      "Use these shapes (in TypeScript) and make up at least six tutors:",
      "",
      "```ts",
      "type Tutor = {",
      "  id: string;            // \"rina\", used in the URL",
      "  name: string;",
      "  subjects: string[];    // [\"Maths\", \"Python\"]",
      "  level: 1 | 2 | 3;      // 1 beginner … 3 advanced",
      "  rate: number;          // per hour",
      "  bio: string;",
      "  photo: string;         // \"/tutors/rina.jpg\" in public/",
      "};",
      "",
      "type Slot = { tutorId: string; time: string };          // \"Mon 10:00\"",
      "type Booking = { tutorId: string; time: string; name: string; email: string };",
      "```",
      "",
      "## The marking scheme",
      "",
      "The hand-in has five questions, 40 marks in all. This is exactly what your tutor marks against:",
      "",
      "| Question | Marks | What earns them |",
      "| --- | --- | --- |",
      "| 1. Links | 6 | The repository is on GitHub and builds with `npm install` and `npm run build` (2) · the Vercel URL works and runs that code (2) · the README says what it is, how to run it, and what's done (2) |",
      "| 2. Features | 12 | Tutor list with search and level filter in the URL (3) · tutor page with free slots and a 404 for an unknown id (3) · booking form with validation and clear errors, including a taken slot (3) · My bookings, behind sign-in, showing a new booking at once (3) |",
      "| 3. Architecture | 10 | Which components are server and which client, and why (3) · cached data with tags, and the tags updated after booking (3) · the Server Action validates its input and returns expected errors instead of throwing (2) · loading, error and not-found pages (2) |",
      "| 4. Quality | 8 | At least three passing tests, and how to run them (3) · a Lighthouse run with the numbers and one thing you improved (3) · accessible: labels on every field, alt text, usable with the keyboard (2) |",
      "| 5. Reflection | 4 | The hardest part and how you solved it (2) · what you'd build or change next (2) |",
      "",
      "## Before you start",
      "",
      "1. Make a GitHub account if you don't have one.",
      "2. Create the app: `npx create-next-app@latest tutorbook` (TypeScript, ESLint, Tailwind, App Router), then `cd tutorbook` and `npm run dev`.",
      "3. Put it on GitHub: create an empty repository there, then `git remote add origin <its URL>` and `git push -u origin main`.",
      "4. Commit after each milestone, with a message that says what you did. Your history is part of what your tutor reads.",
      "",
      "Start with the browser part, in the next lesson."
    ),
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const LIST_CSS = css(`
body { font-family: system-ui, sans-serif; }
.filters { display: flex; gap: 8px; margin-bottom: 8px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 8px; }
.card { border: 1px solid #e2e8f0; border-radius: 8px; padding: 8px 12px; }
.card h3 { margin: 0; }
.card p { margin: 4px 0; font-size: 14px; }
`) + "\n";
const LIST_TOP = jsx(`
import { useState } from "react";

const TUTORS = [
  { id: "rina", name: "Rina", subjects: ["Maths", "Python"], level: 2, rate: 120 },
  { id: "budi", name: "Budi", subjects: ["Physics"], level: 3, rate: 150 },
  { id: "sari", name: "Sari", subjects: ["HTML and CSS", "React"], level: 1, rate: 100 },
  { id: "arif", name: "Arif", subjects: ["Python", "SQL"], level: 3, rate: 140 },
];
`);
const CARD_0 = jsx(`
function TutorCard({ tutor }) {
  // Step 1: the tutor's name, subjects, level and rate
  return null;
}
`);
const CARD_1 = jsx(`
function TutorCard({ tutor }) {
  return (
    <article className="card">
      <h3>{tutor.name}</h3>
      <p className="subjects">{tutor.subjects.join(", ")}</p>
      <p className="meta">Level {tutor.level} · {tutor.rate}k / hour</p>
    </article>
  );
}
`);
const MATCHES = jsx(`
function matches(tutor, query) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return tutor.name.toLowerCase().includes(q) || tutor.subjects.some((s) => s.toLowerCase().includes(q));
}
`);
const LIST_APP_0 = jsx(`
export default function App() {
  return (
    <main>
      <h1>TutorBook</h1>
      <p id="count">0 tutors</p>
      <div className="grid">{/* Step 1: a TutorCard for each tutor */}</div>
    </main>
  );
}
`);
const LIST_APP_1 = jsx(`
export default function App() {
  const shown = TUTORS;
  return (
    <main>
      <h1>TutorBook</h1>
      <p id="count">{shown.length} tutors</p>
      <div className="grid">
        {shown.map((t) => (
          <TutorCard key={t.id} tutor={t} />
        ))}
      </div>
    </main>
  );
}
`);
const LIST_APP_2 = jsx(`
export default function App() {
  const [query, setQuery] = useState("");
  const shown = TUTORS.filter((t) => matches(t, query));
  return (
    <main>
      <h1>TutorBook</h1>
      <div className="filters">
        <input id="search" placeholder="Search by name or subject" value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <p id="count">{shown.length} tutors</p>
      <div className="grid">
        {shown.map((t) => (
          <TutorCard key={t.id} tutor={t} />
        ))}
      </div>
    </main>
  );
}
`);
const LIST_APP_3 = jsx(`
export default function App() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("");
  const shown = TUTORS.filter((t) => matches(t, query) && (level === "" || t.level === Number(level)));
  return (
    <main>
      <h1>TutorBook</h1>
      <div className="filters">
        <input id="search" placeholder="Search by name or subject" value={query} onChange={(e) => setQuery(e.target.value)} />
        <select id="level" value={level} onChange={(e) => setLevel(e.target.value)}>
          <option value="">All levels</option>
          <option value="1">Level 1</option>
          <option value="2">Level 2</option>
          <option value="3">Level 3</option>
        </select>
      </div>
      <p id="count">{shown.length} tutors</p>
      {shown.length === 0 && <p id="empty">No tutors match.</p>}
      <div className="grid">
        {shown.map((t) => (
          <TutorCard key={t.id} tutor={t} />
        ))}
      </div>
    </main>
  );
}
`);
const LIST_0 = [LIST_TOP, CARD_0, LIST_APP_0].join("\n\n") + "\n";
const LIST_1 = [LIST_TOP, CARD_1, LIST_APP_1].join("\n\n") + "\n";
const LIST_2 = [LIST_TOP, CARD_1, MATCHES, LIST_APP_2].join("\n\n") + "\n";
const LIST_3 = [LIST_TOP, CARD_1, MATCHES, LIST_APP_3].join("\n\n") + "\n";

const L2: LessonSource = {
  title: "2. In the Browser: Finding a Tutor",
  blocks: [
    md(
      "## What you'll build",
      "",
      "The tutors page: a card per tutor, a search box that matches names and subjects, and a level filter, with a message when nothing matches. It's plain React with `useState`, so you can focus on the shape of the page; in lesson 4 the same pieces move into Next.js, where the search and filter live in the URL instead.",
      "",
      "Two ideas to keep in mind:",
      "",
      "- **Derive, don't store.** The list you show is computed from the tutors and the filters on every render (`TUTORS.filter(...)`). Don't keep a second `shownTutors` state that you have to keep in step.",
      "- **One small component per idea.** `TutorCard` knows how to show one tutor; `App` decides which tutors to show. In Next.js, `TutorCard` will be a server component and the filters a small client component.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "TutorBook: the tutor list",
      intro: "You'll build the tutors page in three steps: the cards, the search box, then the level filter. " + WEB_TAIL,
      starterFiles: { "App.jsx": LIST_0, "styles.css": LIST_CSS },
      steps: [
        {
          title: "A card per tutor",
          instructions:
            "Make `TutorCard` return an `<article className=\"card\">` with the tutor's name in an `<h3>`, their subjects joined with `, ` in `<p className=\"subjects\">`, and `<p className=\"meta\">` showing `Level 2 · 120k / hour` (with the tutor's level and rate). In `App`, render a `TutorCard` for each tutor (with a `key`), and make `#count` say how many are shown: `4 tutors`.",
          hints: [
            "`<p className=\"subjects\">{tutor.subjects.join(\", \")}</p>`",
            "`<p className=\"meta\">Level {tutor.level} · {tutor.rate}k / hour</p>`",
            "In App: `{TUTORS.map((t) => <TutorCard key={t.id} tutor={t} />)}` and `{TUTORS.length} tutors`",
          ],
          domChecks: [
            { test: chk(names + ' return $$(".card").length === 4 && names() === "Rina, Budi, Sari, Arif";'), message: "There should be four cards, with the names Rina, Budi, Sari, Arif in <h3>s" },
            { test: chk('return $(".card .subjects")?.textContent === "Maths, Python" && $(".card .meta")?.textContent === "Level 2 · 120k / hour";'), message: "Rina's card should show Maths, Python and Level 2 · 120k / hour" },
            { test: chk('return $("#count").textContent === "4 tutors";'), message: "#count should say 4 tutors" },
          ],
          solution: { "App.jsx": LIST_1, "styles.css": LIST_CSS },
        },
        {
          title: "Search",
          instructions:
            "Add an `<input id=\"search\">` above the count, kept in state. Write a function `matches(tutor, query)` that's true when the query (trimmed, ignoring case) is part of the tutor's name or any of their subjects, or when the query is empty. Show only the tutors that match, and keep `#count` right.",
          hints: [
            "`const [query, setQuery] = useState(\"\");` and `<input id=\"search\" value={query} onChange={(e) => setQuery(e.target.value)} />`",
            "`tutor.subjects.some((s) => s.toLowerCase().includes(q))`",
            "`const shown = TUTORS.filter((t) => matches(t, query));`, then map over `shown`",
          ],
          domChecks: [
            { test: chk(names + ' if (!$("#search")) return false; await type($("#search"), "python"); return names() === "Rina, Arif" && $("#count").textContent === "2 tutors";'), message: "Searching python should show Rina and Arif, and 2 tutors" },
            { test: chk(names + ' await type($("#search"), "  BUD "); return names() === "Budi";'), message: "Searching \"  BUD \" should find Budi: trim it and ignore case" },
            { test: chk(names + ' await type($("#search"), ""); return names() === "Rina, Budi, Sari, Arif";'), message: "An empty search should show everyone" },
          ],
          solution: { "App.jsx": LIST_2, "styles.css": LIST_CSS },
        },
        {
          title: "Filter by level",
          instructions:
            "Add a `<select id=\"level\">` with the options All levels (value `\"\"`), Level 1, Level 2 and Level 3 (values `\"1\"`, `\"2\"`, `\"3\"`), kept in state. Show only tutors that match the search and the level. When nothing matches, show `<p id=\"empty\">No tutors match.</p>`.",
          hints: [
            "A select's value is a string: compare with `t.level === Number(level)`",
            "`(level === \"\" || t.level === Number(level))`, joined to the search with `&&`",
            "`{shown.length === 0 && <p id=\"empty\">No tutors match.</p>}`",
          ],
          domChecks: [
            { test: chk(names + ' if (!$("#level")) return false; await pick($("#level"), "3"); return names() === "Budi, Arif" && !$("#empty");'), message: "Level 3 should show Budi and Arif" },
            { test: chk(names + ' await type($("#search"), "python"); return names() === "Arif";'), message: "Level 3 and python together should show only Arif" },
            { test: chk(names + ' await pick($("#level"), "1"); return names() === "" && $("#empty")?.textContent === "No tutors match." && $("#count").textContent === "0 tutors";'), message: "Level 1 and python should show none, with No tutors match. and 0 tutors" },
            { test: chk(names + ' await pick($("#level"), ""); return names() === "Rina, Arif";'), message: "Back to All levels, python should show Rina and Arif again" },
          ],
          solution: { "App.jsx": LIST_3, "styles.css": LIST_CSS },
        },
      ],
    },
    md(
      "Keep a copy of `matches` and `TutorCard`: they move to your Next.js project in lesson 4, and `matches` is an easy first thing to test in lesson 5."
    ),
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const BOOK_CSS = css(`
body { font-family: system-ui, sans-serif; }
.slots { display: flex; gap: 6px; margin: 8px 0; }
.slot.chosen { background: #2563eb; color: white; }
form { display: grid; gap: 6px; max-width: 280px; margin: 8px 0; }
#name-error, #email-error, #book-error { color: #b91c1c; margin: 0; font-size: 14px; }
`) + "\n";
const BOOK_TOP = jsx(`
import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useState } from "react";

// A pretend server for one tutor. Every request logs, so you can see when one is made.
const SLOTS = ["Mon 10:00", "Mon 13:00", "Tue 09:00"];
const bookings = [];
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const api = {
  async getSlots() {
    console.log("GET /tutors/rina/slots");
    await delay(50);
    return SLOTS.filter((time) => !bookings.some((b) => b.time === time));
  },
  async getBookings() {
    console.log("GET /bookings");
    await delay(50);
    return [...bookings];
  },
  async book(booking) {
    console.log("POST /bookings");
    await delay(50);
    if (bookings.some((b) => b.time === booking.time)) throw new Error("That slot was just taken");
    bookings.push(booking);
    return booking;
  },
};

const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
`);
const SLOTS_0 = jsx(`
function Slots({ chosen, onChoose }) {
  // Step 1: load the free slots with useQuery, and a button for each
  return <p className="status">No slots yet</p>;
}
`);
const SLOTS_1 = jsx(`
function Slots({ chosen, onChoose }) {
  const { data, isPending } = useQuery({ queryKey: ["slots"], queryFn: api.getSlots });
  if (isPending) return <p className="status">Loading slots…</p>;
  if (data.length === 0) return <p className="status">No free slots</p>;
  return (
    <div className="slots">
      {data.map((time) => (
        <button key={time} className={time === chosen ? "slot chosen" : "slot"} onClick={() => onChoose(time)}>
          {time}
        </button>
      ))}
    </div>
  );
}
`);
const FORM_0 = jsx(`
function BookingForm({ slot, onBooked }) {
  // Step 2: a form with React Hook Form and Zod
  return null;
}
`);
const SCHEMA = jsx(`
const Booking = z.object({
  name: z.string().trim().min(2, "Enter your name"),
  email: z.email("Enter a valid email"),
});
`);
const FORM_2 = jsx(`
function BookingForm({ slot, onBooked }) {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(Booking) });
  function onSubmit(values) {
    console.log("Booking " + slot + " for " + values.name);
  }
  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      <label htmlFor="name">Name</label>
      <input id="name" {...register("name")} />
      {errors.name && <p id="name-error">{errors.name.message}</p>}
      <label htmlFor="email">Email</label>
      <input id="email" type="email" {...register("email")} />
      {errors.email && <p id="email-error">{errors.email.message}</p>}
      <button disabled={!slot}>Book</button>
    </form>
  );
}
`);
const FORM_3 = jsx(`
function BookingForm({ slot, onBooked }) {
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(Booking) });
  const book = useMutation({
    mutationFn: api.book,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["slots"] });
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      reset();
      onBooked();
    },
  });
  return (
    <form onSubmit={handleSubmit((values) => book.mutate({ ...values, time: slot }))} noValidate>
      <label htmlFor="name">Name</label>
      <input id="name" {...register("name")} />
      {errors.name && <p id="name-error">{errors.name.message}</p>}
      <label htmlFor="email">Email</label>
      <input id="email" type="email" {...register("email")} />
      {errors.email && <p id="email-error">{errors.email.message}</p>}
      {book.isError && <p id="book-error">{book.error.message}</p>}
      <button disabled={!slot || book.isPending}>{book.isPending ? "Booking…" : "Book"}</button>
    </form>
  );
}
`);
const MINE_0 = jsx(`
function MyBookings() {
  // Step 3: load the bookings with useQuery
  return null;
}
`);
const MINE_3 = jsx(`
function MyBookings() {
  const { data, isPending } = useQuery({ queryKey: ["bookings"], queryFn: api.getBookings });
  if (isPending) return null;
  return (
    <section id="my-bookings">
      <h2>My bookings</h2>
      {data.length === 0 ? (
        <p className="status">No bookings yet</p>
      ) : (
        <ul>
          {data.map((b) => (
            <li key={b.time}>
              {b.time} · {b.name}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
`);
const BOOK_APP = jsx(`
export default function App() {
  const [chosen, setChosen] = useState(null);
  return (
    <QueryClientProvider client={queryClient}>
      <main>
        <h1>Book a session with Rina</h1>
        <Slots chosen={chosen} onChoose={setChosen} />
        <p id="chosen">{chosen ? "Chosen: " + chosen : "Pick a time"}</p>
        <BookingForm slot={chosen} onBooked={() => setChosen(null)} />
        <MyBookings />
      </main>
    </QueryClientProvider>
  );
}
`);
const BOOK_0 = [BOOK_TOP, SLOTS_0, FORM_0, MINE_0, BOOK_APP].join("\n\n") + "\n";
const BOOK_1 = [BOOK_TOP, SLOTS_1, FORM_0, MINE_0, BOOK_APP].join("\n\n") + "\n";
const BOOK_2 = [BOOK_TOP, SLOTS_1, SCHEMA, FORM_2, MINE_0, BOOK_APP].join("\n\n") + "\n";
const BOOK_3 = [BOOK_TOP, SLOTS_1, SCHEMA, FORM_3, MINE_3, BOOK_APP].join("\n\n") + "\n";

const SLOT_TEXTS = 'const slotTexts = () => [...document.querySelectorAll(".slot")].map((b) => b.textContent).join(", ");';

const L3: LessonSource = {
  title: "3. In the Browser: Booking a Session",
  blocks: [
    md(
      "## What you'll build",
      "",
      "The heart of a tutor's page: their free slots, a booking form, and the student's bookings. The page talks to a pretend server (`api`, at the top of the file) that takes a moment to answer and logs every request, the way Chapter 10's exercises did.",
      "",
      "This is the client-side version, with TanStack Query and React Hook Form. In lesson 4 the same page is rebuilt the Next.js way: the slots come from a server component, and the booking goes through a Server Action. Building it both ways first is deliberate: you'll see what each approach does for you.",
      "",
      "Three things to get right:",
      "",
      "- **Server state belongs to the query cache.** The slots and bookings live on the server; Query fetches, caches and refetches them. Only the chosen slot is local state.",
      "- **Validate before you send.** A Zod schema describes a valid booking; React Hook Form shows each field's error next to it.",
      "- **After a change, refresh what it touched.** A booking changes both the free slots and your bookings, so invalidate both.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "TutorBook: booking a session",
      intro: "You'll build the booking part of a tutor's page in three steps: the free slots, the booking form, then sending the booking and showing your bookings. " + WEB_TAIL,
      starterFiles: { "App.jsx": BOOK_0, "styles.css": BOOK_CSS },
      steps: [
        {
          title: "Free slots",
          instructions:
            "In `Slots`, load the free slots with `useQuery` (key `[\"slots\"]`, function `api.getSlots`). While loading, show `<p className=\"status\">Loading slots…</p>`. Then show a `<button>` per slot with `className=\"slot\"`, or `\"slot chosen\"` for the chosen one, that calls `onChoose(time)` when clicked.",
          hints: [
            "`const { data, isPending } = useQuery({ queryKey: [\"slots\"], queryFn: api.getSlots });`",
            "`if (isPending) return <p className=\"status\">Loading slots…</p>;`",
            "`<button key={time} className={time === chosen ? \"slot chosen\" : \"slot\"} onClick={() => onChoose(time)}>{time}</button>`",
          ],
          domChecks: [
            { test: chk(SLOT_TEXTS + ' await until(() => $$(".slot").length === 3, 2500); return slotTexts() === "Mon 10:00, Mon 13:00, Tue 09:00";'), message: "Three slot buttons should appear: Mon 10:00, Mon 13:00, Tue 09:00" },
            { test: chk('if (!$(".slot")) return false; await click(btn("Tue 09:00")); return $("#chosen").textContent === "Chosen: Tue 09:00" && btn("Tue 09:00").className === "slot chosen" && btn("Mon 10:00").className === "slot";'), message: "Clicking Tue 09:00 should choose it: Chosen: Tue 09:00, and only that button has the class slot chosen" },
          ],
          solution: { "App.jsx": BOOK_1, "styles.css": BOOK_CSS },
        },
        {
          title: "A validated form",
          instructions:
            "Above `BookingForm`, write a Zod schema `Booking`: `name` is a string, trimmed, at least 2 characters (message `Enter your name`), and `email` is an email (message `Enter a valid email`). In `BookingForm`, use `useForm` with `zodResolver(Booking)`. Give the form `noValidate`, a labelled `<input id=\"name\">` and `<input id=\"email\" type=\"email\">`, errors in `<p id=\"name-error\">` and `<p id=\"email-error\">`, and a `Book` button that's disabled until a slot is chosen. For now, a valid submit logs `Booking Mon 10:00 for Ana` (with the slot and name).",
          hints: [
            "`const Booking = z.object({ name: z.string().trim().min(2, \"Enter your name\"), email: z.email(\"Enter a valid email\") });`",
            "`const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(Booking) });`",
            "`<form onSubmit={handleSubmit(onSubmit)} noValidate>` and `<button disabled={!slot}>Book</button>`",
          ],
          domChecks: [
            { test: chk('if (!btn("Book")) return false; return btn("Book").disabled === true;'), message: "Book should be disabled until a slot is chosen" },
            { test: chk('await until(() => btn("Mon 10:00"), 2500); await click(btn("Mon 10:00")); await click(btn("Book")); await until(() => $("#email-error"), 1500); return $("#name-error")?.textContent === "Enter your name" && $("#email-error")?.textContent === "Enter a valid email";'), message: "Booking with empty fields should show Enter your name and Enter a valid email" },
            { test: chk('await type($("#name"), "Ana"); await type($("#email"), "ana@example.test"); const n = logs.length; await click(btn("Book")); await until(() => lines().slice(n).includes("Booking Mon 10:00 for Ana"), 1500); return lines().slice(n).includes("Booking Mon 10:00 for Ana") && !$("#name-error");'), message: "With a name and a valid email, Book should log Booking Mon 10:00 for Ana" },
          ],
          codeChecks: [{ pattern: "zodResolver\\(\\s*Booking\\s*\\)", message: "Pass zodResolver(Booking) to useForm" }],
          solution: { "App.jsx": BOOK_2, "styles.css": BOOK_CSS },
        },
        {
          title: "Book it",
          instructions:
            "Make `MyBookings` load `api.getBookings` with `useQuery` (key `[\"bookings\"]`) and show `<section id=\"my-bookings\">` with an `<h2>My bookings</h2>` and either `<p className=\"status\">No bookings yet</p>` or a `<ul>` with an `<li>` per booking: `Mon 13:00 · Ana`. In `BookingForm`, send the booking with `useMutation(api.book)`: pass `{ ...values, time: slot }`. On success, invalidate `[\"slots\"]` and `[\"bookings\"]`, `reset()` the form and call `onBooked()`. If it fails, show the error in `<p id=\"book-error\">`.",
          hints: [
            "`const book = useMutation({ mutationFn: api.book, onSuccess: () => { ... } });`",
            "`handleSubmit((values) => book.mutate({ ...values, time: slot }))`",
            "In onSuccess: `queryClient.invalidateQueries({ queryKey: [\"slots\"] });`, the same for `[\"bookings\"]`, then `reset(); onBooked();`",
          ],
          domChecks: [
            { test: chk('await until(() => $("#my-bookings"), 2500); return $("#my-bookings h2")?.textContent === "My bookings" && $("#my-bookings .status")?.textContent === "No bookings yet";'), message: "My bookings should show No bookings yet at first" },
            {
              test: chk(
                SLOT_TEXTS +
                  ' if (!$("#my-bookings")) return false; await until(() => btn("Mon 13:00"), 2500); await click(btn("Mon 13:00")); await type($("#name"), "Ana"); await type($("#email"), "ana@example.test"); await click(btn("Book")); ' +
                  'await until(() => $("#my-bookings li"), 2500); await until(() => slotTexts() === "Mon 10:00, Tue 09:00", 1500); ' +
                  'return $("#my-bookings li")?.textContent === "Mon 13:00 · Ana" && slotTexts() === "Mon 10:00, Tue 09:00" && $("#chosen").textContent === "Pick a time" && $("#name").value === "";'
              ),
              message: "Booking Mon 13:00 as Ana should list Mon 13:00 · Ana, remove the slot, clear the choice and empty the form",
            },
          ],
          codeChecks: [{ pattern: "useMutation\\(", message: "Send the booking with useMutation" }],
          solution: { "App.jsx": BOOK_3, "styles.css": BOOK_CSS },
        },
      ],
    },
    md(
      "Two students can pick the same slot at the same moment: both see it as free, and the second booking fails on the server with `That slot was just taken`. That's why the error is shown to the user rather than ignored, and why the server, not the form, has the final say. Your Next.js version must handle it too (it's in the marking scheme)."
    ),
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. On Your Laptop: TutorBook in Next.js",
  blocks: [
    md(
      "## The plan",
      "",
      "Now you build the real thing in the `tutorbook` project from lesson 1, in four milestones. Each says what to build, the files involved, and how to know it works. Commit after each one.",
      "",
      "The pages are server components that read data directly; only the small interactive parts are client components. There's no TanStack Query here: Next.js caches on the server, and a Server Action plus `updateTag` does what the mutation and `invalidateQueries` did in lesson 3. Compare the two as you go: it's one of the questions in your write-up.",
      "",
      "```text",
      "app/",
      "  layout.tsx            nav, title template",
      "  page.tsx              home",
      "  tutors/",
      "    page.tsx            list, search and filter from searchParams",
      "    Filters.tsx         \"use client\": search box and level select",
      "    TutorCard.tsx",
      "    [id]/",
      "      page.tsx          one tutor, free slots, booking",
      "      BookingForm.tsx   \"use client\": useActionState",
      "      loading.tsx  error.tsx  not-found.tsx",
      "  login/page.tsx",
      "  bookings/page.tsx",
      "  actions.ts            \"use server\": bookSession, signIn, signOut",
      "lib/",
      "  data.ts               \"server-only\": tutors, slots, bookings",
      "proxy.ts",
      "```",
      "",
      "## Milestone 1: the data layer",
      "",
      "Make `lib/data.ts`, starting with `import \"server-only\";`. Keep the tutors, slots and bookings in arrays (Course B replaces them with a database; the functions stay). Write:",
      "",
      "- `getTutors({ q, level })`: the tutors that match, using your `matches` from lesson 2;",
      "- `getTutor(id)`: one tutor, or `null`;",
      "- `getFreeSlots(tutorId)`: the slots nobody has booked;",
      "- `getBookings(email)`: one student's bookings;",
      "- `createBooking(booking)`: adds a booking, or returns `{ error: \"That slot was just taken\" }`.",
      "",
      "Cache the reads: start `getTutors` and `getTutor` with `\"use cache\"`, `cacheLife(\"hours\")` and `cacheTag(\"tutors\")`. Give `getFreeSlots` `cacheTag(`slots-${tutorId}`)` and `getBookings` `cacheTag(`bookings-${email}`)`. Add a 300 ms wait to each read, like a real database, so you can see loading states.",
      "",
      "**Done when:** a quick test page can print `await getTutors({ q: \"python\" })`.",
      "",
      "## Milestone 2: the pages",
      "",
      "- `app/tutors/page.tsx` awaits `searchParams`, calls `getTutors`, and renders `TutorCard`s (each a `<Link>` to `/tutors/<id>`). The search and filter are in the URL: `/tutors?q=python&level=3` can be bookmarked and shared.",
      "- `Filters.tsx` is a client component: a search `<input>` and a level `<select>` that update the URL with `useRouter().replace(...)` and `useSearchParams()` (or a plain `<form method=\"get\">`, which works without JavaScript: a fine choice).",
      "- `app/tutors/[id]/page.tsx` awaits `params`, calls `getTutor`, and calls `notFound()` for an unknown id. Show the bio, subjects, rate and photo, and the free slots inside `<Suspense>` so the profile shows first. Add `generateStaticParams` for the tutors you have.",
      "- `loading.tsx`, `error.tsx` (with Try again) and `not-found.tsx` beside it.",
      "",
      "**Done when:** `/tutors?q=python` shows the right cards, `/tutors/nobody` shows your 404, and `npm run build` lists the tutor pages as prerendered.",
      "",
      "## Milestone 3: booking with a Server Action",
      "",
      "In `app/actions.ts` (`\"use server\"`), write `bookSession(prev, formData)`:",
      "",
      "1. read `tutorId`, `time`, `name` and `email` from the form;",
      "2. validate them with the same Zod schema as lesson 3; on failure, return `{ errors: … }` (use `z.flattenError(result.error).fieldErrors` for one message list per field);",
      "3. call `createBooking`; if it returns an error, return `{ error }`;",
      "4. call `updateTag(`slots-${tutorId}`)` and `updateTag(`bookings-${email}`)`, and return `{ ok: true }`.",
      "",
      "`BookingForm.tsx` is a client component with `useActionState(bookSession, {})`: radio buttons for the free slots (passed in as props from the server page), the name and email fields with their errors, the general error, and a button that says `Booking…` while pending. The tutor id goes in a hidden input.",
      "",
      "**Done when:** booking a slot removes it from the page at once; booking with an empty name shows the error under the field; and opening the page in two windows and booking the same slot in both shows `That slot was just taken` in the second.",
      "",
      "## Milestone 4: sign in and My bookings",
      "",
      "Real sign-in (passwords, sessions, OAuth) is Course B's job. Here, \"signing in\" means telling the site your email:",
      "",
      "- `/login` has a form with an email field whose Server Action `signIn` validates it, sets an `email` cookie (`(await cookies()).set(\"email\", email, { httpOnly: true, sameSite: \"lax\", path: \"/\" })`) and redirects to `/bookings`. Add a `signOut` action that deletes it.",
      "- `proxy.ts` redirects `/bookings` to `/login` when there's no `email` cookie (with a matcher, so nothing else is affected).",
      "- `/bookings` reads the cookie in a component inside `<Suspense>` and lists `getBookings(email)`. Remember proxy is only a quick check: the page itself must still handle a missing cookie.",
      "- Pre-fill the booking form's email from the cookie when there is one.",
      "",
      "**Done when:** `/bookings` sends you to `/login` when signed out; after signing in, a booking you make appears on `/bookings` straight away."
    ),
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const L5: LessonSource = {
  title: "5. Polish, Test and Ship",
  blocks: [
    md(
      "## Make it presentable",
      "",
      "- **Metadata.** A title template in the root layout (`%s | TutorBook`), a title per page, and `generateMetadata` on the tutor page using the tutor's name and bio.",
      "- **Images.** Tutor photos in `public/tutors/`, shown with `next/image` with `width`, `height` and alt text (`Photo of Rina`). The home page's hero image gets `preload`.",
      "- **Style.** Tailwind for a clean, consistent look that works on a phone (try 375 px wide in DevTools). Visible focus outlines on links and buttons.",
      "- **Accessibility.** Every field has a `<label>`; errors are next to their field; the whole booking flow works with the keyboard alone (Tab, Space, Enter).",
      "",
      "## Test it",
      "",
      "Set up Vitest with React Testing Library:",
      "",
      "```bash",
      "npm install -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom @testing-library/user-event",
      "```",
      "",
      "```ts",
      "// vitest.config.mts",
      "import { defineConfig } from \"vitest/config\";",
      "import react from \"@vitejs/plugin-react\";",
      "",
      "export default defineConfig({",
      "  plugins: [react()],",
      "  test: { environment: \"jsdom\" },",
      "});",
      "```",
      "",
      "Add `\"test\": \"vitest\"` to the scripts in `package.json`, and write at least three tests, for example: `matches` finds tutors by subject and ignores case; `TutorCard` shows the name and rate; the Zod schema rejects a bad email. Vitest can't render async server components, so test plain functions and client components, as you did in Chapter 10. Run them with `npm test`.",
      "",
      "## Measure it",
      "",
      "Build and run the production version (`npm run build && npm start`), open a tutor page, and run Lighthouse (DevTools → Lighthouse → Analyze page load). Note LCP, CLS and the performance and accessibility scores. Fix one thing it reports, run it again, and keep both numbers for your write-up.",
      "",
      "## Ship it",
      "",
      "1. Push to GitHub.",
      "2. On vercel.com: Add New → Project → import the repository → Deploy.",
      "3. Open the live URL and walk through everything: search, a tutor page, a booking, sign in, My bookings, a 404.",
      "",
      "One thing to know: on Vercel your in-memory arrays reset whenever the server restarts, and different requests may even reach different copies, so a booking can disappear. That's expected for this project, and it's exactly the problem a database solves in Course B. Say so in your README.",
      "",
      "## The README",
      "",
      "Replace the default README with: what TutorBook is (two sentences), the live URL, how to run it (`npm install`, `npm run dev`, `npm test`), what's done and what isn't, and a screenshot.",
      "",
      "## Hand it in",
      "",
      "Open **Chapter 13 Project — TutorBook**, below this lesson. It has five questions, one per row of the marking scheme. Write in your own words, with links to the files you mention (GitHub links to a file and line work well). You can save as you go and hand in when you're ready; after your tutor's feedback you can improve it and hand in once more."
    ),
  ],
};

// ───────────────────────────────────────────────────────────── The hand-in

export const FULLSTACK_CH13: ProjectChapter = {
  kind: "project",
  chapterTitle: "Chapter 13: Project: TutorBook",
  lessons: [L1, L2, L3, L4, L5],
  submission: {
    title: "Chapter 13 Project — TutorBook",
    maxAttempts: 2,
    items: [
      {
        prompt:
          "Your links. Paste the link to your GitHub repository and to your live site on Vercel. Say which commit the live site runs (Vercel shows it on the deployment), and anything your tutor needs to know to try it (for example, an email to sign in with).",
        rubric: [
          { point: "The repository is on GitHub and builds with npm install and npm run build", marks: 2 },
          { point: "The Vercel URL works and runs that code", marks: 2 },
          { point: "The README says what it is, how to run it, and what's done", marks: 2 },
        ],
        solution:
          "A strong answer gives both links, the commit (e.g. `a1b2c3d`), and a note like \"sign in with any email; bookings reset when the server restarts\".",
      },
      {
        prompt:
          "Features. For each feature, say whether it works and how to see it on your live site (a URL or the clicks to make): the tutor list with search and level filter in the URL; a tutor page with free slots and a 404 for an unknown id; the booking form with validation and clear errors, including a slot that was just taken; My bookings behind sign-in, showing a new booking at once. Be honest about anything missing.",
        rubric: [
          { point: "Tutor list with search and level filter in the URL", marks: 3 },
          { point: "Tutor page with free slots, and a 404 for an unknown id", marks: 3 },
          { point: "Booking form with validation and clear errors, including a taken slot", marks: 3 },
          { point: "My bookings behind sign-in, showing a new booking at once", marks: 3 },
        ],
      },
      {
        prompt:
          "Architecture. Explain, with links to the files: which of your components are server components and which are client components, and why; what you cache, with which tags, and which tags your Server Action updates after a booking; how the Server Action validates its input and what it returns for an expected error; and where your loading, error and not-found pages are. In two or three sentences, compare this with the TanStack Query version from lesson 3.",
        rubric: [
          { point: "Which components are server and which client, and why", marks: 3 },
          { point: "Cached data with tags, and the tags updated after booking", marks: 3 },
          { point: "The Server Action validates its input and returns expected errors instead of throwing", marks: 2 },
          { point: "Loading, error and not-found pages", marks: 2 },
        ],
        solution:
          "Pages and TutorCard are server components (they read data, no interactivity); Filters and BookingForm are client components (input state, useActionState). getTutors/getTutor are cached with the tutors tag, slots with slots-<id>, bookings with bookings-<email>; bookSession validates with Zod, returns { errors } or { error }, and calls updateTag on the slot and bookings tags. Compared with lesson 3, the server does the fetching and caching, so there's less client JavaScript and no loading flash on first view, but every change is a round trip to the server.",
      },
      {
        prompt:
          "Quality. Name your tests and how to run them, and paste their output. Give your Lighthouse numbers (performance and accessibility scores, LCP and CLS) before and after the one thing you improved, and say what you changed. Say how you checked accessibility (labels, alt text, using the site with the keyboard alone).",
        rubric: [
          { point: "At least three passing tests, and how to run them", marks: 3 },
          { point: "A Lighthouse run with the numbers and one thing improved", marks: 3 },
          { point: "Accessible: labels on every field, alt text, usable with the keyboard", marks: 2 },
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
