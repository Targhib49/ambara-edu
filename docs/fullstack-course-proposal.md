# Full Stack course: proposal (2026-12-17)

Not committed. Nothing built yet.

## 1. What Targhib decided (2026-12-17)

- **Audience:** university students and adults. The course is in **English**, with chapters titled "Chapter N: …" like the C++ course.
- **Stack:** Next.js + Prisma + Postgres (the stack AmbaraEdu runs on).
- **Format:** the Basic Python shape plus a web editor:
  - step-by-step lessons,
  - a Warm-up and a Check quiz after every lesson,
  - two timed tests per chapter,
  - a final project.
- **Access:** listed on Explore, free, by request (like Basic Python). Specific students can still be enrolled directly.

## 2. Proposed chapters

We **assume students can already program** in some language (variables, loops, functions). This saves two chapters of basics. Please confirm (question 1).

"Where they practise" says where the code runs: in the browser (on the site) or on the student's own laptop.

| # | Chapter | Lessons | Where they practise |
|---|---|---|---|
| 1 | How the Web Works: HTTP, URLs, request/response, DevTools, JSON | 4 | Browser: web editor, and fetch against a mock API |
| 2 | HTML: semantics, forms, accessibility basics | 4 | Browser: web editor with DOM checks |
| 3 | CSS: box model, flexbox, grid, responsive design, intro to Tailwind | 5 | Browser: web editor with DOM/style checks |
| 4 | JavaScript Essentials: values, functions, arrays/objects, map/filter/reduce, modules | 5 | Browser: auto-graded JS CODE questions |
| 5 | JavaScript in the Browser: DOM, events, fetch, async/await, errors | 5 | Browser: web editor and JS CODE questions |
| 6 | TypeScript: types, interfaces, unions, narrowing, generics | 4 | Browser: auto-graded TS CODE questions |
| 7 | React: components, props, state, effects, lists, forms | 6 | Browser: web editor with JSX |
| 8 | Next.js App Router: routing, layouts, server vs client components, data fetching | 5 | Laptop: guided setup; quizzes read the code |
| 9 | SQL and Postgres: tables, SELECT/WHERE/JOIN/GROUP BY, constraints, indexes | 5 | Browser: real Postgres (PGlite), auto-graded queries |
| 10 | Prisma: schema, migrations, CRUD, relations, transactions | 4 | Laptop, with read-the-code quizzes |
| 11 | Mutations and Auth: Server Actions, route handlers, Zod validation, sessions, password hashing | 5 | Laptop, with read-the-code quizzes |
| 12 | Shipping It: env vars, Vercel, managed Postgres, a production checklist | 3 | Laptop |
| 13 | Final Project: a full app built in milestones (repo + live URL), and a final exam | – | Laptop, reviewed by the tutor |

**Per chapter:**
- a Warm-up (practice, with hints) and a Check (graded) after each lesson;
- a "Unit Test" (TRYOUT, 25 questions, 60 minutes, 2 tries) and a "Challenge Test" (EXAM, 25 questions, 90 minutes, 1 try);
- no minus scoring.

**Totals:** about 55 lessons, about 110 pair quizzes and 24 tests, so this is a big build. It goes chapter by chapter, with your review after each one (as Python did).

**Laptop chapters (8, 10–12):**
- Each lesson ends with a WORKED task. The student pastes code or output, and you mark it with a rubric.
- Quizzes are about reading code: predict what renders or what query runs, find the bug, and order the lines.
- No app change is needed for these.

## 3. Code changes needed (proposed, for your OK)

Today every editor and runner handles only Python and C++. **None of these changes needs a database migration.** The language lives in block and question JSON checked by Zod. The code still has to be deployed **before** any content that uses it is published, the same as the C++ editor.

**A. Web editor block** (`CODE_EDITOR` with `language: "web"`):
- tabs for HTML, CSS and JS;
- a live preview in a sandboxed iframe (`srcdoc`, `sandbox="allow-scripts"`, no same-origin, so student code can't reach the site or the session);
- a console panel (postMessage), and a reset button.

**B. Web guided exercises** (`GUIDED_CODE` with `language: "web"`):
- steps are checked by small assertions that run inside the preview, for example "the nav has 3 links" or "`.card` uses `display: grid`";
- progress is saved as today, with no score.

**C. JavaScript and TypeScript CODE questions:**
- auto-graded in a Web Worker, comparing console output, with `call` tests like the Python final;
- TypeScript is stripped with `sucrase` (small, browser-safe);
- the trust model is the same as Python: checks run in the browser and review is the backstop.

**D. React in the preview:**
- JSX is transpiled with `sucrase`;
- React 19 is loaded inside the iframe from a pinned CDN URL (the same idea as the Pyodide CDN loader).

**E. SQL runner:**
- PGlite (real Postgres compiled to WASM, about 3 MB, lazy-loaded) for a SQL editor block and auto-graded `language: "sql"` CODE questions;
- each block or question carries its own seed schema;
- the answer is checked by comparing result rows (order-sensitive only when the question asks for ORDER BY).

I'll mock the editor (A, with the console and the React mode) on the Design canvas before building it.

## 4. Build order

1. Mock the web editor, then build A, B and C.
2. **Pilot: Chapter 4 (JavaScript Essentials)** for your review, as the core of the course.
3. Chapters 1–3 and 5–7 (D lands with Chapter 7).
4. E, then Chapter 9.
5. Chapters 8 and 10–12.
6. Tests, and the final project and exam.
7. Course art, then `list-course-on-request.ts`.
8. Prod, chapter by chapter. Each prod step needs your OK: deploy the code → `plan` → `apply` as DRAFT → publish.

New material stays DRAFT until you say publish.

## 5. Questions

1. **Prerequisite:** may we assume they can already program (as above)? Or should we add a "Programming with JavaScript" chapter 0?
2. **Title:** "Full Stack Web Development with Next.js"?
3. **Pilot:** Chapter 4 JavaScript, or a different chapter?
4. **CDN:** OK to load React and PGlite from a pinned CDN, as we do for Pyodide?
5. **Final project theme:** my default is a booking/tutoring app (users, sessions, a dashboard), which mirrors AmbaraEdu at a small scale. Or would you like something else?
