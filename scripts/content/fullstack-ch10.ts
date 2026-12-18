/**
 * Front End Development with React and Next.js — Chapter 10: Front-End
 * Architecture (Dec 2026). Four lessons, each with a Warm-up and a Check, then
 * the Unit Test and the Challenge Test. Built by
 * scripts/setup-fullstack-chapter.ts 10.
 *
 * React pages as in Chapters 7–9, now with the libraries the preview offers
 * since change F: TanStack Query, Zustand, React Hook Form + Zod, and React
 * Testing Library with an App.test.jsx file (the preview runs it after the
 * page loads and logs "✓ name", "✗ name — why", "Tests: N passed, M failed").
 *
 * Pretend servers are small objects with delays; every request logs, so a
 * check can count requests in the console. Checks poll (until) for anything
 * that waits on a timer, because Chrome slows timers in an off-screen preview.
 */
import { md, js, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const jsx = js;
const css = js;
const WEB_TAIL =
  "Do one step, then press **✓ Check step**: your component is rendered, the checker clicks and types the way a user would, and looks at the page and the console. Once it passes, the next step opens and you keep building on the same files. Your work is saved as you go.";

const SETTLE =
  "const tick = () => new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = () => r(); c.port2.postMessage(0); }); " +
  "const settle = async () => { for (let i = 0; i < 5; i++) await tick(); }; " +
  "const click = async (el) => { el.click(); await settle(); }; " +
  'const type = async (el, v) => { Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), "value").set.call(el, v); el.dispatchEvent(new Event("input", { bubbles: true })); await settle(); }; ' +
  "const btn = (t) => [...document.querySelectorAll(\"button\")].find((b) => b.textContent.trim() === t); " +
  "const lines = () => logs.map((l) => l.text); " +
  "const count = (t) => lines().filter((l) => l === t).length; " +
  "const until = async (f, ms = 3500) => { const end = Date.now() + ms; while (Date.now() < end) { if (f()) return true; await wait(50); } return f(); };";
const chk = (body: string) => SETTLE + " " + body;
const q = (body: string) => `await (async () => { ${SETTLE} ${body} })()`;
const texts = (sel: string) => `[...document.querySelectorAll(${JSON.stringify(sel)})].map((e) => e.textContent).join(", ")`;
/** A pageQuery expression: wait for the test runner's summary, then return it. */
const TESTS_SUMMARY = q('await until(() => lines().some((l) => l.startsWith("Tests:")), 6000); return lines().find((l) => l.startsWith("Tests:"));');
/** A pageQuery expression: wait for the summary, then return the ✓/✗ lines and the summary. */
const TESTS_REPORT = q('await until(() => lines().some((l) => l.startsWith("Tests:")), 6000); return lines().filter((l) => /^(✓|✗|Tests:)/.test(l)).join("\\n");');
/** A check: the test file has finished, and every one of its n tests passed. Stops as soon as the summary is printed. */
const testsPassed = (n: number) => chk(`await until(() => lines().some((l) => l.startsWith("Tests:")), 6000); return lines().includes("Tests: ${n} passed, 0 failed");`);

// ───────────────────────────────────────────────────────────── Lesson 1

const CAT_CSS = css(`
ul { padding-left: 18px; }
li button { background: none; border: none; color: #2563eb; cursor: pointer; padding: 2px 0; }
#details { border: 1px solid #e2e8f0; border-radius: 8px; padding: 4px 12px; }
form { margin-top: 12px; display: flex; gap: 6px; }
`) + "\n";
const CAT_TOP = jsx(`
import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";

// A pretend server. Every request logs, so you can see when one is made.
const db = [
  { id: 1, title: "Python Basics", lessons: 8 },
  { id: 2, title: "HTML and CSS", lessons: 6 },
];
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const api = {
  async listCourses() {
    console.log("GET /courses");
    await delay(100);
    return db.map(({ id, title }) => ({ id, title }));
  },
  async getCourse(id) {
    console.log("GET /courses/" + id);
    await delay(100);
    return db.find((c) => c.id === id);
  },
  async addCourse(title) {
    console.log("POST /courses");
    await delay(100);
    const course = { id: db.length + 1, title, lessons: 0 };
    db.push(course);
    return course;
  },
};

const queryClient = new QueryClient();
`);
const LIST_0 = jsx(`
function CourseList({ onOpen }) {
  // Step 1: load the list with useQuery
  return <p className="status">No courses yet</p>;
}
`);
const LIST_1 = jsx(`
function CourseList({ onOpen }) {
  const { data, isPending, isError } = useQuery({ queryKey: ["courses"], queryFn: api.listCourses });
  if (isPending) return <p className="status">Loading courses…</p>;
  if (isError) return <p className="status">Couldn't load the courses</p>;
  return (
    <ul>
      {data.map((c) => (
        <li key={c.id}>
          <button onClick={() => onOpen(c.id)}>{c.title}</button>
        </li>
      ))}
    </ul>
  );
}
`);
const DETAILS_0 = jsx(`
function CourseDetails({ id }) {
  // Step 2: load course id with useQuery
  return null;
}
`);
const DETAILS_2 = jsx(`
function CourseDetails({ id }) {
  const { data, isPending } = useQuery({
    queryKey: ["course", id],
    queryFn: () => api.getCourse(id),
    staleTime: 60_000,
  });
  if (isPending) return <p className="status">Loading details…</p>;
  return (
    <section id="details">
      <h2>{data.title}</h2>
      <p>{data.lessons} lessons</p>
    </section>
  );
}
`);
const ADD_0 = jsx(`
function AddCourse() {
  // Step 3: a form that adds a course with useMutation
  return null;
}
`);
const ADD_3 = jsx(`
function AddCourse() {
  const queryClient = useQueryClient();
  const [title, setTitle] = useState("");
  const add = useMutation({
    mutationFn: api.addCourse,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["courses"] }),
  });
  function submit(e) {
    e.preventDefault();
    add.mutate(title);
    setTitle("");
  }
  return (
    <form onSubmit={submit}>
      <input placeholder="New course" value={title} onChange={(e) => setTitle(e.target.value)} />
      <button disabled={add.isPending}>{add.isPending ? "Adding…" : "Add course"}</button>
    </form>
  );
}
`);
const CAT_APP = jsx(`
function Catalogue() {
  const [openId, setOpenId] = useState(null);
  return (
    <main>
      <h1>Catalogue</h1>
      <CourseList onOpen={setOpenId} />
      {openId && <CourseDetails id={openId} />}
      <AddCourse />
    </main>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Catalogue />
    </QueryClientProvider>
  );
}
`);
const cat = (...parts: string[]) => [CAT_TOP, ...parts, CAT_APP].join("\n\n") + "\n";
const CAT_0 = cat(LIST_0, DETAILS_0, ADD_0);
const CAT_1 = cat(LIST_1, DETAILS_0, ADD_0);
const CAT_2 = cat(LIST_1, DETAILS_2, ADD_0);
const CAT_3 = cat(LIST_1, DETAILS_2, ADD_3);
const LINKS = 'document.querySelectorAll("li button")';

const L1: LessonSource = {
  title: "1. Server State with TanStack Query",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Chapters 8 and 9 loaded data with `useEffect`: a loading flag, an error flag, an ignore flag for races, and a custom hook to hide it all. That works for one request. A real app has dozens, and they need more: the same list used on three screens shouldn't be fetched three times, data should be shown from a cache when you come back to a page, refreshed when it might be out of date, retried when the network hiccups, and refetched after you change it. **TanStack Query** (formerly React Query) does all of that, and it's the most common way to fetch data in React apps today.",
      "",
      "**You will learn:**",
      "- server state vs client state",
      "- `QueryClient`, the provider, and `useQuery`",
      "- query keys, and how the cache uses them",
      "- stale data, `staleTime`, and when Query refetches",
      "- `useMutation` and invalidating queries after a change",
      "",
      "## Two kinds of state",
      "",
      "**Client state** belongs to the browser: is the menu open, which tab is selected, what's typed in a box. Only your app has it, and it's always up to date.",
      "",
      "**Server state** is a copy of data that lives somewhere else: the course list, a student's scores. Your copy can be **out of date** the moment someone else changes the original, it takes time to get, and it can fail to arrive. It needs caching, refreshing and sharing between components. That's a different job from `useState`, and TanStack Query is built for it. (Lesson 2 covers client state.)",
      "",
      "## useQuery",
      "",
      "```jsx",
      "import { QueryClient, QueryClientProvider, useQuery } from \"@tanstack/react-query\";",
      "",
      "const queryClient = new QueryClient();        // the cache, made once",
      "",
      "<QueryClientProvider client={queryClient}>    {/* around the app */}",
      "  <App />",
      "</QueryClientProvider>",
      "",
      "const { data, isPending, isError, error } = useQuery({",
      "  queryKey: [\"courses\"],                     // the cache entry's name",
      "  queryFn: () => fetch(\"/api/courses\").then((r) => r.json()),",
      "});",
      "```",
      "",
      "`queryFn` is any function that returns a promise of the data. The hook returns the state of that request: `isPending` until the first data arrives, `isError` and `error` if it failed (after retrying three times by default), and `data` once it's there. No effects, no ignore flags: Query handles races itself.",
      "",
      "## Query keys",
      "",
      "The **query key** names the data in the cache. Two components that ask for `[\"courses\"]` share one request and one cached result. A key that depends on something includes it: `[\"course\", id]`. When `id` changes, the key changes, and Query fetches (or finds in the cache) the other course. Leave `id` out of the key and every course would share one cache entry: the classic Query bug.",
      "",
      "Watch the console below: both lists ask for the same key, and the server is called once."
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function fetchTutors() {
  console.log("GET /tutors");
  await delay(500);
  return ["Rina", "Budi", "Sari"];
}

function TutorCount() {
  const { data, isPending } = useQuery({ queryKey: ["tutors"], queryFn: fetchTutors });
  return <p>{isPending ? "Counting…" : data.length + " tutors"}</p>;
}

function TutorList() {
  const { data, isPending } = useQuery({ queryKey: ["tutors"], queryFn: fetchTutors });
  if (isPending) return <p>Loading tutors…</p>;
  return <ul>{data.map((t) => <li key={t}>{t}</li>)}</ul>;
}

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TutorCount />
      <TutorList />
    </QueryClientProvider>
  );
}
`),
      },
    },
    md(
      "## Stale data and refetching",
      "",
      "Cached data is shown at once, but by default Query treats it as **stale** (possibly out of date) immediately, and refetches it in the background when a component that uses it mounts, when the window regains focus, or when the network reconnects. The user sees the cached data straight away and the fresh data a moment later, without a spinner.",
      "",
      "`staleTime` says how long data counts as fresh: `staleTime: 60_000` means \"for a minute, trust the cache and don't refetch\". Pick it per query by how often the data really changes: a list of countries can be fresh for hours, a chat for a second. (Unused data stays in the cache for `gcTime`, 5 minutes by default, before it's thrown away.)",
      "",
      "## Mutations",
      "",
      "Reading is a query; changing data on the server is a **mutation**:",
      "",
      "```jsx",
      "const queryClient = useQueryClient();",
      "const addCourse = useMutation({",
      "  mutationFn: (title) => fetch(\"/api/courses\", { method: \"POST\", body: JSON.stringify({ title }) }),",
      "  onSuccess: () => queryClient.invalidateQueries({ queryKey: [\"courses\"] }),",
      "});",
      "",
      "addCourse.mutate(\"React\");   // addCourse.isPending, .isError, .error follow it",
      "```",
      "",
      "After the change, the cached course list is out of date. `invalidateQueries` marks every query whose key starts with `[\"courses\"]` as stale and refetches the ones on screen, so the list updates itself. (For instant feedback you can also update the cache optimistically with `queryClient.setQueryData` before the server answers, and roll back on error: the Query version of `useOptimistic`.)",
      "",
      "In the guided exercise the server is a pretend one that logs every request, so you can see exactly when Query fetches.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A course catalogue",
      intro: "You'll load a list of courses with a query, load one course's details with a second query keyed by its id, and add courses with a mutation that refreshes the list. Watch the console to see each request. " + WEB_TAIL,
      starterFiles: { "App.jsx": CAT_0, "styles.css": CAT_CSS },
      steps: [
        {
          title: "Load the list",
          instructions: "In `CourseList`, call `useQuery` with the key `[\"courses\"]` and `api.listCourses` as the query function. While `isPending`, show `<p className=\"status\">Loading courses…</p>`; if `isError`, a short message; otherwise a `<ul>` with an `<li>` per course holding a `<button>` with its title that calls `onOpen(c.id)`.",
          hints: ["`const { data, isPending, isError } = useQuery({ queryKey: [\"courses\"], queryFn: api.listCourses });`", "`data.map((c) => <li key={c.id}><button onClick={() => onOpen(c.id)}>{c.title}</button></li>)`"],
          codeChecks: [{ pattern: "useQuery\\(", message: "Load the list with useQuery" }],
          domChecks: [
            { test: chk(`return await until(() => [...${LINKS}].map((b) => b.textContent).join() === "Python Basics,HTML and CSS");`), message: "The list should show Python Basics and HTML and CSS as buttons" },
            { test: chk('return count("GET /courses") === 1;'), message: "The list should be fetched once" },
          ],
          solution: { "App.jsx": CAT_1, "styles.css": CAT_CSS },
        },
        {
          title: "Details, cached",
          instructions: "In `CourseDetails`, query the course with the key `[\"course\", id]` and `() => api.getCourse(id)`. Show `Loading details…` while pending, then `<section id=\"details\">` with an `<h2>` title and a `<p>` with the number of lessons (`8 lessons`). Then give it `staleTime: 60_000`, so a course you've just seen isn't fetched again when you open it a second time.",
          hints: [
            "The key must include `id`: `queryKey: [\"course\", id]`.",
            "Without `staleTime` the cached data shows at once, but Query refetches it in the background because it's stale.",
          ],
          codeChecks: [
            { pattern: "queryKey:\\s*\\[\\s*[\"']course[\"']\\s*,\\s*id\\s*\\]", message: "Key the details query by the id: [\"course\", id]" },
            { pattern: "staleTime", message: "Give the details query a staleTime" },
          ],
          domChecks: [
            { test: chk(`await until(() => ${LINKS}.length === 2); await click([...${LINKS}][0]); return await until(() => $("#details h2")?.textContent === "Python Basics" && $("#details p")?.textContent === "8 lessons");`), message: "Opening Python Basics should show its title and 8 lessons" },
            { test: chk(`if (!$("#details")) return false; await click([...${LINKS}][1]); return await until(() => $("#details h2")?.textContent === "HTML and CSS");`), message: "Opening HTML and CSS should show its details" },
            { test: chk(`if (!$("#details")) return false; await click([...${LINKS}][0]); const shown = $("#details h2")?.textContent === "Python Basics"; await wait(400); return shown && count("GET /courses/1") === 1;`), message: "Opening Python Basics again should show it straight from the cache, without fetching it again" },
          ],
          solution: { "App.jsx": CAT_2, "styles.css": CAT_CSS },
        },
        {
          title: "Add with a mutation",
          instructions: "In `AddCourse`, make a form with an input (`placeholder=\"New course\"`) and an `Add course` button. Use `useMutation` with `api.addCourse`; on success, invalidate the `[\"courses\"]` query so the list refetches. While the mutation is pending, the button says `Adding…` and is disabled. Don't forget `e.preventDefault()`.",
          hints: [
            "`const queryClient = useQueryClient();`",
            "`useMutation({ mutationFn: api.addCourse, onSuccess: () => queryClient.invalidateQueries({ queryKey: [\"courses\"] }) })`",
            "In the submit handler: `add.mutate(title)`.",
          ],
          codeChecks: [
            { pattern: "useMutation\\(", message: "Add the course with useMutation" },
            { pattern: "invalidateQueries\\(", message: "Invalidate the course list after adding" },
          ],
          domChecks: [
            { test: chk(`await until(() => ${LINKS}.length === 2); await type($("input[placeholder='New course']"), "React"); await click(btn("Add course")); return await until(() => [...${LINKS}].map((b) => b.textContent).join() === "Python Basics,HTML and CSS,React");`), message: "Adding React should add it to the list" },
            { test: chk('return count("POST /courses") === 1 && count("GET /courses") === 2;'), message: "Adding should send one POST, then refetch the list once" },
          ],
          solution: { "App.jsx": CAT_3, "styles.css": CAT_CSS },
        },
      ],
    },
    md(
      "Notice what you didn't write: no `useEffect`, no loading state, no ignore flag, no code to update the list after adding. In a real app `api` would call `fetch`; in a Next.js app (Chapters 11 and 12) much of the reading moves to the server, and Query is used for the parts that stay interactive in the browser."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "choice",
      prompt: "Which of these is server state?",
      options: ["The list of courses stored in the database", "Whether the menu is open", "Which tab is selected", "The text typed in a search box"],
      answer: 0,
      explanation: "Server state is a copy of data that lives elsewhere and can go out of date. The others exist only in the browser.",
      hints: ["Where does each value really live?", "Which one could someone else change?"],
    },
    {
      kind: "pageQuery",
      prompt: "Two components use the query key `[\"tutors\"]`. Once the page has loaded, how many times has `GET /tutors` been logged?",
      files: {
        "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

async function fetchTutors() {
  console.log("GET /tutors");
  return ["Rina", "Budi"];
}

function Count() {
  const { data } = useQuery({ queryKey: ["tutors"], queryFn: fetchTutors });
  return <p>{data ? data.length : "…"}</p>;
}

function List() {
  const { data } = useQuery({ queryKey: ["tutors"], queryFn: fetchTutors });
  return <ul>{data?.map((t) => <li key={t}>{t}</li>)}</ul>;
}

export default function App() {
  return (
    <QueryClientProvider client={new QueryClient()}>
      <Count />
      <List />
    </QueryClientProvider>
  );
}
`),
      },
      expression: q('await until(() => document.querySelectorAll("li").length === 2); return String(count("GET /tutors"));'),
      options: ["1", "2", "0", "3"],
      explanation: "Both components ask for the same key, so they share one request and one cache entry.",
      hints: ["What does the query key name?", "Do the two components ask for different data?"],
    },
    {
      kind: "choice",
      prompt: "A query shows a course by its `id`. Which query key is right?",
      options: ["[\"course\", id]", "[\"course\"]", "[id]", "\"course\" + Math.random()"],
      answer: 0,
      explanation: "The key must include everything the query depends on, so each course gets its own cache entry and a new id fetches a new course.",
      hints: ["What happens to the key when id changes?", "Each course needs its own entry."],
    },
    {
      kind: "pageQuery",
      prompt: "What does the `<p>` show once the query has finished?",
      files: {
        "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

const client = new QueryClient();

function Score() {
  const { data, isPending } = useQuery({
    queryKey: ["score"],
    queryFn: () => Promise.resolve(87),
  });
  return <p>{isPending ? "Loading…" : "Score: " + data}</p>;
}

export default function App() {
  return (
    <QueryClientProvider client={client}>
      <Score />
    </QueryClientProvider>
  );
}
`),
      },
      expression: q('await until(() => $("p").textContent !== "Loading…"); return $("p").textContent;'),
      options: ["Score: 87", "Loading…", "Score: undefined", "Score: [object Promise]"],
      explanation: "queryFn returns a promise; useQuery gives you its value in data once it resolves.",
      hints: ["What does queryFn return?", "What's in data after it resolves?"],
    },
    {
      kind: "choice",
      prompt: "After a mutation adds a course, how do you make the course list update?",
      options: [
        "Invalidate the list's query: queryClient.invalidateQueries({ queryKey: [\"courses\"] })",
        "Reload the page",
        "Call useQuery again inside onSuccess",
        "Set staleTime to 0",
      ],
      answer: 0,
      explanation: "Invalidating marks the cached list as stale and refetches it wherever it's on screen.",
      hints: ["The cached list is now out of date.", "How do you tell Query that?"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "The pretend request fails every time, and retries are off. What does the `<p>` show once the query has settled?",
      files: {
        "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });

function Grades() {
  const { data, isPending, isError, error } = useQuery({
    queryKey: ["grades"],
    queryFn: () => Promise.reject(new Error("Server is down")),
  });
  if (isPending) return <p>Loading…</p>;
  if (isError) return <p>Error: {error.message}</p>;
  return <p>{data.length} grades</p>;
}

export default function App() {
  return (
    <QueryClientProvider client={client}>
      <Grades />
    </QueryClientProvider>
  );
}
`),
      },
      expression: q('await until(() => $("p").textContent !== "Loading…"); return $("p").textContent;'),
      options: ["Error: Server is down", "Loading…", "0 grades", "Error: undefined"],
      explanation: "A rejected promise puts the query in the error state with the error object. By default Query would retry three times first; here retry is off.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker opens course 1, then course 2, then course 1 again, waiting for each to load. There's no `staleTime`. How many times has `GET /courses/1` been logged?",
      files: {
        "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { useState } from "react";

async function getCourse(id) {
  console.log("GET /courses/" + id);
  return { id, title: id === 1 ? "Algebra" : "Biology" };
}

function Details({ id }) {
  const { data } = useQuery({ queryKey: ["course", id], queryFn: () => getCourse(id) });
  return <h2>{data ? data.title : "…"}</h2>;
}

export default function App() {
  const [id, setId] = useState(1);
  return (
    <QueryClientProvider client={new QueryClient()}>
      <button onClick={() => setId(1)}>One</button>
      <button onClick={() => setId(2)}>Two</button>
      <Details id={id} />
    </QueryClientProvider>
  );
}
`),
      },
      expression: q('await until(() => $("h2").textContent === "Algebra"); await click(btn("Two")); await until(() => $("h2").textContent === "Biology"); await click(btn("One")); await until(() => count("GET /courses/1") === 2, 1500); return String(count("GET /courses/1"));'),
      options: ["2", "1", "3", "0"],
      explanation: "Coming back to course 1, the cached data shows at once, but it's stale (staleTime is 0 by default), so Query refetches it in the background.",
    },
    {
      kind: "pageQuery",
      prompt: "Same page, but the query has `staleTime: 60_000`. The checker opens course 1, then 2, then 1 again. How many times has `GET /courses/1` been logged?",
      files: {
        "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { useState } from "react";

async function getCourse(id) {
  console.log("GET /courses/" + id);
  return { id, title: id === 1 ? "Algebra" : "Biology" };
}

function Details({ id }) {
  const { data } = useQuery({ queryKey: ["course", id], queryFn: () => getCourse(id), staleTime: 60_000 });
  return <h2>{data ? data.title : "…"}</h2>;
}

export default function App() {
  const [id, setId] = useState(1);
  return (
    <QueryClientProvider client={new QueryClient()}>
      <button onClick={() => setId(1)}>One</button>
      <button onClick={() => setId(2)}>Two</button>
      <Details id={id} />
    </QueryClientProvider>
  );
}
`),
      },
      expression: q('await until(() => $("h2").textContent === "Algebra"); await click(btn("Two")); await until(() => $("h2").textContent === "Biology"); await click(btn("One")); await wait(400); return String(count("GET /courses/1"));'),
      options: ["1", "2", "3", "0"],
      explanation: "For a minute the cached course counts as fresh, so coming back to it uses the cache without a request.",
    },
    {
      kind: "pageMistake",
      prompt: "Pressing Two should show Biology, but the heading stays on Algebra. Which line is wrong?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { useState } from "react";
const getCourse = async (id) => (id === 1 ? "Algebra" : "Biology");
function Details({ id }) {
  const { data } = useQuery({ queryKey: ["course"], queryFn: () => getCourse(id) });
  return <h2>{data ?? "…"}</h2>;
}
export default function App() {
  const [id, setId] = useState(1);
  return <QueryClientProvider client={new QueryClient()}><button onClick={() => setId(2)}>Two</button><Details id={id} /></QueryClientProvider>;
}
`),
      },
      wrongLine: 5,
      fixed: '  const { data } = useQuery({ queryKey: ["course", id], queryFn: () => getCourse(id) });',
      check: chk('await until(() => $("h2").textContent === "Algebra"); await click(btn("Two")); return await until(() => $("h2").textContent === "Biology");'),
      explanation: "The key doesn't include id, so both courses share one cache entry and changing id fetches nothing new. Put id in the key.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so the list of tutors loads.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

const client = new QueryClient();
const fetchTutors = async () => ["Rina", "Budi"];

function Tutors() {
  const { data, isPending } = useQuery({ [___]: ["tutors"], [___]: fetchTutors });
  if (isPending) return <p>Loading…</p>;
  return <ul>{data.map((t) => <li key={t}>{t}</li>)}</ul>;
}

export default function App() {
  return (
    <QueryClientProvider client={client}>
      <Tutors />
    </QueryClientProvider>
  );
}
`),
      },
      answers: [["queryKey"], ["queryFn"]],
      check: chk('return await until(() => document.querySelectorAll("li").length === 2);'),
      explanation: "A query needs a key (its name in the cache) and a function that returns a promise of the data.",
    },
    {
      kind: "multi",
      prompt: "Which of these does TanStack Query do for you?",
      options: [
        "Share one request between components that use the same key",
        "Retry a failed request a few times",
        "Refetch stale data when the window regains focus",
        "Store which tab of the page is selected",
      ],
      answer: [0, 1, 2],
      explanation: "Query manages server state: caching, deduplication, retries and refetching. A selected tab is client state.",
    },
    {
      kind: "choice",
      prompt: "What does `staleTime: 5 * 60_000` mean for a query?",
      options: [
        "For five minutes after fetching, the data counts as fresh and Query won't refetch it on mount or focus",
        "The data is deleted after five minutes",
        "The request times out after five minutes",
        "The query refetches every five minutes, whether used or not",
      ],
      answer: 0,
      explanation: "staleTime controls when cached data needs refreshing. Removing unused data is gcTime; polling is refetchInterval.",
    },
    {
      kind: "choice",
      prompt: "Compared with fetching in `useEffect`, what does `useQuery` save you from writing?",
      options: [
        "Loading and error state, the ignore flag for races, caching and refetching",
        "The function that fetches the data",
        "The component that shows the data",
        "The server",
      ],
      answer: 0,
      explanation: "You still write queryFn and the UI; Query handles the request's lifecycle and the cache.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const PLAN_CSS = css(`
header { display: flex; gap: 12px; align-items: baseline; border-bottom: 1px solid #e2e8f0; margin-bottom: 8px; }
li.done { text-decoration: line-through; color: #64748b; }
nav button.active { font-weight: bold; }
`) + "\n";
const STORE_0 = jsx(`
const useStudy = create((set) => ({
  tasks: [{ id: 1, text: "Read lesson 1", done: false }],
  // Step 1: an addTask(text) action
}));
`);
const STORE_1 = jsx(`
const useStudy = create((set) => ({
  tasks: [{ id: 1, text: "Read lesson 1", done: false }],
  addTask: (text) => set((s) => ({ tasks: [...s.tasks, { id: s.tasks.length + 1, text, done: false }] })),
}));
`);
const STORE_2 = jsx(`
const useStudy = create((set) => ({
  tasks: [{ id: 1, text: "Read lesson 1", done: false }],
  addTask: (text) => set((s) => ({ tasks: [...s.tasks, { id: s.tasks.length + 1, text, done: false }] })),
  toggle: (id) => set((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) })),
}));
`);
const STORE_3 = jsx(`
const useStudy = create((set) => ({
  tasks: [{ id: 1, text: "Read lesson 1", done: false }],
  filter: "all",
  addTask: (text) => set((s) => ({ tasks: [...s.tasks, { id: s.tasks.length + 1, text, done: false }] })),
  toggle: (id) => set((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) })),
  setFilter: (filter) => set({ filter }),
}));
`);
const HEAD_0 = jsx(`
function Header() {
  // Step 2: show how many tasks are left
  return (
    <header>
      <h1>Study planner</h1>
    </header>
  );
}
`);
const HEAD_2 = jsx(`
function Header() {
  const left = useStudy((s) => s.tasks.filter((t) => !t.done).length);
  return (
    <header>
      <h1>Study planner</h1>
      <span id="left">{left} left</span>
    </header>
  );
}
`);
const LIST_A = jsx(`
function TaskList() {
  const tasks = useStudy((s) => s.tasks);
  return (
    <ul>
      {tasks.map((t) => (
        <li key={t.id}>{t.text}</li>
      ))}
    </ul>
  );
}
`);
const LIST_B = jsx(`
function TaskList() {
  const tasks = useStudy((s) => s.tasks);
  const toggle = useStudy((s) => s.toggle);
  return (
    <ul>
      {tasks.map((t) => (
        <li key={t.id} className={t.done ? "done" : ""}>
          <label>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} /> {t.text}
          </label>
        </li>
      ))}
    </ul>
  );
}
`);
const LIST_C = jsx(`
function TaskList() {
  const tasks = useStudy((s) => s.tasks);
  const filter = useStudy((s) => s.filter);
  const toggle = useStudy((s) => s.toggle);
  const shown = tasks.filter((t) => (filter === "open" ? !t.done : filter === "done" ? t.done : true));
  return (
    <ul>
      {shown.map((t) => (
        <li key={t.id} className={t.done ? "done" : ""}>
          <label>
            <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} /> {t.text}
          </label>
        </li>
      ))}
    </ul>
  );
}
`);
const FILTER_0 = jsx(`
function FilterBar() {
  console.log("render FilterBar");
  // Step 3: All / Open / Done buttons
  return null;
}
`);
const FILTER_3 = jsx(`
function FilterBar() {
  console.log("render FilterBar");
  const filter = useStudy((s) => s.filter);
  const setFilter = useStudy((s) => s.setFilter);
  return (
    <nav>
      {["all", "open", "done"].map((f) => (
        <button key={f} className={f === filter ? "active" : ""} onClick={() => setFilter(f)}>
          {f[0].toUpperCase() + f.slice(1)}
        </button>
      ))}
    </nav>
  );
}
`);
const ADDTASK_0 = jsx(`
function AddTask() {
  const [text, setText] = useState("");
  function submit(e) {
    e.preventDefault();
    // Step 1: add the task through the store
    setText("");
  }
  return (
    <form onSubmit={submit}>
      <input placeholder="New task" value={text} onChange={(e) => setText(e.target.value)} />
      <button>Add</button>
    </form>
  );
}
`);
const ADDTASK_1 = jsx(`
function AddTask() {
  const addTask = useStudy((s) => s.addTask);
  const [text, setText] = useState("");
  function submit(e) {
    e.preventDefault();
    addTask(text);
    setText("");
  }
  return (
    <form onSubmit={submit}>
      <input placeholder="New task" value={text} onChange={(e) => setText(e.target.value)} />
      <button>Add</button>
    </form>
  );
}
`);
const PLAN_TOP = 'import { useState } from "react";\nimport { create } from "zustand";';
const PLAN_APP = jsx(`
export default function App() {
  return (
    <main>
      <Header />
      <FilterBar />
      <TaskList />
      <AddTask />
    </main>
  );
}
`);
const plan = (...parts: string[]) => [PLAN_TOP, ...parts, PLAN_APP].join("\n\n") + "\n";
const PLAN_0 = plan(STORE_0, HEAD_0, FILTER_0, LIST_A, ADDTASK_0);
const PLAN_1 = plan(STORE_1, HEAD_0, FILTER_0, LIST_A, ADDTASK_1);
const PLAN_2 = plan(STORE_2, HEAD_2, FILTER_0, LIST_B, ADDTASK_1);
const PLAN_3 = plan(STORE_3, HEAD_2, FILTER_3, LIST_C, ADDTASK_1);
const ADD_TASK = (t: string) => `await type($("input[placeholder='New task']"), ${JSON.stringify(t)}); await click(btn("Add"));`;

const L2: LessonSource = {
  title: "2. Client State with Zustand",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Lesson 1 took server state off your hands. What's left is client state, and most of it should stay where it is: in `useState`, as low in the tree as it can live. But some client state is needed all over the app: the items in a shopping cart, a study plan, the editor's settings. Chapter 9 shared such state with a reducer behind a context. That works, but every reader of the context re-renders on every change, and the provider must wrap everything. **Zustand** is a tiny library (about 1 KB) for exactly this job, and one of the most used state libraries in React today.",
      "",
      "**You will learn:**",
      "- where each kind of state belongs",
      "- creating a store with `create`",
      "- reading with selectors, and why they matter",
      "- actions: functions in the store that change it",
      "- the new-object selector trap",
      "",
      "## Where state belongs",
      "",
      "| State | Example | Where |",
      "| --- | --- | --- |",
      "| Server data | courses, scores | TanStack Query (lesson 1) |",
      "| Form input | the sign-up fields | React Hook Form (lesson 3) |",
      "| In the URL | the search, the page number | the router (Chapter 11) |",
      "| One component's | is this menu open | `useState` |",
      "| Shared, app-wide | cart, planner, settings | a store such as Zustand |",
      "",
      "Reaching for a global store first is a common mistake: most state isn't global, and a store full of server data ends up re-implementing what Query does.",
      "",
      "## A store",
      "",
      "```jsx",
      "import { create } from \"zustand\";",
      "",
      "const useCart = create((set) => ({",
      "  items: [],",
      "  add: (item) => set((state) => ({ items: [...state.items, item] })),",
      "  clear: () => set({ items: [] }),",
      "}));",
      "```",
      "",
      "`create` returns a **hook**. The store holds data and the **actions** that change it. `set` merges the object you give it into the state (one level deep), and like a reducer you return new arrays and objects rather than changing the old ones. No provider is needed: any component can use the hook.",
      "",
      "## Selectors",
      "",
      "```jsx",
      "const count = useCart((state) => state.items.length);   // re-renders only when the count changes",
      "const add = useCart((state) => state.add);              // actions never change, so this never re-renders",
      "```",
      "",
      "The function you pass is a **selector**: it picks what this component needs. Zustand re-renders the component only when the selected value changes (compared with `Object.is`). That's the big difference from context: a component that selects the count doesn't re-render when an item's name changes. Calling `useCart()` with no selector selects the whole state, and re-renders on every change.",
      "",
      "Below, the badge and the button each select what they need. Add items and watch the console: the button never re-renders."
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { create } from "zustand";

const useCart = create((set) => ({
  items: [],
  add: (item) => set((state) => ({ items: [...state.items, item] })),
  clear: () => set({ items: [] }),
}));

function Badge() {
  const count = useCart((s) => s.items.length);
  console.log("render Badge");
  return <p>🛒 {count}</p>;
}

function AddButton({ item }) {
  const add = useCart((s) => s.add);
  console.log("render AddButton", item);
  return <button onClick={() => add(item)}>Add {item}</button>;
}

function ClearButton() {
  const clear = useCart((s) => s.clear);
  return <button onClick={clear}>Clear</button>;
}

export default function App() {
  return (
    <main>
      <Badge />
      <AddButton item="Python Basics" /> <AddButton item="HTML and CSS" /> <ClearButton />
    </main>
  );
}
`),
      },
    },
    md(
      "## The new-object trap",
      "",
      "A selector that builds a **new** array or object each time it runs, such as `useCart((s) => s.items.filter((i) => i.paid))`, never returns the same value twice. Zustand thinks the state changed on every check, re-renders, checks again… and React stops it with \"Maximum update depth exceeded\". Select the raw pieces and compute in the component instead:",
      "",
      "```jsx",
      "const items = useCart((s) => s.items);",
      "const paid = items.filter((i) => i.paid);     // computed during render: fine",
      "```",
      "",
      "Selecting a number, a string, a boolean or something already in the store is always safe. (Zustand's `useShallow` helper also lets a selector return a new object whose values are compared one by one.)",
      "",
      "Outside components, `useCart.getState()` reads the current state and `useCart.setState(…)` changes it: handy in tests, and in code that isn't a component. Middleware adds features: `persist` saves the store to `localStorage`, `devtools` connects it to the Redux DevTools extension.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A study planner",
      intro: "You'll build a planner whose parts share one Zustand store without passing props: a form that adds tasks, a list you can tick off, a header that counts what's left, and a filter bar that doesn't re-render when tasks change. " + WEB_TAIL,
      starterFiles: { "App.jsx": PLAN_0, "styles.css": PLAN_CSS },
      steps: [
        {
          title: "An action",
          instructions: "Add an `addTask(text)` action to the store: it appends `{ id: s.tasks.length + 1, text, done: false }` to `tasks`, with `set((s) => ({ tasks: [...] }))`. In `AddTask`, select it with `useStudy((s) => s.addTask)` and call it in `submit`.",
          hints: ["`addTask: (text) => set((s) => ({ tasks: [...s.tasks, { id: s.tasks.length + 1, text, done: false }] })),`", "`const addTask = useStudy((s) => s.addTask);`"],
          codeChecks: [{ pattern: "addTask\\s*:", message: "Add an addTask action to the store" }],
          domChecks: [
            { test: chk(ADD_TASK("Practise loops") + ' return [...document.querySelectorAll("li")].map((l) => l.textContent).join() === "Read lesson 1,Practise loops";'), message: "Adding Practise loops should add it below Read lesson 1" },
          ],
          solution: { "App.jsx": PLAN_1, "styles.css": PLAN_CSS },
        },
        {
          title: "Tick off, and count",
          instructions: "Add a `toggle(id)` action that flips `done` on that task. In `TaskList`, select `toggle` too, and give each `<li>` a checkbox (`checked={t.done}`, `onChange={() => toggle(t.id)}`) and `className=\"done\"` when it's done. In `Header`, select the number of tasks not done and show it in `<span id=\"left\">` as `1 left`.",
          hints: [
            "`toggle: (id) => set((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)) })),`",
            "In Header, select a number: `useStudy((s) => s.tasks.filter((t) => !t.done).length)`. A number is safe to select; an array made by filter isn't.",
          ],
          codeChecks: [{ pattern: "toggle\\s*:", message: "Add a toggle action to the store" }],
          domChecks: [
            { test: chk('return $("#left")?.textContent === "1 left";'), message: "The header should show 1 left" },
            { test: chk('await click($("li input[type=checkbox]")); return $("#left").textContent === "0 left" && $("li").className === "done";'), message: "Ticking the task should mark it done and show 0 left" },
          ],
          solution: { "App.jsx": PLAN_2, "styles.css": PLAN_CSS },
        },
        {
          title: "Filter, without extra renders",
          instructions: "Add `filter: \"all\"` and a `setFilter(filter)` action to the store. Make `FilterBar` show `All`, `Open` and `Done` buttons that set it. `TaskList` selects `tasks` and `filter` separately and filters during render. `FilterBar` must select only `filter` and `setFilter`, so adding a task doesn't re-render it (it logs each render).",
          hints: [
            "`setFilter: (filter) => set({ filter }),`",
            "In TaskList: `const shown = tasks.filter((t) => (filter === \"open\" ? !t.done : filter === \"done\" ? t.done : true));`",
            "Don't select `s.tasks.filter(...)`: a new array every time makes Zustand loop.",
          ],
          codeChecks: [{ pattern: "setFilter\\s*:", message: "Add a setFilter action to the store" }],
          domChecks: [
            { test: chk('await click($("li input[type=checkbox]")); await click(btn("Open")); const open = document.querySelectorAll("li").length; await click(btn("Done")); const done = document.querySelectorAll("li").length; await click(btn("All")); return open === 0 && done === 1 && document.querySelectorAll("li").length === 1;'), message: "With the task done, Open should show no tasks, Done one, All one" },
            { test: chk('const n = count("render FilterBar"); ' + ADD_TASK("Revise") + ' return document.querySelectorAll("li").length === 2 && count("render FilterBar") === n;'), message: "Adding a task shouldn't re-render FilterBar" },
          ],
          solution: { "App.jsx": PLAN_3, "styles.css": PLAN_CSS },
        },
      ],
    },
    md(
      "Compare this with the cart in Chapter 9: no provider, no `dispatch`, and each component re-renders only for the slice it selected. Chapter 9's reducer + context is still a fine choice for state shared by one part of the page; a store earns its place when many distant components read and write the same state."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "choice",
      prompt: "What does Zustand's `create(…)` return?",
      options: ["A hook that components call to read the store", "A provider component to wrap the app", "A reducer function", "A context object"],
      answer: 0,
      explanation: "create returns a hook such as useCart; no provider is needed.",
      hints: ["How do components use the store?", "Is a provider needed?"],
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses \"+1\" three times. What does the `<p>` show then?",
      files: {
        "App.jsx": jsx(`
import { create } from "zustand";

const useCounter = create((set) => ({
  count: 0,
  inc: () => set((s) => ({ count: s.count + 1 })),
}));

function Display() {
  const count = useCounter((s) => s.count);
  return <p>{count}</p>;
}

function Plus() {
  const inc = useCounter((s) => s.inc);
  return <button onClick={inc}>+1</button>;
}

export default function App() {
  return (
    <>
      <Display />
      <Plus />
    </>
  );
}
`),
      },
      expression: q('for (let i = 0; i < 3; i++) await click(btn("+1")); return $("p").textContent;'),
      options: ["3", "0", "1", "6"],
      explanation: "Both components use the same store without any props: Plus changes it, Display reads it.",
      hints: ["Is the store shared?", "What does inc do each time?"],
    },
    {
      kind: "choice",
      prompt: "Where does the list of courses loaded from the server belong?",
      options: ["In TanStack Query's cache", "In a Zustand store", "In useState at the top of the app", "In localStorage"],
      answer: 0,
      explanation: "It's server state: Query caches, shares and refreshes it. A store would have to re-implement all that.",
      hints: ["Is it client or server state?", "Lesson 1."],
    },
    {
      kind: "output",
      code: js(`
let state = { name: "Ana", tasks: ["read"] };
function set(partial) {
  state = { ...state, ...partial };
}
set({ tasks: [...state.tasks, "write"] });
console.log(state.name, state.tasks.length);
`),
      options: ["Ana 2", "undefined 2", "Ana 1", "undefined 1"],
      explanation: "Like Zustand's set, the partial object is merged into the state, so name stays.",
      hints: ["Is name in the partial?", "What does the spread keep?"],
    },
    {
      kind: "choice",
      prompt: "A component calls `useCart((s) => s.items.length)`. When does it re-render because of the store?",
      options: ["Only when the number of items changes", "Whenever anything in the store changes", "Never", "Only when the page reloads"],
      answer: 0,
      explanation: "Zustand compares the selected value with Object.is and re-renders only when it changes.",
      hints: ["What does the selector pick?", "What does Zustand compare?"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Rename\". What does the console show for that click?",
      files: {
        "App.jsx": jsx(`
import { create } from "zustand";

const useProfile = create((set) => ({
  name: "Ana",
  points: 10,
  rename: () => set({ name: "Budi" }),
}));

function Name() {
  console.log("render Name");
  return <p>{useProfile((s) => s.name)}</p>;
}

function Points() {
  console.log("render Points");
  return <p>{useProfile((s) => s.points)}</p>;
}

function Rename() {
  return <button onClick={useProfile((s) => s.rename)}>Rename</button>;
}

export default function App() {
  return (
    <>
      <Name />
      <Points />
      <Rename />
    </>
  );
}
`),
      },
      expression: q('const n = logs.length; await click(btn("Rename")); return lines().slice(n).join("\\n");'),
      options: ["render Name", "render Name\nrender Points", "render Points", "(nothing)"],
      explanation: "Only the selected name changed. Points selects points, which is the same, so it doesn't re-render.",
    },
    {
      kind: "pageQuery",
      prompt: "`Panel` calls the store hook with no selector. The checker presses \"Tick\". What does the console show for that click?",
      files: {
        "App.jsx": jsx(`
import { create } from "zustand";

const useApp = create((set) => ({
  theme: "light",
  ticks: 0,
  tick: () => set((s) => ({ ticks: s.ticks + 1 })),
}));

function Panel() {
  const { theme } = useApp();
  console.log("render Panel");
  return <p>{theme}</p>;
}

function Tick() {
  return <button onClick={useApp((s) => s.tick)}>Tick</button>;
}

export default function App() {
  return (
    <>
      <Panel />
      <Tick />
    </>
  );
}
`),
      },
      expression: q('const n = logs.length; await click(btn("Tick")); return lines().slice(n).join("\\n");'),
      options: ["render Panel", "(nothing)", "render Panel\nrender Panel", "render Tick"],
      explanation: "Without a selector the component selects the whole state, a new object after every set, so it re-renders on any change even though it only uses theme.",
    },
    {
      kind: "pageMistake",
      prompt: "The page should list the open tasks, but it crashes as soon as it loads. Which line is wrong?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { create } from "zustand";
const useTasks = create(() => ({
  tasks: [{ id: 1, text: "Read", done: false }, { id: 2, text: "Write", done: true }],
}));
export default function App() {
  const open = useTasks((s) => s.tasks.filter((t) => !t.done));
  return <ul>{open.map((t) => <li key={t.id}>{t.text}</li>)}</ul>;
}
`),
      },
      wrongLine: 6,
      fixed: "  const open = useTasks((s) => s.tasks).filter((t) => !t.done);",
      check: chk('return [...document.querySelectorAll("li")].map((l) => l.textContent).join() === "Read";'),
      explanation: "The selector makes a new array every time it runs, so Zustand sees a change on every check and React stops the endless re-rendering. Select tasks and filter in the component.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so pressing the button turns dark mode on.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { create } from "zustand";

const useTheme = create(([___]) => ({
  dark: false,
  toggle: () => [___]((s) => ({ dark: !s.dark })),
}));

export default function App() {
  const dark = useTheme((s) => s.dark);
  const toggle = useTheme((s) => s.toggle);
  return <button onClick={toggle}>{dark ? "Dark" : "Light"}</button>;
}
`),
      },
      answers: [["set"], ["set"]],
      check: chk('await click($("button")); return $("button").textContent === "Dark";'),
      explanation: "create passes set to your function; actions call it with the change.",
    },
    {
      kind: "multi",
      prompt: "Which of these are good candidates for a Zustand store?",
      options: [
        "A shopping cart used by the header, the product pages and the checkout",
        "Editor settings read by many panels",
        "Whether one dropdown is open",
        "Course data fetched from the server",
      ],
      answer: [0, 1],
      explanation: "Stores are for client state that many components share. One component's dropdown belongs in useState; server data belongs in Query.",
    },
    {
      kind: "choice",
      prompt: "How does a Zustand store differ from Chapter 9's reducer + context?",
      options: [
        "No provider is needed, and each component re-renders only when the slice it selected changes",
        "A store can't hold arrays",
        "A store can only be read by one component",
        "Context is faster for app-wide state",
      ],
      answer: 0,
      explanation: "Context re-renders every reader on any change; Zustand compares each component's selected value.",
    },
    {
      kind: "pageQuery",
      prompt: "A plain function, not a component, changes the store with `setState`. What does the `<p>` show after the checker presses \"Reset\"?",
      files: {
        "App.jsx": jsx(`
import { create } from "zustand";

const useScore = create(() => ({ score: 42 }));

function resetScore() {
  useScore.setState({ score: 0 });
}

export default function App() {
  const score = useScore((s) => s.score);
  return (
    <>
      <p>Score: {score}</p>
      <button onClick={resetScore}>Reset</button>
    </>
  );
}
`),
      },
      expression: q('await click(btn("Reset")); return $("p").textContent;'),
      options: ["Score: 0", "Score: 42", "Score: ", "Score: undefined"],
      explanation: "useScore.setState changes the store from anywhere; components that select score re-render.",
    },
    {
      kind: "choice",
      prompt: "Which selector is safe to use as it is?",
      options: [
        "useCart((s) => s.items.length)",
        "useCart((s) => s.items.filter((i) => i.paid))",
        "useCart((s) => ({ items: s.items, total: s.total }))",
        "useCart((s) => [...s.items])",
      ],
      answer: 0,
      explanation: "A number is compared by value. The others build a new array or object every time, so they never look equal.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const FORM_CSS = css(`
form { display: grid; gap: 8px; max-width: 320px; }
label { display: grid; gap: 2px; }
.error { color: #dc2626; margin: 0; font-size: 0.9em; }
`) + "\n";
const SIGN_TOP = jsx(`
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

// A pretend server: one email is already registered.
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function signUp(data) {
  console.log("POST /signup", data.email);
  await delay(150);
  if (data.email === "ana@example.com") return { ok: false, field: "email", message: "That email is already registered" };
  return { ok: true };
}
`);
const SCHEMA_0 = "// Step 2: a Zod schema for the form";
const SCHEMA_2 = jsx(`
const schema = z.object({
  name: z.string().min(2, "Name needs at least 2 letters"),
  email: z.email("Enter a valid email"),
});
`);
const signApp = (hook: string, submit: string, nameIn: string, emailIn: string, nameErr: string, emailErr: string, button: string) =>
  jsx(`
export default function App() {
  const [welcome, setWelcome] = useState(null);
${hook}
${submit}
  if (welcome) return <p id="welcome">Welcome, {welcome}!</p>;
  return (
    <form onSubmit={onSubmit}>
      <label>
        Name
        ${nameIn}
      </label>
${nameErr}
      <label>
        Email
        ${emailIn}
      </label>
${emailErr}
${button}
    </form>
  );
}
`);
const SIGN_0 = [SIGN_TOP, SCHEMA_0, signApp("  // Step 1: useForm, register and handleSubmit", "  const onSubmit = (e) => e.preventDefault();", '<input name="name" />', '<input name="email" />', "", "", "      <button>Sign up</button>")].join("\n\n") + "\n";
const SIGN_1 = [SIGN_TOP, SCHEMA_0, signApp("  const { register, handleSubmit } = useForm();", "  const onSubmit = handleSubmit((data) => setWelcome(data.name));", '<input {...register("name")} />', '<input {...register("email")} />', "", "", "      <button>Sign up</button>")].join("\n\n") + "\n";
const NAME_ERR = '      {errors.name && <p className="error" id="name-error">{errors.name.message}</p>}';
const EMAIL_ERR = '      {errors.email && <p className="error" id="email-error">{errors.email.message}</p>}';
const SIGN_2 = [
  SIGN_TOP,
  SCHEMA_2,
  signApp(
    "  const {\n    register,\n    handleSubmit,\n    formState: { errors },\n  } = useForm({ resolver: zodResolver(schema) });",
    "  const onSubmit = handleSubmit((data) => setWelcome(data.name));",
    '<input {...register("name")} />',
    '<input {...register("email")} />',
    NAME_ERR,
    EMAIL_ERR,
    "      <button>Sign up</button>"
  ),
].join("\n\n") + "\n";
const SIGN_3 = [
  SIGN_TOP,
  SCHEMA_2,
  signApp(
    "  const {\n    register,\n    handleSubmit,\n    setError,\n    formState: { errors, isSubmitting },\n  } = useForm({ resolver: zodResolver(schema) });",
    "  const onSubmit = handleSubmit(async (data) => {\n    const result = await signUp(data);\n    if (result.ok) setWelcome(data.name);\n    else setError(result.field, { message: result.message });\n  });",
    '<input {...register("name")} />',
    '<input {...register("email")} />',
    NAME_ERR,
    EMAIL_ERR,
    '      <button disabled={isSubmitting}>{isSubmitting ? "Signing up…" : "Sign up"}</button>'
  ),
].join("\n\n") + "\n";
const FILL = (name: string, email: string) => `await type($("input[name=name]"), ${JSON.stringify(name)}); await type($("input[name=email]"), ${JSON.stringify(email)});`;

const L3: LessonSource = {
  title: "3. Forms with React Hook Form and Zod",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Chapter 7 built forms with a `useState` per field and `value`/`onChange` on every input. For a sign-up form with eight fields, rules for each, error messages, a disabled button while sending and errors coming back from the server, that's a lot of code, and every keystroke re-renders the whole form. **React Hook Form** handles the form's state and submission, and **Zod** describes the rules for the data in one schema. They're the usual pair in React apps today, and Zod schemas come back in Courses B and C to check data on the server too.",
      "",
      "**You will learn:**",
      "- controlled and uncontrolled inputs",
      "- `useForm`, `register` and `handleSubmit`",
      "- describing valid data with a Zod schema",
      "- showing errors with `formState.errors`",
      "- `isSubmitting`, and errors from the server with `setError`",
      "",
      "## Controlled and uncontrolled inputs",
      "",
      "A **controlled** input gets its value from React state (`value={name}` + `onChange`): React is the source of truth, and every keystroke is a render. An **uncontrolled** input keeps its own value in the DOM, like plain HTML, and you read it when you need it (`defaultValue` sets the starting value). React Hook Form uses uncontrolled inputs: typing doesn't re-render your component, which keeps big forms fast.",
      "",
      "## useForm",
      "",
      "```jsx",
      "import { useForm } from \"react-hook-form\";",
      "",
      "const { register, handleSubmit } = useForm();",
      "",
      "<form onSubmit={handleSubmit((data) => console.log(data))}>",
      "  <input {...register(\"email\")} />      {/* { email: \"…\" } in data */}",
      "  <button>Send</button>",
      "</form>",
      "```",
      "",
      "`register(\"email\")` returns the props that connect an input to the form (`name`, `ref`, `onChange`, `onBlur`): spread them onto the input. `handleSubmit(fn)` returns a submit handler that calls `preventDefault`, validates, and calls `fn` with the values only if they're valid.",
      "",
      "## Zod schemas",
      "",
      "A **schema** describes what valid data looks like:",
      "",
      "```js",
      "import { z } from \"zod\";",
      "",
      "const signUpSchema = z.object({",
      "  name: z.string().min(2, \"Name needs at least 2 letters\"),",
      "  email: z.email(\"Enter a valid email\"),",
      "  age: z.coerce.number().int().min(12, \"You must be 12 or older\"),",
      "});",
      "",
      "signUpSchema.parse(data);        // returns the data, or throws a ZodError listing every problem",
      "signUpSchema.safeParse(data);    // { success: true, data } or { success: false, error }",
      "```",
      "",
      "With TypeScript, `z.infer<typeof signUpSchema>` gives you the matching type for free: one definition for the rules and the type. Run this one and read the output:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2, "Name needs at least 2 letters"),
  email: z.email("Enter a valid email"),
  age: z.coerce.number().int().min(12, "You must be 12 or older"),
});

const good = schema.safeParse({ name: "Ana", email: "ana@example.com", age: "14" });
console.log(good.success, good.data);

const bad = schema.safeParse({ name: "A", email: "nope", age: "9" });
console.log(bad.success);
for (const issue of bad.error.issues) console.log(issue.path.join("."), "→", issue.message);

export default function App() {
  return <p>Open the console to see what Zod returned.</p>;
}
`),
      },
    },
    md(
      "Notice `age: \"14\"` came back as the number 14: `z.coerce.number()` converts first, which is what you want for form inputs, whose values are always strings.",
      "",
      "## Putting them together",
      "",
      "```jsx",
      "import { zodResolver } from \"@hookform/resolvers/zod\";",
      "",
      "const { register, handleSubmit, formState: { errors, isSubmitting } } =",
      "  useForm({ resolver: zodResolver(signUpSchema) });",
      "",
      "<input {...register(\"email\")} />",
      "{errors.email && <p className=\"error\">{errors.email.message}</p>}",
      "```",
      "",
      "The **resolver** validates the values with your schema on submit (and, after the first submit, again as the user fixes each field). `errors` holds a message per invalid field. `isSubmitting` is true while an async submit handler runs: disable the button with it so nobody sends the form twice. And when the server rejects something the schema couldn't know about, such as an email that's already registered, `setError(\"email\", { message })` shows it next to the field, like any other error.",
      "",
      "## Guided exercise"
    ),
    {
      kind: "webGuided",
      title: "A sign-up form",
      intro: "You'll turn a bare form into a real sign-up form: React Hook Form collects the fields, a Zod schema checks them and explains what's wrong, and a pretend server's answer appears next to the right field. " + WEB_TAIL,
      starterFiles: { "App.jsx": SIGN_0, "styles.css": FORM_CSS },
      steps: [
        {
          title: "Register the fields",
          instructions: "Call `useForm()` and take `register` and `handleSubmit`. Spread `register(\"name\")` and `register(\"email\")` onto the two inputs (in place of their `name` attributes). Make `onSubmit` `handleSubmit((data) => setWelcome(data.name))`.",
          hints: ["`const { register, handleSubmit } = useForm();`", "`<input {...register(\"name\")} />`", "handleSubmit calls preventDefault for you."],
          codeChecks: [
            { pattern: "useForm\\(", message: "Call useForm()" },
            { pattern: "register\\(\\s*[\"']name[\"']\\s*\\)", message: "Register the name input with register(\"name\")" },
          ],
          domChecks: [
            { test: chk(FILL("Ana", "ana@mail.test") + ' await click(btn("Sign up")); return await until(() => $("#welcome")?.textContent === "Welcome, Ana!");'), message: "Signing up as Ana should show Welcome, Ana!" },
          ],
          solution: { "App.jsx": SIGN_1, "styles.css": FORM_CSS },
        },
        {
          title: "Validate with Zod",
          instructions: "Replace the comment with a schema: `name` is a string of at least 2 letters (`\"Name needs at least 2 letters\"`), `email` is `z.email(\"Enter a valid email\")`. Pass `resolver: zodResolver(schema)` to `useForm`, take `formState: { errors }`, and under each label show its message: `<p className=\"error\" id=\"name-error\">` and `id=\"email-error\"`, only when there's an error.",
          hints: [
            "`const schema = z.object({ name: z.string().min(2, \"Name needs at least 2 letters\"), email: z.email(\"Enter a valid email\") });`",
            "`useForm({ resolver: zodResolver(schema) })`",
            "`{errors.name && <p className=\"error\" id=\"name-error\">{errors.name.message}</p>}`",
          ],
          codeChecks: [
            { pattern: "z\\.object\\(", message: "Describe the form with z.object(...)" },
            { pattern: "zodResolver\\(\\s*schema\\s*\\)", message: "Pass resolver: zodResolver(schema) to useForm" },
          ],
          domChecks: [
            { test: chk(FILL("A", "nope") + ' await click(btn("Sign up")); return await until(() => $("#name-error")?.textContent === "Name needs at least 2 letters" && $("#email-error")?.textContent === "Enter a valid email") && !$("#welcome");'), message: "A one-letter name and the email nope should show both error messages, and no welcome" },
            { test: chk(FILL("Ana", "ana@mail.test") + ' await click(btn("Sign up")); return await until(() => $("#welcome")?.textContent === "Welcome, Ana!");'), message: "Fixing both fields should sign up" },
          ],
          solution: { "App.jsx": SIGN_2, "styles.css": FORM_CSS },
        },
        {
          title: "The server's answer",
          instructions: "Make the submit handler `async`: `const result = await signUp(data);`. If `result.ok`, welcome them; otherwise call `setError(result.field, { message: result.message })`. Take `isSubmitting` from `formState`, and while it's true, disable the button and make it say `Signing up…`.",
          hints: [
            "`formState: { errors, isSubmitting }` and `setError` both come from useForm.",
            "`handleSubmit(async (data) => { const result = await signUp(data); ... })`",
            "`<button disabled={isSubmitting}>{isSubmitting ? \"Signing up…\" : \"Sign up\"}</button>`",
          ],
          codeChecks: [
            { pattern: "setError\\(", message: "Show the server's error with setError" },
            { pattern: "isSubmitting", message: "Use isSubmitting for the button" },
          ],
          domChecks: [
            { test: chk(FILL("Ana", "ana@example.com") + ' await click(btn("Sign up")); return await until(() => btn("Signing up…")?.disabled === true, 1500);'), message: "While the form is being sent, the button should say Signing up… and be disabled" },
            { test: chk('return await until(() => $("#email-error")?.textContent === "That email is already registered") && !$("#welcome");'), message: "ana@example.com should show That email is already registered under the email" },
          ],
          solution: { "App.jsx": SIGN_3, "styles.css": FORM_CSS },
        },
      ],
    },
    md(
      "In Course B the same Zod schema checks the request on the server. Validating in the browser is for the user's convenience; validating on the server is for safety, because anyone can send a request without your form."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "choice",
      prompt: "What makes an input controlled?",
      options: [
        "React state gives it its value (value={…}) and onChange updates that state",
        "It has a name attribute",
        "It's inside a <form>",
        "It uses defaultValue",
      ],
      answer: 0,
      explanation: "Controlled: React is the source of truth. Uncontrolled: the DOM keeps the value (defaultValue only sets where it starts).",
      hints: ["Who holds the current value?", "What does defaultValue do?"],
    },
    {
      kind: "pageQuery",
      prompt: "What does the `<p>` show?",
      files: {
        "App.jsx": jsx(`
import { z } from "zod";

const Score = z.number().int().min(0).max(100);
const results = [50, 101, 7.5, "80"].map((v) => Score.safeParse(v).success);

export default function App() {
  return <p>{results.join(" ")}</p>;
}
`),
      },
      expression: '$("p").textContent',
      options: ["true false false false", "true false true true", "true true false false", "true false false true"],
      explanation: "101 is over the max, 7.5 isn't an integer, and \"80\" is a string, not a number (z.coerce.number() would convert it).",
      hints: ["Check each value against every rule.", "Is \"80\" a number?"],
    },
    {
      kind: "choice",
      prompt: "What does `{...register(\"email\")}` do to an input?",
      options: [
        "Spreads the props (name, ref, onChange, onBlur) that connect the input to the form",
        "Makes the input required",
        "Turns the input into a controlled input with useState",
        "Sends the email to the server",
      ],
      answer: 0,
      explanation: "register returns the props React Hook Form needs to track and read that field.",
      hints: ["register returns an object.", "Why spread it?"],
    },
    {
      kind: "pageQuery",
      prompt: "The checker types \"Ana\" in the box and presses \"Save\". What does the `<p>` show then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";
import { useForm } from "react-hook-form";

export default function App() {
  const [saved, setSaved] = useState("nothing");
  const { register, handleSubmit } = useForm({ defaultValues: { nickname: "" } });
  return (
    <form onSubmit={handleSubmit((data) => setSaved(JSON.stringify(data)))}>
      <input {...register("nickname")} />
      <button>Save</button>
      <p>{saved}</p>
    </form>
  );
}
`),
      },
      expression: q('await type($("input"), "Ana"); await click(btn("Save")); await until(() => $("p").textContent !== "nothing"); return $("p").textContent;'),
      options: ['{"nickname":"Ana"}', "nothing", '{"nickname":""}', '{"name":"Ana"}'],
      explanation: "handleSubmit reads every registered field and passes them to your function as one object, keyed by the registered names.",
      hints: ["Which name was registered?", "What does handleSubmit pass?"],
    },
    {
      kind: "choice",
      prompt: "Why validate on the server too, when the form already uses a Zod schema?",
      options: [
        "Anyone can send a request without your form, so the server can't trust what arrives",
        "Browser validation doesn't work on phones",
        "Zod only runs on servers",
        "It makes the form load faster",
      ],
      answer: 0,
      explanation: "Browser validation is for the user's convenience; server validation is for safety. A shared schema does both.",
      hints: ["Who can send requests to your server?", "Can a browser check be skipped?"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Join\" without typing anything. What does the `<p>` show once validation has run?",
      files: {
        "App.jsx": jsx(`
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({ code: z.string().length(6, "The class code has 6 characters") });

export default function App() {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });
  return (
    <form onSubmit={handleSubmit(() => {})}>
      <input {...register("code")} />
      <button>Join</button>
      <p>{errors.code?.message ?? "No errors"}</p>
    </form>
  );
}
`),
      },
      expression: q('await click(btn("Join")); await until(() => $("p").textContent !== "No errors"); return $("p").textContent;'),
      options: ["The class code has 6 characters", "No errors", "Required", "undefined"],
      explanation: "The empty string fails .length(6), so the resolver puts the schema's message in errors.code.",
    },
    {
      kind: "pageQuery",
      prompt: "The checker types \"9\" for the age and presses \"Check\". What does the `<p>` show then?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";
import { z } from "zod";

const schema = z.object({ age: z.coerce.number().min(12, "You must be 12 or older") });

export default function App() {
  const [result, setResult] = useState("");
  function check(e) {
    e.preventDefault();
    const parsed = schema.safeParse({ age: e.target.age.value });
    setResult(parsed.success ? "OK: " + typeof parsed.data.age : parsed.error.issues[0].message);
  }
  return (
    <form onSubmit={check}>
      <input name="age" />
      <button>Check</button>
      <p>{result}</p>
    </form>
  );
}
`),
      },
      expression: q('await type($("input"), "9"); await click(btn("Check")); return $("p").textContent;'),
      options: ["You must be 12 or older", "OK: number", "OK: string", "Expected number, received string"],
      explanation: "z.coerce.number() turns \"9\" into 9 first, then .min(12) fails with its message.",
    },
    {
      kind: "pageQuery",
      prompt: "The input is registered with React Hook Form and the component logs each render. The checker types \"hello\" (one change). How many times has \"render\" been logged in total?",
      files: {
        "App.jsx": jsx(`
import { useForm } from "react-hook-form";

export default function App() {
  const { register } = useForm();
  console.log("render");
  return <input {...register("note")} />;
}
`),
      },
      expression: q('await type($("input"), "hello"); await wait(100); return String(count("render"));'),
      options: ["1", "2", "6", "0"],
      explanation: "Registered inputs are uncontrolled: the DOM keeps the value, so typing doesn't re-render the component. A controlled input would have rendered again.",
    },
    {
      kind: "pageMistake",
      prompt: "Pressing Save should show the city that was typed, but it shows undefined. Which line is wrong?",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";
import { useForm } from "react-hook-form";
export default function App() {
  const [city, setCity] = useState("");
  const { register, handleSubmit } = useForm();
  return (
    <form onSubmit={handleSubmit((data) => setCity(String(data.city)))}>
      <input name="city" /><button>Save</button><p>{city}</p>
    </form>
  );
}
`),
      },
      wrongLine: 8,
      fixed: '      <input {...register("city")} /><button>Save</button><p>{city}</p>',
      check: chk('await type($("input"), "Bandung"); await click(btn("Save")); return await until(() => $("p").textContent === "Bandung");'),
      explanation: "A plain name attribute isn't enough: React Hook Form only knows about fields you register.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so the form is checked with the schema and shows its message.",
      file: "App.jsx",
      files: {
        "App.jsx": jsx(`
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({ title: z.string().min(1, "Give the note a title") });

export default function App() {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: [___](schema) });
  return (
    <form onSubmit={handleSubmit(() => {})}>
      <input {...register("title")} />
      <button>Save</button>
      {errors.title && <p>{errors.title.[___]}</p>}
    </form>
  );
}
`),
      },
      answers: [["zodResolver"], ["message"]],
      check: chk('await click(btn("Save")); return await until(() => $("p")?.textContent === "Give the note a title");'),
      explanation: "zodResolver(schema) connects the schema to the form; each error has a message.",
    },
    {
      kind: "multi",
      prompt: "Which of these does `handleSubmit(onValid)` do?",
      options: [
        "Calls preventDefault on the submit event",
        "Validates the values (with the resolver, if there is one)",
        "Calls onValid with the values only when they're valid",
        "Sends the form to the server",
      ],
      answer: [0, 1, 2],
      explanation: "Sending is up to your onValid function; handleSubmit stops the page reload, validates and hands you clean data.",
    },
    {
      kind: "choice",
      prompt: "The server says the username is taken. How do you show that next to the username field?",
      options: [
        "setError(\"username\", { message: \"That username is taken\" })",
        "Add the username to the Zod schema's list of forbidden values",
        "throw new Error in the submit handler",
        "alert(\"That username is taken\")",
      ],
      answer: 0,
      explanation: "setError puts a message in errors for that field, shown just like a validation error.",
    },
    {
      kind: "choice",
      prompt: "In TypeScript, how do you get the type of the data a Zod schema accepts?",
      options: ["type SignUp = z.infer<typeof signUpSchema>", "type SignUp = typeof signUpSchema", "type SignUp = z.object<SignUp>", "You must write the type by hand"],
      answer: 0,
      explanation: "z.infer turns the schema into the matching type, so the rules and the type never disagree.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const CARD_APP = jsx(`
import { useState } from "react";

export function CourseCard({ course, onEnroll }) {
  const [enrolled, setEnrolled] = useState(false);
  function enroll() {
    setEnrolled(true);
    onEnroll(course.id);
  }
  return (
    <article>
      <h2>{course.title}</h2>
      <p>{course.lessons} lessons</p>
      <button disabled={enrolled} onClick={enroll}>
        {enrolled ? "Enrolled ✓" : "Enroll"}
      </button>
    </article>
  );
}

export default function App() {
  return <CourseCard course={{ id: 7, title: "Python Basics", lessons: 8 }} onEnroll={(id) => console.log("enrolled in", id)} />;
}
`) + "\n";
const T_TOP = jsx(`
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CourseCard } from "./App";

const course = { id: 7, title: "Python Basics", lessons: 8 };
`);
const T1 = jsx(`
test("shows the title and lesson count", () => {
  render(<CourseCard course={course} onEnroll={() => {}} />);
  expect(screen.getByRole("heading", { name: "Python Basics" })).toBeInTheDocument();
  expect(screen.getByText("8 lessons")).toBeInTheDocument();
});
`);
const T2 = jsx(`
test("enrolling disables the button", async () => {
  const user = userEvent.setup();
  render(<CourseCard course={course} onEnroll={() => {}} />);
  await user.click(screen.getByRole("button", { name: "Enroll" }));
  expect(screen.getByRole("button", { name: "Enrolled ✓" })).toBeDisabled();
});
`);
const T3 = jsx(`
test("tells the parent which course", async () => {
  const user = userEvent.setup();
  const onEnroll = vi.fn();
  render(<CourseCard course={course} onEnroll={onEnroll} />);
  await user.click(screen.getByRole("button", { name: "Enroll" }));
  expect(onEnroll).toHaveBeenCalledWith(7);
});
`);
const testFile = (...tests: string[]) => [T_TOP, ...tests].join("\n\n") + "\n";
const TEST_0 = testFile("// Step 1: your first test goes here");
const TEST_1 = testFile(T1);
const TEST_2 = testFile(T1, T2);
const TEST_3 = testFile(T1, T2, T3);
const card = (test: string) => ({ "App.jsx": CARD_APP, "App.test.jsx": test });

const L4: LessonSource = {
  title: "4. Components at Scale, and Testing",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A small app is a handful of components in one folder. A real one has hundreds, written by several people over years. This lesson is about keeping that manageable: patterns for components that are flexible without a pile of props, a folder layout that scales, design systems, and automated tests that tell you when a change broke something, before a student does.",
      "",
      "**You will learn:**",
      "- composition and compound components",
      "- controlled and uncontrolled components",
      "- organising files by feature",
      "- design systems and headless component libraries",
      "- testing components with React Testing Library",
      "",
      "## Composition and compound components",
      "",
      "A component that grows a prop for every variation (`showIcon`, `iconPosition`, `footerText`, `footerAlign`…) is hard to use and harder to change. **Composition** is the alternative: accept `children` (or other elements as props) and let the caller put whatever they need inside.",
      "",
      "**Compound components** take this further: a set of components that work together and share state through a context, like `<select>` and `<option>` in HTML. The caller arranges the pieces; the parent coordinates them:"
    ),
    {
      kind: "web",
      mode: "react",
      files: {
        "App.jsx": jsx(`
import { createContext, useContext, useState } from "react";

const TabsContext = createContext(null);

function Tabs({ defaultValue, children }) {
  const [value, setValue] = useState(defaultValue);
  return <TabsContext value={{ value, setValue }}>{children}</TabsContext>;
}

function TabList({ children }) {
  return <div role="tablist">{children}</div>;
}

function Tab({ value, children }) {
  const tabs = useContext(TabsContext);
  return (
    <button role="tab" aria-selected={tabs.value === value} onClick={() => tabs.setValue(value)}>
      {children}
    </button>
  );
}

function TabPanel({ value, children }) {
  const tabs = useContext(TabsContext);
  return tabs.value === value ? <div role="tabpanel">{children}</div> : null;
}

// Each piece goes where the caller wants it
export default function App() {
  return (
    <Tabs defaultValue="lessons">
      <TabList>
        <Tab value="lessons">Lessons</Tab>
        <Tab value="quizzes">Quizzes</Tab>
      </TabList>
      <TabPanel value="lessons">8 lessons, 4 weeks</TabPanel>
      <TabPanel value="quizzes">2 tests, 8 quizzes</TabPanel>
    </Tabs>
  );
}
`),
        "styles.css": css(`
[role="tab"] { border: none; background: none; padding: 6px 10px; border-bottom: 2px solid transparent; }
[role="tab"][aria-selected="true"] { border-color: #2563eb; color: #2563eb; }
[role="tabpanel"] { padding: 10px 4px; }
`) + "\n",
      },
    },
    md(
      "## Controlled and uncontrolled components",
      "",
      "The same idea as inputs (lesson 3) applies to your own components. `Tabs` above is **uncontrolled**: it keeps the selected tab itself, and `defaultValue` only sets where it starts. A **controlled** version takes `value` and `onValueChange` props instead, so the parent owns the state (to keep the tab in the URL, say). Good reusable components often support both: if `value` is passed, use it; otherwise keep their own state.",
      "",
      "## Organising files",
      "",
      "Group files by **feature**, not by kind. Instead of one `components/` folder with 200 files and a `hooks/` folder with 80, each feature keeps its pieces together:",
      "",
      "```text",
      "src/",
      "  features/",
      "    courses/",
      "      api.ts            the queries and mutations for courses",
      "      CourseCard.tsx",
      "      CourseCard.test.tsx",
      "      useCourses.ts",
      "    planner/",
      "      store.ts          the Zustand store",
      "      TaskList.tsx",
      "  components/ui/       shared building blocks: Button, Dialog, Tabs",
      "  lib/                 helpers used everywhere",
      "```",
      "",
      "Deleting or changing a feature then touches one folder, and a test sits next to the file it tests. (Next.js adds its own `app/` folder for routes, Chapter 11.)",
      "",
      "## Design systems",
      "",
      "A **design system** is the shared language of an app's interface: **tokens** (the colours, spacing and fonts, as CSS variables or Tailwind's theme) and **components** built from them (Button, Field, Dialog, Tabs), with documentation of when to use each, often in a tool such as Storybook. It's how a team of ten keeps every button looking and behaving the same.",
      "",
      "The hard part of components like dialogs, menus and tabs isn't the look but the behaviour: keyboard navigation, focus, screen-reader labels. **Headless** libraries such as Radix UI and React Aria provide that behaviour with no styling, and you add your own. **shadcn/ui** goes one step further: it copies ready-made, Tailwind-styled components built on Radix into your project, so you own and can change the code.",
      "",
      "## Testing components",
      "",
      "Tests come in layers. **Unit tests** check plain functions (a reducer, a schema). **Component tests** render a component and use it like a user would. **End-to-end tests** (Playwright, Cypress) drive the whole app in a real browser. You'll write the middle kind with **Vitest** (the test runner) and **React Testing Library**:",
      "",
      "```jsx",
      "import { render, screen } from \"@testing-library/react\";",
      "import userEvent from \"@testing-library/user-event\";",
      "",
      "test(\"adds a task\", async () => {",
      "  const user = userEvent.setup();",
      "  render(<Planner />);",
      "  await user.type(screen.getByLabelText(\"New task\"), \"Revise\");",
      "  await user.click(screen.getByRole(\"button\", { name: \"Add\" }));",
      "  expect(screen.getByText(\"Revise\")).toBeInTheDocument();",
      "});",
      "```",
      "",
      "Testing Library's rule: **test what the user sees, not how the component works inside**. Find elements the way a user (or a screen reader) would, in this order of preference: `getByRole` (a button named \"Add\"), `getByLabelText`, `getByText`, and only as a last resort `getByTestId`. Then a test keeps passing when you refactor the inside, and fails when the user would notice.",
      "",
      "- `getBy…` throws if the element isn't there; `queryBy…` returns `null` (to check something is *absent*); `findBy…` returns a promise and waits for the element to appear (for anything async).",
      "- `userEvent` acts like a real user (focus, key presses, clicks); `await` every call.",
      "- `vi.fn()` makes a **mock** function that records its calls, to check a component called its callback.",
      "",
      "In the guided exercise the preview runs a test file, `App.test.jsx`, after the page loads, and prints each result in the console: `✓` for a pass, `✗` with the reason for a failure."
    ),
    {
      kind: "webGuided",
      title: "Testing a course card",
      intro: "`App.jsx` holds a finished `CourseCard`. You'll write three tests for it in `App.test.jsx`: what it shows, what happens when you click, and what it tells its parent. The console shows each test's result after every run. " + WEB_TAIL,
      starterFiles: card(TEST_0),
      steps: [
        {
          title: "What it shows",
          instructions: "In `App.test.jsx`, write `test(\"shows the title and lesson count\", () => { ... })`: render `<CourseCard course={course} onEnroll={() => {}} />`, then expect `screen.getByRole(\"heading\", { name: \"Python Basics\" })` and `screen.getByText(\"8 lessons\")` to be in the document.",
          hints: ["`render(<CourseCard course={course} onEnroll={() => {}} />);`", "`expect(screen.getByText(\"8 lessons\")).toBeInTheDocument();`"],
          codeChecks: [
            { pattern: "getByRole\\(\\s*[\"']heading[\"']", message: "Find the title with getByRole(\"heading\", …)", file: "App.test.jsx" },
            { pattern: "render\\(", message: "Render the CourseCard in the test", file: "App.test.jsx" },
          ],
          domChecks: [{ test: testsPassed(1), message: "The console should end with Tests: 1 passed, 0 failed" }],
          solution: card(TEST_1),
        },
        {
          title: "Clicking Enroll",
          instructions: "Add a second, `async` test, `\"enrolling disables the button\"`: make `const user = userEvent.setup();`, render the card, `await user.click(...)` on the button named `Enroll`, then expect the button named `Enrolled ✓` to be disabled.",
          hints: ["`await user.click(screen.getByRole(\"button\", { name: \"Enroll\" }));`", "`expect(screen.getByRole(\"button\", { name: \"Enrolled ✓\" })).toBeDisabled();`"],
          codeChecks: [{ pattern: "user\\.click\\(", message: "Click with userEvent: await user.click(...)", file: "App.test.jsx" }],
          domChecks: [{ test: testsPassed(2), message: "The console should end with Tests: 2 passed, 0 failed" }],
          solution: card(TEST_2),
        },
        {
          title: "A mock callback",
          instructions: "Add a third test, `\"tells the parent which course\"`: make `const onEnroll = vi.fn();`, pass it as the `onEnroll` prop, click Enroll, and expect `onEnroll` to have been called with `7`, the course's id.",
          hints: ["`const onEnroll = vi.fn();`", "`expect(onEnroll).toHaveBeenCalledWith(7);`"],
          codeChecks: [
            { pattern: "vi\\.fn\\(", message: "Make a mock with vi.fn()", file: "App.test.jsx" },
            { pattern: "toHaveBeenCalledWith\\(", message: "Check the call with toHaveBeenCalledWith", file: "App.test.jsx" },
          ],
          domChecks: [{ test: testsPassed(3), message: "The console should end with Tests: 3 passed, 0 failed" }],
          solution: card(TEST_3),
        },
      ],
    },
    md(
      "Try breaking the component on purpose, for example by calling `onEnroll(course.title)` instead of `onEnroll(course.id)`: the third test fails with a message saying what it expected and what it got. That's the point of tests: they notice for you. In a real project the same files run with `npx vitest` in the terminal, and in CI on every push (Course B)."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "choice",
      prompt: "Which query does Testing Library recommend first, when it fits?",
      options: ["getByRole", "getByTestId", "querySelector", "getByClassName"],
      answer: 0,
      explanation: "getByRole finds elements the way users and screen readers do: a button named Save, a heading named Python Basics.",
      hints: ["Test what the user sees.", "Which one is the last resort?"],
    },
    {
      kind: "pageQuery",
      prompt: "The checker presses \"Quizzes\". What does the `[role=tabpanel]` show then?",
      files: {
        "App.jsx": jsx(`
import { createContext, useContext, useState } from "react";

const TabsContext = createContext(null);

function Tabs({ defaultValue, children }) {
  const [value, setValue] = useState(defaultValue);
  return <TabsContext value={{ value, setValue }}>{children}</TabsContext>;
}

function Tab({ value, children }) {
  const tabs = useContext(TabsContext);
  return <button onClick={() => tabs.setValue(value)}>{children}</button>;
}

function Panel({ value, children }) {
  const tabs = useContext(TabsContext);
  return tabs.value === value ? <div role="tabpanel">{children}</div> : null;
}

export default function App() {
  return (
    <Tabs defaultValue="a">
      <Tab value="a">Lessons</Tab>
      <Tab value="b">Quizzes</Tab>
      <Panel value="a">8 lessons</Panel>
      <Panel value="b">2 tests</Panel>
    </Tabs>
  );
}
`),
      },
      expression: q('await click(btn("Quizzes")); return $("[role=tabpanel]").textContent;'),
      options: ["2 tests", "8 lessons", "8 lessons2 tests", ""],
      explanation: "The Tab sets the shared value in context; only the Panel whose value matches renders.",
      hints: ["Where do Tab and Panel get the current value?", "Which panel matches b?"],
    },
    {
      kind: "choice",
      prompt: "A test must check that an error message is not shown. Which query fits?",
      options: [
        "expect(screen.queryByText(\"Error\")).toBeNull()",
        "expect(screen.getByText(\"Error\")).toBeNull()",
        "await screen.findByText(\"Error\")",
        "screen.getByTestId(\"error\")",
      ],
      answer: 0,
      explanation: "getBy throws when nothing matches, so use queryBy, which returns null, to check something is absent.",
      hints: ["What does getBy do when it finds nothing?", "Which one returns null?"],
    },
    {
      kind: "choice",
      prompt: "What's the advantage of organising files by feature (features/courses/…)?",
      options: [
        "A feature's components, hooks, API calls and tests sit together, so changing it touches one folder",
        "The app loads faster",
        "React requires it",
        "Tests can only import files in the same folder",
      ],
      answer: 0,
      explanation: "Grouping by feature keeps related code together as the app grows; grouping by kind scatters one feature across many folders.",
      hints: ["Think of deleting a feature.", "Where would its files be?"],
    },
    {
      kind: "pageQuery",
      prompt: "The test file below runs after the page loads. What's the last line it prints?",
      files: {
        "App.jsx": jsx(`
export function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}

export default function App() {
  return <Greeting name="Ana" />;
}
`),
        "App.test.jsx": jsx(`
import { render, screen } from "@testing-library/react";
import { Greeting } from "./App";

test("greets by name", () => {
  render(<Greeting name="Budi" />);
  expect(screen.getByRole("heading")).toHaveTextContent("Hello, Budi!");
});

test("says hi", () => {
  render(<Greeting name="Budi" />);
  expect(screen.getByText("Hi, Budi!")).toBeInTheDocument();
});
`),
      },
      expression: TESTS_SUMMARY,
      options: ["Tests: 1 passed, 1 failed", "Tests: 2 passed, 0 failed", "Tests: 0 passed, 2 failed", "Tests: 1 passed, 0 failed"],
      explanation: "The heading says Hello, Budi!, so the first passes; there's no text Hi, Budi!, so getByText throws in the second.",
      hints: ["What does Greeting render for Budi?", "What does getByText do when nothing matches?"],
    },
  ],
  check: [
    {
      kind: "pageQuery",
      prompt: "What do the test lines in the console say, in order?",
      files: {
        "App.jsx": jsx(`
import { useState } from "react";

export function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>Clicked {n} times</button>;
}

export default function App() {
  return <Counter />;
}
`),
        "App.test.jsx": jsx(`
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Counter } from "./App";

test("starts at zero", () => {
  render(<Counter />);
  expect(screen.getByRole("button")).toHaveTextContent("Clicked 0 times");
});

test("counts clicks", async () => {
  const user = userEvent.setup();
  render(<Counter />);
  await user.click(screen.getByRole("button"));
  await user.click(screen.getByRole("button"));
  expect(screen.getByRole("button")).toHaveTextContent("Clicked 2 times");
});
`),
      },
      expression: TESTS_REPORT,
      options: [
        "✓ starts at zero\n✓ counts clicks\nTests: 2 passed, 0 failed",
        "✓ starts at zero\n✗ counts clicks — expected the text Clicked 0 times to contain Clicked 2 times\nTests: 1 passed, 1 failed",
        "✓ starts at zero\nTests: 1 passed, 0 failed",
        "✗ starts at zero\n✓ counts clicks\nTests: 1 passed, 1 failed",
      ],
      explanation: "Each test renders a fresh Counter (the last one is cleaned up), so the second starts at 0 and two awaited clicks make 2.",
    },
    {
      kind: "pageQuery",
      prompt: "The test doesn't use a mock. What's the last line it prints?",
      files: {
        "App.jsx": jsx(`
export function DeleteButton({ onDelete }) {
  return <button onClick={() => onDelete("lesson-3")}>Delete</button>;
}

export default function App() {
  return <DeleteButton onDelete={(id) => console.log("delete", id)} />;
}
`),
        "App.test.jsx": jsx(`
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { DeleteButton } from "./App";

test("passes the id", async () => {
  const user = userEvent.setup();
  const onDelete = vi.fn();
  render(<DeleteButton onDelete={onDelete} />);
  await user.click(screen.getByRole("button", { name: "Delete" }));
  expect(onDelete).toHaveBeenCalledTimes(1);
  expect(onDelete).toHaveBeenCalledWith("lesson-3");
});
`),
      },
      expression: TESTS_SUMMARY,
      options: ["Tests: 1 passed, 0 failed", "Tests: 0 passed, 1 failed", "Tests: 2 passed, 0 failed", "Tests: 0 passed, 0 failed"],
      explanation: "It does use one: vi.fn() records the single call with \"lesson-3\", so both expectations pass.",
    },
    {
      kind: "pageQuery",
      prompt: "The list loads after a short delay. What's the last line the tests print?",
      files: {
        "App.jsx": jsx(`
import { useEffect, useState } from "react";

export function Tutors() {
  const [names, setNames] = useState(null);
  useEffect(() => {
    setTimeout(() => setNames(["Rina", "Budi"]), 50);
  }, []);
  if (!names) return <p>Loading…</p>;
  return <ul>{names.map((n) => <li key={n}>{n}</li>)}</ul>;
}

export default function App() {
  return <Tutors />;
}
`),
        "App.test.jsx": jsx(`
import { render, screen } from "@testing-library/react";
import { Tutors } from "./App";

test("getBy right away", () => {
  render(<Tutors />);
  expect(screen.getByText("Rina")).toBeInTheDocument();
});

test("findBy waits", async () => {
  render(<Tutors />);
  expect(await screen.findByText("Rina")).toBeInTheDocument();
});
`),
      },
      expression: TESTS_SUMMARY,
      options: ["Tests: 1 passed, 1 failed", "Tests: 2 passed, 0 failed", "Tests: 0 passed, 2 failed", "Tests: 1 passed, 0 failed"],
      explanation: "Right after rendering only Loading… is there, so getByText throws. findByText keeps looking until Rina appears.",
    },
    {
      kind: "pageMistake",
      prompt: "The test should pass, but it fails: the list loads after a delay. Which line is wrong?",
      file: "App.test.jsx",
      files: {
        "App.jsx": jsx(`
import { useEffect, useState } from "react";

export function Score() {
  const [score, setScore] = useState(null);
  useEffect(() => {
    setTimeout(() => setScore(92), 50);
  }, []);
  return <p>{score === null ? "Loading…" : "Score: " + score}</p>;
}

export default function App() {
  return <Score />;
}
`),
        "App.test.jsx": jsx(`
import { render, screen } from "@testing-library/react";
import { Score } from "./App";
test("shows the score", async () => {
  render(<Score />);
  expect(screen.getByText("Score: 92")).toBeInTheDocument();
});
`),
      },
      wrongLine: 5,
      fixed: '  expect(await screen.findByText("Score: 92")).toBeInTheDocument();',
      check: testsPassed(1),
      explanation: "getByText looks once, before the score has arrived. findByText waits for it.",
    },
    {
      kind: "pageBlanks",
      prompt: "Fill the gaps so the test checks the callback was called with the course id.",
      file: "App.test.jsx",
      files: {
        "App.jsx": jsx(`
export function SaveButton({ courseId, onSave }) {
  return <button onClick={() => onSave(courseId)}>Save</button>;
}

export default function App() {
  return <SaveButton courseId={3} onSave={(id) => console.log("saved", id)} />;
}
`),
        "App.test.jsx": jsx(`
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SaveButton } from "./App";

test("saves the course", async () => {
  const user = userEvent.setup();
  const onSave = vi.[___]();
  render(<SaveButton courseId={3} onSave={onSave} />);
  await user.click(screen.getByRole("button", { name: "Save" }));
  expect(onSave).[___](3);
});
`),
      },
      answers: [["fn"], ["toHaveBeenCalledWith"]],
      check: testsPassed(1),
      explanation: "vi.fn() makes a mock that records calls; toHaveBeenCalledWith checks the arguments of a call.",
    },
    {
      kind: "multi",
      prompt: "Which of these make a component test more useful?",
      options: [
        "Finding elements by role and accessible name",
        "Acting with userEvent, the way a user would",
        "Checking the component's internal state variables directly",
        "Asserting on what appears on the screen",
      ],
      answer: [0, 1, 3],
      explanation: "Tests that use the component like a user survive refactors. Reaching into internal state ties the test to the implementation.",
    },
    {
      kind: "choice",
      prompt: "A Dialog component works only when the parent passes `open` and `onOpenChange`. What kind of component is it?",
      options: ["Controlled: the parent owns the state", "Uncontrolled: it keeps its own state", "A compound component", "A headless library"],
      answer: 0,
      explanation: "Controlled components take their state from props. An uncontrolled Dialog would keep open itself, maybe starting from defaultOpen.",
    },
    {
      kind: "choice",
      prompt: "What do headless component libraries such as Radix UI and React Aria provide?",
      options: [
        "The behaviour of components like dialogs and menus (keyboard, focus, accessibility), without styling",
        "A complete visual theme",
        "A server for your components",
        "Icons",
      ],
      answer: 0,
      explanation: "The behaviour is the hard part; you add your own look, often with your design system's tokens.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test (TRYOUT)

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "choice",
    prompt: "A dashboard shows a student's scores from the server, a \"dark mode\" switch used across the app, and a search box's text. Where does each belong?",
    options: [
      "Scores in TanStack Query, dark mode in a store (or context), the search text in useState (or the URL)",
      "All three in a Zustand store",
      "All three in TanStack Query",
      "Scores in useState, dark mode in Query, the search text in a store",
    ],
    answer: 0,
    explanation: "Server data goes to Query; client state shared app-wide to a store; one component's state stays local (or in the URL if it should survive a reload or be shareable).",
  },
  {
    kind: "pageQuery",
    prompt: "What does the `<p>` show once the query has finished?",
    files: {
      "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

async function fetchLessons() {
  return [{ title: "Loops", done: true }, { title: "Lists", done: false }, { title: "Dicts", done: true }];
}

function Progress() {
  const { data, isPending } = useQuery({ queryKey: ["lessons"], queryFn: fetchLessons });
  if (isPending) return <p>Loading…</p>;
  return <p>{data.filter((l) => l.done).length} of {data.length} done</p>;
}

export default function App() {
  return (
    <QueryClientProvider client={new QueryClient()}>
      <Progress />
    </QueryClientProvider>
  );
}
`),
    },
    expression: q('await until(() => $("p").textContent !== "Loading…"); return $("p").textContent;'),
    options: ["2 of 3 done", "Loading…", "1 of 3 done", "3 of 3 done"],
    explanation: "Once queryFn resolves, data holds the array; two lessons are done.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"Add\" and waits for the list to update. What do the `<li>` elements show then?",
    files: {
      "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const server = ["Algebra"];

function Courses() {
  const queryClient = useQueryClient();
  const { data } = useQuery({ queryKey: ["courses"], queryFn: async () => [...server] });
  const add = useMutation({
    mutationFn: async () => server.push("Biology"),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["courses"] }),
  });
  return (
    <>
      <button onClick={() => add.mutate()}>Add</button>
      <ul>{data?.map((c) => <li key={c}>{c}</li>)}</ul>
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={new QueryClient()}>
      <Courses />
    </QueryClientProvider>
  );
}
`),
    },
    expression: q('await until(() => document.querySelectorAll("li").length === 1); await click(btn("Add")); await until(() => document.querySelectorAll("li").length === 2); return ' + texts("li") + ";"),
    options: ["Algebra, Biology", "Algebra", "Biology", "Biology, Algebra"],
    explanation: "The mutation changes the server; invalidating [\"courses\"] makes the list refetch and show both.",
  },
  {
    kind: "choice",
    prompt: "Which query key makes a search for page 2 of \"python\" cache separately from page 1?",
    options: ["[\"courses\", { search: \"python\", page: 2 }]", "[\"courses\"]", "[\"courses\", \"python\"]", "[\"page\", 2]"],
    answer: 0,
    explanation: "Everything the request depends on goes in the key: here both the search and the page.",
  },
  {
    kind: "choice",
    prompt: "By default, when does TanStack Query refetch data that's already in the cache?",
    options: [
      "When it's stale and a component using it mounts, the window regains focus, or the network reconnects",
      "Every second",
      "Never, until the page reloads",
      "Only when you call refetch()",
    ],
    answer: 0,
    explanation: "With the default staleTime of 0, cached data is shown at once and refreshed in the background on those events.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"Add point\" twice. What does the console show for those two clicks?",
    files: {
      "App.jsx": jsx(`
import { create } from "zustand";

const useGame = create((set) => ({
  points: 0,
  player: "Ana",
  addPoint: () => set((s) => ({ points: s.points + 1 })),
}));

function Player() {
  const player = useGame((s) => s.player);
  console.log("render Player");
  return <h2>{player}</h2>;
}

function Points() {
  const points = useGame((s) => s.points);
  console.log("render Points", points);
  return <p>{points}</p>;
}

export default function App() {
  const addPoint = useGame((s) => s.addPoint);
  return (
    <>
      <Player />
      <Points />
      <button onClick={addPoint}>Add point</button>
    </>
  );
}
`),
    },
    expression: q('const n = logs.length; await click(btn("Add point")); await click(btn("Add point")); return lines().slice(n).join("\\n");'),
    options: ["render Points 1\nrender Points 2", "render Player\nrender Points 1\nrender Player\nrender Points 2", "render Points 2", "(nothing)"],
    explanation: "Only Points selects points. Player and App select values that don't change, so neither re-renders.",
  },
  {
    kind: "output",
    code: js(`
function create(init) {
  let state;
  const set = (partial) => {
    const next = typeof partial === "function" ? partial(state) : partial;
    state = { ...state, ...next };
  };
  state = init(set);
  return { getState: () => state };
}
const store = create((set) => ({ n: 1, label: "x", inc: () => set((s) => ({ n: s.n + 1 })) }));
store.getState().inc();
store.getState().inc();
console.log(store.getState().n, store.getState().label);
`),
    options: ["3 x", "3 undefined", "1 x", "2 x"],
    explanation: "set accepts a function of the current state, and merges the result, so label survives and n goes 1 → 3.",
  },
  {
    kind: "choice",
    prompt: "Why does `useCart((s) => s.items.map((i) => i.title))` cause trouble in Zustand?",
    options: [
      "The selector returns a new array every time, so the value never looks unchanged and React keeps re-rendering",
      "map isn't allowed inside a selector",
      "Selectors must return objects",
      "It reads the store before it exists",
    ],
    answer: 0,
    explanation: "Zustand compares selected values with Object.is. Select items and map during render instead (or use useShallow).",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"Send\" without typing anything. What does the `<p>` show once validation has run?",
    files: {
      "App.jsx": jsx(`
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({
  message: z.string().min(10, "Write at least 10 characters"),
});

export default function App() {
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });
  return (
    <form onSubmit={handleSubmit(() => console.log("sent"))}>
      <textarea {...register("message")} />
      <button>Send</button>
      <p>{errors.message ? errors.message.message : "OK"}</p>
    </form>
  );
}
`),
    },
    expression: q('await click(btn("Send")); await until(() => $("p").textContent !== "OK"); return $("p").textContent;'),
    options: ["Write at least 10 characters", "OK", "Required", "sent"],
    explanation: "The empty message fails .min(10); the resolver turns that into errors.message, and the valid-submit function never runs.",
  },
  {
    kind: "pageQuery",
    prompt: "What does the `<p>` show?",
    files: {
      "App.jsx": jsx(`
import { z } from "zod";

const Course = z.object({
  title: z.string(),
  lessons: z.coerce.number(),
  level: z.enum(["beginner", "advanced"]).default("beginner"),
});

const course = Course.parse({ title: "Python", lessons: "8" });

export default function App() {
  return <p>{typeof course.lessons} {course.lessons} {course.level}</p>;
}
`),
    },
    expression: '$("p").textContent',
    options: ["number 8 beginner", "string 8 beginner", "number 8 undefined", "string 8 undefined"],
    explanation: "parse returns the cleaned data: \"8\" coerced to 8, and the missing level filled with its default.",
  },
  {
    kind: "choice",
    prompt: "Why do React Hook Form's registered inputs keep big forms fast?",
    options: [
      "They're uncontrolled: the DOM holds the value, so typing doesn't re-render the form component",
      "They skip validation",
      "They send each keystroke to the server",
      "They use a Web Worker",
    ],
    answer: 0,
    explanation: "Controlled inputs re-render on every keystroke; React Hook Form reads the values when it needs them.",
  },
  {
    kind: "multi",
    prompt: "Which of these does Testing Library encourage?",
    options: [
      "Finding a button by its role and name",
      "Finding a field by its label",
      "Checking a component's state variables",
      "Waiting for async content with findBy…",
    ],
    answer: [0, 1, 3],
    explanation: "Tests should use the page the way a user does; internal state is an implementation detail.",
  },
  {
    kind: "pageQuery",
    prompt: "What's the last line the tests print?",
    files: {
      "App.jsx": jsx(`
export function Badge({ count }) {
  if (count === 0) return null;
  return <span role="status">{count} new</span>;
}

export default function App() {
  return <Badge count={3} />;
}
`),
      "App.test.jsx": jsx(`
import { render, screen } from "@testing-library/react";
import { Badge } from "./App";

test("shows the count", () => {
  render(<Badge count={3} />);
  expect(screen.getByRole("status")).toHaveTextContent("3 new");
});

test("hides at zero", () => {
  render(<Badge count={0} />);
  expect(screen.queryByRole("status")).toBeNull();
});

test("hides at zero, with getBy", () => {
  render(<Badge count={0} />);
  expect(screen.getByRole("status")).toBeNull();
});
`),
    },
    expression: TESTS_SUMMARY,
    options: ["Tests: 2 passed, 1 failed", "Tests: 3 passed, 0 failed", "Tests: 1 passed, 2 failed", "Tests: 2 passed, 0 failed"],
    explanation: "queryByRole returns null when nothing matches, but getByRole throws before the expectation is checked.",
  },
  {
    kind: "pageMistake",
    prompt: "The page should list two tutors, but it crashes as soon as it loads. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
function Tutors() {
  const { data } = useQuery({ queryKey: ["tutors"], queryFn: async () => ["Rina", "Budi"] });
  return <ul>{data.map((t) => <li key={t}>{t}</li>)}</ul>;
}
export default function App() {
  return <QueryClientProvider client={new QueryClient()}><Tutors /></QueryClientProvider>;
}
`),
    },
    wrongLine: 4,
    fixed: "  return <ul>{data?.map((t) => <li key={t}>{t}</li>)}</ul>;",
    check: chk('return await until(() => document.querySelectorAll("li").length === 2);'),
    explanation: "On the first render the query is still pending and data is undefined. Handle that state (isPending, or data?.map) before using data.",
  },
  {
    kind: "pageMistake",
    prompt: "Pressing Save should reset the counter shown by Display, but nothing changes. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { create } from "zustand";
const useCount = create((set) => ({ n: 5, reset: () => set({ n: 0 }) }));
function Display() {
  return <p>{useCount((s) => s.n)}</p>;
}
export default function App() {
  const reset = useCount((s) => s.reset);
  return <><Display /><button onClick={() => reset}>Save</button></>;
}
`),
    },
    wrongLine: 8,
    fixed: "  return <><Display /><button onClick={reset}>Save</button></>;",
    check: chk('await click(btn("Save")); return $("p").textContent === "0";'),
    explanation: "() => reset returns the function without calling it. Pass reset itself (or () => reset()).",
  },
  {
    kind: "pageMistake",
    prompt: "The form should refuse a one-letter name, but it accepts anything. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
const schema = z.object({ name: z.string().min(2, "Too short") });
export default function App() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  return <form onSubmit={handleSubmit(() => console.log("sent"))}>
    <input {...register("name")} /><button>Go</button><p>{errors.name?.message}</p>
  </form>;
}
`),
    },
    wrongLine: 6,
    fixed: "  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });",
    check: chk('await type($("input"), "A"); await click(btn("Go")); return await until(() => $("p").textContent === "Too short") && !lines().includes("sent");'),
    explanation: "The schema is never connected to the form. Pass resolver: zodResolver(schema) to useForm.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so adding a course refreshes the list.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const server = ["Algebra"];

function Courses() {
  const queryClient = useQueryClient();
  const { data } = useQuery({ queryKey: ["courses"], queryFn: async () => [...server] });
  const add = [___]({
    mutationFn: async () => server.push("Biology"),
    onSuccess: () => queryClient.[___]({ queryKey: ["courses"] }),
  });
  return (
    <>
      <button onClick={() => add.mutate()}>Add</button>
      <ul>{data?.map((c) => <li key={c}>{c}</li>)}</ul>
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={new QueryClient()}>
      <Courses />
    </QueryClientProvider>
  );
}
`),
    },
    answers: [["useMutation"], ["invalidateQueries"]],
    check: chk('await until(() => document.querySelectorAll("li").length === 1); await click(btn("Add")); return await until(() => document.querySelectorAll("li").length === 2);'),
    explanation: "useMutation runs the change; invalidateQueries marks the list stale so it refetches.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so the test waits for the greeting and checks it.",
    file: "App.test.jsx",
    files: {
      "App.jsx": jsx(`
import { useEffect, useState } from "react";

export function Greeting() {
  const [name, setName] = useState(null);
  useEffect(() => {
    setTimeout(() => setName("Ana"), 30);
  }, []);
  return <h1>{name ? "Hi, " + name : "…"}</h1>;
}

export default function App() {
  return <Greeting />;
}
`),
      "App.test.jsx": jsx(`
import { render, screen } from "@testing-library/react";
import { Greeting } from "./App";

test("greets Ana", async () => {
  render(<Greeting />);
  expect(await screen.[___]("Hi, Ana")).[___]();
});
`),
    },
    answers: [["findByText"], ["toBeInTheDocument"]],
    check: testsPassed(1),
    explanation: "findByText waits until the text appears; toBeInTheDocument checks the element is on the page.",
  },
  {
    kind: "write",
    prompt: "Query keys are compared by their content, not by identity. Write `hashKey(key)` that turns a key (arrays, objects, strings, numbers, booleans, null) into a string, so that objects with the same entries in a different order give the same string. Hint: sort an object's keys before writing it out.",
    starter: "function hashKey(key) {\n  \n}\n",
    solution: js(`
function hashKey(key) {
  return JSON.stringify(key, (_, value) => {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      const sorted = {};
      for (const k of Object.keys(value).sort()) sorted[k] = value[k];
      return sorted;
    }
    return value;
  });
}
`),
    tests: [
      { call: 'console.log(hashKey(["course", { id: 1, lang: "en" }]) === hashKey(["course", { lang: "en", id: 1 }]));' },
      { call: 'console.log(hashKey(["course", 1]) === hashKey(["course", 2]), hashKey(["a", ["b"]]) === hashKey(["a", "b"]));' },
      { call: 'console.log(hashKey([{ b: { y: 1, x: 2 }, a: null }]) === hashKey([{ a: null, b: { x: 2, y: 1 } }]));', hidden: true },
    ],
    explanation: "Sorting keys makes the string depend only on the content. TanStack Query does the same, so { id, lang } and { lang, id } share a cache entry.",
  },
  {
    kind: "write",
    prompt: "Write `validate(rules, data)`: `rules` maps a field name to a function that returns an error message, or `null` if the value is fine. Return an object with the message for each field that failed, and `{}` if none did.",
    starter: "function validate(rules, data) {\n  \n}\n",
    solution: js(`
function validate(rules, data) {
  const errors = {};
  for (const [field, rule] of Object.entries(rules)) {
    const message = rule(data[field]);
    if (message !== null) errors[field] = message;
  }
  return errors;
}
`),
    tests: [
      { call: 'const rules = { name: (v) => (v && v.length >= 2 ? null : "Too short"), age: (v) => (v >= 12 ? null : "Too young") }; console.log(validate(rules, { name: "A", age: 15 }), validate(rules, { name: "Ana", age: 9 }));' },
      { call: 'const rules = { email: (v) => (String(v).includes("@") ? null : "Enter a valid email") }; console.log(validate(rules, { email: "a@b.c" }), validate(rules, {}));' },
      { call: 'console.log(validate({}, { x: 1 }), Object.keys(validate({ a: () => "bad", b: () => null }, {})));', hidden: true },
    ],
    explanation: "Each rule sees its field's value; only failures go into the result, keyed by field, the shape of React Hook Form's errors.",
  },
  {
    kind: "choice",
    prompt: "A Tabs component is used as `<Tabs><TabList><Tab value=\"a\">…</Tab></TabList><TabPanel value=\"a\">…</TabPanel></Tabs>`. How do Tab and TabPanel know which tab is selected?",
    options: [
      "Tabs provides the selected value through a context that Tab and TabPanel read",
      "Each Tab passes it to the next as a prop",
      "They read it from the URL",
      "They each keep their own copy in useState",
    ],
    answer: 0,
    explanation: "That's the compound-component pattern: the parent owns the state and shares it with its pieces through context.",
  },
  {
    kind: "choice",
    prompt: "A reusable `Accordion` takes `value` and `onValueChange` props, and works without them by keeping its own state. What does that give its users?",
    options: [
      "The choice: let it manage itself (uncontrolled), or own the state from the parent (controlled)",
      "Faster rendering",
      "Server-side rendering",
      "Automatic tests",
    ],
    answer: 0,
    explanation: "Supporting both is common in design-system components: simple by default, controllable when needed.",
  },
  {
    kind: "choice",
    prompt: "What's in a design system?",
    options: [
      "Tokens (colours, spacing, type) and the components built from them, with guidance on using them",
      "The app's database schema",
      "The server's API routes",
      "Only a logo",
    ],
    answer: 0,
    explanation: "A design system keeps a team's interface consistent: shared tokens, shared components, documented use.",
  },
  {
    kind: "choice",
    prompt: "Where does `CourseCard.test.tsx` usually go in a project organised by feature?",
    options: ["Next to CourseCard.tsx, in features/courses/", "In a single tests/ folder at the root, far from the code", "In public/", "Inside node_modules"],
    answer: 0,
    explanation: "Tests live beside the code they test, so moving or deleting a feature takes its tests with it.",
  },
  {
    kind: "pageQuery",
    prompt: "What does the `<p>` show once the query has settled?",
    files: {
      "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

let attempts = 0;
async function flaky() {
  attempts++;
  if (attempts < 3) throw new Error("timeout");
  return "ok after " + attempts;
}

const client = new QueryClient({ defaultOptions: { queries: { retry: 3, retryDelay: 10 } } });

function Status() {
  const { data, isPending, isError } = useQuery({ queryKey: ["status"], queryFn: flaky });
  return <p>{isPending ? "…" : isError ? "failed" : data}</p>;
}

export default function App() {
  return (
    <QueryClientProvider client={client}>
      <Status />
    </QueryClientProvider>
  );
}
`),
    },
    expression: q('await until(() => $("p").textContent !== "…", 6000); return $("p").textContent;'),
    options: ["ok after 3", "failed", "ok after 1", "…"],
    explanation: "The query retries failed requests (here up to 3 times); the third attempt succeeds, and only that result is shown.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test (EXAM)

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "pageQuery",
    prompt: "Two different keys share the prefix `\"courses\"`. The checker presses \"Invalidate\". How many requests have been logged in total once things settle?",
    files: {
      "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery, useQueryClient } from "@tanstack/react-query";

function useLogged(key) {
  return useQuery({ queryKey: key, queryFn: async () => { console.log("GET " + key.join("/")); return key.length; } });
}

function Page() {
  const queryClient = useQueryClient();
  useLogged(["courses"]);
  useLogged(["courses", 7]);
  useLogged(["tutors"]);
  return <button onClick={() => queryClient.invalidateQueries({ queryKey: ["courses"] })}>Invalidate</button>;
}

export default function App() {
  return (
    <QueryClientProvider client={new QueryClient()}>
      <Page />
    </QueryClientProvider>
  );
}
`),
    },
    expression: q('await until(() => lines().filter((l) => l.startsWith("GET")).length === 3); await click(btn("Invalidate")); await until(() => lines().filter((l) => l.startsWith("GET")).length === 5, 1500); await wait(200); return String(lines().filter((l) => l.startsWith("GET")).length);'),
    options: ["5", "6", "4", "3"],
    explanation: "Three on load. Invalidating [\"courses\"] matches every key that starts with it, [\"courses\"] and [\"courses\", 7], so two more; tutors is left alone.",
  },
  {
    kind: "pageQuery",
    prompt: "The query function depends on `level`, but the key doesn't include it. The checker presses \"Level 2\" and waits a moment. What does the `<p>` show?",
    files: {
      "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
import { useState } from "react";

function Exercises({ level }) {
  const { data } = useQuery({ queryKey: ["exercises"], queryFn: async () => "Level " + level + " exercises" });
  return <p>{data ?? "…"}</p>;
}

export default function App() {
  const [level, setLevel] = useState(1);
  return (
    <QueryClientProvider client={new QueryClient()}>
      <button onClick={() => setLevel(2)}>Level 2</button>
      <Exercises level={level} />
    </QueryClientProvider>
  );
}
`),
    },
    expression: q('await until(() => $("p").textContent !== "…"); await click(btn("Level 2")); await wait(400); return $("p").textContent;'),
    options: ["Level 1 exercises", "Level 2 exercises", "…", "Level undefined exercises"],
    explanation: "Query only fetches again when the key changes (or the data is invalidated or refetched). The key is the same, so the cached Level 1 result stays.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"Like\" and looks straight away, while the pretend request (300 ms) is running. What does the button say at that moment?",
    files: {
      "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
let serverLikes = 4;

function Likes() {
  const queryClient = useQueryClient();
  const { data } = useQuery({ queryKey: ["likes"], queryFn: async () => serverLikes });
  const like = useMutation({
    mutationFn: async () => { await wait(300); serverLikes++; },
    onMutate: () => queryClient.setQueryData(["likes"], (n) => n + 1),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["likes"] }),
  });
  return <button onClick={() => like.mutate()}>♥ {data ?? "…"}</button>;
}

export default function App() {
  return (
    <QueryClientProvider client={new QueryClient()}>
      <Likes />
    </QueryClientProvider>
  );
}
`),
    },
    expression: q('await until(() => $("button").textContent === "♥ 4"); await click($("button")); return $("button").textContent;'),
    options: ["♥ 5", "♥ 4", "♥ …", "♥ 6"],
    explanation: "onMutate updates the cached value right away (an optimistic update); onSettled refetches the real value after the request.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker presses \"Add\" twice. What does the console show for those two clicks?",
    files: {
      "App.jsx": jsx(`
import { create } from "zustand";

const useCart = create((set) => ({
  items: [],
  coupon: "NONE",
  add: () => set((s) => ({ items: [...s.items, "course"] })),
}));

function Count() {
  const n = useCart((s) => s.items.length);
  console.log("Count", n);
  return <p>{n}</p>;
}

function HasItems() {
  const has = useCart((s) => s.items.length > 0);
  console.log("HasItems", has);
  return <p>{has ? "yes" : "no"}</p>;
}

function Coupon() {
  const { coupon } = useCart();
  console.log("Coupon");
  return <p>{coupon}</p>;
}

export default function App() {
  const add = useCart((s) => s.add);
  return (
    <>
      <Count />
      <HasItems />
      <Coupon />
      <button onClick={add}>Add</button>
    </>
  );
}
`),
    },
    expression: q('const n = logs.length; await click(btn("Add")); await click(btn("Add")); return lines().slice(n).join("\\n");'),
    options: [
      "Count 1\nHasItems true\nCoupon\nCount 2\nCoupon",
      "Count 1\nHasItems true\nCount 2",
      "Count 1\nHasItems true\nCoupon\nCount 2\nHasItems true\nCoupon",
      "Count 1\nCount 2",
    ],
    explanation: "Count changes both times. HasItems only flips from false to true once. Coupon selects the whole state with no selector, so it re-renders on every change.",
  },
  {
    kind: "pageQuery",
    prompt: "The checker types \"8\" in Hours and presses \"Save\". What does the `<p>` show once validation has run?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const schema = z.object({ hours: z.coerce.number().max(6, "At most 6 hours a day") });

export default function App() {
  const [saved, setSaved] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(schema) });
  return (
    <form onSubmit={handleSubmit((data) => setSaved("saved " + typeof data.hours))}>
      <input {...register("hours")} />
      <button>Save</button>
      <p>{errors.hours?.message ?? saved}</p>
    </form>
  );
}
`),
    },
    expression: q('await type($("input"), "8"); await click(btn("Save")); await until(() => $("p").textContent !== ""); return $("p").textContent;'),
    options: ["At most 6 hours a day", "saved number", "saved string", ""],
    explanation: "The input's \"8\" is coerced to 8, which fails .max(6), so the error shows and onValid never runs.",
  },
  {
    kind: "pageQuery",
    prompt: "What does the `<p>` show?",
    files: {
      "App.jsx": jsx(`
import { z } from "zod";

const Password = z
  .object({ password: z.string().min(8), confirm: z.string() })
  .refine((d) => d.password === d.confirm, { message: "Passwords don't match", path: ["confirm"] });

const r = Password.safeParse({ password: "longenough", confirm: "different" });

export default function App() {
  return <p>{r.success ? "valid" : r.error.issues.map((i) => i.path.join(".") + ": " + i.message).join("; ")}</p>;
}
`),
    },
    expression: '$("p").textContent',
    options: ["confirm: Passwords don't match", "valid", "password: Passwords don't match", ": Passwords don't match"],
    explanation: "refine adds a check across fields; path says which field the message belongs to, so a form can show it under Confirm.",
  },
  {
    kind: "pageQuery",
    prompt: "What does the test report say?",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export function Toggle({ label }) {
  const [on, setOn] = useState(false);
  return (
    <button aria-pressed={on} onClick={() => setOn(!on)}>
      {label}: {on ? "on" : "off"}
    </button>
  );
}

export default function App() {
  return <Toggle label="Sound" />;
}
`),
      "App.test.jsx": jsx(`
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toggle } from "./App";

describe("Toggle", () => {
  test("starts off", () => {
    render(<Toggle label="Sound" />);
    expect(screen.getByRole("button", { name: "Sound: off" })).toBeInTheDocument();
  });

  test("turns on", async () => {
    const user = userEvent.setup();
    render(<Toggle label="Sound" />);
    await user.click(screen.getByRole("button"));
    expect(screen.getByRole("button")).toHaveTextContent("off");
  });
});
`),
    },
    expression: TESTS_REPORT,
    options: [
      "✓ Toggle > starts off\n✗ Toggle > turns on — expected the text Sound: on to contain off\nTests: 1 passed, 1 failed",
      "✓ Toggle > starts off\n✓ Toggle > turns on\nTests: 2 passed, 0 failed",
      "✓ starts off\n✗ turns on\nTests: 1 passed, 1 failed",
      "✗ Toggle > starts off\n✓ Toggle > turns on\nTests: 1 passed, 1 failed",
    ],
    explanation: "After the click the button says Sound: on, which doesn't contain off, so the second test fails with the matcher's message. describe adds its name in front of each test's name.",
  },
  {
    kind: "choice",
    prompt: "A test for a course list uses `container.querySelector(\".course-row:nth-child(2) .title\")`. After a harmless restyle, it breaks. What would make it sturdier?",
    options: [
      "Find what the user sees: getAllByRole(\"listitem\")[1], or getByText(\"HTML and CSS\")",
      "Add more class names to the markup",
      "Use a longer timeout",
      "Snapshot the whole page",
    ],
    answer: 0,
    explanation: "Selectors tied to markup and styling break on refactors that users never notice; role and text queries don't.",
  },
  {
    kind: "choice",
    prompt: "The same course list is fetched in a Zustand store with an effect, then read from the store. What does the team lose compared with TanStack Query?",
    options: [
      "Caching by key, deduplication, refetching stale data, retries and invalidation, which they'd have to rebuild by hand",
      "Nothing: a store does all of that",
      "The ability to show the list",
      "TypeScript support",
    ],
    answer: 0,
    explanation: "A store holds values; it doesn't know data comes from a server. Server state belongs in a tool built for it.",
  },
  {
    kind: "choice",
    prompt: "Why does TanStack Query call your `queryFn` again when the window regains focus?",
    options: [
      "The user may have been away, and stale data might have changed on the server meanwhile",
      "To check that the user is still signed in",
      "Because the cache is cleared on blur",
      "To warm up the browser",
    ],
    answer: 0,
    explanation: "Refetch on window focus keeps stale data fresh when the user comes back; set staleTime (or refetchOnWindowFocus: false) where that isn't wanted.",
  },
  {
    kind: "choice",
    prompt: "A `Select` component accepts `value`/`onChange` and also `defaultValue`. A parent passes `value` but no `onChange`. What happens when the user picks an option?",
    options: [
      "Nothing visible: the component is controlled, and the parent never changes value",
      "The component switches to uncontrolled mode",
      "The new option is shown, and the parent's value updates by itself",
      "React reloads the page",
    ],
    answer: 0,
    explanation: "A controlled component shows exactly the value it's given. Without onChange the parent never learns about the pick, so value stays.",
  },
  {
    kind: "choice",
    prompt: "What does shadcn/ui do differently from a usual component library?",
    options: [
      "It copies the components' source into your project, so you own and edit them",
      "It renders components on the server only",
      "It has no components, only colours",
      "It replaces React",
    ],
    answer: 0,
    explanation: "Instead of importing from a package you can't change, you get the code (built on Radix and Tailwind) in your repository.",
  },
  {
    kind: "choice",
    prompt: "A details query should only run once the user has picked a course; until then `id` is `null`. Which option does that?",
    options: ["enabled: id !== null", "staleTime: Infinity", "retry: false", "gcTime: 0"],
    answer: 0,
    explanation: "enabled: false keeps a query idle (no request) until its condition is true; it then fetches like any other query.",
  },
  {
    kind: "choice",
    prompt: "A form's error appears only after the first submit, and then updates as the user types. Which React Hook Form setting produces that?",
    options: [
      "The default: validate on submit, then re-validate on change",
      "mode: \"onChange\" from the start",
      "No resolver",
      "Making the inputs controlled",
    ],
    answer: 0,
    explanation: "React Hook Form's default mode is onSubmit with reValidateMode onChange: no errors before the first try, live feedback after it.",
  },
  {
    kind: "pageConsole",
    files: {
      "App.jsx": jsx(`
import { create } from "zustand";

const useLog = create((set, get) => ({
  entries: [],
  add: (e) => set({ entries: [...get().entries, e] }),
}));

useLog.subscribe((state, prev) => console.log(prev.entries.length, "→", state.entries.length));

useLog.getState().add("a");
useLog.getState().add("b");
console.log(useLog.getState().entries.join(""));

export default function App() {
  return <p>See the console</p>;
}
`),
    },
    options: ["0 → 1\n1 → 2\nab", "ab\n0 → 1\n1 → 2", "0 → 2\nab", "1 → 2\nab"],
    explanation: "A store works outside React too: subscribe hears every change with the new and previous state, and get() reads the current state inside an action.",
  },
  {
    kind: "multi",
    prompt: "A team is starting a large React app. Which of these are sound architecture choices?",
    options: [
      "Server data through TanStack Query, with query keys that include every parameter",
      "Feature folders that keep each feature's components, hooks and tests together",
      "One global store holding all state, including every form's fields and the server data",
      "Shared UI components built on a headless library and the design system's tokens",
    ],
    answer: [0, 1, 3],
    explanation: "Each kind of state has a home; one store for everything re-implements Query and makes every change global.",
  },
  {
    kind: "output",
    code: js(`
const keys = [["courses"], ["courses", 7], ["courses", 7, "reviews"], ["tutors"], ["course", 7]];
const startsWith = (key, prefix) => prefix.every((part, i) => part === key[i]);
console.log(keys.filter((k) => startsWith(k, ["courses", 7])).length, keys.filter((k) => startsWith(k, ["courses"])).length);
`),
    options: ["2 3", "1 3", "2 4", "3 3"],
    explanation: "Prefix matching, as invalidateQueries uses: [\"courses\", 7] matches itself and its reviews; [\"courses\"] matches all three courses keys but not [\"course\", 7].",
  },
  {
    kind: "pageMistake",
    prompt: "Adding a task should update the count, but it stays at 1. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { create } from "zustand";
const useTasks = create((set) => ({
  tasks: ["Read"],
  add: (t) => set((s) => { s.tasks.push(t); return { tasks: s.tasks }; }),
}));
export default function App() {
  const tasks = useTasks((s) => s.tasks);
  const add = useTasks((s) => s.add);
  return <><p>{tasks.length}</p><button onClick={() => add("Write")}>Add</button></>;
}
`),
    },
    wrongLine: 4,
    fixed: "  add: (t) => set((s) => ({ tasks: [...s.tasks, t] })),",
    check: chk('await click(btn("Add")); return $("p").textContent === "2";'),
    explanation: "push changes the old array, and returning it means the selected value is the same array (Object.is), so nothing re-renders. Return a new array.",
  },
  {
    kind: "pageMistake",
    prompt: "Two components should share one request for the profile, but the server is called twice. Which line is wrong?",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";
const fetchMe = async () => { console.log("GET /me"); return "Ana"; };
const useMe = () => useQuery({ queryKey: ["me"], queryFn: fetchMe }).data;
function Name() { return <p>{useMe()}</p>; }
function Avatar() { return <span>{useMe()?.[0]}</span>; }
export default function App() {
  return <><QueryClientProvider client={new QueryClient()}><Name /></QueryClientProvider><QueryClientProvider client={new QueryClient()}><Avatar /></QueryClientProvider></>;
}
`),
    },
    wrongLine: 7,
    fixed: "  return <QueryClientProvider client={new QueryClient()}><Name /><Avatar /></QueryClientProvider>;",
    check: chk('await until(() => $("p")?.textContent === "Ana" && $("span")?.textContent === "A"); await wait(200); return count("GET /me") === 1;'),
    explanation: "Each QueryClient is its own cache, so two clients means two requests. One client for the whole app (created once) lets components share.",
  },
  {
    kind: "pageMistake",
    prompt: "The test should pass, but it fails: the text changes after the click. Which line is wrong?",
    file: "App.test.jsx",
    files: {
      "App.jsx": jsx(`
import { useState } from "react";

export function Follow() {
  const [following, setFollowing] = useState(false);
  return <button onClick={() => setFollowing(true)}>{following ? "Following" : "Follow"}</button>;
}

export default function App() {
  return <Follow />;
}
`),
      "App.test.jsx": jsx(`
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Follow } from "./App";
test("follows", async () => {
  const user = userEvent.setup();
  render(<Follow />);
  user.click(screen.getByRole("button", { name: "Follow" }));
  expect(screen.getByRole("button")).toHaveTextContent("Following");
});
`),
    },
    wrongLine: 7,
    fixed: '  await user.click(screen.getByRole("button", { name: "Follow" }));',
    check: testsPassed(1),
    explanation: "userEvent's actions are async. Without await the expectation runs before the click has happened.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so the header selects only the number of items, and the button only the action.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { create } from "zustand";

const useCart = create((set) => ({
  items: [],
  add: (item) => set((s) => ({ items: [...s.items, item] })),
}));

function Header() {
  const count = useCart((s) => s.items.[___]);
  return <p>{count} in cart</p>;
}

function AddButton() {
  const add = useCart((s) => s.[___]);
  return <button onClick={() => add("Python")}>Add</button>;
}

export default function App() {
  return (
    <>
      <Header />
      <AddButton />
    </>
  );
}
`),
    },
    answers: [["length"], ["add"]],
    check: chk('await click(btn("Add")); await click(btn("Add")); return $("p").textContent === "2 in cart";'),
    explanation: "Each component selects exactly what it uses: a number for the header, the action (which never changes) for the button.",
  },
  {
    kind: "pageBlanks",
    prompt: "Fill the gaps so the schema rejects a too-short title with its message, and the type of data follows the schema.",
    file: "App.jsx",
    files: {
      "App.jsx": jsx(`
import { z } from "zod";

const Note = z.object({ title: z.string().[___](3, "At least 3 characters") });
const r = Note.[___]({ title: "Hi" });

export default function App() {
  return <p>{r.success ? "ok" : r.error.issues[0].message}</p>;
}
`),
    },
    answers: [["min"], ["safeParse"]],
    check: 'return $("p")?.textContent === "At least 3 characters";',
    explanation: "min(3, message) sets the rule; safeParse returns { success, data | error } instead of throwing.",
  },
  {
    kind: "write",
    prompt: "Zustand's core in a few lines. Write `createStore(init)` returning `{ getState, setState, subscribe }`. `init(set, get)` returns the initial state. `setState(partial)` accepts an object or a function of the state, merges it into a new state object, and calls every listener with `(state, previous)`, but only if the merged result differs in at least one key (`Object.is`). `subscribe(fn)` returns an unsubscribe function.",
    starter: "function createStore(init) {\n  \n}\n",
    solution: js(`
function createStore(init) {
  let state;
  const listeners = new Set();
  const getState = () => state;
  const setState = (partial) => {
    const patch = typeof partial === "function" ? partial(state) : partial;
    const changed = Object.keys(patch).some((k) => !Object.is(patch[k], state[k]));
    if (!changed) return;
    const previous = state;
    state = { ...state, ...patch };
    for (const fn of listeners) fn(state, previous);
  };
  const subscribe = (fn) => {
    listeners.add(fn);
    return () => listeners.delete(fn);
  };
  state = init(setState, getState);
  return { getState, setState, subscribe };
}
`),
    tests: [
      { call: "const s = createStore((set) => ({ n: 0, inc: () => set((st) => ({ n: st.n + 1 })) })); const seen = []; s.subscribe((st, prev) => seen.push(prev.n + '>' + st.n)); s.getState().inc(); s.getState().inc(); console.log(s.getState().n, seen.join(' '));" },
      { call: "const s = createStore(() => ({ a: 1, b: 2 })); let calls = 0; const off = s.subscribe(() => calls++); s.setState({ a: 1 }); s.setState({ b: 3 }); off(); s.setState({ a: 9 }); console.log(calls, JSON.stringify(s.getState()));" },
      { call: "const s = createStore((set, get) => ({ x: 1, double: () => set({ x: get().x * 2 }) })); s.getState().double(); s.getState().double(); const before = s.getState(); s.setState({}); console.log(s.getState().x, s.getState() === before);", hidden: true },
    ],
    explanation: "A store is a variable, a merge, and a set of listeners. Skipping no-op updates is what lets selectors and React skip work.",
  },
  {
    kind: "write",
    prompt: "Write `queryCache()`, a tiny cache keyed like TanStack Query. It returns `{ get(key, fetcher, staleTime, now) }`: if there's an entry for the key (compare keys with `JSON.stringify`) fetched less than `staleTime` ms before `now`, return `{ data, fetched: false }`; otherwise call `fetcher()`, store its result with the time `now`, and return `{ data, fetched: true }`.",
    starter: "function queryCache() {\n  \n}\n",
    solution: js(`
function queryCache() {
  const entries = new Map();
  return {
    get(key, fetcher, staleTime, now) {
      const id = JSON.stringify(key);
      const hit = entries.get(id);
      if (hit && now - hit.at < staleTime) return { data: hit.data, fetched: false };
      const data = fetcher();
      entries.set(id, { data, at: now });
      return { data, fetched: true };
    },
  };
}
`),
    tests: [
      { call: 'const c = queryCache(); let n = 0; const f = () => ++n; const a = c.get(["x"], f, 100, 0); const b = c.get(["x"], f, 100, 50); const d = c.get(["x"], f, 100, 150); console.log(a, b, d);' },
      { call: 'const c = queryCache(); const f = () => "data"; c.get(["course", 1], f, 1000, 0); console.log(c.get(["course", 2], f, 1000, 10).fetched, c.get(["course", 1], f, 1000, 10).fetched);' },
      { call: 'const c = queryCache(); let n = 0; const f = () => ++n; c.get(["k"], f, 0, 5); console.log(c.get(["k"], f, 0, 5));', hidden: true },
    ],
    explanation: "Fresh entries come from the cache; stale or missing ones are fetched and stored. With staleTime 0 every read refetches, Query's default.",
  },
  {
    kind: "write",
    prompt: "`invalidateQueries` matches keys by prefix. Write `matchesPrefix(prefix, key)`: `true` if `key` has at least as many parts as `prefix` and each part of the prefix deep-equals the part of `key` at the same position. Parts may be strings, numbers or plain objects (compare objects with `JSON.stringify`).",
    starter: "function matchesPrefix(prefix, key) {\n  \n}\n",
    solution: js(`
function matchesPrefix(prefix, key) {
  if (prefix.length > key.length) return false;
  return prefix.every((part, i) => JSON.stringify(part) === JSON.stringify(key[i]));
}
`),
    tests: [
      { call: 'console.log(matchesPrefix(["courses"], ["courses", 7]), matchesPrefix(["courses", 7], ["courses"]), matchesPrefix(["course"], ["courses"]));' },
      { call: 'console.log(matchesPrefix(["courses", { page: 2 }], ["courses", { page: 2 }, "x"]), matchesPrefix(["courses", { page: 2 }], ["courses", { page: 3 }]));' },
      { call: "console.log(matchesPrefix([], [\"anything\"]), matchesPrefix([1], [\"1\"]));", hidden: true },
    ],
    explanation: "An empty prefix matches everything (invalidating all queries); 1 and \"1\" are different parts.",
  },
];

export const FULLSTACK_CH10: JsChapter = {
  chapterTitle: "Chapter 10: Front-End Architecture",
  lessons: [P1, P2, P3, P4],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
