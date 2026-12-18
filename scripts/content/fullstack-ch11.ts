/**
 * Front End Development with React and Next.js — Chapter 11: The Next.js App
 * Router (Dec 2026). Four lessons, each with a Warm-up and a Check, then the
 * Unit Test and the Challenge Test. Built by scripts/setup-fullstack-chapter.ts 11.
 *
 * Next.js can't run in the browser preview, so this chapter is laptop + reading
 * code: each lesson ends with a task in the student's own Next.js project (a
 * small tutor-booking site that Chapter 12 and the course project carry on),
 * and questions read real App Router code. Questions that run code use plain
 * JavaScript that behaves the way Next.js does: route handlers are ordinary
 * functions of a Request that return a Response (Node and the app's runner
 * both have them), pages are async functions whose params is a Promise.
 *
 * Written against Next.js 16 (the version in this repo's node_modules docs):
 * params/searchParams are Promises, error.js gets retry(), middleware is
 * proxy.ts.
 */
import { md, js, type JsChapter, type LessonSource, type PairedLesson } from "./fullstack-quiz";

/** A prompt followed by a file of code (shown, not run). */
const withFile = (prompt: string, file: string, code: string, lang = "tsx") => `${prompt}\n\n\`\`\`${lang}\n// ${file}\n${code.trim()}\n\`\`\``;
const tree = (prompt: string, lines: string) => `${prompt}\n\n\`\`\`text\n${lines.trim()}\n\`\`\``;

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Routing, Pages and Layouts",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Everything you've built so far was a single page: one `App` component in one file. A real site has many pages, shared navigation, URLs people can bookmark, and HTML that search engines and slow phones can read before any JavaScript arrives. **Next.js** is the most used React framework: it adds routing, rendering on the server, data fetching and a build system around React. This chapter covers its **App Router**, the `app/` folder that all new Next.js apps use.",
      "",
      "From here on you work on your laptop, in a real Next.js project. You'll build a small **tutor-booking site** across Chapters 11 and 12, and finish it in the course project. The questions after each lesson read real Next.js code.",
      "",
      "**You will learn:**",
      "- creating a Next.js app and running it",
      "- routes from folders: `page.tsx` and nested folders",
      "- layouts that wrap pages and keep their state",
      "- dynamic segments (`[id]`), catch-all segments and route groups",
      "- linking between pages with `<Link>`",
      "",
      "## Creating an app",
      "",
      "```bash",
      "npx create-next-app@latest booking-web",
      "cd booking-web",
      "npm run dev",
      "```",
      "",
      "Accept the recommended defaults (TypeScript, ESLint, Tailwind CSS, the App Router). `npm run dev` starts a development server at `http://localhost:3000` that reloads as you save. `npm run build` makes the optimised production version and `npm start` serves it.",
      "",
      "## Routes are folders",
      "",
      "In the App Router, **folders define the URL** and special files inside them define what's shown:",
      "",
      "```text",
      "app/",
      "  layout.tsx            wraps every page (required: the root layout)",
      "  page.tsx              /",
      "  tutors/",
      "    page.tsx            /tutors",
      "    [id]/",
      "      page.tsx          /tutors/7, /tutors/rina, …",
      "  about/",
      "    page.tsx            /about",
      "```",
      "",
      "A folder only becomes a public route once it has a `page.tsx`. Other files in it (components, helpers, tests) are not routes, so you can keep a page's pieces next to it. A folder whose name starts with `_` (`_components/`) is always private.",
      "",
      "A page is a React component, the default export of `page.tsx`:",
      "",
      "```tsx",
      "// app/tutors/page.tsx",
      "export default function TutorsPage() {",
      "  return <h1>Our tutors</h1>;",
      "}",
      "```",
      "",
      "## Layouts",
      "",
      "A `layout.tsx` wraps every page below its folder. It receives the page (or a nested layout) as `children`:",
      "",
      "```tsx",
      "// app/layout.tsx",
      "import Link from \"next/link\";",
      "",
      "export default function RootLayout({ children }: { children: React.ReactNode }) {",
      "  return (",
      "    <html lang=\"en\">",
      "      <body>",
      "        <nav>",
      "          <Link href=\"/\">Home</Link> <Link href=\"/tutors\">Tutors</Link>",
      "        </nav>",
      "        <main>{children}</main>",
      "      </body>",
      "    </html>",
      "  );",
      "}",
      "```",
      "",
      "The **root layout** is required and must render `<html>` and `<body>`. Layouts nest: `app/tutors/layout.tsx` sits inside the root layout and wraps every page under `/tutors`. When the user moves between pages that share a layout, **the layout isn't re-rendered** and keeps its state (an open sidebar stays open, a video keeps playing); only the page part changes.",
      "",
      "## Links and navigation",
      "",
      "Use `<Link href=\"/tutors\">` from `next/link` instead of `<a>` for pages in your app. A click then swaps only the part of the page that changed, without a full reload, and Next.js **prefetches** linked routes in the background when the link scrolls into view, so most navigations feel instant. In code, the `useRouter()` hook from `next/navigation` gives `router.push(\"/tutors\")`, and `usePathname()` tells a component the current path (to highlight the active link). Those two are hooks, so they work in client components only (lesson 2).",
      "",
      "## Dynamic segments",
      "",
      "A folder name in square brackets is a **dynamic segment**: `app/tutors/[id]/page.tsx` serves `/tutors/7`, `/tutors/rina` and so on. The page gets the value in its `params` prop. In Next.js 15 and later, `params` is a **Promise**, so the page is `async` and awaits it:",
      "",
      "```tsx",
      "// app/tutors/[id]/page.tsx",
      "export default async function TutorPage({ params }: { params: Promise<{ id: string }> }) {",
      "  const { id } = await params;",
      "  return <h1>Tutor {id}</h1>;",
      "}",
      "```",
      "",
      "(Next.js also generates a `PageProps<\"/tutors/[id]\">` type for you, so you can write `props: PageProps<\"/tutors/[id]\">` instead of spelling the type out.) The query string arrives the same way, as the `searchParams` Promise: for `/tutors?level=2`, `(await searchParams).level` is `\"2\"`. Values from the URL are always strings.",
      "",
      "You can try the shape of this in plain JavaScript: a page is just an async function, and Next.js passes it a Promise:"
    ),
    {
      kind: "example",
      code: js(`
async function TutorPage({ params, searchParams }) {
  const { id } = await params;
  const { tab = "about" } = await searchParams;
  return "Tutor " + id + ", tab " + tab;
}

// What Next.js does for /tutors/7?tab=reviews:
TutorPage({
  params: Promise.resolve({ id: "7" }),
  searchParams: Promise.resolve({ tab: "reviews" }),
}).then(console.log);

// And for /tutors/rina:
TutorPage({ params: Promise.resolve({ id: "rina" }), searchParams: Promise.resolve({}) }).then(console.log);
`),
    },
    md(
      "## More segment types",
      "",
      "| Folder | Matches | `params` |",
      "| --- | --- | --- |",
      "| `[id]` | `/tutors/7` | `{ id: \"7\" }` |",
      "| `[...slug]` (catch-all) | `/docs/a/b/c` | `{ slug: [\"a\", \"b\", \"c\"] }` |",
      "| `[[...slug]]` (optional catch-all) | `/docs` too | `{}` for `/docs` |",
      "| `(marketing)` (route group) | not part of the URL | — |",
      "",
      "A **route group**, a folder in parentheses, organises routes without changing their URLs, and lets one group of pages share a layout the others don't: `app/(marketing)/about/page.tsx` is still `/about`, and `app/(marketing)/layout.tsx` wraps only the marketing pages.",
      "",
      "## On your laptop",
      "",
      "1. Create the app with `npx create-next-app@latest booking-web` and start it with `npm run dev`.",
      "2. Replace `app/page.tsx` with a short welcome and a link to `/tutors`.",
      "3. Put a `<nav>` with links to Home and Tutors in `app/layout.tsx`.",
      "4. Make `app/tutors/page.tsx` list three made-up tutors, each a `<Link>` to `/tutors/<id>`.",
      "5. Make `app/tutors/[id]/page.tsx` await `params` and show the id. Visit `/tutors/2` and `/tutors/whatever`.",
      "6. Add `app/tutors/layout.tsx` with a heading \"Tutors\" around `children`, and check it appears on both tutor pages but not on Home.",
      "",
      "Keep the project: every lesson in this chapter and the next adds to it."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "choice",
      prompt: "Which file makes the URL `/tutors` show a page?",
      options: ["app/tutors/page.tsx", "app/tutors.tsx", "pages/tutors/index.html", "app/tutors/layout.tsx"],
      answer: 0,
      explanation: "In the App Router a folder is a URL segment, and page.tsx inside it is what the segment shows. A layout alone doesn't make a route public.",
      hints: ["Folders are URL segments.", "Which special file is the page itself?"],
    },
    {
      kind: "output",
      code: js(`
async function Page({ params }) {
  const { id } = await params;
  return "Course " + id + " (" + typeof id + ")";
}
Page({ params: Promise.resolve({ id: "12" }) }).then(console.log);
`),
      options: ["Course 12 (string)", "Course 12 (number)", "Course [object Promise] (object)", "Course undefined (undefined)"],
      explanation: "Next.js passes params as a Promise; once awaited, each value from the URL is a string.",
      hints: ["What does await give you?", "Do URLs carry numbers or text?"],
    },
    {
      kind: "choice",
      prompt: "What does a `layout.tsx` receive as `children`?",
      options: [
        "The page (or nested layout) for the current route below it",
        "Every page in the app at once",
        "The HTML of the previous page",
        "Nothing: layouts can't have children",
      ],
      answer: 0,
      explanation: "A layout wraps whatever is rendered below its folder: the page, or another layout that wraps the page.",
      hints: ["Layouts wrap.", "What's below the layout's folder?"],
    },
    {
      kind: "choice",
      prompt: "Why use `<Link href=\"/tutors\">` rather than `<a href=\"/tutors\">` for a page in your own app?",
      options: [
        "Link navigates without a full page reload, keeps shared layouts, and prefetches the route",
        "<a> doesn't work in Next.js",
        "Link makes the page load on the server only",
        "Link is required for SEO",
      ],
      answer: 0,
      explanation: "A Link click swaps only what changed and keeps layout state; prefetching makes it feel instant.",
      hints: ["What happens to the layout on a full reload?", "What does Next.js do with links in view?"],
    },
    {
      kind: "choice",
      prompt: "Which folder serves both `/docs/intro` and `/docs/api/routes`?",
      options: ["app/docs/[...slug]", "app/docs/[slug]", "app/docs/(slug)", "app/docs/_slug"],
      answer: 0,
      explanation: "A catch-all segment [...slug] matches one or more parts, giving slug as an array. [slug] matches exactly one part.",
      hints: ["How many URL parts after /docs?", "Which segment takes several parts?"],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: tree("Which URL does this page serve?", `
app/
  (shop)/
    courses/
      [courseId]/
        page.tsx`),
      options: ["/courses/react (and any other course id)", "/shop/courses/react", "/(shop)/courses/[courseId]", "/courses only"],
      answer: 0,
      explanation: "A route group (in parentheses) isn't part of the URL; [courseId] matches any single segment.",
    },
    {
      kind: "output",
      code: js(`
async function Page({ params }) {
  const { slug } = await params;
  return slug.length + " parts, last: " + slug[slug.length - 1];
}
// What Next.js passes for /docs/guides/routing/layouts in app/docs/[...slug]/page.js
Page({ params: Promise.resolve({ slug: ["guides", "routing", "layouts"] }) }).then(console.log);
`),
      options: ["3 parts, last: layouts", "1 parts, last: guides/routing/layouts", "4 parts, last: layouts", "3 parts, last: guides"],
      explanation: "A catch-all segment gives an array of the URL parts it matched.",
    },
    {
      kind: "mistake",
      prompt: "This page should show \"Tutor 7\" for /tutors/7, but it shows \"Tutor undefined\". Which line is wrong?",
      code: js(`
async function TutorPage({ params }) {
  const { id } = params;
  return "Tutor " + id;
}
TutorPage({ params: Promise.resolve({ id: "7" }) }).then(console.log);
`),
      wrongLine: 2,
      fixed: "  const { id } = await params;",
      explanation: "params is a Promise in Next.js 15+. Destructuring the Promise itself finds no id; await it first.",
    },
    {
      kind: "blanks",
      prompt: "Fill the gaps so the page reads the `level` from the query string `/tutors?level=2`.",
      code: js(`
async function TutorsPage({ searchParams }) {
  const { level = "1" } = [___] searchParams;
  return "Level " + level;
}
TutorsPage({ searchParams: Promise.resolve({ level: "2" }) }).then(console.[___]);
`),
      answers: [["await"], ["log"]],
      explanation: "searchParams is a Promise of the query values; await it, then destructure.",
    },
    {
      kind: "multi",
      prompt: "Which of these are true about layouts?",
      options: [
        "The root layout must render <html> and <body>",
        "A layout keeps its state when the user navigates between pages inside it",
        "app/tutors/layout.tsx wraps /tutors and /tutors/7",
        "Every folder must have its own layout.tsx",
      ],
      answer: [0, 1, 2],
      explanation: "Only the root layout is required. Nested layouts are optional and wrap their folder's routes.",
    },
    {
      kind: "choice",
      prompt: "A component in `app/tutors/_components/TutorCard.tsx` isn't a route. Why?",
      options: [
        "A folder starting with _ is private: nothing in it becomes a route",
        "Components can never be in app/",
        "Only files named page.tsx can be imported",
        "It is a route at /tutors/_components",
      ],
      answer: 0,
      explanation: "Only page.tsx (and route.ts) make routes; an _ folder is private for certain, which makes intent clear.",
    },
    {
      kind: "choice",
      prompt: withFile("A highlighted nav link needs to know the current path. What's wrong with this file?", "app/NavLink.tsx", `
import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, children }) {
  const active = usePathname() === href;
  return <Link href={href} className={active ? "active" : ""}>{children}</Link>;
}`),
      options: [
        "usePathname is a hook, so this must be a client component: add \"use client\" at the top",
        "Link can't take a className",
        "usePathname must be awaited",
        "Nothing is wrong",
      ],
      answer: 0,
      explanation: "Components in app/ are server components unless marked \"use client\"; hooks like usePathname need the client. Lesson 2 explains why.",
    },
    {
      kind: "choice",
      prompt: tree("Which layouts wrap the page at `/tutors/7/book`?", `
app/
  layout.tsx
  (marketing)/
    layout.tsx
    about/page.tsx
  tutors/
    layout.tsx
    [id]/
      book/page.tsx`),
      options: [
        "app/layout.tsx, then app/tutors/layout.tsx",
        "All three layouts",
        "Only app/tutors/layout.tsx",
        "app/layout.tsx, then app/(marketing)/layout.tsx",
      ],
      answer: 0,
      explanation: "Layouts on the path from app/ down to the page wrap it. The (marketing) group's layout only wraps routes inside that group.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Server and Client Components",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "In Chapters 7–10 every component ran in the browser. In the App Router, components run on the **server** by default, and only the ones you mark run in the browser too. This is the biggest change from plain React, and the source of most beginner errors in Next.js. Get the model right and the rest of Next.js makes sense.",
      "",
      "**You will learn:**",
      "- what server components are, and what they can and can't do",
      "- `\"use client\"` and the boundary it marks",
      "- what may be passed from a server component to a client component",
      "- putting client components inside server components, and the other way round",
      "- keeping secrets on the server",
      "",
      "## Server components",
      "",
      "A **server component** runs only on the server, while the page is being made. Its output goes to the browser as HTML plus a compact description of the tree (the *RSC payload*); **its code doesn't**. So it can:",
      "",
      "- be `async` and `await` data directly: a `fetch`, a database query, a file;",
      "- use secrets (API keys, the database password) safely, because the code never reaches the browser;",
      "- use big libraries (a Markdown parser, a date library) without adding a byte to the page's JavaScript.",
      "",
      "But it has no interactivity: no `useState`, no `useEffect`, no `onClick`, no browser APIs (`window`, `localStorage`). It runs once per request (or once at build time) and is done.",
      "",
      "```tsx",
      "// app/tutors/page.tsx: a server component (the default)",
      "import { db } from \"@/lib/db\";",
      "",
      "export default async function TutorsPage() {",
      "  const tutors = await db.tutor.findMany();      // runs on the server",
      "  return <ul>{tutors.map((t) => <li key={t.id}>{t.name}</li>)}</ul>;",
      "}",
      "```",
      "",
      "## Client components",
      "",
      "For anything interactive, write a **client component**: put `\"use client\"` at the very top of the file.",
      "",
      "```tsx",
      "// app/tutors/FavouriteButton.tsx",
      "\"use client\";",
      "",
      "import { useState } from \"react\";",
      "",
      "export function FavouriteButton({ tutorId }: { tutorId: string }) {",
      "  const [fav, setFav] = useState(false);",
      "  return <button onClick={() => setFav(!fav)}>{fav ? \"★\" : \"☆\"} Favourite</button>;",
      "}",
      "```",
      "",
      "A client component is still rendered to HTML on the server for the first load (so the page isn't blank), then its JavaScript is sent to the browser, which **hydrates** it: attaches the event handlers and makes it interactive. Everything you learned in Chapters 7–10 applies inside it.",
      "",
      "`\"use client\"` marks a **boundary**: that file, and everything it imports, becomes part of the browser's bundle. You don't add it to every interactive component, only to the entry points from server code. Keep the boundary as low as possible: make the small `FavouriteButton` a client component, not the whole page.",
      "",
      "## Passing props across the boundary",
      "",
      "A server component renders a client component like any other and passes props. Those props travel from the server to the browser, so they must be **serializable**: strings, numbers, booleans, `null`, arrays and plain objects, `Date`, `Map`, `Set`, promises, and JSX. **Functions can't be passed**: an `onSelect={() => …}` written in a server component has nowhere to run in the browser. (The exception is a Server Action, Chapter 12.)",
      "",
      "## Server inside client",
      "",
      "A client component can't *import* a server component, because everything a client file imports becomes client code. But it can *receive* one: pass the server component as `children` (or any JSX prop), and it's rendered on the server and slotted in:",
      "",
      "```tsx",
      "// app/tutors/page.tsx (server)",
      "<Collapsible title=\"Reviews\">     {/* client: useState for open/closed */}",
      "  <Reviews tutorId={id} />       {/* server: reads the database */}",
      "</Collapsible>",
      "```",
      "",
      "Context providers work the same way: a client `ThemeProvider` wraps `{children}` in the layout, and the server components inside it stay server components.",
      "",
      "## Keeping secrets on the server",
      "",
      "Environment variables are only readable on the server, unless their name starts with `NEXT_PUBLIC_`: those are copied into the browser bundle at build time, for anyone to read. So `DATABASE_URL` and `STRIPE_SECRET_KEY` stay unprefixed, and `NEXT_PUBLIC_SITE_NAME` is fine. To make sure a module with secrets is never pulled into client code by mistake, start it with `import \"server-only\";`: the build fails if a client component imports it.",
      "",
      "## On your laptop",
      "",
      "1. Make `FavouriteButton` (above) in `app/tutors/FavouriteButton.tsx` and use it on each tutor's page. Check that clicking works.",
      "2. Remove `\"use client\"` from it and read the error Next.js shows. Put it back.",
      "3. Make `lib/tutors.ts` export the tutor list and a `getTutor(id)` function; start it with `import \"server-only\";` (run `npm install server-only`). Use it from the pages, and try importing it from `FavouriteButton` to see the build complain.",
      "4. Open DevTools → Network, reload a tutor page and look at the JavaScript files: the tutor list's code isn't there."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "choice",
      prompt: "In the App Router, where does a component run if its file has no directive?",
      options: [
        "On the server only: it's a server component",
        "In the browser only",
        "On both, like a client component",
        "Nowhere until it's imported by a client component",
      ],
      answer: 0,
      explanation: "Server components are the default. \"use client\" opts a file (and its imports) into the browser bundle.",
      hints: ["What's the default in app/?", "Which directive changes it?"],
    },
    {
      kind: "choice",
      prompt: "Which of these needs a client component?",
      options: ["A like button with useState and onClick", "A page that awaits a database query", "A footer with static text", "A list rendered from props"],
      answer: 0,
      explanation: "State and event handlers need JavaScript in the browser; the others can be rendered once on the server.",
      hints: ["Which one reacts to the user?", "Which hooks need the browser?"],
    },
    {
      kind: "choice",
      prompt: "What can a server component do that a client component can't?",
      options: [
        "Await a database query directly and use secrets without them reaching the browser",
        "Use useState",
        "Handle onClick",
        "Read localStorage",
      ],
      answer: 0,
      explanation: "Server code never ships to the browser, so it can talk to the database and use secrets. The other three need the browser.",
      hints: ["Where does its code end up?", "Which of these involve the browser?"],
    },
    {
      kind: "choice",
      prompt: "An environment variable must be readable in the browser. How must it be named?",
      options: ["Starting with NEXT_PUBLIC_, like NEXT_PUBLIC_SITE_NAME", "Starting with PUBLIC_", "In lower case", "Any name works"],
      answer: 0,
      explanation: "Only NEXT_PUBLIC_ variables are copied into the browser bundle; everything else stays on the server.",
      hints: ["The prefix is specific to Next.js.", "What about secrets?"],
    },
    {
      kind: "choice",
      prompt: "What does hydration mean?",
      options: [
        "The browser attaches event handlers to server-rendered HTML and makes the client components interactive",
        "The server fetches data before rendering",
        "The page reloads after a form is sent",
        "CSS is loaded",
      ],
      answer: 0,
      explanation: "Client components are rendered to HTML first; hydration brings them to life in the browser.",
      hints: ["The HTML is already there.", "What's missing until the JavaScript runs?"],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: withFile("This server page passes a function to a client component. What happens?", "app/tutors/page.tsx", `
import { TutorPicker } from "./TutorPicker"; // a "use client" file

export default async function Page() {
  const tutors = await getTutors();
  return <TutorPicker tutors={tutors} onPick={(id) => console.log(id)} />;
}`),
      options: [
        "An error: functions can't be passed from a server component to a client component",
        "It works: onPick runs on the server when clicked",
        "It works: onPick is copied to the browser",
        "The page renders, but tutors is empty",
      ],
      answer: 0,
      explanation: "Props crossing the boundary must be serializable. Do the picking inside the client component, or pass a Server Action.",
    },
    {
      kind: "multi",
      prompt: "Which props can a server component pass to a client component?",
      options: ["{ name: \"Rina\", rating: 4.8 }", "new Date()", "<Reviews tutorId=\"7\" /> as children", "() => alert(\"hi\")"],
      answer: [0, 1, 2],
      explanation: "Plain data, Dates and JSX are serializable; a plain function isn't.",
    },
    {
      kind: "choice",
      prompt: withFile("Which components in this tree end up in the browser's JavaScript bundle?", "app/page.tsx", `
// Gallery.tsx starts with "use client" and imports Thumbnail.tsx (no directive).
// Header.tsx has no directive.
import { Header } from "./Header";
import { Gallery } from "./Gallery";

export default function Page() {
  return (
    <>
      <Header />
      <Gallery />
    </>
  );
}`),
      options: [
        "Gallery and Thumbnail",
        "Only Gallery",
        "Header, Gallery and Thumbnail",
        "None of them",
      ],
      answer: 0,
      explanation: "\"use client\" marks a boundary: the file and everything it imports become client code. Header stays on the server.",
    },
    {
      kind: "choice",
      prompt: "A client component `Tabs` should show a server component `Reviews` (which reads the database) in one tab. How?",
      options: [
        "Render <Tabs> in a server component and pass <Reviews /> to it as a prop or children",
        "Import Reviews inside Tabs.tsx",
        "Add \"use client\" to Reviews",
        "Call Reviews() inside a useEffect",
      ],
      answer: 0,
      explanation: "A client file can't import server components, but it can receive them already rendered, as JSX props.",
    },
    {
      kind: "choice",
      prompt: withFile("What's the risk in this file?", "lib/payments.ts", `
const key = process.env.STRIPE_SECRET_KEY;

export async function charge(amount: number) {
  // ... uses key ...
}`),
      options: [
        "If a client component ever imports it, the code ends up in the browser bundle; add import \"server-only\" so the build refuses that",
        "The key is public because it's read with process.env",
        "Functions can't read process.env",
        "There's no risk in any case",
      ],
      answer: 0,
      explanation: "Unprefixed variables aren't sent to the browser, but a mistaken client import would bring this module along. server-only turns that mistake into a build error.",
    },
    {
      kind: "choice",
      prompt: "Where should `\"use client\"` go for a page with a large static article and one interactive \"Copy link\" button?",
      options: [
        "In the small CopyLinkButton file only, keeping the article a server component",
        "At the top of the page file, so everything is interactive",
        "In every component file",
        "In the root layout",
      ],
      answer: 0,
      explanation: "Keep the boundary low: only the interactive leaf ships JavaScript, and the article is plain HTML.",
    },
    {
      kind: "choice",
      prompt: withFile("What's wrong with this server component?", "app/stats/page.tsx", `
export default async function StatsPage() {
  const saved = localStorage.getItem("lastVisit");
  const stats = await getStats();
  return <p>{stats.visits} visits (last: {saved})</p>;
}`),
      options: [
        "localStorage only exists in the browser; reading it in a server component fails",
        "Server components can't be async",
        "getStats must be called in useEffect",
        "Nothing",
      ],
      answer: 0,
      explanation: "Browser APIs (window, localStorage, document) aren't available on the server. Read them in a client component (in an effect or event).",
    },
    {
      kind: "choice",
      prompt: "A ThemeProvider uses `useState` and context. How do you use it in the root layout without turning every page into a client component?",
      options: [
        "Make ThemeProvider a client component that renders {children}, and wrap {children} with it in the layout",
        "Add \"use client\" to the root layout",
        "Call ThemeProvider() as a function in the layout",
        "Context can't be used in Next.js",
      ],
      answer: 0,
      explanation: "The children are rendered on the server and passed through the client provider, so pages stay server components.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. Fetching Data and Route Handlers",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Chapter 10 fetched data in the browser with TanStack Query: the page arrives empty, then asks the server for data. With server components, the page can arrive **with** its data, fetched on the server, close to the database, before any HTML is sent. This lesson covers fetching in server components, avoiding slow waterfalls, and the other direction: **route handlers**, which let your Next.js app answer API requests itself.",
      "",
      "**You will learn:**",
      "- fetching in async server components",
      "- sequential vs parallel requests, and `Promise.all`",
      "- request memoization and `React.cache`",
      "- handing a promise to a client component with `use`",
      "- route handlers: `route.ts` with `GET` and `POST`",
      "",
      "## Fetching in a server component",
      "",
      "A server component is an `async` function, so it simply awaits its data:",
      "",
      "```tsx",
      "// app/tutors/[id]/page.tsx",
      "export default async function TutorPage({ params }: PageProps<\"/tutors/[id]\">) {",
      "  const { id } = await params;",
      "  const res = await fetch(`https://api.example.com/tutors/${id}`);",
      "  if (!res.ok) throw new Error(\"Couldn't load the tutor\");",
      "  const tutor = await res.json();",
      "  return <h1>{tutor.name}</h1>;",
      "}",
      "```",
      "",
      "Or, since the code runs on the server, it can skip the HTTP request and query the database directly (with Prisma in Course B: `await db.tutor.findUnique({ where: { id } })`). No loading state, no effect, no API route in between. By default, a `fetch` here is **not cached**: it runs on every request. Chapter 12 covers caching.",
      "",
      "## Waterfalls",
      "",
      "Each `await` waits for the previous one to finish. When two requests don't depend on each other, awaiting them one after the other makes a **waterfall**: the page takes the sum of both times. Start them together and await both with `Promise.all`, and it takes as long as the slowest. Run this and compare:"
    ),
    {
      kind: "example",
      code: js(`
const delay = (ms, value) => new Promise((resolve) => setTimeout(() => resolve(value), ms));
const getTutor = () => delay(200, "Rina");
const getReviews = () => delay(300, ["Clear", "Patient"]);

async function sequential() {
  const start = Date.now();
  const tutor = await getTutor();
  const reviews = await getReviews();
  return "sequential: " + (Date.now() - start >= 450 ? "about 500 ms (200 + 300)" : "under 450 ms");
}

async function parallel() {
  const start = Date.now();
  const [tutor, reviews] = await Promise.all([getTutor(), getReviews()]);
  return "parallel: " + (Date.now() - start < 450 ? "about 300 ms (the slower one)" : "450 ms or more");
}

sequential().then(console.log).then(parallel).then(console.log);
`),
    },
    md(
      "Sometimes the second request really needs the first one's answer (the tutor's reviews need the tutor's id from a slug lookup): then sequential is right, and lesson 4 shows how to stream the slow part instead of making the whole page wait.",
      "",
      "## Request memoization",
      "",
      "Two components on the same page often need the same data: the layout shows the tutor's name, the page shows their profile. Within one request, Next.js **memoizes** identical `fetch` calls (same URL and options): the second call gets the first one's result without another request. So fetch where you need the data, instead of passing it down through props.",
      "",
      "For things that aren't `fetch`, such as a database query, wrap the function in React's `cache`:",
      "",
      "```ts",
      "import { cache } from \"react\";",
      "",
      "export const getTutor = cache(async (id: string) => db.tutor.findUnique({ where: { id } }));",
      "```",
      "",
      "This memoization lasts for **one request** only. Every new request starts fresh; it isn't a cache between users.",
      "",
      "## Promises to client components",
      "",
      "A server component can also start a request and pass the **promise** to a client component, without awaiting it. The client component reads it with React's `use` (Chapter 9) inside a `Suspense` boundary: the rest of the page is sent at once, and that part fills in when the data arrives.",
      "",
      "```tsx",
      "// page.tsx (server)",
      "const reviewsPromise = getReviews(id);     // not awaited",
      "<Suspense fallback={<p>Loading reviews…</p>}>",
      "  <ReviewList reviews={reviewsPromise} />   {/* \"use client\"; const reviews = use(props.reviews) */}",
      "</Suspense>",
      "```",
      "",
      "## Route handlers",
      "",
      "Sometimes something other than your pages needs data: a mobile app, a webhook from a payment provider, a client component with TanStack Query. A `route.ts` file makes an **API endpoint**. It exports a function per HTTP method, which takes a standard `Request` and returns a standard `Response`:",
      "",
      "```ts",
      "// app/api/tutors/route.ts → /api/tutors",
      "export async function GET(request: Request) {",
      "  const level = new URL(request.url).searchParams.get(\"level\");",
      "  const tutors = await getTutors({ level });",
      "  return Response.json(tutors);",
      "}",
      "",
      "export async function POST(request: Request) {",
      "  const body = await request.json();",
      "  if (!body.name) return Response.json({ error: \"name is required\" }, { status: 400 });",
      "  const tutor = await createTutor(body);",
      "  return Response.json(tutor, { status: 201 });",
      "}",
      "```",
      "",
      "A folder can have a `page.tsx` or a `route.ts`, not both. Dynamic segments work the same way: in `app/api/tutors/[id]/route.ts`, the second argument holds `{ params }`, again a Promise. `Request` and `Response` are the same web standard you used with `fetch` in Chapter 5, so a handler is just a function you can call and test. Try it:"
    ),
    {
      kind: "example",
      code: js(`
const tutors = [
  { id: 1, name: "Rina", level: 1 },
  { id: 2, name: "Budi", level: 2 },
];

async function GET(request) {
  const level = new URL(request.url).searchParams.get("level");
  const found = level ? tutors.filter((t) => t.level === Number(level)) : tutors;
  return Response.json(found);
}

async function POST(request) {
  const body = await request.json();
  if (!body.name) return Response.json({ error: "name is required" }, { status: 400 });
  const tutor = { id: tutors.length + 1, name: body.name, level: body.level ?? 1 };
  tutors.push(tutor);
  return Response.json(tutor, { status: 201 });
}

async function main() {
  let res = await GET(new Request("http://localhost:3000/api/tutors?level=2"));
  console.log(res.status, JSON.stringify(await res.json()));

  res = await POST(new Request("http://localhost:3000/api/tutors", { method: "POST", body: JSON.stringify({}) }));
  console.log(res.status, JSON.stringify(await res.json()));

  res = await POST(new Request("http://localhost:3000/api/tutors", { method: "POST", body: JSON.stringify({ name: "Sari" }) }));
  console.log(res.status, JSON.stringify(await res.json()));
}
main();
`),
    },
    md(
      "Don't call your own route handlers from server components (`fetch(\"/api/tutors\")` in a page): the page is already on the server, so call `getTutors()` directly and skip the extra HTTP round trip. Route handlers are for callers outside your server code.",
      "",
      "## On your laptop",
      "",
      "1. In `lib/tutors.ts`, make `getTutors()` and `getTutor(id)` async, each waiting 500 ms (`await new Promise((r) => setTimeout(r, 500))`) to act like a database.",
      "2. Make the tutor page also load the tutor's reviews from a `getReviews(id)` that takes 800 ms. Time a reload with both awaited one after the other, then with `Promise.all`.",
      "3. Add `app/api/tutors/route.ts` with a `GET` that returns `Response.json(await getTutors())`. Open `http://localhost:3000/api/tutors` in the browser.",
      "4. Add `app/api/tutors/[id]/route.ts` whose `GET` returns one tutor, or `Response.json({ error: \"Not found\" }, { status: 404 })`. Try it with `curl -i http://localhost:3000/api/tutors/99`."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "choice",
      prompt: "How does a server component get its data?",
      options: [
        "It's an async function and awaits the data directly (fetch, a database query)",
        "With useEffect after it mounts",
        "Only through a route handler",
        "With TanStack Query",
      ],
      answer: 0,
      explanation: "Server components run on the server once per request, so they can simply await. Effects and Query are for client components.",
      hints: ["Can a server component be async?", "Does it ever mount in the browser?"],
    },
    {
      kind: "output",
      code: js(`
async function GET(request) {
  const name = new URL(request.url).searchParams.get("name") ?? "guest";
  return Response.json({ greeting: "Hello, " + name });
}
GET(new Request("http://localhost:3000/api/hello?name=Ana"))
  .then((res) => res.json())
  .then((data) => console.log(data.greeting));
`),
      options: ["Hello, Ana", "Hello, guest", "Hello, null", "{ greeting: 'Hello, Ana' }"],
      explanation: "A route handler reads the request with the standard Request/URL APIs and answers with Response.json.",
      hints: ["What's in the query string?", "What does the last then print?"],
    },
    {
      kind: "choice",
      prompt: "Which file makes an API endpoint at `/api/bookings`?",
      options: ["app/api/bookings/route.ts", "app/api/bookings/page.tsx", "api/bookings.ts", "app/api/bookings/handler.ts"],
      answer: 0,
      explanation: "route.ts exports functions named after HTTP methods (GET, POST, …).",
      hints: ["page.tsx is for UI.", "What's the special file for endpoints?"],
    },
    {
      kind: "choice",
      prompt: "Two independent requests take 400 ms and 600 ms. About how long does the page wait if they're awaited one after the other, and with `Promise.all`?",
      options: ["1000 ms, and 600 ms", "600 ms, and 1000 ms", "1000 ms both ways", "600 ms both ways"],
      answer: 0,
      explanation: "Sequential awaits add up; started together, they take as long as the slowest.",
      hints: ["Does the second start before the first ends?", "With Promise.all, what decides the time?"],
    },
    {
      kind: "choice",
      prompt: "A layout and a page on the same route both call `fetch(\"https://api.example.com/me\")`. How many requests are made for one page view?",
      options: ["One: identical fetch calls are memoized within a request", "Two", "None: layouts can't fetch", "One per component that renders"],
      answer: 0,
      explanation: "Within one request, identical fetches share one result, so components can fetch what they need without prop drilling.",
      hints: ["Same URL, same request.", "What does Next.js do with identical fetches?"],
    },
  ],
  check: [
    {
      kind: "output",
      code: js(`
const bookings = [];

async function POST(request) {
  const { tutorId, slot } = await request.json();
  if (!tutorId || !slot) return Response.json({ error: "tutorId and slot are required" }, { status: 400 });
  if (bookings.some((b) => b.tutorId === tutorId && b.slot === slot)) {
    return Response.json({ error: "That slot is taken" }, { status: 409 });
  }
  bookings.push({ tutorId, slot });
  return Response.json({ ok: true }, { status: 201 });
}

const send = (body) => POST(new Request("http://x/api/bookings", { method: "POST", body: JSON.stringify(body) }));

(async () => {
  const a = await send({ tutorId: 7, slot: "Mon 10:00" });
  const b = await send({ tutorId: 7, slot: "Mon 10:00" });
  const c = await send({ tutorId: 7 });
  console.log(a.status, b.status, c.status);
})();
`),
      options: ["201 409 400", "201 201 400", "201 409 201", "200 409 400"],
      explanation: "The first books the slot, the second finds it taken (409 Conflict), the third is missing slot (400 Bad Request).",
    },
    {
      kind: "output",
      code: js(`
const delay = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
const log = [];

async function page() {
  const p1 = delay(50, "tutor").then((v) => { log.push(v); return v; });
  const p2 = delay(10, "reviews").then((v) => { log.push(v); return v; });
  const [tutor, reviews] = await Promise.all([p1, p2]);
  log.push(tutor + "+" + reviews);
}

page().then(() => console.log(log.join(", ")));
`),
      options: ["reviews, tutor, tutor+reviews", "tutor, reviews, tutor+reviews", "tutor+reviews", "reviews, tutor, reviews+tutor"],
      explanation: "Both start at once; the faster one finishes first. Promise.all still returns the results in the order you passed them.",
    },
    {
      kind: "mistake",
      prompt: "The handler should answer 404 for an unknown tutor, but it answers 200. Which line is wrong?",
      code: js(`
const tutors = { 7: "Rina" };
async function GET(request, { params }) {
  const { id } = await params;
  if (!tutors[id]) return Response.json({ error: "Not found" });
  return Response.json({ name: tutors[id] });
}
GET(new Request("http://x/api/tutors/99"), { params: Promise.resolve({ id: "99" }) }).then((r) => console.log(r.status));
`),
      wrongLine: 4,
      fixed: '  if (!tutors[id]) return Response.json({ error: "Not found" }, { status: 404 });',
      explanation: "Response.json defaults to status 200; an error needs its status set in the second argument.",
    },
    {
      kind: "blanks",
      prompt: "Fill the gaps so the handler reads the JSON body and answers 201 Created.",
      code: js(`
async function POST(request) {
  const body = await request.[___]();
  return Response.json({ created: body.title }, { [___]: 201 });
}
POST(new Request("http://x/api/notes", { method: "POST", body: JSON.stringify({ title: "Loops" }) }))
  .then(async (res) => console.log(res.status, (await res.json()).created));
`),
      answers: [["json"], ["status"]],
      explanation: "request.json() parses the body; the second argument to Response.json sets the status.",
    },
    {
      kind: "multi",
      prompt: "When is a route handler the right tool?",
      options: [
        "A mobile app needs the list of tutors as JSON",
        "A payment provider sends a webhook when a payment succeeds",
        "A server component on the same site needs the tutor list",
        "A client component loads more results with TanStack Query",
      ],
      answer: [0, 1, 3],
      explanation: "Route handlers serve callers outside your server code. A server component should call the data function directly.",
    },
    {
      kind: "choice",
      prompt: "What does `React.cache(getTutor)` give you in a Next.js server component?",
      options: [
        "Calls with the same arguments during one request share one result",
        "A cache shared by all users for an hour",
        "A copy of the data in localStorage",
        "Automatic retries",
      ],
      answer: 0,
      explanation: "React.cache memoizes per request. Caching across requests is Chapter 12's \"use cache\".",
    },
    {
      kind: "choice",
      prompt: withFile("What's wasteful here?", "app/tutors/page.tsx", `
export default async function TutorsPage() {
  const res = await fetch("http://localhost:3000/api/tutors");
  const tutors = await res.json();
  return <TutorList tutors={tutors} />;
}`),
      options: [
        "The page is already on the server: calling its own API adds an HTTP round trip; call getTutors() directly",
        "fetch can't be used in server components",
        "The page should use useEffect",
        "Nothing",
      ],
      answer: 0,
      explanation: "Server components can call the same data functions the route handler uses, without going through HTTP.",
    },
    {
      kind: "choice",
      prompt: "A tutor page needs the tutor (fast) and their reviews (slow), and the reviews don't need the tutor. Which keeps the page fastest?",
      options: [
        "Start both, await the tutor, and pass the reviews promise to a component inside <Suspense> that reads it with use",
        "Await the tutor, then await the reviews",
        "Fetch both in a client component's useEffect",
        "Fetch the reviews in the root layout",
      ],
      answer: 0,
      explanation: "No waterfall, and the page doesn't wait for the slow part: the reviews stream in when ready (lesson 4).",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. Loading, Streaming and Errors",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A server component that awaits slow data holds up the page: the user stares at the old page until everything is ready. And data fails: a tutor id that doesn't exist, a database that's down. This lesson covers the files and functions Next.js gives you to show something useful while waiting, and when things go wrong.",
      "",
      "**You will learn:**",
      "- `loading.tsx`: an instant loading screen for a route",
      "- streaming with `<Suspense>`: show the page, fill in the slow parts",
      "- `error.tsx`: catching errors per route segment, with `retry`",
      "- `notFound()` and `not-found.tsx`",
      "- expected errors as values, unexpected errors as throws",
      "",
      "## loading.tsx",
      "",
      "Put a `loading.tsx` next to a `page.tsx`, and Next.js wraps the page in a `Suspense` boundary with it as the fallback:",
      "",
      "```tsx",
      "// app/tutors/[id]/loading.tsx",
      "export default function Loading() {",
      "  return <p>Loading tutor…</p>;",
      "}",
      "```",
      "",
      "When the user clicks a link to `/tutors/7`, the layout stays, the loading screen appears **at once**, and the page replaces it when its data is ready. It's also what makes navigations feel instant: the loading screen can be prefetched with the link.",
      "",
      "## Streaming",
      "",
      "`loading.tsx` covers the whole page. Often only one part is slow. Wrap that part in its own `<Suspense>`:",
      "",
      "```tsx",
      "export default async function TutorPage({ params }: PageProps<\"/tutors/[id]\">) {",
      "  const { id } = await params;",
      "  const tutor = await getTutor(id);                 // fast",
      "  return (",
      "    <>",
      "      <h1>{tutor.name}</h1>",
      "      <Suspense fallback={<p>Loading reviews…</p>}>",
      "        <Reviews tutorId={id} />                     {/* async, slow */}",
      "      </Suspense>",
      "    </>",
      "  );",
      "}",
      "```",
      "",
      "The server sends the HTML up to the boundary straight away, with the fallback in place, keeps the connection open, and **streams** the reviews' HTML when they're done; React swaps it in. The user reads the tutor's profile while the reviews load. Several boundaries stream independently, each as soon as it's ready. Design fallbacks that look like the content (a *skeleton*) so the page doesn't jump when it arrives.",
      "",
      "## Errors",
      "",
      "Next.js separates two kinds of error:",
      "",
      "- **Expected errors** are part of normal use: a form with a taken email, a search with no results. Handle them as values: return `{ error: \"…\" }` and show it, or render a message.",
      "- **Unexpected errors** are bugs or outages: the database is down. Throw them, and let an **error boundary** show a fallback.",
      "",
      "An `error.tsx` file is an error boundary for its route segment. It must be a client component, and receives the error and a `retry` function that tries to load and render the segment again:",
      "",
      "```tsx",
      "// app/tutors/error.tsx",
      "\"use client\";",
      "",
      "export default function TutorsError({ error, retry }: { error: Error; retry: () => void }) {",
      "  return (",
      "    <div>",
      "      <p>Something went wrong loading tutors.</p>",
      "      <button onClick={() => retry()}>Try again</button>",
      "    </div>",
      "  );",
      "}",
      "```",
      "",
      "An error bubbles up to the **nearest** `error.tsx` above where it happened, and only that segment is replaced: the layouts above it, with their navigation, keep working. (`error.tsx` doesn't catch errors in the layout of its own folder, because it sits inside that layout; the parent folder's `error.tsx` does. `global-error.tsx` catches errors in the root layout itself.) In production the error message is hidden from the user, so you don't leak details; log it on the server.",
      "",
      "## Not found",
      "",
      "For a tutor id that doesn't exist, call `notFound()` from `next/navigation`. It stops rendering and shows the nearest `not-found.tsx`, with a 404 status:",
      "",
      "```tsx",
      "import { notFound } from \"next/navigation\";",
      "",
      "const tutor = await getTutor(id);",
      "if (!tutor) notFound();",
      "```",
      "",
      "Similarly, `redirect(\"/login\")` sends the user elsewhere. Both work by throwing a special error that Next.js catches, so don't wrap them in your own `try`/`catch`.",
      "",
      "## On your laptop",
      "",
      "1. Add `app/tutors/[id]/loading.tsx` and click between tutors: watch the loading screen appear at once.",
      "2. Move the reviews into their own async `Reviews` component inside `<Suspense>` on the tutor page. Reload with the Network tab open: the page arrives first, the reviews later, in the same response.",
      "3. In `getTutor`, return `null` for an unknown id and call `notFound()` in the page. Add `app/tutors/[id]/not-found.tsx` with a friendly message and a link back.",
      "4. Make `getReviews` throw for tutor 3. Add `app/tutors/error.tsx` with a Try again button, and check the nav still works while the error shows."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "choice",
      prompt: "What does a `loading.tsx` next to a `page.tsx` do?",
      options: [
        "It's shown at once while the page's data loads, as the page's Suspense fallback",
        "It's shown only when the page throws",
        "It replaces the layout during navigation",
        "It preloads images",
      ],
      answer: 0,
      explanation: "Next.js wraps the page in Suspense with loading.tsx as the fallback; the layout stays.",
      hints: ["Which React feature shows a fallback while waiting?", "Is it about errors?"],
    },
    {
      kind: "choice",
      prompt: "Why must `error.tsx` start with `\"use client\"`?",
      options: [
        "Error boundaries are client components: the fallback has to react to the error and run retry in the browser",
        "So the error message is hidden",
        "Because errors only happen in the browser",
        "It doesn't need to",
      ],
      answer: 0,
      explanation: "The boundary catches and recovers in the browser; its Try again button needs an event handler.",
      hints: ["Does it have a button?", "Where do event handlers run?"],
    },
    {
      kind: "choice",
      prompt: "A tutor id in the URL doesn't exist. What should the page do?",
      options: ["Call notFound() so the nearest not-found.tsx is shown with a 404", "Throw new Error(\"no tutor\")", "Return null", "Redirect to the home page"],
      answer: 0,
      explanation: "A missing resource isn't a crash; notFound() gives the right page and status.",
      hints: ["Is it a bug or a normal case?", "Which status fits?"],
    },
    {
      kind: "choice",
      prompt: "A sign-up form's email is already taken. How should that be handled?",
      options: [
        "As an expected error: return a value like { error: \"That email is taken\" } and show it",
        "Throw, so error.tsx shows",
        "Call notFound()",
        "Ignore it",
      ],
      answer: 0,
      explanation: "Expected errors are part of normal use; error boundaries are for unexpected failures.",
      hints: ["Is this a bug?", "Should the whole segment be replaced?"],
    },
    {
      kind: "choice",
      prompt: "What does streaming let a page do?",
      options: [
        "Send the parts that are ready at once and fill in slower parts as they finish, in the same response",
        "Play video",
        "Load the page in the background before the user visits",
        "Send the page twice",
      ],
      answer: 0,
      explanation: "With Suspense boundaries, the server sends HTML in pieces; fallbacks are replaced as data arrives.",
      hints: ["Think of Suspense.", "Does the user wait for everything?"],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: tree("`getReviews` throws while rendering `/tutors/3`. Which file's fallback is shown?", `
app/
  layout.tsx
  error.tsx
  tutors/
    layout.tsx
    error.tsx
    [id]/
      page.tsx        <- renders <Reviews />, which throws`),
      options: [
        "app/tutors/error.tsx, inside the tutors layout, which keeps working",
        "app/error.tsx",
        "Both, one inside the other",
        "None: the whole page goes blank",
      ],
      answer: 0,
      explanation: "An error bubbles to the nearest error boundary above it. The layouts above that boundary stay on screen.",
    },
    {
      kind: "choice",
      prompt: tree("`app/tutors/layout.tsx` itself throws. Which boundary catches it?", `
app/
  layout.tsx
  error.tsx
  tutors/
    layout.tsx      <- throws
    error.tsx
    page.tsx`),
      options: [
        "app/error.tsx: tutors/error.tsx sits inside the tutors layout, so it can't catch the layout's own errors",
        "app/tutors/error.tsx",
        "global-error.tsx",
        "None",
      ],
      answer: 0,
      explanation: "A segment's error.tsx wraps its page and children, inside its layout. Errors in the layout go to the parent segment's boundary.",
    },
    {
      kind: "choice",
      prompt: withFile("What does the user see first when this page is requested, and what next?", "app/tutors/[id]/page.tsx", `
export default async function Page({ params }) {
  const { id } = await params;
  const tutor = await getTutor(id);            // 100 ms
  return (
    <>
      <h1>{tutor.name}</h1>
      <Suspense fallback={<p>Loading schedule…</p>}>
        <Schedule tutorId={id} />              {/* awaits 2 s */}
      </Suspense>
    </>
  );
}`),
      options: [
        "The name and \"Loading schedule…\" after about 100 ms, then the schedule after about 2 s",
        "Nothing for 2 s, then everything",
        "\"Loading schedule…\" alone, then the name and schedule together",
        "The schedule first, then the name",
      ],
      answer: 0,
      explanation: "Everything outside the boundary is sent as soon as the tutor is loaded; the schedule streams in later.",
    },
    {
      kind: "choice",
      prompt: withFile("Why is this a problem?", "app/tutors/[id]/page.tsx", `
try {
  const tutor = await getTutor(id);
  if (!tutor) notFound();
  return <Profile tutor={tutor} />;
} catch (e) {
  return <p>Couldn't load the tutor</p>;
}`),
      options: [
        "notFound() works by throwing a special error; the catch swallows it, so no 404 page is shown",
        "notFound() must be awaited",
        "try/catch isn't allowed in server components",
        "Nothing is wrong",
      ],
      answer: 0,
      explanation: "notFound() and redirect() throw for Next.js to catch. Call them outside your own try/catch (or rethrow them).",
    },
    {
      kind: "multi",
      prompt: "Which of these are true about `error.tsx`?",
      options: [
        "It must be a client component",
        "It receives the error and a retry function",
        "The layouts above it stay interactive while it's shown",
        "It catches errors thrown in event handlers",
      ],
      answer: [0, 1, 2],
      explanation: "Error boundaries catch errors during rendering; errors in event handlers must be caught in the handler.",
    },
    {
      kind: "choice",
      prompt: "A dashboard has three slow widgets of different speeds. How do you show each as soon as it's ready?",
      options: [
        "Wrap each widget in its own <Suspense> with its own fallback",
        "One loading.tsx for the page",
        "await all three with Promise.all at the top of the page",
        "Fetch them in useEffect",
      ],
      answer: 0,
      explanation: "Each boundary streams independently. One loading.tsx (or Promise.all) would wait for the slowest.",
    },
    {
      kind: "output",
      code: js(`
// A model of how Next.js finds the nearest error boundary for a route.
const files = ["app/error.js", "app/tutors/error.js", "app/tutors/[id]/book/page.js"];

function nearestBoundary(segmentDir) {
  const parts = segmentDir.split("/");
  while (parts.length) {
    const candidate = parts.join("/") + "/error.js";
    if (files.includes(candidate)) return candidate;
    parts.pop();
  }
  return "global-error.js";
}

console.log(nearestBoundary("app/tutors/[id]/book"));
console.log(nearestBoundary("app/about"));
`),
      options: ["app/tutors/error.js\napp/error.js", "app/error.js\napp/error.js", "app/tutors/error.js\nglobal-error.js", "global-error.js\napp/error.js"],
      explanation: "Walk up from the segment to the first folder with an error file.",
    },
    {
      kind: "choice",
      prompt: "What does the user see in production when an `error.tsx` shows a server component's error?",
      options: [
        "A generic message (and a digest to find the log), not the original error text, so internals aren't leaked",
        "The full stack trace",
        "The database password",
        "Nothing: production hides error.tsx",
      ],
      answer: 0,
      explanation: "Next.js strips the details from server errors sent to the browser in production; log them on the server.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsChapter["unitTest"] = [
  {
    kind: "choice",
    prompt: "Which file shows the page at `/courses/react/lessons`?",
    options: ["app/courses/[slug]/lessons/page.tsx", "app/courses/react/lessons.tsx", "app/courses/[slug]/lessons/layout.tsx", "app/(courses)/[slug]/page.tsx"],
    answer: 0,
    explanation: "Each folder is a segment; [slug] matches \"react\", and page.tsx makes the route public.",
  },
  {
    kind: "output",
    code: js(`
async function LessonPage({ params, searchParams }) {
  const { slug, n } = await params;
  const { mode = "read" } = await searchParams;
  return slug + " / lesson " + (Number(n) + 1) + " / " + mode;
}
LessonPage({
  params: Promise.resolve({ slug: "react", n: "2" }),
  searchParams: Promise.resolve({}),
}).then(console.log);
`),
    options: ["react / lesson 3 / read", "react / lesson 21 / read", "react / lesson 3 / undefined", "react / lesson NaN / read"],
    explanation: "URL values are strings, so Number(n) is needed before adding; the missing mode takes its default.",
  },
  {
    kind: "choice",
    prompt: "The user moves from `/tutors/1` to `/tutors/2`. A video plays in `app/tutors/layout.tsx`. What happens to it?",
    options: ["It keeps playing: a shared layout isn't re-rendered on navigation", "It restarts", "It stops until the page loads", "The layout is unmounted and mounted again"],
    answer: 0,
    explanation: "Layouts persist across navigations between the pages they wrap; only the page part changes.",
  },
  {
    kind: "choice",
    prompt: "What's a route group like `app/(admin)/` for?",
    options: [
      "Grouping routes and giving them their own layout without adding a segment to the URL",
      "Making routes private",
      "Adding /admin to every URL inside it",
      "Marking routes as client components",
    ],
    answer: 0,
    explanation: "Parentheses keep the folder out of the URL; its layout.tsx wraps only the routes inside.",
  },
  {
    kind: "multi",
    prompt: "Which of these can a server component do?",
    options: ["await a database query", "read process.env.DATABASE_URL", "render a client component and pass it data", "call useState"],
    answer: [0, 1, 2],
    explanation: "Hooks like useState need a client component.",
  },
  {
    kind: "choice",
    prompt: withFile("What happens when this page is visited?", "app/counter/page.tsx", `
import { useState } from "react";

export default function CounterPage() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}`),
    options: [
      "An error: useState and onClick need a client component; add \"use client\" (or move the button into one)",
      "It works like plain React",
      "The button shows but clicks do nothing, with no error",
      "The page is static, so n is always 0",
    ],
    answer: 0,
    explanation: "Files in app/ are server components unless marked \"use client\".",
  },
  {
    kind: "choice",
    prompt: "Which environment variable can a client component read?",
    options: ["NEXT_PUBLIC_MAPS_KEY", "MAPS_KEY", "DATABASE_URL", "SECRET_NEXT_KEY"],
    answer: 0,
    explanation: "Only NEXT_PUBLIC_ variables are put into the browser bundle.",
  },
  {
    kind: "choice",
    prompt: "A client component imports `lib/db.ts`, which starts with `import \"server-only\";`. What happens?",
    options: ["The build fails with an error pointing at the import", "The database runs in the browser", "The import is silently ignored", "It works in development only"],
    answer: 0,
    explanation: "server-only turns an accidental client import into a build error, so secrets can't leak.",
  },
  {
    kind: "choice",
    prompt: withFile("How many components here run in the browser?", "app/tutors/[id]/page.tsx", `
// BookButton.tsx starts with "use client". Profile.tsx and Bio.tsx have no directive.
export default async function Page({ params }) {
  const { id } = await params;
  const tutor = await getTutor(id);
  return (
    <Profile tutor={tutor}>
      <Bio text={tutor.bio} />
      <BookButton tutorId={id} />
    </Profile>
  );
}`),
    options: ["One: BookButton", "Two: BookButton and Bio", "All of them", "None"],
    answer: 0,
    explanation: "Only files marked \"use client\" (and what they import) are client code; Profile and Bio stay on the server.",
  },
  {
    kind: "choice",
    prompt: "Which prop can't be passed from a server component to a client component?",
    options: ["onChange={(v) => save(v)} written in the server component", "tutors={[{ id: 1, name: \"Rina\" }]}", "startsAt={new Date()}", "children={<Reviews />}"],
    answer: 0,
    explanation: "Plain functions aren't serializable; the others are.",
  },
  {
    kind: "output",
    code: js(`
const delay = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
const order = [];
const track = (name, ms) => delay(ms, name).then((v) => { order.push(v); return v; });

async function page() {
  const tutor = await track("tutor", 30);
  const [reviews, schedule] = await Promise.all([track("reviews", 20), track("schedule", 10)]);
  return [tutor, reviews, schedule].join("+");
}
page().then((r) => console.log(order.join(" ") + " | " + r));
`),
    options: ["tutor schedule reviews | tutor+reviews+schedule", "schedule reviews tutor | tutor+reviews+schedule", "tutor reviews schedule | tutor+reviews+schedule", "tutor schedule reviews | tutor+schedule+reviews"],
    explanation: "The tutor is awaited first; then the two start together and the faster finishes first, but Promise.all keeps the order you gave.",
  },
  {
    kind: "choice",
    prompt: "Where does a `fetch` in a server component get its result on a second visit, by default in Next.js 16?",
    options: [
      "It runs again: fetch isn't cached by default (use \"use cache\" to cache it)",
      "From the browser's cache",
      "From a cache that lasts a day",
      "From the first visitor's result",
    ],
    answer: 0,
    explanation: "Uncached by default; Chapter 12 covers \"use cache\". Within one request, identical fetches are memoized.",
  },
  {
    kind: "output",
    code: js(`
async function GET(request) {
  const url = new URL(request.url);
  const page = Number(url.searchParams.get("page") ?? "1");
  if (!Number.isInteger(page) || page < 1) {
    return Response.json({ error: "page must be a whole number from 1" }, { status: 400 });
  }
  return Response.json({ page, items: ["item " + (page * 10 - 9)] });
}
(async () => {
  for (const q of ["", "?page=3", "?page=two"]) {
    const res = await GET(new Request("http://x/api/items" + q));
    const body = await res.json();
    console.log(res.status, body.items ? body.items[0] : body.error);
  }
})();
`),
    options: [
      "200 item 1\n200 item 21\n400 page must be a whole number from 1",
      "200 item 1\n200 item 21\n200 item NaN",
      "400 page must be a whole number from 1\n200 item 21\n400 page must be a whole number from 1",
      "200 item 1\n200 item 30\n400 page must be a whole number from 1",
    ],
    explanation: "No page means 1; \"two\" becomes NaN, which isn't an integer, so the handler answers 400.",
  },
  {
    kind: "choice",
    prompt: "Which pair is a correct `route.ts`?",
    options: [
      "export async function GET(request: Request) { return Response.json(data); }",
      "export default function handler(req, res) { res.json(data); }",
      "export async function get() { return data; }",
      "export const GET = data;",
    ],
    answer: 0,
    explanation: "A route handler exports functions named after HTTP methods, taking a Request and returning a Response.",
  },
  {
    kind: "mistake",
    prompt: "This handler should create a note and answer 201, but every request crashes. Which line is wrong?",
    code: js(`
const notes = [];
async function POST(request) {
  const body = request.json();
  notes.push({ title: body.title.trim() });
  return Response.json({ count: notes.length }, { status: 201 });
}
POST(new Request("http://x/api/notes", { method: "POST", body: JSON.stringify({ title: " Arrays " }) }))
  .then((res) => console.log(res.status));
`),
    wrongLine: 3,
    fixed: "  const body = await request.json();",
    explanation: "request.json() returns a Promise; without await, body.title is undefined.",
  },
  {
    kind: "choice",
    prompt: "A page awaits a 2-second query before rendering anything. What's the simplest way to show the user something at once?",
    options: ["Add a loading.tsx next to the page", "Add an error.tsx", "Make the page a client component", "Use a route handler"],
    answer: 0,
    explanation: "loading.tsx becomes the page's Suspense fallback, shown immediately on navigation.",
  },
  {
    kind: "choice",
    prompt: "What does `<Suspense fallback={<Spinner />}>` around a slow async server component do?",
    options: [
      "The rest of the page is sent at once with the spinner in place; the component's HTML streams in when ready",
      "The whole page waits, then shows the spinner",
      "The component is moved to the client",
      "The component is cached",
    ],
    answer: 0,
    explanation: "Suspense boundaries let the server stream the page in parts.",
  },
  {
    kind: "choice",
    prompt: "Which props does an `error.tsx` component receive in Next.js 16?",
    options: ["error and retry", "params and searchParams", "children only", "request and response"],
    answer: 0,
    explanation: "retry() re-fetches and re-renders the segment (reset() still exists for clearing the state without re-fetching).",
  },
  {
    kind: "mistake",
    prompt: "The \"Try again\" handler should only clear the error once the reload works, but the message disappears even when it fails again. Which line is wrong?",
    code: js(`
let error = "Database is down";
let attempts = 0;
const load = () => { attempts++; if (attempts < 2) throw new Error("still down"); return "data"; };
function retry() { error = null; try { load(); } catch (e) { console.log("failed:", e.message); } }
retry();
console.log("error shown:", error);
`),
    wrongLine: 4,
    fixed: "function retry() { try { load(); error = null; } catch (e) { console.log(\"failed:\", e.message); } }",
    explanation: "Clear the error only after the reload succeeds; otherwise the user sees nothing wrong while the data is still missing.",
  },
  {
    kind: "choice",
    prompt: "A course slug in the URL doesn't exist. Which is right?",
    options: [
      "if (!course) notFound();  (from next/navigation)",
      "if (!course) throw new Error(\"404\");",
      "if (!course) return Response.json({}, { status: 404 });",
      "if (!course) window.location.href = \"/404\";",
    ],
    answer: 0,
    explanation: "notFound() shows the nearest not-found.tsx with a 404 status. Response belongs in route handlers.",
  },
  {
    kind: "choice",
    prompt: "A form submission fails because the chosen time slot was just taken. How should this be shown?",
    options: [
      "Return it as a value (like { error: \"That slot was just taken\" }) and show it next to the form",
      "Throw, so error.tsx replaces the page",
      "Call notFound()",
      "Reload the page",
    ],
    answer: 0,
    explanation: "It's an expected error; error boundaries are for bugs and outages.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps so the handler reads the tutor id from the dynamic segment and answers 404 when it's unknown.",
    code: js(`
const tutors = { "7": "Rina" };
async function GET(request, { params }) {
  const { id } = await [___];
  if (!tutors[id]) return Response.json({ error: "Not found" }, { status: [___] });
  return Response.json({ name: tutors[id] });
}
GET(new Request("http://x/api/tutors/8"), { params: Promise.resolve({ id: "8" }) }).then((r) => console.log(r.status));
`),
    answers: [["params"], ["404"]],
    explanation: "A route handler's second argument holds params, a Promise like a page's.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps so both requests start at once and the function waits for both.",
    code: js(`
const delay = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
async function load() {
  const [tutor, slots] = await Promise.[___]([delay(30, "Rina"), delay(20, 4)]);
  return tutor + " has " + slots + " free slots";
}
load().then(console.[___]);
`),
    answers: [["all"], ["log"]],
    explanation: "Promise.all runs independent requests in parallel and returns results in order.",
  },
  {
    kind: "write",
    prompt: "Write `matchRoute(pattern, path)` like the App Router's matcher. `pattern` is like `\"/tutors/[id]/book\"` and `path` like `\"/tutors/7/book\"`. Return the params object (`{ id: \"7\" }`) if they match, or `null`. Segments in `[brackets]` match any one non-empty part; other segments must be equal. Both have the same number of parts to match.",
    starter: "function matchRoute(pattern, path) {\n  \n}\n",
    solution: js(`
function matchRoute(pattern, path) {
  const want = pattern.split("/").filter(Boolean);
  const got = path.split("/").filter(Boolean);
  if (want.length !== got.length) return null;
  const params = {};
  for (let i = 0; i < want.length; i++) {
    const m = /^\\[(\\w+)\\]$/.exec(want[i]);
    if (m) params[m[1]] = got[i];
    else if (want[i] !== got[i]) return null;
  }
  return params;
}
`),
    tests: [
      { call: 'console.log(JSON.stringify(matchRoute("/tutors/[id]/book", "/tutors/7/book")));' },
      { call: 'console.log(matchRoute("/tutors/[id]", "/tutors"), matchRoute("/tutors/[id]", "/teachers/7"));' },
      { call: 'console.log(JSON.stringify(matchRoute("/[course]/lessons/[n]", "/react/lessons/3")), JSON.stringify(matchRoute("/", "/")));' },
      { call: 'console.log(matchRoute("/tutors/[id]", "/tutors/7/book"));', hidden: true },
    ],
    explanation: "Split both into parts, compare part by part, and collect the dynamic ones. Values from the URL stay strings.",
  },
  {
    kind: "write",
    prompt: "Write a route handler `GET(request)` for `/api/tutors`. It reads `q` from the query string and answers `Response.json(list)` with the tutors whose name contains `q` (ignoring case), or all tutors when there's no `q`. If `q` is shorter than 2 characters (but present), answer status 400 with `{ error: \"q must be at least 2 characters\" }`. The tutors are in the array `TUTORS` (given).",
    starter: "const TUTORS = [\"Rina\", \"Budi\", \"Sari\", \"Arif\"];\n\nasync function GET(request) {\n  \n}\n",
    solution: js(`
const TUTORS = ["Rina", "Budi", "Sari", "Arif"];

async function GET(request) {
  const q = new URL(request.url).searchParams.get("q");
  if (q === null) return Response.json(TUTORS);
  if (q.length < 2) return Response.json({ error: "q must be at least 2 characters" }, { status: 400 });
  return Response.json(TUTORS.filter((t) => t.toLowerCase().includes(q.toLowerCase())));
}
`),
    tests: [
      { call: 'GET(new Request("http://x/api/tutors?q=ri")).then(async (r) => console.log(r.status, JSON.stringify(await r.json())));' },
      { call: 'GET(new Request("http://x/api/tutors")).then(async (r) => console.log(r.status, (await r.json()).length));' },
      { call: 'GET(new Request("http://x/api/tutors?q=a")).then(async (r) => console.log(r.status, (await r.json()).error));' },
      { call: 'GET(new Request("http://x/api/tutors?q=BU")).then(async (r) => console.log(JSON.stringify(await r.json())));', hidden: true },
    ],
    explanation: "searchParams.get returns null when the key is missing, which is different from an empty or short value.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test

const CHALLENGE: JsChapter["challengeTest"] = [
  {
    kind: "choice",
    prompt: tree("Which URLs does this app have?", `
app/
  page.tsx
  (auth)/
    login/page.tsx
  dashboard/
    layout.tsx
    _charts/Chart.tsx
    settings/page.tsx
  api/
    me/route.ts`),
    options: [
      "/, /login, /dashboard/settings, /api/me",
      "/, /auth/login, /dashboard, /dashboard/settings, /api/me",
      "/, /login, /dashboard, /dashboard/_charts, /dashboard/settings",
      "/, /(auth)/login, /dashboard/settings, /api/me",
    ],
    answer: 0,
    explanation: "Groups aren't in the URL, _ folders are private, and /dashboard has a layout but no page, so it isn't a route itself.",
  },
  {
    kind: "output",
    code: js(`
async function DocsPage({ params }) {
  const { slug = [] } = await params;
  return slug.length === 0 ? "Docs home" : "Docs: " + slug.join(" > ");
}
// app/docs/[[...slug]]/page.js, visited at /docs and at /docs/routing/layouts
(async () => {
  console.log(await DocsPage({ params: Promise.resolve({}) }));
  console.log(await DocsPage({ params: Promise.resolve({ slug: ["routing", "layouts"] }) }));
})();
`),
    options: ["Docs home\nDocs: routing > layouts", "Docs: \nDocs: routing > layouts", "Docs home\nDocs: routing,layouts", "TypeError"],
    explanation: "An optional catch-all also matches the bare path, with no slug at all.",
  },
  {
    kind: "choice",
    prompt: "`app/shop/layout.tsx` and `app/shop/page.tsx` both await `getCart()`, which calls `fetch(\"https://api.example.com/cart\")`. How many cart requests does one page view make?",
    options: ["One: identical fetches in one request are memoized", "Two", "One per user, cached forever", "Zero: layouts render before the data exists"],
    answer: 0,
    explanation: "Request memoization dedupes identical fetches in one render. For a database call, wrap it in React's cache.",
  },
  {
    kind: "choice",
    prompt: withFile("What's the bug?", "app/profile/page.tsx", `
"use client";

import { db } from "@/lib/db";

export default async function ProfilePage() {
  const me = await db.user.findFirst();
  return <h1>{me.name}</h1>;
}`),
    options: [
      "\"use client\" puts the database code in the browser bundle (and client components can't be async); remove \"use client\" so it's a server component",
      "findFirst must be findUnique",
      "async pages must be client components",
      "Nothing",
    ],
    answer: 0,
    explanation: "Database access belongs in server components. Marking the page as a client component ships it to the browser.",
  },
  {
    kind: "multi",
    prompt: "A client `Modal` component shows details that a server component `TutorDetails` loads from the database. Which approaches work?",
    options: [
      "In the server page: <Modal><TutorDetails id={id} /></Modal>",
      "In the server page: <Modal details={<TutorDetails id={id} />} />",
      "In Modal.tsx: import { TutorDetails } and render it",
      "Pass the TutorDetails function as a prop: <Modal Details={TutorDetails} />",
    ],
    answer: [0, 1],
    explanation: "Rendered JSX can cross the boundary; importing a server component into a client file, or passing the component function, can't.",
  },
  {
    kind: "choice",
    prompt: "Why keep `\"use client\"` as low in the tree as possible?",
    options: [
      "Everything a client file imports ships to the browser; a low boundary keeps most of the page as server-rendered HTML with no JavaScript",
      "Client components can't have children",
      "Server components are slower",
      "It's required by TypeScript",
    ],
    answer: 0,
    explanation: "Smaller client bundles load and hydrate faster.",
  },
  {
    kind: "choice",
    prompt: "A client component needs the logged-in user's name, which the server page already has. Best way?",
    options: [
      "Pass it as a prop: <Greeting name={user.name} />",
      "Fetch /api/me in a useEffect",
      "Read the session cookie with document.cookie",
      "Put it in NEXT_PUBLIC_USER_NAME",
    ],
    answer: 0,
    explanation: "Serializable data passes straight from server to client components; no extra request needed.",
  },
  {
    kind: "output",
    code: js(`
const delay = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
const start = Date.now();
const t = () => Math.round((Date.now() - start) / 100) * 100;
const seen = [];

async function page() {
  const user = await delay(100, "u1");
  seen.push("user@" + t());
  const [courses, inbox] = await Promise.all([delay(200, 3), delay(300, 5)]);
  seen.push("rest@" + t());
  return courses + inbox;
}
page().then((n) => console.log(seen.join(" "), n));
`),
    options: ["user@100 rest@400 8", "user@100 rest@600 8", "user@100 rest@300 8", "user@0 rest@300 8"],
    explanation: "100 ms for the user, then the two run together and take as long as the slower (300 ms): 400 ms in all.",
  },
  {
    kind: "mistake",
    prompt: "These two independent requests should run in parallel, but the page takes their sum. Which line is wrong?",
    code: js(`
const delay = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
async function page() {
  const start = Date.now();
  const [a, b] = [await delay(200, "a"), await delay(200, "b")];
  console.log(a + b, Date.now() - start < 300 ? "parallel" : "sequential");
}
page();
`),
    wrongLine: 4,
    fixed: '  const [a, b] = await Promise.all([delay(200, "a"), delay(200, "b")]);',
    explanation: "Each await in the array waits before the next request starts. Start both, then await them together.",
  },
  {
    kind: "choice",
    prompt: "A course page awaits the course (fast) and needs reviews (slow, independent). Which keeps the course visible soonest without a waterfall?",
    options: [
      "Call getReviews(id) without awaiting, pass the promise into <Suspense><Reviews reviews={promise} /></Suspense>, and read it with use",
      "await Promise.all([getCourse(id), getReviews(id)])",
      "await getCourse, then await getReviews",
      "Load reviews in a useEffect",
    ],
    answer: 0,
    explanation: "Promise.all would make the course wait for the reviews; passing the promise lets the reviews stream in later.",
  },
  {
    kind: "output",
    code: js(`
const seats = { "mon-10": 1 };

async function POST(request) {
  const { slot } = await request.json();
  if (!(slot in seats)) return Response.json({ error: "No such slot" }, { status: 404 });
  if (seats[slot] === 0) return Response.json({ error: "Full" }, { status: 409 });
  seats[slot]--;
  return Response.json({ left: seats[slot] }, { status: 201 });
}
const book = (slot) => POST(new Request("http://x/api/book", { method: "POST", body: JSON.stringify({ slot }) }));

(async () => {
  const codes = [];
  for (const s of ["mon-10", "tue-9", "mon-10"]) codes.push((await book(s)).status);
  console.log(codes.join(" "));
})();
`),
    options: ["201 404 409", "201 404 201", "201 409 409", "200 404 409"],
    explanation: "The first takes the last seat, the second slot doesn't exist, and the third finds mon-10 full.",
  },
  {
    kind: "choice",
    prompt: "A folder contains both `page.tsx` and `route.ts`. What happens?",
    options: ["It's an error: a segment can have a page or a route handler, not both", "The page handles GET and the route handles POST", "The route wins", "The page wins"],
    answer: 0,
    explanation: "Put API routes under their own path, such as app/api/…",
  },
  {
    kind: "mistake",
    prompt: "This catch-all page should say \"3 parts\" for `/docs/a/b/c`, but it says \"5 parts\". Which line is wrong?",
    code: js(`
async function Page({ params }) {
  const { slug } = await params;
  const parts = slug.join("/");
  return parts.length + " parts";
}
Page({ params: Promise.resolve({ slug: ["a", "b", "c"] }) }).then(console.log);
`),
    wrongLine: 3,
    fixed: "  const parts = slug;",
    explanation: "A catch-all gives an array of parts already; joining it makes a string, and its length counts characters.",
  },
  {
    kind: "choice",
    prompt: tree("`Comments` (inside `app/posts/[id]/page.tsx`) throws while rendering. What stays on screen?", `
app/
  layout.tsx          (site header)
  error.tsx
  posts/
    layout.tsx        (posts sidebar)
    [id]/
      error.tsx
      page.tsx`),
    options: [
      "The site header and the posts sidebar, with app/posts/[id]/error.tsx where the page was",
      "Only the site header, with app/error.tsx",
      "A blank page",
      "Everything, with the comments missing",
    ],
    answer: 0,
    explanation: "The nearest boundary (posts/[id]/error.tsx) replaces only its segment; layouts above it stay.",
  },
  {
    kind: "choice",
    prompt: "An error is thrown inside a button's `onClick` handler in a client component. Does `error.tsx` catch it?",
    options: [
      "No: error boundaries catch errors during rendering; catch event-handler errors yourself and store them in state",
      "Yes, always",
      "Only in production",
      "Only if the button is in a layout",
    ],
    answer: 0,
    explanation: "Event handlers run after rendering, outside React's error boundaries (unless the error happens inside startTransition).",
  },
  {
    kind: "choice",
    prompt: "What does `global-error.tsx` handle that `app/error.tsx` can't?",
    options: ["Errors in the root layout itself", "Errors in route handlers", "404s", "Errors in event handlers"],
    answer: 0,
    explanation: "app/error.tsx sits inside the root layout; only global-error.tsx can replace it, so it must render its own <html> and <body>.",
  },
  {
    kind: "choice",
    prompt: "A dashboard has `loading.tsx` and, inside the page, `<Suspense>` around a slow chart. The page itself awaits a 1-second query before returning. What does the user see?",
    options: [
      "loading.tsx at once; after 1 s the page with the chart's fallback; then the chart",
      "The chart's fallback at once",
      "Nothing for 1 s, then loading.tsx",
      "loading.tsx until the chart is ready",
    ],
    answer: 0,
    explanation: "loading.tsx covers the page's own wait; the inner boundary then covers the chart's.",
  },
  {
    kind: "choice",
    prompt: "Why must `redirect()` and `notFound()` not be called inside your own `try` block (without rethrowing)?",
    options: [
      "They work by throwing a special error that Next.js must catch; your catch would swallow it",
      "They're async and need await",
      "They only work in client components",
      "They reload the page",
    ],
    answer: 0,
    explanation: "Call them outside try/catch, or rethrow them.",
  },
  {
    kind: "choice",
    prompt: "Which is the right split for a booking page?",
    options: [
      "A server page loads the tutor and free slots; a small client SlotPicker handles clicks; loading.tsx and error.tsx sit beside the page",
      "A client page fetches everything in useEffect",
      "A route handler renders the HTML",
      "Every component marked \"use client\" so it's interactive",
    ],
    answer: 0,
    explanation: "Data on the server, interactivity in small client leaves, and route files for waiting and failing.",
  },
  {
    kind: "choice",
    prompt: "In Next.js 16, which `next/image` prop makes the main hero image load first (the old `priority`)?",
    options: ["preload", "eager", "first", "important"],
    answer: 0,
    explanation: "priority was deprecated in Next.js 16 in favour of preload; Chapter 12 covers images.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps so the handler answers 400 for a missing name and 201 with the new item.",
    code: js(`
const items = [];
async function POST(request) {
  const { name } = await request.json();
  if (!name) return Response.json({ error: "name is required" }, { status: [___] });
  items.push(name);
  return Response.[___]({ id: items.length }, { status: 201 });
}
POST(new Request("http://x/api/items", { method: "POST", body: "{}" })).then((r) => console.log(r.status));
`),
    answers: [["400"], ["json"]],
    explanation: "400 Bad Request for invalid input; Response.json builds a JSON response with a status.",
  },
  {
    kind: "blanks",
    prompt: "Fill the gaps so the page reads the dynamic segment and the query string.",
    code: js(`
async function Page({ params, searchParams }) {
  const { id } = await [___];
  const { sort = "new" } = await [___];
  return "Course " + id + " sorted by " + sort;
}
Page({ params: Promise.resolve({ id: "9" }), searchParams: Promise.resolve({ sort: "top" }) }).then(console.log);
`),
    answers: [["params"], ["searchParams"]],
    explanation: "Both are Promises in Next.js 15+.",
  },
  {
    kind: "write",
    prompt: "Write `urlFor(file)`: given a page file path in the App Router, return its URL pattern. For example `\"app/(shop)/courses/[id]/page.tsx\"` → `\"/courses/[id]\"` and `\"app/page.tsx\"` → `\"/\"`. Drop the leading `app`, the trailing `page.tsx`, and route groups (parts in parentheses). Return `null` if any folder starts with `_` (a private folder) or the file isn't named `page.tsx`.",
    starter: "function urlFor(file) {\n  \n}\n",
    solution: js(`
function urlFor(file) {
  const parts = file.split("/");
  if (parts.shift() !== "app" || parts.pop() !== "page.tsx") return null;
  if (parts.some((p) => p.startsWith("_"))) return null;
  const kept = parts.filter((p) => !(p.startsWith("(") && p.endsWith(")")));
  return "/" + kept.join("/");
}
`),
    tests: [
      { call: 'console.log(urlFor("app/(shop)/courses/[id]/page.tsx"), urlFor("app/page.tsx"));' },
      { call: 'console.log(urlFor("app/dashboard/_parts/page.tsx"), urlFor("app/dashboard/layout.tsx"));' },
      { call: 'console.log(urlFor("app/(marketing)/(legal)/terms/page.tsx"), urlFor("app/docs/[...slug]/page.tsx"));' },
      { call: 'console.log(urlFor("app/(auth)/page.tsx"));', hidden: true },
    ],
    explanation: "Groups disappear from the URL, private folders never become routes, and only page.tsx makes a page.",
  },
  {
    kind: "write",
    prompt: "Next.js gives a page `searchParams` where each key is a string, or an array of strings when the key appears more than once. Write `searchParamsOf(url)` that returns that object for a URL string. `\"http://x/t?level=2&tag=a&tag=b\"` → `{ level: \"2\", tag: [\"a\", \"b\"] }`.",
    starter: "function searchParamsOf(url) {\n  \n}\n",
    solution: js(`
function searchParamsOf(url) {
  const result = {};
  for (const [key, value] of new URL(url).searchParams) {
    if (!(key in result)) result[key] = value;
    else if (Array.isArray(result[key])) result[key].push(value);
    else result[key] = [result[key], value];
  }
  return result;
}
`),
    tests: [
      { call: 'console.log(JSON.stringify(searchParamsOf("http://x/t?level=2&tag=a&tag=b")));' },
      { call: 'console.log(JSON.stringify(searchParamsOf("http://x/t")), JSON.stringify(searchParamsOf("http://x/t?q=react%20hooks")));' },
      { call: 'console.log(JSON.stringify(searchParamsOf("http://x/t?a=1&a=2&a=3&b=")));', hidden: true },
    ],
    explanation: "URLSearchParams decodes values and keeps repeats in order; a page must handle both shapes.",
  },
  {
    kind: "write",
    prompt: "Write `nearestBoundary(files, segment)`: `files` lists file paths like `\"app/error.tsx\"`, and `segment` is a folder like `\"app/posts/[id]\"`. Return the path of the nearest `error.tsx` at or above `segment` (check `segment/error.tsx`, then its parent's, up to `app`), or `\"global-error.tsx\"` if there's none.",
    starter: "function nearestBoundary(files, segment) {\n  \n}\n",
    solution: js(`
function nearestBoundary(files, segment) {
  const parts = segment.split("/");
  while (parts.length > 0) {
    const candidate = parts.join("/") + "/error.tsx";
    if (files.includes(candidate)) return candidate;
    parts.pop();
  }
  return "global-error.tsx";
}
`),
    tests: [
      { call: 'console.log(nearestBoundary(["app/error.tsx", "app/posts/error.tsx"], "app/posts/[id]"));' },
      { call: 'console.log(nearestBoundary(["app/posts/error.tsx"], "app/about"), nearestBoundary(["app/error.tsx"], "app"));' },
      { call: 'console.log(nearestBoundary(["app/posts/[id]/error.tsx", "app/error.tsx"], "app/posts/[id]/edit"));', hidden: true },
    ],
    explanation: "Errors bubble up the folder tree to the first boundary they meet.",
  },
];

export const FULLSTACK_CH11: JsChapter = {
  chapterTitle: "Chapter 11: The Next.js App Router",
  lessons: [P1, P2, P3, P4],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
