# Full Stack path: proposal (revised 2026-12-17)

**Status (2026-12-19, latest):** Course A, Chapters 1–13 are on prod as DRAFT (bc2eef7). Change G is built (uncommitted), and all of course B, Chapters 1–10, is built, validated and applied locally as DRAFT: Node.js; HTTP and REST API design; Express; Prisma; Auth and Security; Modern Backend Architecture; Beyond Request and Response; Testing and Quality; Shipping; and the Chapter 10 project (TutorBook API, a reviewed hand-in of five WORKED questions, 40 marks, 2 attempts, like course A Chapter 13). The mini Express gained cookies and `express.text`, and the browser worker (`public/js-worker.js`, an app change) gained Web Crypto. G and the worker change must be deployed before any course B chapter goes to prod (no migration). Next: E and course C.

**Earlier status (2026-12-19, later still):** Course A, Chapters 1–13 are on prod as DRAFT (bc2eef7). Change G is built (uncommitted), and course B, Chapters 1–6 (Node.js; HTTP and REST API design; Express; Prisma; Auth and Security; Modern Backend Architecture) are built, validated and applied locally as DRAFT. For Chapters 4–6 the mini Express gained cookies (`res.cookie`, `clearCookie`, `append`) and the browser worker (`public/js-worker.js`, an app change) gained Web Crypto. G and the worker change must be deployed before any course B chapter goes to prod (no migration). Next: course B, Chapters 7–10; then E and course C.

**Earlier status (2026-12-19, later):** Course A, Chapters 1–13 are on prod as DRAFT (bc2eef7). Change G is built (uncommitted), and course B, Chapters 1–3 (Node.js; HTTP and REST API design; Express) are built, validated and applied locally as DRAFT.

**Earlier status (2026-12-19):** Course A, Chapters 1–12 are on prod as DRAFT (ca0b594). Chapter 13, the project (TutorBook), is built and checked locally as DRAFT, uncommitted: two browser build exercises (practice), Next.js milestones on the laptop, and a hand-in of five WORKED questions (40 marks) that Targhib marks, graded as a "reviewed submission" (his choice). It needs a small app change, the WORKED `submission` flag (JSON only, no migration), deployed before it goes to prod. Next: E and course C.

**Earlier status (2026-12-18):** Chapters 9–12 built with change F.

**Earlier status (2026-12-17, later):**
- The editor code is live on prod (4e8c4af). Chapters 4 and 6 of course A are on prod as DRAFT, not published.
- Chapters 1–3 are built and checked locally as DRAFT, uncommitted. They use the page checker (`scripts/content/page-check.ts`) and a small app change: Tailwind in the web preview (`tailwind: true` on a web block or guided web exercise).
- The three-course split below was approved on 2026-12-17 ("Yes, as proposed"). The other open points take the defaults: titles as written, the capstone as a short fourth course, and course A built first.

## 1. What Targhib decided

- **Audience:** university students and adults who can already program. Written in **English**, chapters titled "Chapter N: …".
- **Format:** the Basic Python shape plus the web editor:
  - step-by-step lessons;
  - a Warm-up and a Check after every lesson;
  - a Unit Test (TRYOUT, 25 questions, 60 min, 2 tries) and a Challenge Test (EXAM, 25 questions, 90 min, 1 try) per chapter;
  - no minus scoring.
- **Access:** on Explore, free by request; specific students can still be enrolled directly.
- **Split (2026-12-17):** three courses instead of one:
  - front end (with Next.js);
  - backend (Node.js / Express);
  - databases, from queries to advanced topics.
- **Also (2026-12-17):**
  - Prisma and modern architecture;
  - the React component lifecycle;
  - more advanced techniques.

## 2. The path

The three courses are bundled as a **"Full Stack Developer" syllabus**. A student can take one course or the whole path.

| Course | Chapters | Lessons (about) | Practice |
|---|---|---|---|
| A. Front End Development with React and Next.js | 12 + project | 58 | Mostly in the browser (web editor, React mode) |
| B. Backend Development with Node.js, Express and Prisma | 9 + project | 42 | Laptop, plus graded handler questions in the browser (needs change G) |
| C. Databases: SQL and PostgreSQL from Queries to Advanced | 10 + project | 42 | In the browser, on real Postgres (PGlite) |

Suggested order for a student: A chapters 1–6 (web + JavaScript + TypeScript) → C → B → A chapters 7–12. Each course also works on its own:
- B expects JavaScript (A's Chapter 4, or an entry test);
- C expects nothing.

### A. Front End Development with React and Next.js

| # | Chapter | Where |
|---|---|---|
| 1 | How the Web Works: HTTP, URLs, request/response, DevTools, JSON | Browser |
| 2 | HTML: semantics, forms, accessibility | Browser, page checks |
| 3 | CSS and Tailwind: box model, flexbox, grid, responsive design | Browser, page/style checks |
| 4 | **JavaScript Essentials** *(built, local DRAFT)* | Browser, graded JS |
| 5 | JavaScript in the Browser: DOM, events, fetch, promises, async/await, errors | Browser |
| 6 | TypeScript: types, interfaces, unions, narrowing, generics, utility types | Browser, graded TS |
| 7 | React Fundamentals: JSX, components, props, state, lists and keys, forms | Browser, React mode |
| 8 | **The React Component Lifecycle:** render vs commit, mount/update/unmount, reconciliation and keys, effects and cleanup, StrictMode's double run, refs. Class lifecycle methods (`componentDidMount`…) for reading older code, and error boundaries | Browser: components log each phase to the console |
| 9 | **Advanced React:** context, `useReducer`, custom hooks, memoization (`memo`, `useMemo`, `useCallback`, React Compiler), Suspense and `lazy`, transitions (`useTransition`, `useDeferredValue`), portals, React 19 Actions (`useActionState`, `useOptimistic`), profiling | Browser |
| 10 | **Front-end architecture and patterns:** server state (TanStack Query) vs client state (Zustand), forms (React Hook Form + Zod), component patterns (compound components, controlled/uncontrolled, composition over props), folder structure by feature, design systems, testing with React Testing Library | Browser (needs change F) |
| 11 | Next.js App Router: routing, layouts, server vs client components, data fetching, streaming, loading/error UI | Laptop + reading code |
| 12 | **Advanced Next.js:** caching and revalidation, Server Actions, rendering strategies (static, dynamic, partial prerendering), middleware/proxy, metadata and images, Core Web Vitals, deploying to Vercel | Laptop + reading code |
| 13 | Project: the booking app's front end, deployed | Laptop, reviewed |

### B. Backend Development with Node.js, Express and Prisma

| # | Chapter | Where |
|---|---|---|
| 1 | Node.js: the runtime and event loop, ES modules, npm, files, environment variables | Browser (graded JS) + laptop |
| 2 | HTTP and REST API design: resources, methods, status codes, pagination, filtering, versioning, OpenAPI | Browser |
| 3 | Express: routing, middleware, error handling, validation with Zod | Browser (change G) + laptop |
| 4 | **Prisma:** schema, migrations, CRUD, relations, `select`/`include`, transactions, the N+1 problem, seeding | Laptop + reading code |
| 5 | Auth and security: password hashing, sessions vs JWT, OAuth sign-in, roles/permissions, CORS, rate limiting, OWASP risks | Laptop + reading code |
| 6 | **Modern backend architecture:** layers (routes → controllers → services → repositories), dependency injection, config, typed errors, logging. Modular monolith vs microservices, BFF and Next.js route handlers, tRPC vs REST vs GraphQL | Reading code + design questions |
| 7 | Beyond request/response: caching with Redis, background jobs and queues, file uploads to object storage, webhooks, real-time (SSE/WebSockets) | Laptop |
| 8 | Testing and quality: unit and integration tests (Vitest + Supertest), a test database, CI | Laptop |
| 9 | Shipping: Docker, managed Postgres, migrations in deploys, observability (logs, metrics, traces) | Laptop |
| 10 | Project: the booking app's REST API | Laptop, reviewed |

### C. Databases: SQL and PostgreSQL from Queries to Advanced

| # | Chapter | Where |
|---|---|---|
| 1 | The relational model and first queries: SELECT, WHERE, ORDER BY, LIMIT, NULL | Browser, graded SQL |
| 2 | Joins: inner, left, self, many-to-many | Browser |
| 3 | Aggregation: GROUP BY, HAVING, aggregate functions | Browser |
| 4 | Subqueries and CTEs, including recursive ones | Browser |
| 5 | Window functions: ranking, running totals, LAG/LEAD, partitions | Browser |
| 6 | Changing data and constraints: INSERT/UPDATE/DELETE, keys, UNIQUE, CHECK, ON DELETE | Browser |
| 7 | Schema design: normalization, relations, enums, JSONB, when to denormalize | Browser |
| 8 | Performance: indexes (B-tree, composite, partial, GIN), `EXPLAIN ANALYZE` | Browser |
| 9 | Transactions, isolation levels and locking | Browser + reading code |
| 10 | Databases in production: Prisma vs raw SQL, connection pooling, zero-downtime migrations, backups | Reading code |
| 11 | Project: design and query the booking app's schema | Browser, reviewed |

### Capstone

The full booking app, built from all three courses: the Next.js front end, the Express + Prisma API and the Postgres schema, on a live URL. It sits at the end of the path. Where it lives is question 3.

## 3. Code changes

Built and committed (c61ffe4):
- **A.** the web editor block;
- **B.** guided web exercises;
- **C.** JavaScript/TypeScript code questions;
- **D.** React in the preview (inlined; the plan said a CDN, but the sandbox can't load one).
- **F.** libraries in the React preview (2026-12-18, uncommitted): TanStack Query, Zustand, React Hook Form + Zod and React Testing Library, bundled offline into `public/vendor/lib-*.js` and inlined only into pages that import them; `App.test.jsx` runs tests in the preview with React's development build.
- **H.** Tailwind in the preview (`@tailwindcss/browser`, pinned to the app's Tailwind, inlined like React), and the page checker: the content builder loads every web page and page question in headless Chrome (puppeteer-core with the installed Chrome) through the site's own preview code.

- **G.** Express, supertest and Zod in the JS runner (built 2026-12-19, uncommitted): `require("express")`, `require("supertest")` and `require("zod")` load a mini Express 5 and mini supertest written to match the real ones (`src/lib/js/server-libs/`), plus real Zod, bundled into `public/vendor/worker-server.js` by `scripts/build-worker-server.mjs`. Real Express and supertest are devDependencies, so `validate` runs every program against them in Node and the worker must print the same.

Still to build (none needs a migration):
- **E. SQL runner** (course C): PGlite, a SQL editor block, auto-graded `language: "sql"` questions that compare result rows.


## 4. Build order

1. Course A, Chapters 1–12 (all built; 9–12 local only, 2026-12-18), with F for Chapter 10.
2. E, then course C.
3. G, then course B (G and Chapters 1–10 built 2026-12-19, local).
4. Course A project (Chapter 13, built 2026-12-19, local), capstone.
5. Course art, the "Full Stack Developer" syllabus, `list-course-on-request.ts` for each course.
6. Prod, one chapter at a time, each step with Targhib's OK: deploy the code → `plan` → `apply` as DRAFT → publish.

## 5. Decided

1. Three courses, as above (2026-12-17).
2. Titles as written above.
3. The capstone is a short fourth course in the syllabus.
4. Course A is built first. After Chapter 4 comes Chapter 6 (TypeScript), which needs no new editor code. Chapters 1–3 followed (2026-12-17), with the page checker, then Chapter 5 and Chapter 7 (2026-12-18; Chapter 7 added React guided exercises, a small app change), then Chapter 8 (2026-12-18, content only), then Chapters 9–12 (2026-12-18, with F for Chapter 10; 11–12 are laptop + code reading against the Next.js 16 docs).
