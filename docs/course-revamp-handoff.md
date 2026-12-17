# Course revamp: handoff for the next agent

Last updated 2026-12-10 (last commit `c072fcf`). First written 2026-12-03.

Two courses are now fully revamped and live: **Matematika SMP Kelas 7** and
**Basic Python**. The next course in Targhib's order is the **olympiad
course merge** (section 1). This document covers where things stand, how
courses are built, and what you must not break.

Read `AGENTS.md` first. This project runs a Next.js version with breaking
changes, and the docs in `node_modules/next/dist/docs/` are the source of
truth, not your memory of Next.js.

---

## 1. What's next, and what to ask first

Targhib's order for the course revamp (Dec 2026) was: Math Kelas 7 → Basic
Python → olympiad. The first two are done (section 3). Next:

**Merge the two competition courses into one comprehensive course.** He wants
these combined:

- "Persiapan Olimpiade Matematika SMP": the MS²C course plus the 3-level
  "Jalur Bertingkat" path and 15 drill skills.
- "Persiapan Kompetisi Matematika SMP — Kelas 7": 12 topic chapters with a
  MASTERY set each, plus a "Simulasi Kompetisi" chapter. Its materials book is
  in `../Elementary Maths and Python/Mid Math/Buku/komp7-buku/`.

The structure is **not designed yet**. Propose one and get his OK before you
build. Both courses hold Roderick's submissions, so merge by **moving rows**
(quizzes, lessons, chapters), never by recreating them. Moving a quiz between
chapters keeps its submissions (see `scripts/move-python-project.ts` in
commit `7539c97`, deleted since). Basic Python and Math Kelas 7 are good models for the shape he
liked: one topic per chapter, a Pemanasan + Uji pemahaman pair after every
lesson, two timed tests per chapter, and a final.

**Settle scope before code.** "Revamp" has meant different things course by
course: new content, new structure, new quiz kinds, or all of these. Ask
which. Targhib decides product scope and wants to be asked. For everything
else he prefers you move fast and pick sensible defaults. Mockups live on the
Design canvas `https://claude.ai/artifact/EgnHd6faHFK4VmFPrcbUt1`. If a
revamp needs a new look, mock it up there first and get his OK.

Smaller open items from the Python revamp (ask before starting):

- **Python Playground sets:** a MASTERY set per chapter, a REVIEW set, and a
  generated "Tebak Output Kilat" drill. Not built.
- **Python Wars** (a game) still waits for his design.
- He hasn't reviewed the Python final's problems in detail yet.

---

## 2. How a course is built

### The data model (`prisma/schema.prisma`)

```
Course ─< Chapter ─< Lesson ─< ContentBlock
   │         └──< Quiz (chapterId required; lessonId optional) ─< Question
   ├──< Enrollment (studentId, courseId[, syllabusId, source])
   └──< SyllabusCourse >── Syllabus   (an ordered path of courses, gated by score)
Session ─┬─ SessionBoard (the live whiteboard doc)
         └─< SessionMaterial (PDFs the tutor attached for the board)
```

- **The names in code differ from the tables.** The code says Course and
  Chapter, but the tables are still `"Track"` and `"Module"`, and the foreign
  keys are still `trackId` and `moduleId` (held in place by `@@map`/`@map`).
  Use `db.course` and `db.chapter` in code, and the old names in raw SQL.
- **The words students see.** Chapters are "Bab N: …" in both revamped
  courses (Math lessons are "Sesi N"). Don't bring back "Module" or "Modul" as
  a container name.
- **Status and access:**
  - `Course.status` is DRAFT, PUBLISHED or ARCHIVED. Students only see
    PUBLISHED, and new courses start as DRAFT.
  - `Course.access` is ENROLLED or OPEN. OPEN means a free course: any
    signed-in student can start it.
  - `Course.maintenance` shows a "Sedang diperbarui" chip and notice. Turn it
    on during a revamp and off only on Targhib's word. Basic Python's is off.
  - `Lesson.status` is DRAFT or PUBLISHED. An empty or draft chapter is
    hidden from students.
  - `QuizStatus` is only DRAFT or PUBLISHED, so archiving a quiz means DRAFT
    plus an "[Arsip] " title prefix, detached from its lesson.
- **Course art.** `coverImagePath` (banner) and `iconImagePath`. Set them with
  `scripts/set-course-art.ts <courseId> --cover f --icon f [--maintenance on|off] [--apply]`.
  The art is SVG rendered to JPG/PNG with `sharp`. Math's is in
  `../Elementary Maths and Python/Mid Math/Buku/course-art/` and Python's in
  `../Elementary Maths and Python/Python/Buku/course-art/`. Copy that style.
- **Catalogue facets.** `Course.subject`, `curriculum` and `level` are free
  text. The tutor screens suggest values already in use.

### Lesson blocks (`BlockType`)

| Type | What it is | Where it lives |
|---|---|---|
| `MARKDOWN` | Text with KaTeX maths | `components/blocks/renderers.tsx` |
| `EQUATION`, `CODE_SNIPPET` | A display equation; a read-only code sample | same |
| `FILE_ATTACHMENT` | An upload. `display: "inline"` shows PDFs in the **page-flip reader** (`PdfFlipViewer.tsx`, pdf.js); otherwise it's a download | `lib/blocks/schema.ts` → `effectiveFileDisplay()` |
| `VIDEO_EMBED` | A YouTube or Vimeo link (no uploads) | `lib/blocks/video.ts` |
| `CODE_EDITOR` | A Python scratchpad (Pyodide), a C++ editor (Wandbox via `/api/run/cpp`), a JavaScript/TypeScript scratchpad (`language: "javascript"\|"typescript"`, a Web Worker), or a web editor (`language: "web"\|"react"` with `files`: tabs, live preview in a sandboxed iframe, console) | `CodeEditorBlock.tsx`, `CppEditorBlock.tsx`, `JsEditorBlock.tsx`, `WebEditorBlock.tsx` → `components/web/WebWorkbench.tsx` |
| `VISUALIZATION` | An interactive animation: `{component, props}` checked by a Zod union (incl. `code_tracer` for Python) | `lib/viz/schemas.ts`, `components/viz/VizBlock.tsx` |
| `GUIDED_CODE` | A step-by-step coding exercise in Python, C++ or JavaScript, or a web page (`language: "web"`, `starterFiles`, steps checked by `domChecks` that run inside the preview), with saved progress and no score. **Added by script only** | `lib/blocks/guided.ts`, `GuidedCodeBlock.tsx`, `WebGuidedBlock.tsx` |

- **The web preview** (`lib/web/files.ts`) is a `srcdoc` iframe with
  `sandbox="allow-scripts allow-forms allow-modals"` and no same-origin, so
  student pages can't touch the site. It loads nothing over the network:
  the console formatter (`public/js-inspect.js`) and, in React mode, React
  itself (`public/vendor/react-runtime.js`, rebuilt with
  `node scripts/build-preview-vendor.mjs` after a React or Tailwind upgrade) are inlined.
  JavaScript prints the way Node does, because expected outputs come from
  Node runs.
- **Adding a visualization:** add the schema, defaults and label in
  `lib/viz/schemas.ts`, add an entry to the union, write the component, and
  add a case to `VizBlock`. No database change is needed.
- **Adding a block type:** this needs a new enum value and a migration (see
  section 5 for the order).
- **Defaults must pass validation.** `addBlock` writes each type's default
  data without parsing it, and the tutor lesson page reads it with
  `toAnyBlock()` unguarded. A default that fails Zod crashes the editor page.

### Quizzes (`QuizStyle`, `lib/quiz/styles.ts`)

- **Where a quiz sits:**
  - With a lesson, it appears right after that lesson.
  - Without one, it is a chapter test that appears after the chapter's last
    lesson. Chapter tests are listed in `createdAt` order, so scripts create
    them one second apart.
- **After every lesson:** two quizzes, in this order:
  - **WARMUP "Pemanasan":** guided, with step hints, checked instantly, not
    graded, 5–10 questions.
  - **CHECK "Uji pemahaman":** graded, about 20 questions. It is timed only if
    it has a time limit.

  The tutor course builder shows these as two slots per lesson.
- **Chapter tests** (the pattern both revamped courses use):
  - Math: a normal test and a challenge test per Bab (50 questions each),
    semester tests, and a final chapter "Ujian Akhir Kelas 7".
  - Python: "Ujian Bab" (TRYOUT, 25 questions, 60 minutes, 2 tries) and
    "Ujian Tantangan Bab" (EXAM, 25 questions, 90 minutes, 1 try) per Bab, and
    a final chapter "Ujian Akhir Basic Python" with 10 LeetCode-style
    function problems.
  - **Minus scoring** (+4 / −1 / 0) exists via the nullable
    `Quiz.wrongPenalty`. Use it only where Targhib asks; he said no minus
    scoring for Python.
- **Arena latihan (in the Playground, not graded):** MASTERY, DRILL
  (generated questions, `lib/drills/`) and REVIEW. Targhib does **not** want
  REVIEW in math courses; use a hand-written MASTERY "Latihan Terpadu"
  instead.
- **PROJECT:** a guided project in a mini editor (`docs/project-authoring.md`).
  `scripts/project.ts plan|apply|sync <file>` builds and updates one.
- **Graded vs practice:** only CLASSIC, TRYOUT, EXAM, CHECK and PROJECT
  produce a score (`isGradedStyle`). Practice progress is stored in
  `PracticeProgress`, never in `Submission`.
- **Question types:** MC, MULTI_SELECT, NUMERIC, SHORT_TEXT, CODE, STEPS,
  MULTI_PART, FIND_MISTAKE, PROJECT_STEP, WORKED, FILL_BLANKS and
  ORDER_LINES.
  - CODE supports `starterCode`, `autoGrade`, per-test `call` (LeetCode-style
    function tests) and `hidden` tests.
  - The exact `correctAnswer` JSON for every type is in
    **`docs/question-authoring.md`**. Keep that file in step with
    `lib/quiz/schema.ts`.
- **Hints:** `Question.hints` (String[]) shows step hints on WARMUP.
- **Adding a quiz style** has a long checklist that keeps catching people
  out. Ask before adding one.

### Where students meet a course

- **Student pages:**
  - `/courses` lists their courses.
  - `/courses/[courseId]` is the outline (from `lib/student/courseOutline.ts`).
    A student who isn't enrolled but can find the course on Explore sees a
    preview with a join or request button instead.
  - `/courses/[courseId]/lessons/[lessonId]` is a lesson, with its quizzes
    after it.
  - `/explore` lists open courses and syllabi. Every quiz opens on a start
    page first.
- **Tutor pages:**
  - `/tutor/courses` lists the courses.
  - `/tutor/courses/[courseId]` is the course builder, showing each lesson's
    WARMUP/CHECK slots and what's missing.
  - `/tutor/courses/[courseId]/lessons/[lessonId]` is the lesson editor.
  - `/tutor/syllabi` holds syllabi and the access-request inbox.
- **Getting into a course:** Enrollment is the only thing that grants access.
  A tutor enrols a student, an OPEN course or OPEN syllabus lets students in
  themselves, or a REQUEST syllabus has them ask and the tutor approve (with
  an invoice if it has a price). Basic Python is listed this way: a free,
  by-request, one-course syllabus made by
  `scripts/list-course-on-request.ts "<course title>" [--apply]`. Reuse that
  to list the next course on Explore.

---

## 3. The real courses, and how each was built

Content is authored **as code and data under `scripts/`**, checked offline,
then written to the database by a setup script. Only small edits are made in
the tutor screens.

| Course | State | Build scripts |
|---|---|---|
| Matematika SMP Kelas 7 (was "Intermediate Math") | **Revamped, live.** Bab 1–6 as 5–10 page PDF lessons per Sesi, aligned to the official Kemdikbud book (scope and order only; all content original), a Pemanasan/Uji pemahaman pair per Sesi, 18 timed 50-question tests including semester and final tests | `setup-math-bab.ts <n>`, `setup-math-pairs.ts <n>`, `setup-math-tests.ts <n\|final>`, content in `scripts/content/math-*.ts`, checked by `check-math-pairs.py`. PDFs are XeLaTeX in `../Elementary Maths and Python/Mid Math/Buku/` (the `ambara-buku.sty` house style) |
| Basic Python | **Revamped, live 2026-12-10.** Bab 1–11, one topic per chapter, every lesson in the step-by-step shape (why → examples → trace → guided exercise → mistakes → try it → summary), 100 pair quizzes, 22 chapter tests, a final. Old Modul 1–3 archived (`[Arsip] …`, at the end). Bab 11 holds the Rapor guided project. On Explore by request | `setup-python-chapter.ts <n>` (new Bab), `setup-python-pairs.ts 5\|6` (the live if/loop Bab), `setup-python-tests.ts <n>`, `setup-python-final.ts`; content in `scripts/content/python-*.ts`. All program outputs and answer keys come from real Python 3.12 runs (`trace.py`); none are hand-written |
| C++ OOP | 5 PDF lessons, 52 exercises, in-browser editor, a guided block per lesson | `setup-cpp.ts`, `check-cpp.ts`, `scripts/content/cpp-*.ts` |
| Electromagnetics | PDF-first lessons with `em_widget` iframe animations | (built earlier, by hand plus scripts) |
| Persiapan Olimpiade Matematika SMP (MS²C + Jalur Bertingkat) | Competition prep: WORKED questions, a 3-level path per topic, 15 drill skills. **Next to merge** | `setup-olim.ts`, `setup-olim-levels.ts`, content `scripts/content/olim-*.ts`, checked by `check-olim-levels.py` |
| Persiapan Kompetisi Matematika SMP — Kelas 7 | 12 topic chapters with MASTERY sets, plus Simulasi Kompetisi. **Next to merge** | `setup-komp7.ts`, content `komp7-*.ts`, checked by `check-komp7.py` |

**Copy the pattern the math and Python scripts use:**

- Each script has `validate | plan | apply`, and usually `publish` and
  `sync`.
- It writes a JSON backup to `backups/` before changing anything.
- It refuses to run twice, or to rewrite anything students have already
  worked on.
- It runs every answer through the real grader (`gradeQuestion` /
  `isPracticeCorrect`) and checks that a wrong answer fails.
- A new "Bab N" chapter is placed right after the last lower-numbered Bab
  (`setup-python-chapter.ts`). Don't count chapters to find the spot: on
  prod the live chapters weren't in a clean order.

**Rollout order that worked for Python** (each prod step with his OK):
migrate prod → push and wait for the deploy → `plan` everything on prod →
`apply` everything as DRAFT → move anything that has to move → `publish` →
archive the old chapters → check.

`plan` output gets shown to Targhib before `apply`. One-off scripts (archives,
moves, mappings) were deleted after they ran; find them in git history
(`7539c97`, `0e76fb8`) when you need the pattern.

**Content rules learned the hard way:**

- Quiz prompts and explanations go through MathText, **not Markdown**. No
  `**bold**`. Single backticks render as inline code.
- ORDER_LINES: every line must depend on the one before, or two lines can
  swap. Distractors must print something.
- A Python program in a quiz must use bare `input()` (prompt text counts as
  output). Lesson examples may use `input("Nama: ")`.
- Maths expressions are never typed answers (the grader matches exact text),
  so use MC for them.
- The validators don't catch out-of-scope syntax. Check each chapter against
  the chapter's own "Ringkasan" by hand.

---

## 4. Rules that protect students' work (don't break these)

- **Replace in place, never delete and recreate.** Real students (Fajar,
  Roderick, Valen, and others) have `LessonProgress`, `Submission`,
  `PracticeProgress` and `GuidedCodeProgress` rows linked to existing
  lessons, quizzes and blocks. Reuse lesson rows in order. To retire a quiz,
  rename it `[Arsip] …`, set it to DRAFT and detach it from its lesson, which
  keeps its submissions. **Never delete student work**, even unreviewed
  submissions.
- **`Quiz → Chapter` is Restrict.** A chapter that has quizzes can't be
  deleted.
- **Rebuilding a guided block** is refused once a student has saved progress
  on it.
- **Keep the dummy student "Siswa Uji (dummy)" on production.**
  `scripts/dummy-student.ts` enrols it in every published course.
- **A PUBLISHED quiz with no lesson is visible to every enrolled student,**
  so build new material as DRAFT and publish it only when Targhib says so.
- **No real students' names inside course content.**

---

## 5. Environment and deploying

- **Local database.** `.env` points at a **local Supabase stack** (Docker).
  - Start and stop it with `npm run db:start` / `db:stop`, after opening
    Docker Desktop. Use the Homebrew `supabase` CLI, not `npx supabase`.
  - Local has seed content plus the courses built by scripts.
  - **Run setup scripts from the repo root.** From `scripts/`, dotenv finds
    no `.env` and Prisma fails with P1003.
  - Local reset or test scripts must check that `DATABASE_URL` contains
    `127.0.0.1`.
- **Production.** Anything aimed at production runs as
  `npm run prod -- <command>`. **Every production command needs Targhib's
  explicit OK in chat, every time, including read-only `plan` runs.**
- **Migrations that add an enum value, a column or a table** go to production
  **before** the code that uses them is deployed. Prisma selects every
  column, and rows with a new enum value crash old code; both have caused
  outages. Data moves run **after** the new code is live.
- **After `prisma generate`, restart the dev server.** Otherwise new
  relations fail with "Unknown field".
- **Before pushing:**
  - Run `npx tsc --noEmit`, `npm run lint` (one known warning, `SARI_AKHIR`)
    and `npm run build`. A build writes into `.next`, so restart the dev
    server afterwards.
  - Stage specific paths. **Never commit
    `docs/AmbaraEdu tutoring UX revamp plan.md`.**
  - Commit or push only when Targhib asks.
- **Deploying.** Pushing to `main` deploys on Vercel. To confirm it:
  - `npx vercel ls ambara-edu` lists the latest deployment, and
    `npx vercel inspect <url> --wait` waits for it to be Ready.
  - `npx vercel inspect https://ambara-edu.vercel.app` shows which deployment
    production serves.
  - `/api/calendar/bogus-token` should return 404 (500 means the database is
    unreachable).
- **Writing UI:**
  - Use the semantic tokens (`brand`, `surface`, `line`, `ink-*`,
    `success-/warning-/danger-*`), `font-display` (Plus Jakarta Sans), and the
    shared parts in `components/ui` (PageHeader, PillTabs, SlideOverButton,
    Combobox, Card, Field, Button).
  - All user-facing text goes in `lib/i18n/messages.ts` in **both ID and EN**.
    Duplicate keys break the build.
  - Tutor screens must scale to hundreds of courses: searchable pickers,
    about 10 rows per list, and slide-overs for creating things.
- **Testing in the browser.** The dev server is `preview_start` "dev". Check
  at 1440 px and on a phone (375 px). A hidden browser pane doesn't hydrate
  lesson pages, so show it first.
  - Don't read `SEED_STUDENT_PASSWORD` from `.env`. For a signed-in check,
    make throwaway local accounts with a script (Supabase
    `auth.admin.createUser` plus a `User` row), keep the generated password
    in your scratchpad, and delete the accounts afterwards.
  - There's no student login for prod, so prod checks are unauthenticated
    probes plus read-only `plan` runs.

---

## 6. Other recent work you may touch

- **Tutor sessions (2026-12-10).** Each session has a page
  `/tutor/sessions/[id]` with its materials and actions.
  - PDFs (exported slides) upload straight to storage and appear first in the
    board's Insert PDF.
  - Marking a session done locks its board into read-only notes
    (`BoardNotes`) with a PDF download.
- **Live whiteboard.** `/board/[sessionId]`, Supabase Realtime. Phases 1–3
  are live. Phase 4 (saved boards as session notes) is now covered by the
  locked board.

---

## 7. Loose ends

- The data needed for "days studied this week" on the student dashboard
  doesn't exist yet.
- Course colour is still derived from the title; the plan is a per-course
  field.
- Ideas from the mockups that need **new data**: tracking hint use per
  student, alerts when a score drops, and per-question miss and hint stats.
- The `"Track"`/`"Module"` tables were never actually renamed. Leave that for
  a quiet window, and only if asked.
- Check each course's `maintenance` flag before you start; only Basic
  Python's is known to be off.
