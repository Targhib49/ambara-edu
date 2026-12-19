# Authoring quiz questions by script

For anyone (person or agent) writing questions straight into the database
rather than through the tutor's question editor. The editor enforces all of
this for you; a script has to do it itself.

**The source of truth is code, not this page.** Shapes live in
`src/lib/quiz/schema.ts` (`correctAnswerSchemas`), grading in
`src/lib/quiz/grading.ts`. If this page and the code disagree, the code wins —
and please fix this page.

## Ground rules

- **The database is shared with production.** Real students see anything
  PUBLISHED in a course they're enrolled in. Write new quizzes as `DRAFT`;
  the tutor publishes after reviewing.
- **Validate before you insert.** Run every answer through
  `parseCorrectAnswer(type, correctAnswer)` from `src/lib/quiz/schema.ts`. It
  throws on a bad shape. Nothing else stops a malformed row, and a malformed
  row breaks the quiz page for students.
- **Prompts are plain text.** No Markdown, no LaTeX. Write maths with Unicode:
  `−`, `×`, `÷`, `²`, `½`, `≤`. The one exception is a **fenced code block**:
  three backticks on their own line (a language may follow the opening ones),
  the code, three backticks on their own line. It is shown as a block of code,
  and the rest of that prompt keeps its line breaks. See `splitCode` in
  `src/components/quiz/MathText.tsx`.
- Every question has `prompt`, `points` (> 0), `explanation` (shown after
  grading; `""` is allowed) and `options` (only MC and multi-select use it;
  `[]` for everything else).

## The question types

### MULTIPLE_CHOICE
`options`: 2–5 strings, in order A, B, C, D, E (`OPTION_LETTERS` in
`src/lib/quiz/letters.ts`; the import sheet has an `option_e` column).
```json
{ "letter": "B" }
```
Right or wrong. A try-out or exam with shuffling on reorders the options per
attempt, so an option must never refer to another by letter ("both A and C").

**Scored options** (CPNS TKP: every response is worth 1–5). Add `scores`,
one integer 1–5 per option; the key `letter` must be the option scored 5:
```json
{ "letter": "D", "scores": { "A": 3, "B": 1, "C": 2, "D": 5, "E": 4 } }
```
The question earns `points × score / 5`, and nothing when left blank. Only the
5 counts as correct; the results page lists every option with its score, and
a WARMUP tells the student what their pick was worth. In the editor this is
the "scored options" checkbox. TKP options should vary in length, so the
best one isn't simply the longest.

**Picture options and prompts** (TIU figural). An option whose text is
`figure:/figures/cpns/<file>.svg` is shown as that image, and a fenced block
````` ```figure ````` holding such a path shows a picture inside a prompt. Only
files under `/figures/` in `public/` are allowed, so a figure has to ship with
the code: **push the files before publishing a question that uses them.**

### MULTI_SELECT
```json
{ "letters": ["A", "C"] }
```
Right only if exactly those letters are picked.

### NUMERIC
```json
{ "value": 12.5, "tolerance": 0 }
```
**Use this for any plain number** — a count, an amount of money, a length.
The student types into a number field, so there's no ambiguity about `.` and
`,` (see the matching rules below).

### SHORT_TEXT
```json
{ "kind": "exact", "value": "4:3" }
```
or, for several accepted spellings:
```json
{ "kind": "regex", "pattern": "^4\\s*:\\s*3$", "flags": "i" }
```
For answers that are not a plain number: a ratio, a scale, a word. **Say the
format in the prompt** ("tulis dalam format a:b tanpa spasi"). A clean match
is right; anything else goes to the tutor's review queue, not straight to
wrong.

### STEPS — step-by-step
```json
{
  "steps": [
    { "prompt": "Cari FPB dari 48 dan 36", "answer": "12" },
    { "prompt": "Bagi kedua bilangan dengan FPB", "answer": "4:3" }
  ]
}
```
1–10 steps. Each step is one short written answer (matching rules below).
**Every step is worth the same share** of the question's points: 2 of 4
steps right on a 4-point question earns 2.

### MULTI_PART — (a), (b), (c)
```json
{
  "parts": [
    { "prompt": "Berapa km diwakili 1 cm?", "marks": 2, "answer": "5" },
    { "prompt": "Jarak peta 4 cm = ... km", "marks": 4, "answer": "20" }
  ]
}
```
1–8 parts; letters are added on screen. `marks` (> 0) weighs the parts
against each other, and the question's `points` are split by them: here (a)
is 2/6 of the points and (b) is 4/6. Each part is one short written answer.

### FIND_MISTAKE — find the mistake
```json
{ "lines": ["4x = 20", "x = 20 − 4", "x = 16"], "wrongIndex": 1, "correction": "x = 20 ÷ 4" }
```
2–12 lines of a worked solution with **exactly one** wrong line.
`wrongIndex` counts from 0 and must point at one of the lines. With a
`correction`, finding the line is worth half and writing the fix the other
half; with `"correction": ""`, finding the line is the whole task.

### CODE
```json
{ "testCases": [{ "input": "3\n4", "expectedOutput": "7" }] }
```
Up to 20 cases; `input` is stdin, `expectedOutput` is compared with stdout
(trailing spaces and trailing newlines don't count). Goes to the tutor's
review queue as well, unless `autoGrade` is set. Optional fields:

```json
{
  "starterCode": "def terbesar(angka):\n    # tulis di sini\n",
  "autoGrade": true,
  "testCases": [
    { "input": "", "call": "print(terbesar([3, 9, 2]))", "expectedOutput": "9" },
    { "input": "", "call": "print(terbesar([-5, -1]))", "expectedOutput": "-1", "hidden": true }
  ]
}
```
- `starterCode` — what the editor opens with: broken code to fix ("Perbaiki
  kode"), or a function header to complete (LeetCode style).
- `call` — run after the student's code, and its output is what is
  compared, so the student writes only the function.
- `hidden` — run with the others but shown only as passed/failed until the
  quiz is submitted. Every case is still sent to the browser (all code runs
  there), so this keeps the answer out of view, not out of reach.
- `autoGrade` — points = share of cases passed, AUTO_GRADED, no review queue.
  Use it for practice-heavy courses; the tutor can still adjust.
- `language` — `"python"` (the default) or `"cpp"`. Python runs in the
  browser (Pyodide). C++ is compiled on the server (Wandbox, gcc 13.2, C++17)
  through `/api/run/cpp/tests`, so cases run there, not in the browser.
  In C++ a `call` is the **body of a `main`** the server appends, so the
  student writes everything but `main`:

  ```json
  {
    "language": "cpp",
    "autoGrade": true,
    "starterCode": "#include <iostream>\nusing namespace std;\n\nint square(int x) {\n    return 0;\n}\n",
    "testCases": [{ "input": "", "call": "    cout << square(3) << endl;", "expectedOutput": "9" }]
  }
  ```
  Helpers the tests need (a list builder, a printer) go in `starterCode`.
  If the compiler service can't be reached on submit, the answer is stored
  with `unavailable: true` and goes to the review queue with 0 points rather
  than failing.

  `"javascript"` and `"typescript"` run in the browser too, in a Web Worker
  (`public/js-worker.js`, client `src/lib/js/runner.ts`). A `call` is
  appended after the student's code, as in Python. TypeScript is stripped
  with sucrase (types are not checked); `import`/`export` lines become
  CommonJS, and `require` of anything throws. Top-level `await`, promises and
  timers work; a run that never ends is stopped after 8 seconds. `input` is
  read with a global `readline()` (next line, or `null`).
  `console.log` prints the way **Node** prints (`public/js-inspect.js` copies
  `util.inspect`: `[ 1, 2 ]`, `{ a: 'x' }`, arrays of more than 6 short items
  grouped in columns), and expected outputs must come from a real Node run.
  Error stacks and `%o` don't match Node, so don't print them.

### FILL_BLANKS — fill in the code
```json
{ "code": "for i in range([___]):\n    print([___])", "blanks": [{ "answers": ["5", "0, 5"] }, { "answers": ["i"] }] }
```
`code` marks each gap with `[___]`; there must be exactly one entry in
`blanks` per gap (1–10). Each gap is worth the same share of the points.
A filling matches an accepted answer as code: spacing next to symbols is
ignored (`x+1` = `x + 1`, `print (x)` = `print(x)`), spacing between words
counts (`x in y`), text inside quotes counts exactly, `'a'` = `"a"`, and
letter case counts. List every other filling that is also right.
Add `"language": "cpp"` for C++ code: then `'a'` and `"a"` differ (a char
and a string), as they do in C++.

### ORDER_LINES — put the lines in order
```json
{ "lines": ["total = 0", "for i in range(3):", "    total += i", "print(total)"], "distractors": ["total = i"] }
```
`lines` is the right program top to bottom (2–15 lines), each with its own
indentation; the student only orders them. `distractors` (0–5) are extra
lines that belong nowhere and must be left out. The student sees all of them
shuffled (fixed per question, never already in order). All or nothing.
Identical lines are interchangeable. Pick a task with one right order:
two independent assignments that could swap make a correct program "wrong".

## How written answers are matched

This applies to every STEPS step, MULTI_PART part and FIND_MISTAKE
correction. After trimming the ends:

1. **If both sides are numbers, they're compared as numbers.** `0.5`, `1/2`
   and `2/4` all match each other, and so does `0,5` — a lone comma between
   digits is read as a decimal point.
2. **Otherwise it's an exact comparison, ignoring upper/lower case.** Spaces
   inside count: `4 : 3` does **not** match `4:3`, and `20 km` does not match
   `20`.
3. **A near miss is wrong**, not sent to review. These types are graded
   entirely automatically.

What that means when writing one:

- Keep each answer to one short token: a number, a fraction, a ratio, a
  word. If the step asks for a unit, put the unit in the step's prompt
  ("... km"), not in the answer.
- Whenever the answer isn't a plain number, say the format in the prompt, as
  you would for SHORT_TEXT.
- A dot is always a decimal point, so `1.000` is one, not a thousand. Avoid
  answers of 1000 or more in written parts, or say the format.
- Negative numbers are fine: `-3` matches `-3`. Write a real minus sign in
  the prompt (`−`); the student types a hyphen.

## Quiz styles

A quiz's `style` decides how it's played. CLASSIC, TRYOUT, EXAM, CHECK and
PROJECT are graded (`isGradedStyle`); the rest are practice.

| style | graded | questions | extra fields |
|---|---|---|---|
| `WARMUP` (Pemanasan) | practice | yes, instantly checkable only; each with `hints` | — |
| `CHECK` (Uji pemahaman) | yes | yes | `timeLimitMinutes` (timed only when set) |
| `CLASSIC` | yes | yes | — |
| `TRYOUT` | yes | yes | `timeLimitMinutes`, `maxAttempts`, `randomizeQuestionOrder` |
| `EXAM` | yes | yes | as TRYOUT, with `maxAttempts: 1` |
| `MASTERY` | practice | yes | — |
| `DRILL` | practice | **none** — generated | `drillSkill`, `drillSeconds`, `drillTarget` |
| `REVIEW` | practice | **none** — drawn from earlier chapters | `reviewCount` |

Don't write questions for `DRILL` or `REVIEW` quizzes; they're never shown.

**Subtests** (CPNS SKD: TWK, TIU, TKP). `Question.section` is a short key, and
`Quiz.sectionRules` lists the sections in exam order:
```json
{ "sections": [{ "key": "TWK", "label": "TWK", "passMin": 65 }, …], "showRaw": true }
```
A timed quiz then shuffles inside each section only, the exam's question list
gets a heading at each section, and the results page shows a score and a
pass line per section (`passMin`, raw points), plus raw points out of the
total when `showRaw` is true. Questions without rules play as before.

**After a lesson** a quiz with `lessonId` set is one of a pair: the WARMUP
first, then the CHECK (the student pages order them by style, not by date).

**Hints.** `Question.hints` is a list of strings (default `[]`). A WARMUP shows
them one at a time when the student asks, before or after a wrong try; other
styles ignore them. Write 2–4 per question, each a step towards the answer
(the first a nudge, the last nearly the method), never the answer itself.
Hints render with `$…$` maths like prompts, but the Intermediate Math
scripts keep to Unicode maths. A WARMUP skips anything not instantly
checkable (WORKED, CODE without tests, PROJECT_STEP). FILL_BLANKS and ORDER_LINES are checked instantly, so they work in every style.
Practice styles ignore `points` in the student's view, but it still has to
be positive. A `REVIEW` quiz draws from published quizzes in **earlier
chapters of the same course**, so published questions there feed it.

### WORKED — a competition problem, written out

The student writes their working; the tutor marks it. The stated answer is
checked on submission and earns `answerMarks`; everything else rides on the
`rubric`, which is the marking scheme. A question with `finalAnswer: ""` is a
proof — nothing is checked automatically, and the whole thing waits for the
tutor.

```json
{
  "finalAnswer": "42",
  "answerMarks": 1,
  "rubric": [
    { "point": "Menyatakan kongruensi 7x ≡ 1 (mod 12)", "marks": 2 },
    { "point": "Menemukan invers 7 modulo 12", "marks": 2 }
  ],
  "solution": "Karena $7 \\cdot 7 = 49 \\equiv 1 \\pmod{12}$ …"
}
```

- The question's points are split by `answerMarks + Σ rubric.marks`, so a
  5-point question with 1 answer mark and 4 rubric marks gives 1 point for
  the answer and 4 for the working.
- **It never auto-grades to done.** The grade comes back `PENDING_REVIEW`
  with the answer's share already earned, so a student sees straight away
  whether their answer was right while the working waits to be marked.
- `solution` is shown to the student **after** their submission is reviewed,
  never before — otherwise a resubmission hands back the answer.
- Working and solution are Markdown with `$…$` maths, rendered with KaTeX.
- It's excluded from mastery, drills and mixed review, which check an answer
  on the spot and have nothing to check here.
- `"submission": true` makes it a project hand-in (Full Stack Chapter 13):
  the box is labelled "Your answer" with a links-and-notes hint, the badge
  says "Project hand-in", and there's no final-answer line. Use it with
  `finalAnswer: ""` and `answerMarks: 0`. The tutor's question editor keeps
  the flag when it saves.

## C++ chapters (Dec 2026 revamp)

The revamped C++ course is built by `scripts/setup-cpp-chapter.ts <n>
validate|plan|apply|publish`, from `scripts/content/cpp-bab<n>.ts` (lessons
and Warm-up/Check pairs) and `cpp-tests-bab<n>.ts` (the Unit Test). The
question kinds are listed at the top of `scripts/content/cpp-quiz.ts`. Every
program is compiled and run (`cpp-build.ts`) and every key goes through the
app's grader, so outputs are never typed by hand. Locally the build uses the
system compiler (set `CPP_BUILD_CXX` for a working GCC). Before rolling a
chapter out, also run its CODE tests and compile-error questions on Wandbox
itself, because that is what grades the students.

## CPNS SKD course (Dec 2026)

"Persiapan SKD CPNS" is built by `scripts/setup-cpns.ts <bab|all>
validate|plan|apply|publish` from `scripts/content/cpns-bab<n>.ts`; the
builders (`mc`, `num`, `qc`, `tkp`, `fig`, `tag`) are in `cpns-types.ts` and
the figure drawing in `cpns-figures.ts`. All questions have five options and
are worth 5 points. `validate` regenerates `public/figures/cpns/` and runs
every key through the real grader. Every question is written for this
course: nothing is taken from published question banks or past papers.


## Full Stack course (Dec 2026)

The Full Stack Developer path (English; course A "Front End Development with
React and Next.js" so far) is built by
`scripts/setup-fullstack-chapter.ts <n> validate|plan|apply|publish
[--replace] [--create-course]` from `scripts/content/fullstack-ch<n>.ts`.
The block and question kinds are listed at the top of
`scripts/content/fullstack-quiz.ts` (the Python kinds, minus `errorLine`, plus
a `web` block for the web editor). Each chapter is lessons with a Warm-up and a
Check, then a Unit Test (TRYOUT) and a Challenge Test (EXAM) of 25 questions.
`validate` runs every program in real Node for the keys
(`scripts/content/js-build.ts`), then replays each run in the app's own worker
(`public/js-worker.js`) and fails if anything prints differently, so what the
key says is what a student's browser shows. Error questions ask for the
error's name only, because the messages differ between browsers.

Web pages are checked in real Chrome (`scripts/content/page-check.ts`, the
installed Google Chrome through puppeteer-core; set `CHROME_PATH` for another
one). The checker builds the page with the site's own `buildSrcdoc` and runs
checks through the same sandbox bridge as the editor, so a guided step passes
in `validate` exactly when it passes for a student. Page question kinds:
`pageQuery` (the key is whichever option equals an expression evaluated in
the loaded page, e.g. a computed style), `pageConsole`, `pageMistake` and
`pageBlanks`; give `width: 375` or `1024` when media queries matter, and
`tailwind: true` to load Tailwind. A `web` block or page question that is
meant to throw needs `expectError: true`. Guided web steps must be checkable
at any preview width: test media queries by reading the stylesheet's
`CSSMediaRule`s, not by measuring, and don't rely on `element.focus()` (the
preview frame may not have focus). The builder wraps each domCheck so a
TypeError from a missing element fails with just the check's message.

Two more rules for guided checks, from Chapter 5. Wait for results by
polling (Chapter 5's `UNTIL` helper), never a fixed `wait(150)`: Chrome slows
timers in a preview that is scrolled out of view, which it usually is when the
student presses Check step. And a check that submits a form must cancel the
submit itself when the student's code didn't (Chapter 5's `ADD` helper), or
the preview navigates away and the check only times out. Pages that call
`fetch` carry the pretend server (`SERVER` in fullstack-ch5.ts) in
`index.html`; questions show its comment, not its code.

A page with `App.jsx` runs in React mode, in the checker as in the editor, and
a guided web exercise with `App.jsx` is saved with `react: true`. React
commits a click's update a moment later, so checks must yield between actions:
use Chapter 7's `SETTLE` helpers (`click`, `type`, `settle`, built on
message-channel ticks, which Chrome doesn't slow down off screen). `type` sets
the value the way the browser does, so React's `onChange` runs. The preview
runs React's production build, so it shows no key warnings.

Lifecycle questions (Chapter 8) read the console: `logs` in a check body is
the page's console so far (`{ stream, text }` objects), so a pageQuery can
click and then return what was logged (`clicksThenLog` in fullstack-ch8.ts).
Never decide that a timer has stopped by looking once after a fixed wait: off
screen, Chrome wakes the wait and the interval together, and React's
re-render lands after the look, so a running timer seems stopped. Spy on
`setInterval`/`clearInterval` instead (Chapter 8's `SPY`), or, if you must
watch the screen, poll. Polling with `wait` also overshoots off screen (each
wait can take a second), so keep a step's polls short and avoid two long polls
in one step: the whole step has 8 seconds. Checks in one step run in order on
the same page, so a later check can rely on what an earlier one waited for.

Libraries in the React preview (Chapter 10, change F): a page may import
`@tanstack/react-query`, `zustand`, `react-hook-form`, `@hookform/resolvers/zod`
and `zod`, and a test file may import `@testing-library/react`,
`@testing-library/user-event` and `vitest` (`describe`, `it`/`test`, `expect`,
`vi.fn`). They are bundled offline into `public/vendor/lib-*.js` by
`scripts/build-preview-vendor.mjs` (pinned devDependencies; rerun it after
bumping one) and inlined only into pages that import them. A page with an
`App.test.jsx` loads React's development build (`react-runtime-dev.js`,
because Testing Library needs `act`) and runs the tests after the page: the
console shows `✓ name` / `✗ name — message` and a last line
`Tests: N passed, M failed`; tests inside `describe("X")` are named `X > name`.
Wait for that summary line (Chapter 10's `testsPassed`), not a fixed time, and
put a fail-fast guard first in each check (`if (!$("#details")) return false;`)
so a wrong answer fails at once instead of polling to the 8-second budget.
Zustand v5 selectors must not return a new array or object each time
(Maximum update depth); TanStack Query retries 3 times and refetches on mount
unless `retry`/`staleTime` say otherwise, so set both in exercises.

Next.js chapters (11–12) are laptop work plus reading code, because Next.js
can't run in the preview. Show App Router files in prompts (`withFile` and
`tree` in fullstack-ch11.ts), and run plain-JavaScript models of the idea
instead: a page is an async function whose `params` is a Promise, a route
handler or proxy is a function of a `Request` returning a `Response`, a Server
Action is a function of `(prev, FormData)`. Node and the app's worker both have
`Request`, `Response`, `FormData` and `URL`. Written against Next.js 16's docs
in `node_modules/next/dist/docs`: `error.js` gets `retry`, middleware is
`proxy.ts`, `revalidateTag` takes a second argument, `updateTag` works only in
Server Actions, `next/image` uses `preload` (not `priority`). In `js(`…`)`
code, write `"\\n"` for a newline in a string: a bare `\n` becomes a real line
break in the program.

Project chapters (Chapter 13) are `ProjectChapter`s (`kind: "project"` in
fullstack-quiz.ts): lessons with no Warm-up or Check, whose guided exercises
are practice, then one hand-in quiz (CLASSIC, `maxAttempts`) of WORKED
`submission` questions built from `submission.items` (a prompt, a rubric, and
an optional model answer shown after marking). Each question is worth the sum
of its rubric's marks. Keep the marking scheme written in the brief lesson
word for word the same as the rubrics. Guided exercises that call a pretend
server with `setTimeout` delays are slowest off screen (about 1 s per delay):
keep a step to a handful of requests, and put a fail-fast guard
(`if (!$("#my-bookings")) return false;`) on every check after the first, so a
wrong answer fails well inside the 8-second budget.

### Course B: backend programs (change G)

Course B ("Backend Development with Node.js, Express and Prisma") uses the same
builder; a chapter file sets `course: COURSE_B` (keys `b1`, `b2`, …; apply the
first with `--create-course`). Programs may `require("express")`,
`require("supertest")` and `require("zod")`. In Node they get the real
packages; in the browser, a mini Express 5 and mini supertest
(`src/lib/js/server-libs/`, rebuild with `node scripts/build-worker-server.mjs`)
that copy the real behaviour (404 page, `sendStatus` text, redirects, strict
JSON parsing with 400 and the `limit` 413, null-prototype `req.query`,
`req.params`, Express 5 path syntax). `validate` fails on any difference, so
when it finds one, fix the mini rather than the question if the feature
belongs in the course. Rules that keep both sides equal:

- No top-level `await` (Node runs the file as CommonJS): use `async function
  main() {…} main();` or `.then`.
- No `process`, `fs`, `path`, `setImmediate`, `nextTick`, `app.listen`,
  `express.static`, `express.urlencoded`, `res.on("finish")` or `app.param` in
  programs; show those in plain code listings.
- Print the status, the body and only the headers you set (real Express adds
  `ETag` and `Date`). Never print Express's default 500 page (it has a stack
  trace); write an error handler when a body is printed.
- No request that's never answered (it hangs in Node), and no double send
  (real Express destroys the socket). Write-question starters must answer
  something, e.g. `res.status(501).json("not written yet")`.
- Don't assign to `req.query` (a getter in Express 5).
- Cookies: `res.cookie`, `res.clearCookie` and `res.append` are in the mini
  (same attribute order as Express; `Set-Cookie` is always an array). Don't
  print a cookie set with `maxAge`: its `Expires` depends on the clock. Signed
  cookies (`signed: true`) aren't supported.
- `app.disable("x-powered-by")` is honoured.
- Web Crypto works: `crypto.subtle` (digest, HMAC, PBKDF2, …),
  `crypto.randomUUID` and `crypto.getRandomValues`. Never print a random value
  or anything derived from one. Keep PBKDF2 iterations low (1000) so runs stay
  fast. In the browser, `public/js-worker.js` keeps the run alive until each
  `subtle` call settles.
- Guided starters and stubs must not throw (e.g. by calling a method that
  isn't written yet): give each unwritten function a stub that returns a
  placeholder, so the first run prints something to compare.
- A refactoring step whose output doesn't change still needs to fail on the
  previous code: give it `codeChecks` that only the new code passes (a step
  passes only when both the output and the code checks match).
- `express.text({ type, limit })` is in the mini (default type `text/plain`;
  `type` may be a string, an array or a function), for webhook routes that
  need the raw body.
- Testing chapters (Course B Ch 8) can't run Vitest in the browser: write a
  tiny runner in the program (`test`, `expect(...).toBe`, an async `run()`
  printing `✓ name` / `✗ name: message` and `N/M passed`) and keep Vitest in
  the lesson's listings. Supertest's `.expect(status)` works for API tests.
- Infrastructure chapters (Docker, deploys, observability) model one idea per
  program (a layer cache, a connection string, migration SQL, readiness,
  percentiles); the real files are listings.

Caveat in the ORDER checker: the permutations it tries can leave unhandled
promise rejections, which the replay may blame on another program. If an
ORDER question with promises fails with a strange "is not defined", make it an
output question instead.

### Course C: SQL (change E)

SQL chapters (`scripts/content/sql-ch<N>.ts`, keys `c1`, `c2`, …) use their own block and question kinds, built by `scripts/content/sql-build.ts`. Every script runs on real PostgreSQL (PGlite) in Node, through `src/lib/sql/engine.ts`: the same engine and the same psql-style printer the site's worker uses. Each run starts from a fresh copy of a dataset (`public/sql-datasets/`, default `tutorbook-v1`) plus optional `setup` SQL.

- **Blocks:** `sqlExample` (the SQL and what psql prints; an error only with `expectError`), `sqlMistake` (broken SQL, its real output, why, the fix and its output), `sqlPad` (a scratchpad; with `solution` it also shows a task and the target result, and the starter must not already print it), `sqlGuided` (each step's expected output is its solution's real output, and the SQL before the step must not pass it).
- **Questions:** `sqlResult` (multiple choice; an option is the rows one per line, values joined by `" | "`, NULL as `NULL`, `(no rows)`, or `ERROR`), `sqlValue` (a query returning one non-NULL value, typed), `sqlWrite` (CODE, auto-graded; see below), `sqlMistake` (FIND_MISTAKE; `fixed` must run and print something different), `sqlBlanks` (every accepted filling must print the same as the first), `sqlOrder`.
- **`sqlWrite`:** the student's last statement must be a query whose rows match the solution's. Rows are compared in any order unless `ordered`; column names only with `names`; column count and values always. Each entry of `variants` is extra setup SQL for a hidden test, and must change the answer, so a hard-coded result fails. The solution must return rows on the dataset itself. The starter must not pass.
- **Output** is compared the way the site compares it (`normalizeOutput`: trailing spaces and blank lines go, leading spaces stay, since psql starts its header line with one).
- **Checking explanations.** The builder proves the key, not the explanation: an explanation that names a count or a row can still be wrong. After a chapter validates, print each `sqlValue`/`sqlResult` query's real answer next to its explanation and read them side by side.
- **Mistake questions** need a one-line fix. If the real fix spans two lines, restate the code so the faulty part is on one line (a `CASE` on one line, the whole `WHERE` on one line), or change WHERE to AND to move a condition into the `ON` above it.
- **Never use `now()` or `current_date`** in graded SQL: the answer would change every day.
- **Datasets are never edited once published.** A change ships as a new file (`tutorbook-v2.sql`) for new questions.
- **The TutorBook data, facts worth knowing:** 8 tutors (Lina Hartono teaches nothing and has no bookings); 22 students, of whom Nanda Permata, Ulfa Siregar and Wahyu Halim never booked; NULL emails for 3 students, NULL city for 2, NULL grade for 1; 65 slots (24 never booked); 41 bookings (22 done, 14 booked, 5 cancelled); 18 payments, one per paid booking (`booking_id` UNIQUE), so 4 done bookings are unpaid; 16 reviews.
