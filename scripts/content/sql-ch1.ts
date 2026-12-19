/**
 * Databases: SQL and PostgreSQL from Queries to Advanced — Chapter 1: The
 * Relational Model and First Queries (Dec 2026). Built by
 * scripts/setup-fullstack-chapter.ts c1.
 *
 * Every query runs on real PostgreSQL (PGlite) on the TutorBook practice data
 * (public/sql-datasets/tutorbook-v1.sql), in the builder and in the student's
 * browser alike.
 */
import { COURSE_C, md, type JsChapter, type JsQuestion, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const TAIL =
  "Do one step, then press **✓ Check step**. Your SQL runs on a fresh copy of the TutorBook data, and what Postgres prints is compared with the *Expected output*. Once it matches, the next step opens and you keep building on the same query.";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Tables, Rows and Columns",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Almost every app keeps its data in a database, and most serious ones use a **relational** database such as PostgreSQL. You talk to it in **SQL**, a language for asking questions about data: which tutors teach Maths, how many sessions were booked last week, who still owes money. Learn SQL once and it works in PostgreSQL, MySQL, SQLite, SQL Server and many more.",
      "",
      "**You will learn:**",
      "- what tables, rows, columns and keys are",
      "- the TutorBook data you'll use in every chapter",
      "- your first queries: `SELECT` and `FROM`",
      "- how to read what Postgres prints back"
    ),
    md(
      "## Tables, rows and columns",
      "",
      "A relational database stores data in **tables**. A table has named **columns**, each with a type (whole numbers, text, dates…), and any number of **rows**, one per thing. The `tutors` table has one row per tutor:",
      "",
      "| id | name | city | level | rate |",
      "| --- | --- | --- | --- | --- |",
      "| 1 | Rina Wijaya | Bandung | 3 | 150 |",
      "| 2 | Budi Santoso | Jakarta | 2 | 120 |",
      "| … | … | … | … | … |",
      "",
      "Every table has a **primary key**: a column (here `id`) whose value is different in every row, so each row can be found exactly. Other tables point at a row by storing its key: a booking has a `student_id`, the `id` of the student who booked. That column is a **foreign key**, and those links are the \"relations\" in relational database.",
      "",
      "## The TutorBook data",
      "",
      "Throughout this course you'll query the data of TutorBook, the tutoring app from the rest of the Full Stack path (made-up people, of course):",
      "",
      "| Table | One row per… | Some columns |",
      "| --- | --- | --- |",
      "| `subjects` | subject | `id`, `name` |",
      "| `tutors` | tutor | `id`, `name`, `email`, `city`, `level` (1–3), `rate` (per hour, thousand rupiah), `joined_on` |",
      "| `tutor_subjects` | tutor teaching a subject | `tutor_id`, `subject_id` |",
      "| `students` | student | `id`, `name`, `email`, `city`, `grade`, `referred_by`, `joined_on` |",
      "| `slots` | time a tutor offers | `id`, `tutor_id`, `starts_at`, `minutes` |",
      "| `bookings` | booked slot | `id`, `slot_id`, `student_id`, `subject_id`, `status`, `booked_at` |",
      "| `payments` | payment | `id`, `booking_id`, `amount`, `method`, `paid_on` |",
      "| `reviews` | review of a session | `id`, `booking_id`, `stars` (1–5), `comment` |",
      "",
      "Every query you run here, in the examples, the exercises and the quizzes, runs on **real PostgreSQL** inside your browser, on a fresh copy of this data. You can't break anything: the next run starts clean."
    ),
    md("## Your first query", "", "`SELECT` says which columns you want, `FROM` says which table. `*` means every column. End each statement with a semicolon."),
    { kind: "sqlExample", code: "SELECT * FROM subjects;" },
    {
      kind: "sqlExample",
      lead: "Usually you list the columns you need, in the order you want them. Postgres prints them as a table, with a row count at the end. Numbers are lined up on the right, text on the left.",
      code: "SELECT name, city, rate FROM tutors;",
    },
    md(
      "## Reading SQL",
      "",
      "- **Keywords aren't case-sensitive.** `SELECT`, `select` and `Select` are the same. Writing keywords in capitals and names in lower case is a common habit that makes queries easy to read.",
      "- **Spaces and line breaks don't matter.** Split a long query over several lines.",
      "- **Text values go in single quotes:** `'Bandung'`. Double quotes are for names of tables and columns (you'll rarely need them).",
      "- **Comments** start with `--` and run to the end of the line."
    ),
    {
      kind: "sqlMistake",
      title: "A column that doesn't exist",
      code: "SELECT name, price FROM tutors;",
      explain: "The column is called `rate`, not `price`. Postgres refuses the whole query and points at the problem with `^`. Read the error: it names the column and the line.",
      fix: "SELECT name, rate FROM tutors;",
    },
    md("## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "Looking at the tutors",
      intro: "Start from a query that shows every subject, and turn it into a list of tutors. " + TAIL,
      starterCode: "SELECT * FROM subjects;\n",
      steps: [
        {
          title: "Every tutor",
          instructions: "Change the query to show every column of the `tutors` table.",
          hints: ["Only the table name changes.", "SELECT * FROM tutors;"],
          solution: "SELECT * FROM tutors;\n",
        },
        {
          title: "Only some columns",
          instructions: "Show just each tutor's `name` and `email`, in that order.",
          hints: ["Replace * with a list of columns, separated by commas.", "SELECT name, email FROM tutors;"],
          solution: "SELECT name, email FROM tutors;\n",
        },
        {
          title: "Two queries",
          instructions: "Under it, add a second query that shows the `name` and `grade` of every student. Postgres runs both and prints both results.",
          hints: ["End the first query with a semicolon, then write the second.", "SELECT name, grade FROM students;"],
          solution: "SELECT name, email FROM tutors;\nSELECT name, grade FROM students;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "Show the `name` and `joined_on` of every tutor.",
      starterCode: "-- your query here\nSELECT 'start here';\n",
      solution: "SELECT name, joined_on FROM tutors;",
    },
    md(
      "## Summary",
      "",
      "- Data lives in tables of rows and columns; a primary key identifies each row, a foreign key points at a row of another table.",
      "- `SELECT columns FROM table;` reads data. `*` means all columns.",
      "- Keywords ignore case; text values use single quotes; `--` starts a comment.",
      "- Errors name the problem and point at it: read them."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "choice",
      prompt: "In a table, what is a row?",
      options: ["One named property, such as city", "One thing the table stores, such as one tutor", "The whole database", "A query"],
      answer: 1,
      explanation: "Columns are properties; each row is one thing with a value for each column.",
      hints: ["The tutors table has one per tutor.", "One tutor = one row."],
    },
    {
      kind: "choice",
      prompt: "What makes a column a primary key?",
      options: ["It's the first column", "Its value is different in every row, so it identifies the row", "It holds text", "It's used in every query"],
      answer: 1,
      explanation: "Each row can be found exactly by its key.",
      hints: ["Think of how you'd point at exactly one tutor.", "Unique for each row."],
    },
    {
      kind: "sqlResult",
      code: "SELECT name FROM subjects WHERE id = 6;",
      options: ["Python", "Maths", "6", "English"],
      explanation: "The subject whose id is 6 is Python. (WHERE comes properly in the next lesson.)",
      hints: ["Look at the subjects table in the lesson.", "id 6 is the last one."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*) FROM tutors;",
      prompt: "How many rows does the tutors table have? The query counts them; type the number.",
      explanation: "count(*) counts rows. There are 8 tutors.",
      hints: ["Count the tutors in the lesson's first example.", "Rina to Lina."],
    },
  ],
  check: [
    {
      kind: "choice",
      prompt: "bookings.student_id holds the id of the student who booked. What kind of column is it?",
      options: ["A primary key", "A foreign key", "A comment", "A function"],
      answer: 1,
      explanation: "It points at a row in another table.",
    },
    {
      kind: "sqlResult",
      code: "SELECT name, city FROM tutors WHERE id = 3;",
      options: ["Sari Lestari | Surabaya", "Surabaya | Sari Lestari", "Sari Lestari", "3 | Sari Lestari | Surabaya"],
      explanation: "Columns come back in the order you list them.",
    },
    {
      kind: "multi",
      prompt: "Which queries are the same as SELECT name FROM tutors; ?",
      options: ["select name from tutors;", "SELECT name\nFROM tutors;", "SELECT 'name' FROM tutors;", "SELECT Name FROM Tutors;"],
      answer: [0, 1, 3],
      explanation: "Keywords and unquoted names ignore case, and line breaks don't matter. 'name' in single quotes is the text name, printed once per row.",
    },
    {
      kind: "sqlResult",
      code: "SELECT 'name' FROM tutors WHERE id = 1;",
      options: ["name", "Rina Wijaya", "It fails with an error", "1"],
      prompt: "What does this query return? (Watch the quotes.)",
      explanation: "Single quotes make a text value, so every row returns the text name, not the column.",
    },
    {
      kind: "sqlMistake",
      code: "SELECT name, emial\nFROM tutors;",
      wrongLine: 1,
      fixed: "SELECT name, email",
      explanation: "The column is email; Postgres reports column \"emial\" does not exist.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns the name and rate of every tutor.",
      solution: "SELECT name, rate FROM tutors;",
      variants: ["INSERT INTO tutors VALUES (9, 'Test Tutor', 't9@tutorbook.test', 'Medan', 1, 60, '2026-12-01');"],
      explanation: "List the columns, then the table.",
    },
    {
      kind: "choice",
      prompt: "Where does a query you run in this course run?",
      options: ["On the real TutorBook website", "On real PostgreSQL in your browser, on a fresh copy of the data each time", "Only in your head", "On a shared server everyone writes to"],
      answer: 1,
      explanation: "Every run starts clean, so you can't break anything.",
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps to show every column of the students table.",
      code: "[___] * [___] students;",
      answers: [["SELECT", "select"], ["FROM", "from"]],
      explanation: "SELECT what, FROM where.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Filtering with WHERE",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A real table has thousands of rows, and you almost never want all of them: the tutors in Bandung, the bookings still to come, the students in grade 12. `WHERE` keeps only the rows that match a condition.",
      "",
      "**You will learn:**",
      "- comparisons: `=`, `<>`, `<`, `>`, `<=`, `>=`",
      "- combining conditions with `AND`, `OR`, `NOT` and parentheses",
      "- `BETWEEN`, `IN`, and matching text with `LIKE` and `ILIKE`"
    ),
    md("## WHERE", "", "`WHERE` comes after `FROM`. Each row is tested; only rows where the condition is true come back."),
    { kind: "sqlExample", code: "SELECT name, rate\nFROM tutors\nWHERE rate > 120;" },
    {
      kind: "sqlExample",
      lead: "Text and dates are compared too. Text needs single quotes, and the comparison is exact, capitals included.",
      code: "SELECT name, city\nFROM tutors\nWHERE city = 'Jakarta';",
    },
    md(
      "| Operator | Means |",
      "| --- | --- |",
      "| `=` | equal (one `=`, not two) |",
      "| `<>` or `!=` | not equal |",
      "| `<` `>` `<=` `>=` | less, greater, or equal |",
      "",
      "## AND, OR, NOT",
      "",
      "`AND` needs both conditions, `OR` either one, `NOT` flips one. `AND` binds tighter than `OR`, so use **parentheses** when you mix them."
    ),
    { kind: "sqlExample", code: "SELECT name, city, level\nFROM tutors\nWHERE (city = 'Jakarta' OR city = 'Bandung') AND level = 3;" },
    {
      kind: "sqlMistake",
      title: "Mixing AND and OR without parentheses",
      code: "SELECT name, city, level\nFROM tutors\nWHERE city = 'Jakarta' OR city = 'Bandung' AND level = 3;",
      explain: "`AND` is done first, so this means: in Jakarta (any level), or (in Bandung and level 3). The Jakarta tutors at level 2 slip in.",
      fix: "SELECT name, city, level\nFROM tutors\nWHERE (city = 'Jakarta' OR city = 'Bandung') AND level = 3;",
    },
    md(
      "## BETWEEN, IN and LIKE",
      "",
      "- `rate BETWEEN 80 AND 120` is `rate >= 80 AND rate <= 120`: **both ends included**.",
      "- `city IN ('Bandung', 'Surabaya')` is a short way to write several `=` joined by `OR`.",
      "- `LIKE` matches text against a pattern: `%` is any run of characters (even none), `_` exactly one. `name LIKE 'S%'` starts with S. `ILIKE` does the same ignoring case (a PostgreSQL extra)."
    ),
    { kind: "sqlExample", code: "SELECT name FROM students\nWHERE name LIKE '%Utami';" },
    { kind: "sqlExample", code: "SELECT name, joined_on FROM tutors\nWHERE joined_on BETWEEN '2025-01-01' AND '2025-12-31';" },
    md("## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "Finding the right tutor",
      intro: "A student who can travel to Jakarta or Bandung wants an experienced, affordable tutor. Narrow the list down one condition at a time. " + TAIL,
      starterCode: "SELECT name, city, level, rate\nFROM tutors;\n",
      steps: [
        {
          title: "Jakarta or Bandung",
          instructions: "Add a `WHERE` so only tutors whose `city` is `Jakarta` or `Bandung` come back. Use `IN`.",
          hints: ["WHERE goes after FROM tutors.", "WHERE city IN ('Jakarta', 'Bandung')"],
          codeChecks: [{ pattern: "\\bIN\\s*\\(", message: "Use IN (…) for the two cities." }],
          solution: "SELECT name, city, level, rate\nFROM tutors\nWHERE city IN ('Jakarta', 'Bandung');\n",
        },
        {
          title: "Level 2 or more",
          instructions: "Also require `level` to be at least 2. Both conditions must hold.",
          hints: ["Join the conditions with AND.", "AND level >= 2"],
          solution: "SELECT name, city, level, rate\nFROM tutors\nWHERE city IN ('Jakarta', 'Bandung') AND level >= 2;\n",
        },
        {
          title: "Within budget",
          instructions: "The student can pay between 100 and 150 per hour, both included. Add that with `BETWEEN`.",
          hints: ["AND rate BETWEEN … AND …", "AND rate BETWEEN 100 AND 150"],
          codeChecks: [{ pattern: "BETWEEN", message: "Use BETWEEN for the rate range." }],
          solution: "SELECT name, city, level, rate\nFROM tutors\nWHERE city IN ('Jakarta', 'Bandung') AND level >= 2 AND rate BETWEEN 100 AND 150;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "Show the `name` and `city` of the students in Bandung or Semarang, using `IN`.",
      starterCode: "SELECT name, city\nFROM students;\n",
      solution: "SELECT name, city\nFROM students\nWHERE city IN ('Bandung', 'Semarang');",
    },
    md(
      "## Summary",
      "",
      "- `WHERE condition` keeps the rows where it's true.",
      "- Compare with `=`, `<>`, `<`, `>`, `<=`, `>=`; text in single quotes, case counts.",
      "- `AND` before `OR`: use parentheses when you mix them.",
      "- `BETWEEN` includes both ends; `IN (…)` lists values; `LIKE` with `%` and `_`, `ILIKE` ignoring case."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "sqlResult",
      code: "SELECT name FROM tutors WHERE rate < 80;",
      options: ["Maya Kusuma", "Dewi Anggraini", "Maya Kusuma\nDewi Anggraini", "(no rows)"],
      explanation: "Only Maya's rate (75) is below 80; Dewi's is exactly 80, which isn't less than 80.",
      hints: ["Look at the rates: 75, 80, 95…", "< doesn't include 80 itself."],
    },
    {
      kind: "choice",
      prompt: "Which condition means \"rate is not 120\"?",
      options: ["rate != 120", "rate == 120", "rate =! 120", "NOT rate"],
      answer: 0,
      explanation: "<> and != both mean not equal.",
      hints: ["SQL uses one = for equal.", "Not equal: <> or !=."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*) FROM tutors WHERE level BETWEEN 2 AND 3;",
      explanation: "Levels 2 and 3 both count: BETWEEN includes both ends. Six tutors.",
      hints: ["BETWEEN 2 AND 3 includes 2 and 3.", "Only the level-1 tutors (Dewi and Maya) are left out."],
    },
    {
      kind: "sqlResult",
      code: "SELECT name FROM subjects WHERE name LIKE 'P%' ORDER BY name;",
      options: ["Physics\nPython", "Python", "Physics", "Maths\nPhysics\nPython"],
      explanation: "% matches any run of characters, so P% means starts with P. (ORDER BY sorts; it's the next lesson.)",
      hints: ["Which subjects start with a capital P?", "Two of them."],
    },
  ],
  check: [
    {
      kind: "sqlResult",
      code: "SELECT name FROM tutors\nWHERE city = 'bandung';",
      options: ["(no rows)", "Rina Wijaya\nDewi Anggraini", "It fails with an error", "Rina Wijaya"],
      explanation: "= compares text exactly: 'bandung' is not 'Bandung'.",
    },
    {
      kind: "sqlResult",
      code: "SELECT name FROM tutors\nWHERE city = 'Surabaya' OR rate > 150 AND level = 3\nORDER BY id;",
      options: ["Sari Lestari\nAndi Pratama\nLina Hartono", "Andi Pratama", "Sari Lestari\nLina Hartono", "Rina Wijaya\nAndi Pratama"],
      explanation: "AND first: Surabaya tutors, or (rate > 150 and level 3), which is only Andi.",
    },
    {
      kind: "multi",
      prompt: "Which conditions are true for a tutor with rate 120?",
      options: ["rate BETWEEN 100 AND 120", "rate IN (110, 120, 130)", "rate > 120", "NOT rate < 120"],
      answer: [0, 1, 3],
      explanation: "BETWEEN includes 120; IN lists it; > 120 is false; NOT (120 < 120) is true.",
    },
    {
      kind: "sqlMistake",
      code: "SELECT name, city\nFROM students\nWHERE city = Jakarta;",
      wrongLine: 3,
      fixed: "WHERE city = 'Jakarta';",
      explanation: "Without quotes, Jakarta is read as a column name, which doesn't exist.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns the name and grade of every student in grade 12.",
      solution: "SELECT name, grade FROM students WHERE grade = 12;",
      variants: ["UPDATE students SET grade = 12 WHERE id = 2;"],
      explanation: "One condition on grade.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns the name of every tutor whose name contains the letter combination \"an\" anywhere, in any case (\"An\" counts too).",
      solution: "SELECT name FROM tutors WHERE name ILIKE '%an%';",
      variants: ["INSERT INTO tutors VALUES (9, 'ANTON BARU', 't9@tutorbook.test', 'Medan', 1, 60, '2026-12-01');"],
      explanation: "ILIKE ignores case; % on both sides means anywhere.",
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: students in Bandung or Jakarta who are in grade 9.",
      code: "SELECT name FROM students\nWHERE city [___] ('Bandung', 'Jakarta') [___] grade = 9;",
      answers: [["IN", "in"], ["AND", "and"]],
      explanation: "IN lists the cities; AND adds the grade.",
    },
    {
      kind: "sqlResult",
      code: "SELECT name FROM students WHERE name LIKE '_ana%';",
      options: ["Nanda Permata", "Hana Saputra", "Hana Saputra\nNanda Permata", "(no rows)"],
      explanation: "_ is exactly one character, then ana: Hana fits (H + ana + …). In Nanda, letters 2–4 are and, not ana.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. Sorting, Limiting and DISTINCT",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Without instructions, a database returns rows in **no particular order**: whatever is quickest for it. When order matters, cheapest first, newest first, A to Z, you have to ask for it. And often you only want the top few, or each different value once.",
      "",
      "**You will learn:**",
      "- `ORDER BY`, ascending and descending, on several columns",
      "- `LIMIT` and `OFFSET`, for top-N lists and pages",
      "- `DISTINCT`, to remove repeated rows"
    ),
    md("## ORDER BY", "", "`ORDER BY` comes after `WHERE`. `ASC` (the default) is smallest first, `DESC` largest first."),
    { kind: "sqlExample", code: "SELECT name, rate\nFROM tutors\nORDER BY rate DESC;" },
    {
      kind: "sqlExample",
      lead: "With several columns, the second only decides between rows that tie on the first. Here: by city A–Z, and within a city by rate, cheapest first.",
      code: "SELECT city, name, rate\nFROM tutors\nORDER BY city, rate;",
    },
    md(
      "Text sorts alphabetically, dates from earliest to latest. You can sort by a column you don't select, too.",
      "",
      "## LIMIT and OFFSET",
      "",
      "`LIMIT n` keeps the first n rows **after** sorting, so it only makes sense with `ORDER BY`. `OFFSET k` skips k rows first: page 3 of a list with 10 per page is `LIMIT 10 OFFSET 20`."
    ),
    { kind: "sqlExample", code: "-- The three most expensive tutors\nSELECT name, rate\nFROM tutors\nORDER BY rate DESC\nLIMIT 3;" },
    {
      kind: "sqlMistake",
      title: "LIMIT without ORDER BY",
      code: "-- \"The two newest tutors\"\nSELECT name, joined_on\nFROM tutors\nLIMIT 2;",
      explain: "Without `ORDER BY` you get two rows, but not the two newest: just whichever came first. Here they're the first two inserted. Always sort before you limit.",
      fix: "-- \"The two newest tutors\"\nSELECT name, joined_on\nFROM tutors\nORDER BY joined_on DESC\nLIMIT 2;",
    },
    md("## DISTINCT", "", "`SELECT DISTINCT` removes repeated rows from the result: each different combination of the selected columns appears once."),
    { kind: "sqlExample", code: "SELECT DISTINCT city\nFROM tutors\nORDER BY city;" },
    md("## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "A page of students",
      intro: "Build the student list a tutor sees in the app: sorted, then split into pages. " + TAIL,
      starterCode: "SELECT name, grade, joined_on\nFROM students;\n",
      steps: [
        {
          title: "Newest first",
          instructions: "Sort the students by `joined_on`, most recent first.",
          hints: ["ORDER BY joined_on …", "ORDER BY joined_on DESC"],
          solution: "SELECT name, grade, joined_on\nFROM students\nORDER BY joined_on DESC;\n",
        },
        {
          title: "The first page",
          instructions: "Show only the first 5 rows.",
          hints: ["LIMIT goes after ORDER BY.", "LIMIT 5"],
          solution: "SELECT name, grade, joined_on\nFROM students\nORDER BY joined_on DESC\nLIMIT 5;\n",
        },
        {
          title: "The second page",
          instructions: "Now show the second page: the next 5 rows.",
          hints: ["Skip the first 5 with OFFSET.", "LIMIT 5 OFFSET 5"],
          solution: "SELECT name, grade, joined_on\nFROM students\nORDER BY joined_on DESC\nLIMIT 5 OFFSET 5;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "List every different `grade` that students are in, highest first.",
      starterCode: "SELECT grade\nFROM students;\n",
      solution: "SELECT DISTINCT grade\nFROM students\nWHERE grade IS NOT NULL\nORDER BY grade DESC;",
    },
    md(
      "## Summary",
      "",
      "- Rows have no order unless you ask: `ORDER BY col [ASC|DESC], …`.",
      "- `LIMIT n OFFSET k` takes a slice, after sorting.",
      "- `DISTINCT` keeps each different row once.",
      "- Order of clauses: `SELECT … FROM … WHERE … ORDER BY … LIMIT … OFFSET …`."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "sqlResult",
      code: "SELECT name FROM tutors ORDER BY rate LIMIT 1;",
      options: ["Maya Kusuma", "Andi Pratama", "Dewi Anggraini", "Rina Wijaya"],
      explanation: "Ascending is the default, so the cheapest comes first: Maya, 75.",
      hints: ["ORDER BY rate is smallest first.", "The lowest rate is 75."],
    },
    {
      kind: "choice",
      prompt: "Without ORDER BY, in what order do rows come back?",
      options: ["By primary key", "Alphabetically", "No guaranteed order", "Newest first"],
      answer: 2,
      explanation: "Often it looks like insertion order, but nothing promises it.",
      hints: ["Is there a rule?", "Only ORDER BY guarantees an order."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(DISTINCT city) FROM tutors;",
      prompt: "How many different cities do the tutors live in? Type the number this query returns.",
      explanation: "Bandung, Jakarta, Surabaya and Yogyakarta: 4.",
      hints: ["Count each city once.", "Bandung, Jakarta, Surabaya, …"],
    },
    {
      kind: "sqlOrder",
      prompt: "Put the clauses in the order SQL requires.",
      lines: ["SELECT name, rate", "FROM tutors", "WHERE level = 2", "ORDER BY rate DESC", "LIMIT 2;"],
      explanation: "SELECT, FROM, WHERE, ORDER BY, LIMIT.",
      hints: ["WHERE filters before sorting.", "LIMIT comes last."],
    },
  ],
  check: [
    {
      kind: "sqlResult",
      code: "SELECT name FROM tutors\nORDER BY level DESC, rate\nLIMIT 3;",
      options: ["Rina Wijaya\nAndi Pratama\nLina Hartono", "Andi Pratama\nRina Wijaya\nFajar Nugroho", "Rina Wijaya\nAndi Pratama\nSari Lestari", "Maya Kusuma\nDewi Anggraini\nLina Hartono"],
      explanation: "Level 3 first (Rina 150 before Andi 175), then the cheapest level 2: Lina, 95.",
    },
    {
      kind: "sqlResult",
      code: "SELECT DISTINCT level FROM tutors ORDER BY level;",
      options: ["1\n2\n3", "1\n1\n2\n2\n2\n2\n3\n3", "3", "3\n2\n1"],
      explanation: "Each level once, sorted.",
    },
    {
      kind: "sqlMistake",
      prompt: "This should return the three most expensive tutors. One line is wrong. Which one?",
      code: "SELECT name, rate\nFROM tutors\nORDER BY rate\nLIMIT 3;",
      wrongLine: 3,
      fixed: "ORDER BY rate DESC",
      explanation: "ORDER BY rate is cheapest first, so LIMIT 3 keeps the three cheapest.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns the name and rate of the two cheapest tutors, cheapest first.",
      solution: "SELECT name, rate FROM tutors ORDER BY rate LIMIT 2;",
      ordered: true,
      variants: ["UPDATE tutors SET rate = 60 WHERE id = 1;"],
      explanation: "Sort ascending, then limit.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns each different city students live in, once each, A to Z. Leave out students without a city.",
      solution: "SELECT DISTINCT city FROM students WHERE city IS NOT NULL ORDER BY city;",
      ordered: true,
      variants: ["INSERT INTO students (id, name, city, joined_on) VALUES (23, 'New Student', 'Bogor', '2026-12-01');"],
      explanation: "DISTINCT plus ORDER BY; IS NOT NULL drops the missing cities (the next lesson explains why = NULL wouldn't work).",
    },
    {
      kind: "choice",
      prompt: "A page shows 20 tutors at a time. Which clause gets page 4?",
      options: ["LIMIT 20 OFFSET 60", "LIMIT 20 OFFSET 80", "LIMIT 80 OFFSET 20", "LIMIT 4 OFFSET 20"],
      answer: 0,
      explanation: "Skip three pages of 20.",
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: the newest student first.",
      code: "SELECT name FROM students ORDER BY joined_on [___] [___] 1;",
      answers: [["DESC", "desc"], ["LIMIT", "limit"]],
      explanation: "Newest = latest date = DESC.",
    },
    {
      kind: "sqlResult",
      code: "SELECT city, name FROM tutors\nWHERE city IN ('Bandung', 'Surabaya')\nORDER BY city DESC, name;",
      options: ["Surabaya | Lina Hartono\nSurabaya | Sari Lestari\nBandung | Dewi Anggraini\nBandung | Rina Wijaya", "Bandung | Dewi Anggraini\nBandung | Rina Wijaya\nSurabaya | Lina Hartono\nSurabaya | Sari Lestari", "Surabaya | Sari Lestari\nSurabaya | Lina Hartono\nBandung | Rina Wijaya\nBandung | Dewi Anggraini", "Surabaya | Lina Hartono\nBandung | Dewi Anggraini"],
      explanation: "Cities Z to A, then names A to Z within each city.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. NULL: the Missing Value",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Some students haven't given an email; one hasn't told us their grade. A database marks a missing value as **NULL**. NULL isn't zero and isn't empty text: it means *unknown*. It behaves unlike any other value, and it's behind many wrong query results.",
      "",
      "**You will learn:**",
      "- why `= NULL` never works, and `IS NULL` does",
      "- three-valued logic: true, false and unknown",
      "- `COALESCE` for a fallback value",
      "- where NULLs go when you sort"
    ),
    md("## IS NULL", "", "In psql a NULL shows as an empty cell. To find them, use `IS NULL` (or `IS NOT NULL`):"),
    { kind: "sqlExample", code: "SELECT name, email\nFROM students\nWHERE email IS NULL;" },
    {
      kind: "sqlMistake",
      title: "= NULL finds nothing",
      code: "SELECT name, email\nFROM students\nWHERE email = NULL;",
      explain: "Any comparison with NULL is *unknown*, not true: is an unknown email equal to an unknown value? Nobody knows. `WHERE` keeps only rows where the condition is true, so no row comes back, and there's no error to warn you.",
      fix: "SELECT name, email\nFROM students\nWHERE email IS NULL;",
    },
    md(
      "## Three-valued logic",
      "",
      "Conditions in SQL can be **true**, **false** or **unknown** (NULL). Anything compared with NULL is unknown, and `WHERE` drops unknown rows the same as false ones. That catches people out with `<>` too: `city <> 'Bandung'` doesn't return the students with no city, because an unknown city might be Bandung."
    ),
    { kind: "sqlExample", code: "SELECT count(*) AS not_bandung FROM students WHERE city <> 'Bandung';\nSELECT count(*) AS no_city FROM students WHERE city IS NULL;\nSELECT count(*) AS everyone FROM students;" },
    md("## COALESCE", "", "`COALESCE(a, b, …)` returns the first value that isn't NULL. It's the usual way to show a fallback:"),
    { kind: "sqlExample", code: "SELECT name, COALESCE(email, '(no email yet)') AS email\nFROM students\nWHERE id IN (4, 5, 6);" },
    md(
      "`AS email` gives the result column a name (an **alias**); without it Postgres would call the column `coalesce`.",
      "",
      "## NULLs when sorting",
      "",
      "In PostgreSQL, NULLs sort as if larger than every value: last with `ASC`, first with `DESC`. Say `NULLS FIRST` or `NULLS LAST` to choose."
    ),
    { kind: "sqlExample", code: "SELECT name, grade\nFROM students\nORDER BY grade DESC NULLS LAST\nLIMIT 3;" },
    md("## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "Students we need to contact",
      intro: "Find the students with missing details, and make a list that shows a fallback instead of a blank. " + TAIL,
      starterCode: "SELECT name, email, city\nFROM students\nWHERE email = NULL;\n",
      steps: [
        {
          title: "Fix the filter",
          instructions: "The query finds nobody. Make it find the students whose `email` is missing.",
          hints: ["= NULL is never true.", "WHERE email IS NULL"],
          solution: "SELECT name, email, city\nFROM students\nWHERE email IS NULL;\n",
        },
        {
          title: "Missing email or city",
          instructions: "Also include students whose `city` is missing.",
          hints: ["Either is missing: OR.", "WHERE email IS NULL OR city IS NULL"],
          solution: "SELECT name, email, city\nFROM students\nWHERE email IS NULL OR city IS NULL;\n",
        },
        {
          title: "Show a fallback",
          instructions: "Instead of a blank, show `unknown` for a missing city: select `COALESCE(city, 'unknown') AS city` in place of `city`.",
          hints: ["COALESCE takes the first non-NULL value.", "SELECT name, email, COALESCE(city, 'unknown') AS city"],
          solution: "SELECT name, email, COALESCE(city, 'unknown') AS city\nFROM students\nWHERE email IS NULL OR city IS NULL;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "How many students have a grade recorded? Count them with `count(*)` and `IS NOT NULL`.",
      starterCode: "SELECT count(*)\nFROM students;\n",
      solution: "SELECT count(*)\nFROM students\nWHERE grade IS NOT NULL;",
    },
    md(
      "## Summary",
      "",
      "- NULL means unknown, not zero or empty.",
      "- Compare with NULL using `IS NULL` / `IS NOT NULL`; `= NULL` is never true.",
      "- Conditions can be unknown, and `WHERE` drops those rows: watch `<>` on columns with NULLs.",
      "- `COALESCE(x, fallback)`; `NULLS FIRST` / `NULLS LAST` when sorting."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "choice",
      prompt: "What does NULL mean in SQL?",
      options: ["Zero", "Empty text", "Unknown or missing", "False"],
      answer: 2,
      explanation: "It's the absence of a value.",
      hints: ["Not zero, not ''.", "Missing."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*) FROM students WHERE email IS NULL;",
      explanation: "Three students have no email.",
      hints: ["Look for blank emails in the student list.", "Eka, Laras and Tegar."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*) FROM students WHERE email = NULL;",
      prompt: "This query has a classic mistake. What number does it return?",
      explanation: "= NULL is unknown for every row, so nothing is counted: 0.",
      hints: ["Is unknown = unknown true?", "WHERE keeps only true rows."],
    },
    {
      kind: "sqlResult",
      code: "SELECT COALESCE(NULL, NULL, 'third', 'fourth');",
      options: ["third", "fourth", "(no rows)", "It fails with an error"],
      explanation: "The first value that isn't NULL.",
      hints: ["Skip the NULLs from the left.", "The first real value."],
    },
  ],
  check: [
    {
      kind: "sqlValue",
      code: "SELECT count(*) FROM students WHERE city <> 'Bandung';",
      prompt: "There are 22 students; 4 live in Bandung and 2 have no city. What does this query return?",
      explanation: "22 − 4 Bandung − 2 unknown cities = 16: the NULL cities are dropped too.",
    },
    {
      kind: "sqlResult",
      code: "SELECT name FROM students\nWHERE grade IS NULL OR grade > 11\nORDER BY name;",
      options: ["Aditya Utami\nGalih Maharani\nMira Purnama\nTegar Saputra\nVina Setiawan", "Aditya Utami\nGalih Maharani\nMira Purnama\nTegar Saputra", "Vina Setiawan", "(no rows)"],
      explanation: "Grade 12 students, plus Vina, whose grade is unknown.",
    },
    {
      kind: "sqlMistake",
      code: "SELECT name\nFROM students\nWHERE referred_by != NULL;",
      wrongLine: 3,
      fixed: "WHERE referred_by IS NOT NULL;",
      explanation: "!= NULL is unknown for every row, so nobody is returned.",
    },
    {
      kind: "multi",
      prompt: "Which conditions are true (not unknown) when grade is NULL?",
      options: ["grade IS NULL", "grade = NULL", "NOT (grade IS NOT NULL)", "grade > 0 OR grade <= 0"],
      answer: [0, 2],
      explanation: "Comparisons with NULL are unknown, even ones that look like they cover everything.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns the name of every student who was referred by another student (referred_by is filled in).",
      solution: "SELECT name FROM students WHERE referred_by IS NOT NULL;",
      variants: ["UPDATE students SET referred_by = 1 WHERE id = 2;"],
      explanation: "IS NOT NULL.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns each student's name and their email, showing 'none' where the email is missing. Call the second column email.",
      solution: "SELECT name, COALESCE(email, 'none') AS email FROM students;",
      names: true,
      variants: ["UPDATE students SET email = NULL WHERE id = 1;"],
      explanation: "COALESCE with an alias.",
    },
    {
      kind: "sqlResult",
      code: "SELECT name, grade FROM students\nORDER BY grade NULLS FIRST, name\nLIMIT 2;",
      options: ["Vina Setiawan | NULL\nFarah Hakim | 7", "Farah Hakim | 7\nLaras Utami | 7", "Vina Setiawan | NULL\nLaras Utami | 7", "Farah Hakim | 7\nVina Setiawan | NULL"],
      explanation: "The NULL grade first, then the lowest grade, names A–Z.",
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: students whose city is known, with the newest first.",
      code: "SELECT name FROM students\nWHERE city [___] [___] NULL\nORDER BY joined_on DESC;",
      answers: [["IS", "is"], ["NOT", "not"]],
      explanation: "IS NOT NULL.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const L5: LessonSource = {
  title: "5. Expressions, Functions and CASE",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A query can compute, not just copy: a session's price from its rate and length, a name in capitals, the year a student joined, a label such as \"senior\" or \"junior\". These **expressions** go in `SELECT`, `WHERE` and `ORDER BY` alike.",
      "",
      "**You will learn:**",
      "- arithmetic, and the integer-division trap",
      "- text functions and `||`",
      "- dates: `extract`, `date_trunc` and date arithmetic",
      "- `CASE` for labels and conditions",
      "- aliases with `AS`"
    ),
    md("## Arithmetic", "", "`+ - * /` and `%` (remainder) work on numbers. Give a computed column a name with `AS`."),
    { kind: "sqlExample", code: "SELECT name, rate, rate * 1.5 AS ninety_minutes\nFROM tutors\nWHERE level = 3;" },
    {
      kind: "sqlMistake",
      title: "Integer division",
      code: "SELECT name, rate / 60 AS per_minute\nFROM tutors\nWHERE id = 1;",
      explain: "Both `rate` and `60` are whole numbers, so Postgres does whole-number division and drops the fraction: 150 / 60 is 2. Make one side a decimal number (`60.0`) or use `round(…, 2)` on a decimal result.",
      fix: "SELECT name, round(rate / 60.0, 2) AS per_minute\nFROM tutors\nWHERE id = 1;",
    },
    md(
      "## Text",
      "",
      "`||` joins text. Useful functions: `upper`, `lower`, `length`, `left(text, n)`, `split_part(text, ' ', 1)` (the first word), `replace`."
    ),
    { kind: "sqlExample", code: "SELECT upper(name) AS shout, length(name) AS letters, split_part(name, ' ', 1) || ' from ' || city AS intro\nFROM tutors\nWHERE id IN (2, 3);" },
    md("## Dates", "", "`extract(year FROM d)` takes out a part; `date_trunc('month', d)` rounds down; subtracting two dates gives days."),
    { kind: "sqlExample", code: "SELECT name, joined_on, extract(year FROM joined_on) AS year, DATE '2026-12-01' - joined_on AS days_until_dec\nFROM tutors\nWHERE id IN (1, 6);" },
    md(
      "There's also `now()` and `current_date`, but their answer changes every day, so this course's exercises use fixed dates.",
      "",
      "## CASE",
      "",
      "`CASE` picks a value by condition, like if/else: the first `WHEN` that's true wins, `ELSE` covers the rest (without `ELSE`, the result is NULL)."
    ),
    { kind: "sqlExample", code: "SELECT name, rate,\n  CASE\n    WHEN rate >= 150 THEN 'premium'\n    WHEN rate >= 100 THEN 'standard'\n    ELSE 'budget'\n  END AS band\nFROM tutors\nORDER BY rate DESC;" },
    md("## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "A price list",
      intro: "Make the price list a student sees: what a 90-minute session costs with each tutor, and a label. " + TAIL,
      starterCode: "SELECT name, rate\nFROM tutors\nORDER BY rate;\n",
      steps: [
        {
          title: "Price for 90 minutes",
          instructions: "Add a column `price_90` with what 90 minutes cost: the hourly `rate` times 1.5.",
          hints: ["rate * 1.5", "SELECT name, rate, rate * 1.5 AS price_90"],
          solution: "SELECT name, rate, rate * 1.5 AS price_90\nFROM tutors\nORDER BY rate;\n",
        },
        {
          title: "First names only",
          instructions: "Show only each tutor's first name, as a column called `tutor`, in place of `name`.",
          hints: ["split_part(name, ' ', 1) gives the first word.", "SELECT split_part(name, ' ', 1) AS tutor, rate, rate * 1.5 AS price_90"],
          solution: "SELECT split_part(name, ' ', 1) AS tutor, rate, rate * 1.5 AS price_90\nFROM tutors\nORDER BY rate;\n",
        },
        {
          title: "A label",
          instructions: "Add a last column `band`: `'budget'` when `rate` is under 100, otherwise `'standard'`.",
          hints: ["CASE WHEN … THEN … ELSE … END", "CASE WHEN rate < 100 THEN 'budget' ELSE 'standard' END AS band"],
          solution: "SELECT split_part(name, ' ', 1) AS tutor, rate, rate * 1.5 AS price_90,\n  CASE WHEN rate < 100 THEN 'budget' ELSE 'standard' END AS band\nFROM tutors\nORDER BY rate;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "For every student, show their name and the year they joined (`extract`), oldest members first.",
      starterCode: "SELECT name, joined_on\nFROM students;\n",
      solution: "SELECT name, extract(year FROM joined_on) AS year\nFROM students\nORDER BY joined_on;",
    },
    md(
      "## Summary",
      "",
      "- Expressions work in `SELECT`, `WHERE` and `ORDER BY`; name results with `AS`.",
      "- Whole number / whole number drops the fraction: use `60.0` or a decimal type.",
      "- Text: `||`, `upper`, `lower`, `length`, `split_part`. Dates: `extract`, `date_trunc`, subtraction.",
      "- `CASE WHEN … THEN … ELSE … END`: the first true branch wins."
    ),
  ],
};

const P5: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "sqlValue",
      code: "SELECT 7 / 2;",
      prompt: "What does Postgres return for this?",
      explanation: "Whole number divided by whole number: the fraction is dropped, 3.",
      hints: ["Both are integers.", "Integer division drops the .5."],
    },
    {
      kind: "sqlValue",
      code: "SELECT 'Tutor' || 'Book';",
      explanation: "|| joins text: TutorBook.",
      hints: ["|| joins.", "No space is added."],
    },
    {
      kind: "sqlResult",
      code: "SELECT CASE WHEN 5 > 3 THEN 'yes' ELSE 'no' END;",
      options: ["yes", "no", "true", "It fails with an error"],
      explanation: "The condition is true, so the THEN value.",
      hints: ["Is 5 > 3?", "THEN branch."],
    },
    {
      kind: "sqlValue",
      code: "SELECT extract(year FROM DATE '2026-03-10');",
      explanation: "extract takes out one part of a date.",
      hints: ["Which part is asked for?", "The year."],
    },
  ],
  check: [
    {
      kind: "sqlValue",
      code: "SELECT round(150 / 60.0, 2);",
      explanation: "60.0 makes it a decimal division: 2.5, rounded to two places, 2.50.",
    },
    {
      kind: "sqlResult",
      code: "SELECT name,\n  CASE WHEN level = 3 THEN 'senior' WHEN rate > 100 THEN 'experienced' END AS label\nFROM tutors\nWHERE id IN (2, 4, 5)\nORDER BY id;",
      options: ["Budi Santoso | experienced\nDewi Anggraini | NULL\nAndi Pratama | senior", "Budi Santoso | experienced\nDewi Anggraini | experienced\nAndi Pratama | senior", "Budi Santoso | experienced\nAndi Pratama | senior", "Budi Santoso | senior\nDewi Anggraini | NULL\nAndi Pratama | experienced"],
      explanation: "No ELSE: Dewi matches neither branch, so her label is NULL.",
    },
    {
      kind: "sqlMistake",
      code: "SELECT name,\n  minutes / 60 AS hours\nFROM tutors, slots\nWHERE slots.id = 1 AND tutors.id = 1;",
      wrongLine: 2,
      fixed: "  minutes / 60.0 AS hours",
      prompt: "This should show a session's length in hours (60 minutes = 1.00, 90 = 1.5). One line is wrong. Which one?",
      explanation: "Integer division: 90 / 60 would be 1.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns each tutor's email in capitals, as a column called email, A to Z.",
      solution: "SELECT upper(email) AS email FROM tutors ORDER BY email;",
      ordered: true,
      names: true,
      variants: ["UPDATE tutors SET email = 'zz@tutorbook.test' WHERE id = 1;"],
      explanation: "upper() and an alias; ORDER BY email uses the alias.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns each student's name and a column stage: 'senior' for grades 10 to 12, 'junior' for 7 to 9, and 'unknown' when the grade is missing.",
      solution: "SELECT name, CASE WHEN grade >= 10 THEN 'senior' WHEN grade >= 7 THEN 'junior' ELSE 'unknown' END AS stage FROM students;",
      variants: ["UPDATE students SET grade = NULL WHERE id = 1;"],
      explanation: "A NULL grade fails both WHEN tests, so ELSE catches it.",
    },
    {
      kind: "sqlResult",
      code: "SELECT left(name, 4) || '.' AS short\nFROM tutors\nWHERE rate > 140\nORDER BY rate;",
      options: ["Rina.\nAndi.", "Andi.\nRina.", "Rina Wijaya.\nAndi Pratama.", "Rina\nAndi"],
      explanation: "left(name, 4) is the first four letters; sorted by rate, Rina (150) before Andi (175).",
    },
    {
      kind: "multi",
      prompt: "Where can an expression such as rate * 1.5 be used?",
      options: ["In SELECT", "In WHERE", "In ORDER BY", "Only in SELECT"],
      answer: [0, 1, 2],
      explanation: "Anywhere a value is expected.",
    },
    {
      kind: "sqlValue",
      code: "SELECT DATE '2026-12-25' - DATE '2026-12-01';",
      explanation: "Subtracting two dates gives the number of days between them: 24.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsQuestion[] = [
  {
    kind: "choice",
    prompt: "What links a booking to the student who made it?",
    options: ["The student's name stored in the booking", "The student's id stored in bookings.student_id, a foreign key", "The order of the rows", "A comment"],
    answer: 1,
    explanation: "Keys, not names: names can repeat or change.",
  },
  {
    kind: "sqlResult",
    code: "SELECT name FROM subjects ORDER BY name DESC LIMIT 2;",
    options: ["Python\nPhysics", "Physics\nPython", "Biology\nChemistry", "Python"],
    explanation: "Z to A, first two.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*) FROM tutors WHERE city = 'Jakarta';",
    explanation: "Budi, Andi and Fajar.",
  },
  {
    kind: "sqlResult",
    code: "SELECT name FROM tutors WHERE rate BETWEEN 95 AND 110 ORDER BY rate;",
    options: ["Lina Hartono\nSari Lestari", "Sari Lestari", "Lina Hartono", "Dewi Anggraini\nLina Hartono\nSari Lestari"],
    explanation: "95 and 110 are both included.",
  },
  {
    kind: "multi",
    prompt: "Which are valid ways to write text values or comments in SQL?",
    options: ["'Bandung'", "-- a comment", "\"Bandung\" as a text value", "/* a comment */"],
    answer: [0, 1, 3],
    explanation: "Double quotes are for names of tables and columns, not text.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT name\nFROM tutors\nWHERE level = 3 OR level = 2 AND city = 'Jakarta'\nORDER BY name;",
    wrongLine: 3,
    fixed: "WHERE (level = 3 OR level = 2) AND city = 'Jakarta'",
    prompt: "This should list the Jakarta tutors at level 2 or 3. One line is wrong. Which one?",
    explanation: "AND binds tighter than OR: Rina (level 3, Bandung) slips in.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the name and city of every tutor not in Jakarta.",
    solution: "SELECT name, city FROM tutors WHERE city <> 'Jakarta';",
    variants: ["UPDATE tutors SET city = 'Jakarta' WHERE id = 1;"],
    explanation: "<> means not equal.",
  },
  {
    kind: "sqlResult",
    code: "SELECT DISTINCT city FROM students WHERE grade = 12 ORDER BY city;",
    options: ["Jakarta\nSemarang\nSurabaya\nYogyakarta", "Yogyakarta\nJakarta\nSemarang\nSurabaya", "Jakarta\nSemarang\nSurabaya", "Jakarta\nJakarta\nSemarang\nSurabaya\nYogyakarta"],
    explanation: "Aditya (Yogyakarta), Galih (Jakarta), Mira (Semarang), Tegar (Surabaya), each once, sorted.",
  },
  {
    kind: "choice",
    prompt: "Why use LIMIT only together with ORDER BY?",
    options: ["Postgres requires it", "Without an order, which rows are \"first\" isn't defined", "LIMIT is slow alone", "It sorts automatically"],
    answer: 1,
    explanation: "You'd get some rows, not the ones you meant.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*) FROM students WHERE grade IS NULL;",
    explanation: "Only Vina has no grade.",
  },
  {
    kind: "sqlResult",
    code: "SELECT COALESCE(city, 'unknown') FROM students WHERE id IN (9, 10) ORDER BY id;",
    options: ["unknown\nBandung", "NULL\nBandung", "Bandung", "unknown"],
    explanation: "Intan has no city; Joko lives in Bandung.",
  },
  {
    kind: "sqlBlanks",
    prompt: "Fill in the gaps: tutors whose name starts with A or B.",
    code: "SELECT name FROM tutors\nWHERE name [___] 'A%' [___] name LIKE 'B%';",
    answers: [["LIKE", "like"], ["OR", "or"]],
    explanation: "Two patterns, either one.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the name and rate of the most expensive tutor (one row).",
    solution: "SELECT name, rate FROM tutors ORDER BY rate DESC LIMIT 1;",
    variants: ["UPDATE tutors SET rate = 300 WHERE id = 3;"],
    explanation: "Sort descending, keep one.",
  },
  {
    kind: "sqlValue",
    code: "SELECT 10 % 3;",
    explanation: "% is the remainder: 10 = 3 × 3 + 1.",
  },
  {
    kind: "sqlResult",
    code: "SELECT name FROM tutors\nWHERE NOT (city = 'Jakarta' OR level = 1)\nORDER BY name;",
    options: ["Lina Hartono\nRina Wijaya\nSari Lestari", "Andi Pratama\nBudi Santoso\nFajar Nugroho", "Rina Wijaya", "Dewi Anggraini\nMaya Kusuma"],
    explanation: "Not in Jakarta and not level 1.",
  },
  {
    kind: "choice",
    prompt: "What does SELECT * mean?",
    options: ["Every row", "Every column", "Every table", "Count everything"],
    answer: 1,
    explanation: "WHERE decides the rows; * picks all columns.",
  },
  {
    kind: "sqlOrder",
    prompt: "Put the query in order: the students in Bandung, A to Z.",
    lines: ["SELECT name", "FROM students", "WHERE city = 'Bandung'", "ORDER BY name;"],
    explanation: "SELECT, FROM, WHERE, ORDER BY.",
  },
  {
    kind: "sqlResult",
    code: "SELECT name, rate * 2 AS two_hours FROM tutors WHERE id = 6;",
    options: ["Maya Kusuma | 150", "Maya Kusuma | 75", "Maya Kusuma | 150.00", "150"],
    explanation: "75 × 2; rate is a whole number, so the result is too.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT name\nFROM students\nWHERE grade <> 12;",
    wrongLine: 3,
    fixed: "WHERE grade <> 12 OR grade IS NULL;",
    prompt: "This should list every student not known to be in grade 12, including those with no grade. Which line is wrong?",
    explanation: "<> 12 is unknown for Vina's NULL grade, so she's dropped.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns each tutor's name and how many years before 2027 they joined, as years (2027 minus the year of joined_on).",
    solution: "SELECT name, 2027 - extract(year FROM joined_on) AS years FROM tutors;",
    variants: ["UPDATE tutors SET joined_on = '2020-05-05' WHERE id = 2;"],
    explanation: "extract gives the year as a number.",
  },
  {
    kind: "sqlValue",
    code: "SELECT upper(left('postgres', 4));",
    explanation: "The first four letters, in capitals.",
  },
  {
    kind: "choice",
    prompt: "Which is true of SQL keywords such as SELECT?",
    options: ["They must be in capitals", "Case doesn't matter", "They must be lower case", "Only the first letter may be a capital"],
    answer: 1,
    explanation: "Capitals are a readability habit, not a rule.",
  },
  {
    kind: "sqlResult",
    code: "SELECT name FROM students\nWHERE city IN ('Jakarta', 'Bandung') AND grade >= 11\nORDER BY name;",
    options: ["Bella Purnama\nGalih Maharani\nUlfa Siregar", "Bella Purnama\nGalih Maharani", "Galih Maharani\nUlfa Siregar", "Bella Purnama\nGalih Maharani\nLaras Utami\nUlfa Siregar"],
    explanation: "Jakarta or Bandung, grade 11 or 12.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the name of every tutor who joined in 2025.",
    solution: "SELECT name FROM tutors WHERE joined_on BETWEEN '2025-01-01' AND '2025-12-31';",
    variants: ["UPDATE tutors SET joined_on = '2025-12-31' WHERE id = 1;", "UPDATE tutors SET joined_on = '2026-01-01' WHERE id = 3;"],
    explanation: "BETWEEN with both ends of the year (or extract(year …) = 2025).",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*) FROM students WHERE name ILIKE '%a%a%a%';",
    prompt: "How many students' names contain at least three letter a's (any case)? Type what this query returns.",
    explanation: "ILIKE '%a%a%a%' needs three a's anywhere, in any case.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test

const CHALLENGE: JsQuestion[] = [
  {
    kind: "sqlResult",
    code: "SELECT name FROM students\nWHERE city <> 'Jakarta' AND grade = 12\nORDER BY name;",
    options: ["Aditya Utami\nMira Purnama\nTegar Saputra", "Aditya Utami\nGalih Maharani\nMira Purnama\nTegar Saputra", "Mira Purnama\nTegar Saputra", "Aditya Utami"],
    explanation: "Grade-12 students outside Jakarta (Galih is in Jakarta).",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the name and city of the students whose city is missing or is Bandung, A to Z by name.",
    solution: "SELECT name, city FROM students WHERE city IS NULL OR city = 'Bandung' ORDER BY name;",
    ordered: true,
    variants: ["UPDATE students SET city = NULL WHERE id = 1;"],
    explanation: "IS NULL for the missing ones; = for Bandung.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*) FROM students WHERE NOT (grade > 9);",
    prompt: "22 students: 11 are in grade 10 or above, 10 in grades 7–9, and one has no grade. What does this return?",
    explanation: "NOT (unknown) is still unknown, so Vina isn't counted: 10.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT name, rate\nFROM tutors\nWHERE rate > 100\nORDER BY rate\nLIMIT 3\nOFFSET 3;",
    wrongLine: 6,
    fixed: "OFFSET 0;",
    prompt: "This should return the three cheapest tutors who charge more than 100. Which line is wrong?",
    explanation: "OFFSET 3 skips the cheapest three.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the second and third most expensive tutors (name and rate), most expensive first.",
    solution: "SELECT name, rate FROM tutors ORDER BY rate DESC LIMIT 2 OFFSET 1;",
    ordered: true,
    variants: ["UPDATE tutors SET rate = 400 WHERE id = 4;"],
    explanation: "Skip one, take two.",
  },
  {
    kind: "sqlResult",
    code: "SELECT DISTINCT level, city FROM tutors\nWHERE city = 'Jakarta'\nORDER BY level;",
    options: ["2 | Jakarta\n3 | Jakarta", "2 | Jakarta\n2 | Jakarta\n3 | Jakarta", "Jakarta", "3 | Jakarta"],
    explanation: "Budi and Fajar are both level 2 in Jakarta: one row for that combination.",
  },
  {
    kind: "choice",
    prompt: "A report says 16 students don't live in Bandung, but there are 18 non-Bandung rows on paper. What's the likely cause?",
    options: ["A bug in Postgres", "Two students have a NULL city, and city <> 'Bandung' is unknown for them", "LIMIT", "Integer division"],
    answer: 1,
    explanation: "Three-valued logic: add OR city IS NULL if they should count.",
  },
  {
    kind: "sqlValue",
    code: "SELECT round(sum(rate) / 8.0, 1) FROM tutors;",
    prompt: "The tutors' rates add up to 935. This query divides by 8.0 and rounds to one place. What does it return?",
    explanation: "935 / 8 = 116.875, rounded to one place: 116.9.",
  },
  {
    kind: "sqlResult",
    code: "SELECT name,\n  CASE WHEN rate > 150 THEN 'A' WHEN rate > 100 THEN 'B' WHEN rate > 80 THEN 'C' ELSE 'D' END AS band\nFROM tutors\nWHERE id IN (1, 4, 8)\nORDER BY id;",
    options: ["Rina Wijaya | B\nDewi Anggraini | D\nLina Hartono | C", "Rina Wijaya | A\nDewi Anggraini | D\nLina Hartono | C", "Rina Wijaya | B\nDewi Anggraini | C\nLina Hartono | C", "Rina Wijaya | A\nDewi Anggraini | C\nLina Hartono | B"],
    explanation: "150 isn't > 150, so Rina is B; Dewi's 80 isn't > 80, so D.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns each student's first name (the part before the space) and grade, for students whose email ends in @mail.test, highest grade first and then first name A to Z.",
    solution: "SELECT split_part(name, ' ', 1) AS first_name, grade FROM students WHERE email LIKE '%@mail.test' ORDER BY grade DESC, first_name;",
    ordered: true,
    variants: ["UPDATE students SET email = 'x@other.test' WHERE id = 1;"],
    explanation: "split_part, LIKE with % at the front, two sort keys. NULL grades sort first with DESC.",
  },
  {
    kind: "multi",
    prompt: "Which queries return all 8 tutors?",
    options: ["SELECT * FROM tutors WHERE rate > 0;", "SELECT * FROM tutors WHERE city IS NOT NULL;", "SELECT * FROM tutors WHERE level BETWEEN 1 AND 3;", "SELECT * FROM tutors WHERE name LIKE '_% _%';"],
    answer: [0, 1, 2, 3],
    explanation: "Every tutor has a positive rate, a city, a level 1–3, and a name of two words.",
  },
  {
    kind: "sqlBlanks",
    prompt: "Fill in the gaps: students sorted by grade with the missing grade last, then by name.",
    code: "SELECT name, grade FROM students\nORDER BY grade [___] [___], name;",
    answers: [["NULLS", "nulls"], ["LAST", "last"]],
    explanation: "NULLS LAST (ASC already puts NULLs last in Postgres, but saying so is clearer).",
  },
  {
    kind: "sqlValue",
    code: "SELECT length('Rina Wijaya');",
    explanation: "The space counts: 11 characters.",
  },
  {
    kind: "sqlResult",
    code: "SELECT name FROM students\nWHERE referred_by = 6\nORDER BY joined_on DESC\nLIMIT 2;",
    options: ["Putri Ramadhan\nMira Purnama", "Galih Maharani\nJoko Setiawan", "Tegar Saputra\nGalih Maharani", "Putri Ramadhan\nKevin Halim"],
    explanation: "Students Farah referred, newest first: Putri (Aug 2026), then Mira (May 2026).",
  },
  {
    kind: "sqlMistake",
    code: "SELECT name,\n  CASE WHEN grade >= 7 THEN 'junior' WHEN grade >= 10 THEN 'senior' END AS stage\nFROM students\nWHERE id = 1;",
    wrongLine: 2,
    fixed: "  CASE WHEN grade >= 10 THEN 'senior' WHEN grade >= 7 THEN 'junior' END AS stage",
    prompt: "Grade 12 should be 'senior'. Which line is wrong?",
    explanation: "The first true WHEN wins: >= 7 catches every grade before >= 10 is tried.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the name, rate and level of the tutors who are either level 3, or level 2 with a rate below 115.",
    solution: "SELECT name, rate, level FROM tutors WHERE level = 3 OR (level = 2 AND rate < 115);",
    variants: ["UPDATE tutors SET rate = 100 WHERE id = 2;"],
    explanation: "Parentheses make the intent clear.",
  },
  {
    kind: "choice",
    prompt: "WHERE name LIKE '%a' finds names that…",
    options: ["contain an a", "start with a", "end with a lower-case a", "have exactly one a"],
    answer: 2,
    explanation: "% is anything before; the a must be last. LIKE is case-sensitive.",
  },
  {
    kind: "sqlResult",
    code: "SELECT name, DATE '2026-12-01' - joined_on AS days\nFROM tutors\nORDER BY days\nLIMIT 1;",
    options: ["Lina Hartono | 133", "Maya Kusuma | 266", "Andi Pratama | 1187", "Lina Hartono | 4"],
    explanation: "The newest tutor, Lina, joined 133 days before 1 December 2026.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*) FROM tutors WHERE rate * 1.5 > 200;",
    explanation: "90 minutes over 200: rates above 133.33 — Rina (150) and Andi (175).",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the email of every student whose email is known, with the part before the @ only, as a column called handle, A to Z.",
    solution: "SELECT split_part(email, '@', 1) AS handle FROM students WHERE email IS NOT NULL ORDER BY handle;",
    ordered: true,
    names: true,
    variants: ["UPDATE students SET email = 'aaa@mail.test' WHERE id = 22;"],
    explanation: "split_part on @; IS NOT NULL drops the missing ones (split_part of NULL is NULL).",
  },
  {
    kind: "multi",
    prompt: "Which are true about NULL in PostgreSQL?",
    options: ["NULL = NULL is unknown, not true", "count(*) counts rows with NULLs too", "NULLs sort last in ascending order by default", "COALESCE(NULL, 0) returns NULL"],
    answer: [0, 1, 2],
    explanation: "COALESCE returns 0.",
  },
  {
    kind: "sqlResult",
    code: "SELECT upper(split_part(name, ' ', 2)) AS family\nFROM tutors\nWHERE level = 1\nORDER BY family;",
    options: ["ANGGRAINI\nKUSUMA", "DEWI\nMAYA", "KUSUMA\nANGGRAINI", "Anggraini\nKusuma"],
    explanation: "The second word of each level-1 tutor's name, in capitals.",
  },
  {
    kind: "sqlOrder",
    prompt: "Put the query in order: the two newest students who have no email.",
    lines: ["SELECT name, joined_on", "FROM students", "WHERE email IS NULL", "ORDER BY joined_on DESC", "LIMIT 2;"],
    explanation: "Filter, sort, then limit.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*) FROM students WHERE city IN ('Bandung', NULL);",
    prompt: "4 students live in Bandung and 2 have no city. What does this return?",
    explanation: "IN (…, NULL) never matches a NULL city: x IN (a, NULL) is x = a OR x = NULL. Only the 4.",
  },
  {
    kind: "choice",
    prompt: "Which PostgreSQL feature makes text matching ignore case?",
    options: ["LIKE", "ILIKE", "BETWEEN", "DISTINCT"],
    answer: 1,
    explanation: "ILIKE is the case-insensitive LIKE.",
  },
];

export const SQL_CH1: JsChapter = {
  course: COURSE_C,
  chapterTitle: "Chapter 1: The Relational Model and First Queries",
  dataset: "tutorbook-v1",
  lessons: [P1, P2, P3, P4, P5],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
