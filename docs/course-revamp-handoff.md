# Course revamp: handoff for the next agent

Written 2026-12-03, at the end of the tutor-side redesign (last commit `b405cfc`).
Every student and tutor *screen* now matches the Design-canvas mockups. What has
not been revamped yet is **the courses themselves**. This document tells you what
exists, where it lives, and what you must not break.

Read `AGENTS.md` first. This project runs a Next.js version with breaking
changes, and the docs in `node_modules/next/dist/docs/` are the source of truth,
not your memory of Next.js.

---

## 1. Settle the scope with Targhib before you build

"Revamp the course" could mean any of these. Ask which before writing code:

1. **Content.** Rewrite lessons in an existing course, the way Intermediate
   Math Bab 1–3 and Basic Python Modul 1–2 were remade.
2. **Structure.** Change how a course is organised (Course → Chapter → Lesson,
   quizzes after each lesson, chapter tests), or add new block types.
3. **Course pages.** Redo the student course page, the lesson page, or the
   tutor course builder. These were redesigned on 2026-12-02, so check that
   this is really what's wanted.
4. A mix of these, applied course by course.

Targhib decides product scope and wants to be asked about it. For everything
else he prefers you move fast and pick sensible defaults. Mockups for the
current look are on the Design canvas
`https://claude.ai/artifact/EgnHd6faHFK4VmFPrcbUt1` (pages `Course`, `Lesson`,
`TCourseEditor`, `TLessonEditor`). If the revamp needs a new look, mock it up
there first and get his OK. That is how every redesign so far was done.

---

## 2. How a course is built

### The data model (`prisma/schema.prisma`)

```
Course ─< Chapter ─< Lesson ─< ContentBlock
   │         └──< Quiz (chapterId required; lessonId optional) ─< Question
   ├──< Enrollment (studentId, courseId[, syllabusId])
   └──< SyllabusCourse >── Syllabus   (an ordered path of courses, gated by score)
```

- **The names in code differ from the tables.** The code says Course and
  Chapter, but the tables are still `"Track"` and `"Module"`, and the foreign
  keys are still `trackId` and `moduleId` (held in place by `@@map`/`@map`).
  Use `db.course` and `db.chapter` in code, and the old names in raw SQL.
- **The words students see.** Math calls a chapter "Bab" and a lesson
  "Sesi N". Python calls its chapters "Modul". Don't bring back "Module" as a
  container name.
- **Status and access:**
  - `Course.status` is DRAFT, PUBLISHED or ARCHIVED. Students only see
    PUBLISHED, and new courses start as DRAFT.
  - `Course.access` is ENROLLED or OPEN. OPEN means a free course: any
    signed-in student is enrolled as soon as they open it.
  - `Lesson.status` is DRAFT or PUBLISHED. An empty or draft chapter is hidden
    from students.
- **Catalogue facets.** `Course.subject`, `curriculum` and `level` are free
  text. The tutor screens suggest values already in use.

### Lesson blocks (`BlockType`)

| Type | What it is | Where it lives |
|---|---|---|
| `MARKDOWN` | Text with KaTeX maths | `components/blocks/renderers.tsx` |
| `EQUATION`, `CODE_SNIPPET` | A display equation; a read-only code sample | same |
| `FILE_ATTACHMENT` | An upload. `display: "inline"` shows PDFs in the **page-flip reader** (`PdfFlipViewer.tsx`, pdf.js); otherwise it's a download | `lib/blocks/schema.ts` → `effectiveFileDisplay()` |
| `VIDEO_EMBED` | A YouTube or Vimeo link (no uploads) | `lib/blocks/video.ts` |
| `CODE_EDITOR` | A Python scratchpad (Pyodide) or a C++ editor (Wandbox via `/api/run/cpp`) | `CodeEditorBlock.tsx`, `CppEditorBlock.tsx` |
| `VISUALIZATION` | An interactive animation: `{component, props}` checked by a Zod union | `lib/viz/schemas.ts`, `components/viz/VizBlock.tsx` |
| `GUIDED_CODE` | A step-by-step coding exercise in Python or C++, with saved progress and no score. **Added by script only** | `lib/blocks/guided.ts`, `GuidedCodeBlock.tsx` |

- **Adding a visualization:** add the schema, defaults and label in
  `lib/viz/schemas.ts`, add an entry to the union, write the component, and add
  a case to `VizBlock`. No database change is needed.
- **Adding a block type:** this needs a new enum value and a migration (see
  section 5 for the order).
- **Defaults must pass validation.** `addBlock` writes each type's default data
  without parsing it, and the tutor lesson page reads it with `toAnyBlock()`
  unguarded. A default that fails Zod crashes the editor page.

### Quizzes (`QuizStyle`, `lib/quiz/styles.ts`)

- **Where a quiz sits:**
  - With a lesson, it appears right after that lesson.
  - Without one, it is a chapter test that appears after the chapter's last
    lesson. Chapter tests are listed in `createdAt` order, so scripts create
    them one second apart.
- **After every lesson (decided 2026-12-02):** two quizzes, in this order:
  - **WARMUP "Pemanasan":** guided, with step hints, checked instantly, not
    graded, 5–10 questions.
  - **CHECK "Uji pemahaman":** graded, about 20 questions. It is timed only if
    it has a time limit.

  The tutor course builder shows these as two slots per lesson.
- **Chapter tests:** CLASSIC, TRYOUT (timed) and EXAM (one attempt).
- **Arena latihan (in the Playground, not graded):** MASTERY, DRILL (generated
  questions, `lib/drills/`) and REVIEW. Targhib does **not** want REVIEW in
  math courses; use a hand-written MASTERY "Latihan Terpadu" instead.
- **PROJECT:** a guided project in a mini editor (`docs/project-authoring.md`).
- **Graded vs practice:** only CLASSIC, TRYOUT, EXAM, CHECK and PROJECT
  produce a score (`isGradedStyle`). Practice progress is stored in
  `PracticeProgress`, never in `Submission`.
- **Question types:** MC, MULTI_SELECT, NUMERIC, SHORT_TEXT, CODE, STEPS,
  MULTI_PART, FIND_MISTAKE, PROJECT_STEP and WORKED. The exact `correctAnswer`
  JSON for each is in **`docs/question-authoring.md`**. Keep that file in step
  with `lib/quiz/schema.ts`.
- **Hints:** `Question.hints` exists. No Pemanasan has hints yet; Targhib adds
  them in the editor.
- **Adding a quiz style** has a long checklist that keeps catching people
  out. Ask before adding one.

### Where students meet a course

- **Student pages:**
  - `/courses` lists their courses.
  - `/courses/[courseId]` is the outline (from `lib/student/courseOutline.ts`).
  - `/courses/[courseId]/lessons/[lessonId]` is a lesson, with its quizzes
    after it.
  - Every quiz opens on a start page first.
- **Tutor pages:**
  - `/tutor/courses` lists the courses.
  - `/tutor/courses/[courseId]` is the course builder, showing each lesson's
    WARMUP/CHECK slots and what's missing.
  - `/tutor/courses/[courseId]/lessons/[lessonId]` is the lesson editor:
    an outline, the selected block, and a "Setelah sesi" panel.

---

## 3. The real courses, and how each was built

Content is authored **as code and data under `scripts/`**, checked offline,
then written to the database by a setup script. Only small edits are made in
the tutor screens.

| Course | State | Build scripts |
|---|---|---|
| Intermediate Math (Kelas VII) | Bab 1–3 remade as 5–10 page PDF lessons per Sesi, aligned to the official Kemdikbud book (scope and order only; all content is original). Bab 4–6 are still the old format | `setup-math-bab.ts <n>`, `setup-math-chapter.ts <n>`, content in `scripts/content/math-bab<n>*.ts`. PDFs are XeLaTeX in `../Mid Math/Buku/` (the `ambara-buku.sty` house style) |
| Basic Python | Revamped Dec 2026 into Bab 1–11 (one topic per chapter, Pemanasan/Uji pemahaman per lesson, two tests per chapter, a final); old Modul 1–3 archived | `setup-python-chapter.ts`, `setup-python-pairs.ts`, `setup-python-tests.ts`, `setup-python-final.ts`, `setup-python-stepwise.ts --unit if\|loop`, DSL in `scripts/content/python-stepwise.ts`. All outputs are generated by running Python 3.12 (`trace.py`); none are hand-written |
| C++ OOP | 5 PDF lessons, 52 exercises, in-browser editor, a guided block per lesson | `setup-cpp.ts`, `check-cpp.ts`, `scripts/content/cpp-*.ts` |
| Electromagnetics | PDF-first lessons with `em_widget` iframe animations | (built earlier, by hand plus scripts) |
| Olympiad (MS²C) and "Persiapan Olimpiade Matematika SMP" | Competition prep: WORKED questions, 3-level path, 15 drill skills | `setup-olim*.ts`, `setup-komp7.ts`, content in `scripts/content/olim-*.ts`, `komp7-*.ts` |

**Copy the pattern the math and Python scripts use:**
- Each script has `validate | plan | apply`, and sometimes `publish` or `sync`.
- It writes a JSON backup before changing anything.
- It refuses to run twice, or to rewrite anything students have already
  worked on.
- It runs every answer through the real grader (`gradeQuestion` /
  `isPracticeCorrect`).

`plan` output gets shown to Targhib before `apply`.

---

## 4. Rules that protect students' work (don't break these)

- **Replace in place, never delete and recreate.** Real students (Fajar,
  Roderick, Valen, and others) have `LessonProgress`, `Submission`,
  `PracticeProgress` and `GuidedCodeProgress` rows linked to existing lessons,
  quizzes and blocks. Reuse lesson rows in order. To retire a quiz, rename it
  `[Arsip] …`, set it to DRAFT and detach it from its lesson, which keeps its
  submissions.
- **`Quiz → Chapter` is Restrict.** A chapter that has quizzes can't be
  deleted.
- **Rebuilding a guided block** is refused once a student has saved progress
  on it.
- **Keep the dummy student "Siswa Uji (dummy)" on production.**
  `scripts/dummy-student.ts` enrols it in every published course.
- **Published try-outs are visible to every enrolled student,** so build new
  material as DRAFT and publish it only when Targhib says so.

---

## 5. Environment and deploying

- **Local database.** `.env` points at a **local Supabase stack** (Docker).
  Start and stop it with `npm run db:start` / `db:stop`, and use the Homebrew
  `supabase` CLI, not `npx supabase`. Local has seed content only; run a
  content script locally (with `--create-course` where it exists) to get a
  real course for testing.
- **Production.** Anything aimed at production runs as
  `npm run prod -- <command>`. **Every production command needs Targhib's
  explicit OK in chat, every time.**
- **Migrations that add an enum value or a table** go to production
  **before** the code that uses them is deployed. Rows using a new enum value
  crash the old code; this has caused an outage once already. Data mappings
  run **after** the new code is live (the one-off mapping scripts were removed
  once run; they're in git history).
- **Before pushing:**
  - Run `npx tsc --noEmit`, `npm run lint` (one known warning, `SARI_AKHIR`)
    and `npm run build`.
  - Stage with `git add src` (or specific paths). **Never commit
    `docs/AmbaraEdu tutoring UX revamp plan.md`.**
  - Commit or push only when Targhib asks.
- **Deploying.** Pushing to `main` deploys on Vercel. To confirm it:
  - `npx vercel inspect https://ambara-edu.vercel.app` should show a created
    time just after your commit.
  - `/api/calendar/bogus-token` should return 404.
  - Scan `npx vercel logs <url>`, with a `timeout` on the command.
- **Writing UI:**
  - Use the semantic tokens (`brand`, `surface`, `line`, `ink-*`,
    `success-/warning-/danger-*`), `font-display` (Plus Jakarta Sans), and the
    shared parts in `components/ui` (PageHeader, PillTabs, SlideOverButton,
    Combobox, Card, Field, Button).
  - All user-facing text goes in `lib/i18n/messages.ts` in **both ID and EN**.
    Duplicate keys break the build.
  - Tutor screens must scale to hundreds of courses: searchable pickers, about
    10 rows per list, and slide-overs for creating things.
- **Testing in the browser.** The dev server is `preview_start` "dev". Check
  at 1440 px and on a phone (375 px). A hidden browser pane doesn't hydrate
  lesson pages, so show it first.

---

## 6. Loose ends you may run into

- The data needed for "days studied this week" on the student dashboard
  doesn't exist yet.
- Course colour is still derived from the title; the plan is a per-course
  field.
- Ideas from the mockups that need **new data**: tracking hint use per
  student, alerts when a score drops, and per-question miss and hint stats.
- Intermediate Math Bab 4–6 have not been remade.
- Python beyond `if` and loops (functions onward) hasn't been rebuilt step by
  step.
- The `"Track"`/`"Module"` tables were never actually renamed. Leave that for
  a quiet window, and only if asked.
