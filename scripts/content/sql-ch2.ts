/**
 * Databases: SQL and PostgreSQL from Queries to Advanced — Chapter 2: Joining
 * Tables (Dec 2026). Built by scripts/setup-fullstack-chapter.ts c2, on the
 * TutorBook practice data (public/sql-datasets/tutorbook-v1.sql).
 */
import { COURSE_C, md, type JsChapter, type JsQuestion, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const TAIL =
  "Do one step, then press **✓ Check step**. Your SQL runs on a fresh copy of the TutorBook data, and what Postgres prints is compared with the *Expected output*. Once it matches, the next step opens and you keep building on the same query.";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Joining Two Tables",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A booking row says `slot_id = 7, student_id = 18, subject_id = 5`. Useful to the database, useless to a person: who's the student? which subject? The answers are in other tables, and a **join** brings them together into one result.",
      "",
      "**You will learn:**",
      "- `JOIN … ON`, matching rows through a foreign key",
      "- table aliases, and naming columns as `table.column`",
      "- what happens to rows that find no match"
    ),
    md(
      "## JOIN … ON",
      "",
      "`FROM a JOIN b ON condition` pairs every row of `a` with every row of `b` for which the condition is true. The usual condition is *foreign key = primary key*: the booking's `subject_id` equals the subject's `id`."
    ),
    { kind: "sqlExample", code: "SELECT bookings.id, bookings.status, subjects.name\nFROM bookings\nJOIN subjects ON subjects.id = bookings.subject_id\nWHERE bookings.id <= 4;" },
    md(
      "Both tables have a column called `id`, so you say which one you mean: `bookings.id`, `subjects.name`.",
      "",
      "## Aliases",
      "",
      "Writing table names out gets long. Give each table a short **alias** after its name and use that instead. `b` and `s` are common choices; any name works."
    ),
    { kind: "sqlExample", code: "SELECT b.id, st.name AS student, b.status\nFROM bookings b\nJOIN students st ON st.id = b.student_id\nWHERE b.status = 'cancelled'\nORDER BY b.id;" },
    {
      kind: "sqlMistake",
      title: "An ambiguous column",
      code: "SELECT id, name, status\nFROM bookings b\nJOIN students st ON st.id = b.student_id\nWHERE b.id = 1;",
      explain: "Both tables have an `id`, so Postgres can't tell which you want and refuses. Put the alias in front of any name that appears in both tables (and it's a good habit for every column once you join).",
      fix: "SELECT b.id, st.name, b.status\nFROM bookings b\nJOIN students st ON st.id = b.student_id\nWHERE b.id = 1;",
    },
    md(
      "## Rows without a match",
      "",
      "`JOIN` (also written `INNER JOIN`) only returns **pairs that match**. A row with nothing to pair with simply isn't in the result. Lina Hartono has slots but no bookings, so joining tutors to their booked slots leaves her out entirely; the next lessons show how to keep such rows."
    ),
    {
      kind: "sqlMistake",
      title: "Joining on the wrong column",
      code: "SELECT b.id, s.name AS subject\nFROM bookings b\nJOIN subjects s ON s.id = b.student_id\nWHERE b.id IN (1, 2);",
      explain: "Postgres can't know which columns *should* match: it compares the ones you name. `student_id` is a student's id, so each booking gets paired with whatever subject happens to have that number. No error, just wrong answers. Join a foreign key to the table it points at.",
      fix: "SELECT b.id, s.name AS subject\nFROM bookings b\nJOIN subjects s ON s.id = b.subject_id\nWHERE b.id IN (1, 2);",
    },
    md("## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "Who paid what",
      intro: "Turn the raw payments table into something a tutor can read. " + TAIL,
      starterCode: "SELECT p.id, p.booking_id, p.amount\nFROM payments p\nWHERE p.method = 'cash'\nORDER BY p.id;\n",
      steps: [
        {
          title: "Join the bookings",
          instructions: "Join `bookings b` on the payment's `booking_id`, and add the booking's `student_id` as the last column.",
          hints: ["JOIN bookings b ON b.id = p.booking_id", "SELECT p.id, p.booking_id, p.amount, b.student_id"],
          solution: "SELECT p.id, p.booking_id, p.amount, b.student_id\nFROM payments p\nJOIN bookings b ON b.id = p.booking_id\nWHERE p.method = 'cash'\nORDER BY p.id;\n",
        },
        {
          title: "Names, not numbers",
          instructions: "Join `students st` too, and show the student's `name` (as `student`) in place of `b.student_id`.",
          hints: ["A second JOIN goes right after the first.", "JOIN students st ON st.id = b.student_id … st.name AS student"],
          solution: "SELECT p.id, p.booking_id, p.amount, st.name AS student\nFROM payments p\nJOIN bookings b ON b.id = p.booking_id\nJOIN students st ON st.id = b.student_id\nWHERE p.method = 'cash'\nORDER BY p.id;\n",
        },
        {
          title: "Tidy up",
          instructions: "Drop `p.booking_id` from the columns: show only `p.id`, the `student` and the `amount`, in that order.",
          hints: ["Columns are listed after SELECT, in order.", "SELECT p.id, st.name AS student, p.amount"],
          solution: "SELECT p.id, st.name AS student, p.amount\nFROM payments p\nJOIN bookings b ON b.id = p.booking_id\nJOIN students st ON st.id = b.student_id\nWHERE p.method = 'cash'\nORDER BY p.id;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "Show every review's `stars` and the `status` of the booking it's about, for reviews with 2 stars.",
      starterCode: "SELECT r.stars, r.booking_id\nFROM reviews r\nWHERE r.stars = 2;\n",
      solution: "SELECT r.stars, b.status\nFROM reviews r\nJOIN bookings b ON b.id = r.booking_id\nWHERE r.stars = 2;",
    },
    md(
      "## Summary",
      "",
      "- `FROM a JOIN b ON b.id = a.b_id` pairs rows whose keys match.",
      "- Aliases (`FROM bookings b`) keep queries short; write `b.id` whenever a name could be ambiguous.",
      "- Postgres trusts your `ON`: join a foreign key to the table it points at.",
      "- An inner join drops rows that find no match."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "sqlResult",
      code: "SELECT s.name\nFROM bookings b\nJOIN subjects s ON s.id = b.subject_id\nWHERE b.id = 2;",
      options: ["English", "Physics", "5", "Chemistry"],
      explanation: "Booking 2's subject_id is 5, which is English.",
      hints: ["Find the booking's subject_id first.", "Subject 5."],
    },
    {
      kind: "choice",
      prompt: "In FROM bookings b, what is b?",
      options: ["A column", "An alias: a short name for the bookings table in this query", "A second table", "A keyword"],
      answer: 1,
      explanation: "It lasts for this query only.",
      hints: ["It comes right after the table name.", "A nickname for the table."],
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: each booking with its student's name.",
      code: "SELECT b.id, st.name\nFROM bookings b\n[___] students st [___] st.id = b.student_id;",
      answers: [["JOIN", "join", "INNER JOIN", "inner join"], ["ON", "on"]],
      explanation: "JOIN the table, ON the matching keys.",
      hints: ["Which keyword brings in a second table?", "JOIN … ON …"],
    },
    {
      kind: "choice",
      prompt: "Postgres says column reference \"id\" is ambiguous. Why?",
      options: ["id isn't a real column", "More than one joined table has a column called id", "id is a keyword", "The tables can't be joined"],
      answer: 1,
      explanation: "Write b.id or st.id.",
      hints: ["How many of the tables have an id?", "Say which table you mean."],
    },
  ],
  check: [
    {
      kind: "sqlResult",
      code: "SELECT st.name, b.status\nFROM bookings b\nJOIN students st ON st.id = b.student_id\nWHERE b.id = 3;",
      options: ["Laras Utami | cancelled", "Citra Permata | done", "Laras Utami | done", "12 | cancelled"],
      explanation: "Booking 3 is Laras's (student 12), cancelled.",
    },
    {
      kind: "sqlMistake",
      code: "SELECT b.id, st.name\nFROM bookings b\nJOIN students st ON st.id = b.slot_id\nWHERE b.id = 5;",
      wrongLine: 3,
      fixed: "JOIN students st ON st.id = b.student_id",
      explanation: "A slot id isn't a student id: the join pairs the booking with the wrong student.",
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM reviews r\nJOIN bookings b ON b.id = r.booking_id\nWHERE b.subject_id = 4;",
      explanation: "Reviews of Biology bookings: 4, 6, 12, 21 and 23.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns the id of each booking with status 'booked' and the name of the subject it's for (two columns).",
      solution: "SELECT b.id, s.name FROM bookings b JOIN subjects s ON s.id = b.subject_id WHERE b.status = 'booked';",
      variants: ["UPDATE bookings SET subject_id = 1 WHERE id = 27;"],
      explanation: "Join subjects on subject_id, filter on the booking's status.",
    },
    {
      kind: "multi",
      prompt: "Which are true about JOIN … ON?",
      options: ["Rows with no match are left out", "Postgres checks that the ON columns are the right ones to match", "Aliases are optional", "INNER JOIN and JOIN mean the same"],
      answer: [0, 2, 3],
      explanation: "Postgres compares whatever columns you name, right or wrong.",
    },
    {
      kind: "sqlResult",
      code: "SELECT p.amount, b.status\nFROM payments p\nJOIN bookings b ON b.id = p.booking_id\nWHERE p.id = 1;",
      options: ["120000.00 | done", "120000.00 | booked", "1 | done", "120000 | done"],
      explanation: "Payment 1 is for booking 1, which is done.",
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: payments with the method and the booking's status.",
      code: "SELECT p.method, [___].status\nFROM payments p\nJOIN bookings b ON b.id = p.[___];",
      answers: [["b"], ["booking_id"]],
      explanation: "status belongs to bookings (b); the payment points at it with booking_id.",
    },
    {
      kind: "choice",
      prompt: "Lina Hartono has no bookings. In FROM tutors t JOIN slots sl ON sl.tutor_id = t.id JOIN bookings b ON b.slot_id = sl.id, does she appear?",
      options: ["Yes, with empty booking columns", "No: an inner join drops rows that find no match", "Yes, once per slot", "Only if you select her name"],
      answer: 1,
      explanation: "Her slots never match a booking, so none of her rows survive.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. Joining Many Tables",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A question like *who taught Citra, and when?* crosses four tables: the booking, its slot, the slot's tutor, and the student. You can chain as many joins as you need; each one adds a table connected to one already in the query.",
      "",
      "**You will learn:**",
      "- chaining joins along foreign keys",
      "- reading a schema to find the path between two tables",
      "- filtering and sorting on any joined column"
    ),
    md(
      "## Following the keys",
      "",
      "Draw the path first. A booking has a `slot_id`; a slot has a `tutor_id`. So bookings → slots → tutors:",
      "",
      "```text",
      "bookings.slot_id  → slots.id",
      "slots.tutor_id    → tutors.id",
      "bookings.student_id → students.id",
      "bookings.subject_id → subjects.id",
      "```"
    ),
    { kind: "sqlExample", code: "SELECT b.id, t.name AS tutor, st.name AS student, sl.starts_at\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nJOIN tutors t ON t.id = sl.tutor_id\nJOIN students st ON st.id = b.student_id\nWHERE b.status = 'booked'\nORDER BY sl.starts_at\nLIMIT 4;" },
    md("You can filter on any table in the chain, even one whose columns you don't select. Here: the Python sessions Budi teaches."),
    { kind: "sqlExample", code: "SELECT b.id, sl.starts_at, b.status\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nJOIN tutors t ON t.id = sl.tutor_id\nJOIN subjects s ON s.id = b.subject_id\nWHERE t.name = 'Budi Santoso' AND s.name = 'Python'\nORDER BY sl.starts_at;" },
    {
      kind: "sqlMistake",
      title: "Using a table before it's joined",
      code: "SELECT b.id, t.name\nFROM bookings b\nJOIN tutors t ON t.id = sl.tutor_id\nJOIN slots sl ON sl.id = b.slot_id\nWHERE b.id = 1;",
      explain: "Each `ON` can only use tables that are already in the query above it. When tutors is joined, `sl` doesn't exist yet. Join along the path in order: bookings → slots → tutors.",
      fix: "SELECT b.id, t.name\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nJOIN tutors t ON t.id = sl.tutor_id\nWHERE b.id = 1;",
    },
    md("## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "A tutor's timetable",
      intro: "Build Andi Pratama's list of upcoming sessions. " + TAIL,
      starterCode: "SELECT sl.starts_at, sl.minutes\nFROM slots sl\nWHERE sl.tutor_id = 5\nORDER BY sl.starts_at;\n",
      steps: [
        {
          title: "Only booked slots",
          instructions: "Join `bookings b` on the slot, so only slots someone booked remain, and add `b.status` as a last column.",
          hints: ["JOIN bookings b ON b.slot_id = sl.id", "SELECT sl.starts_at, sl.minutes, b.status"],
          solution: "SELECT sl.starts_at, sl.minutes, b.status\nFROM slots sl\nJOIN bookings b ON b.slot_id = sl.id\nWHERE sl.tutor_id = 5\nORDER BY sl.starts_at;\n",
        },
        {
          title: "Still to come",
          instructions: "Keep only bookings whose status is `booked`.",
          hints: ["Add to the WHERE with AND.", "AND b.status = 'booked'"],
          solution: "SELECT sl.starts_at, sl.minutes, b.status\nFROM slots sl\nJOIN bookings b ON b.slot_id = sl.id\nWHERE sl.tutor_id = 5 AND b.status = 'booked'\nORDER BY sl.starts_at;\n",
        },
        {
          title: "Who and what",
          instructions: "Replace `b.status` with the student's name (as `student`) and the subject's name (as `subject`), joining `students st` and `subjects s`.",
          hints: ["Two more joins, from bookings.", "JOIN students st ON st.id = b.student_id JOIN subjects s ON s.id = b.subject_id"],
          solution: "SELECT sl.starts_at, sl.minutes, st.name AS student, s.name AS subject\nFROM slots sl\nJOIN bookings b ON b.slot_id = sl.id\nJOIN students st ON st.id = b.student_id\nJOIN subjects s ON s.id = b.subject_id\nWHERE sl.tutor_id = 5 AND b.status = 'booked'\nORDER BY sl.starts_at;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "List each review's `stars` with the name of the tutor who was reviewed, best first, then tutor A to Z.",
      starterCode: "SELECT r.stars, r.booking_id\nFROM reviews r;\n",
      solution: "SELECT r.stars, t.name AS tutor\nFROM reviews r\nJOIN bookings b ON b.id = r.booking_id\nJOIN slots sl ON sl.id = b.slot_id\nJOIN tutors t ON t.id = sl.tutor_id\nORDER BY r.stars DESC, t.name;",
    },
    md(
      "## Summary",
      "",
      "- Chain joins along foreign keys; draw the path first.",
      "- Each `ON` may only use tables joined above it.",
      "- `WHERE` and `ORDER BY` can use any joined table.",
      "- Name output columns with `AS` when several tables have a `name`."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "choice",
      prompt: "Which path leads from a booking to its tutor?",
      options: ["bookings → tutors", "bookings → slots → tutors", "bookings → students → tutors", "bookings → subjects → tutors"],
      answer: 1,
      explanation: "A booking has a slot_id; the slot has the tutor_id.",
      hints: ["Which column of bookings points somewhere?", "slot_id."],
    },
    {
      kind: "sqlResult",
      code: "SELECT t.name\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nJOIN tutors t ON t.id = sl.tutor_id\nWHERE b.id = 1;",
      options: ["Budi Santoso", "Rina Wijaya", "Citra Permata", "Sari Lestari"],
      explanation: "Booking 1 is slot 1, which is Budi's.",
      hints: ["Follow slot_id, then tutor_id.", "Tutor 2."],
    },
    {
      kind: "sqlOrder",
      prompt: "Put the query in order: each booking with its tutor's name.",
      lines: ["SELECT b.id, t.name", "FROM bookings b", "JOIN slots sl ON sl.id = b.slot_id", "JOIN tutors t ON t.id = sl.tutor_id;"],
      explanation: "slots must be joined before tutors, because tutors joins on sl.",
      hints: ["Which ON uses sl?", "slots first."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nWHERE sl.tutor_id = 3;",
      prompt: "How many bookings are for Sari Lestari's slots? Type what this query returns.",
      explanation: "Sari (tutor 3) has 7 bookings.",
      hints: ["The query counts the matching rows.", "Look for tutor 3."],
    },
  ],
  check: [
    {
      kind: "sqlResult",
      code: "SELECT st.name, t.name\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nJOIN tutors t ON t.id = sl.tutor_id\nJOIN students st ON st.id = b.student_id\nWHERE b.id = 24;",
      options: ["Mira Purnama | Rina Wijaya", "Rina Wijaya | Mira Purnama", "Mira Purnama | Andi Pratama", "Hana Saputra | Rina Wijaya"],
      explanation: "Booking 24 is Mira's, in Rina's slot.",
    },
    {
      kind: "sqlMistake",
      code: "SELECT b.id, t.name\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nJOIN tutors t ON t.id = b.tutor_id;",
      wrongLine: 4,
      fixed: "JOIN tutors t ON t.id = sl.tutor_id;",
      explanation: "bookings has no tutor_id: the tutor is reached through the slot.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns the name of every student who has a booking with Maya Kusuma (any status), each student once, A to Z.",
      solution: "SELECT DISTINCT st.name FROM bookings b JOIN slots sl ON sl.id = b.slot_id JOIN tutors t ON t.id = sl.tutor_id JOIN students st ON st.id = b.student_id WHERE t.name = 'Maya Kusuma' ORDER BY st.name;",
      ordered: true,
      variants: ["UPDATE bookings SET student_id = 3 WHERE id = 3;"],
      explanation: "Four tables; DISTINCT because some students booked Maya more than once.",
    },
    {
      kind: "sqlValue",
      code: "SELECT sum(p.amount)\nFROM payments p\nJOIN bookings b ON b.id = p.booking_id\nJOIN slots sl ON sl.id = b.slot_id\nWHERE sl.tutor_id = 7;",
      prompt: "How much has been paid for Fajar Nugroho's (tutor 7) sessions? Type what this returns.",
      explanation: "195000 + 130000 + 195000.",
    },
    {
      kind: "choice",
      prompt: "To list subjects with the tutors who teach them, which tables do you need?",
      options: ["subjects and tutors", "subjects, tutor_subjects and tutors", "subjects and bookings", "tutors and slots"],
      answer: 1,
      explanation: "tutor_subjects links the two (lesson 4 covers it).",
    },
    {
      kind: "sqlResult",
      code: "SELECT s.name, st.name\nFROM bookings b\nJOIN subjects s ON s.id = b.subject_id\nJOIN students st ON st.id = b.student_id\nWHERE b.status = 'cancelled'\nORDER BY b.id\nLIMIT 2;",
      options: ["Biology | Laras Utami\nBiology | Kevin Halim", "Biology | Laras Utami\nEnglish | Kevin Halim", "Laras Utami | Biology\nKevin Halim | Biology", "Biology | Kevin Halim\nBiology | Laras Utami"],
      explanation: "The first two cancelled bookings are 3 (Laras) and 14 (Kevin), both Biology.",
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: every booking's tutor's city.",
      code: "SELECT b.id, t.city\nFROM bookings b\nJOIN slots sl ON sl.id = b.[___]\nJOIN tutors t ON t.id = sl.[___];",
      answers: [["slot_id"], ["tutor_id"]],
      explanation: "Follow the keys: slot_id, then tutor_id.",
    },
    {
      kind: "multi",
      prompt: "In a query that joins bookings, slots and tutors, where can t.city be used?",
      options: ["In SELECT", "In WHERE", "In ORDER BY", "In the ON of a join written above the tutors join"],
      answer: [0, 1, 2],
      explanation: "Any clause, except an ON that comes before tutors is joined.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. LEFT JOIN: Keeping Rows Without a Match",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "*Show every tutor and their bookings* — including tutors who have none yet. *Which students have never booked?* An inner join can't answer either, because it drops the rows without a match. A **LEFT JOIN** keeps them.",
      "",
      "**You will learn:**",
      "- `LEFT JOIN`, and the NULLs it fills in",
      "- finding rows with *no* match (an anti-join)",
      "- the trap of filtering the right table in `WHERE`"
    ),
    md("## LEFT JOIN", "", "`a LEFT JOIN b` returns every row of `a`. Where a row of `a` has matches in `b`, you get them, as with `JOIN`; where it has none, you get the row once, with NULL in every column of `b`."),
    { kind: "sqlExample", code: "SELECT t.name, ts.subject_id\nFROM tutors t\nLEFT JOIN tutor_subjects ts ON ts.tutor_id = t.id\nWHERE t.id IN (6, 7, 8)\nORDER BY t.id, ts.subject_id;" },
    md("Lina Hartono teaches nothing yet, so her `subject_id` is NULL. With a plain `JOIN` she'd be missing.", "", "## Rows with no match", "", "Those NULLs answer *who has nothing?*: left join, then keep the rows where the right side's key is NULL."),
    { kind: "sqlExample", code: "-- Students who have never booked\nSELECT st.name\nFROM students st\nLEFT JOIN bookings b ON b.student_id = st.id\nWHERE b.id IS NULL\nORDER BY st.name;" },
    {
      kind: "sqlMistake",
      title: "Filtering the right table in WHERE",
      code: "-- Every tutor, with their cancelled bookings if any\nSELECT t.name, b.id AS cancelled\nFROM tutors t\nLEFT JOIN slots sl ON sl.tutor_id = t.id\nLEFT JOIN bookings b ON b.slot_id = sl.id\nWHERE b.status = 'cancelled'\nORDER BY t.name;",
      explain: "`WHERE` runs after the join. Tutors with no cancelled booking have `b.status` NULL or something else, so `WHERE` throws them out, and the left join turns into an inner join. A condition on the right table belongs in its `ON`: it limits what can match, without dropping left rows.",
      fix: "-- Every tutor, with their cancelled bookings if any\nSELECT DISTINCT t.name, b.id AS cancelled\nFROM tutors t\nLEFT JOIN slots sl ON sl.tutor_id = t.id\nLEFT JOIN bookings b ON b.slot_id = sl.id AND b.status = 'cancelled'\nORDER BY t.name, cancelled;",
    },
    md("(The fix adds `DISTINCT` because a tutor with several slots and no cancellations would otherwise appear once per slot.)", "", "## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "Slots nobody booked",
      intro: "Tutors want to know which of their slots are still free. " + TAIL,
      starterCode: "SELECT sl.id, sl.starts_at, b.id AS booking\nFROM slots sl\nJOIN bookings b ON b.slot_id = sl.id\nWHERE sl.tutor_id = 1\nORDER BY sl.id;\n",
      steps: [
        {
          title: "Keep every slot",
          instructions: "Rina's free slots are missing: the inner join drops them. Make it a `LEFT JOIN`.",
          hints: ["Only the join keyword changes.", "LEFT JOIN bookings b ON b.slot_id = sl.id"],
          solution: "SELECT sl.id, sl.starts_at, b.id AS booking\nFROM slots sl\nLEFT JOIN bookings b ON b.slot_id = sl.id\nWHERE sl.tutor_id = 1\nORDER BY sl.id;\n",
        },
        {
          title: "Only the free ones",
          instructions: "Keep only the slots with no booking.",
          hints: ["A free slot's booking columns are NULL.", "AND b.id IS NULL"],
          solution: "SELECT sl.id, sl.starts_at, b.id AS booking\nFROM slots sl\nLEFT JOIN bookings b ON b.slot_id = sl.id\nWHERE sl.tutor_id = 1 AND b.id IS NULL\nORDER BY sl.id;\n",
        },
        {
          title: "Every tutor's free slots",
          instructions: "Now do it for all tutors: drop the `tutor_id` condition, show the tutor's `name` (join `tutors t`) in place of `b.id AS booking`, and sort by name, then `starts_at`.",
          hints: ["JOIN tutors t ON t.id = sl.tutor_id", "ORDER BY t.name, sl.starts_at"],
          solution: "SELECT sl.id, sl.starts_at, t.name\nFROM slots sl\nJOIN tutors t ON t.id = sl.tutor_id\nLEFT JOIN bookings b ON b.slot_id = sl.id\nWHERE b.id IS NULL\nORDER BY t.name, sl.starts_at;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "Which done bookings have no payment? Show the booking `id` and the student's name.",
      starterCode: "SELECT b.id\nFROM bookings b\nWHERE b.status = 'done';\n",
      solution: "SELECT b.id, st.name\nFROM bookings b\nJOIN students st ON st.id = b.student_id\nLEFT JOIN payments p ON p.booking_id = b.id\nWHERE b.status = 'done' AND p.id IS NULL\nORDER BY b.id;",
    },
    md(
      "## Summary",
      "",
      "- `LEFT JOIN` keeps every row of the left table; missing matches become NULLs.",
      "- *Has no …*: `LEFT JOIN` then `WHERE right.id IS NULL`.",
      "- Conditions on the right table go in `ON`; in `WHERE` they undo the left join.",
      "- The left table is the one written first; `RIGHT JOIN` is the mirror image and rarely needed."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "choice",
      prompt: "In a LEFT JOIN, what happens to a left row with no match?",
      options: ["It's dropped", "It's kept once, with NULLs for the right table's columns", "It's matched with the first right row", "The query fails"],
      answer: 1,
      explanation: "That's the difference from an inner join.",
      hints: ["LEFT keeps the left side.", "What fills the missing columns?"],
    },
    {
      kind: "sqlResult",
      code: "SELECT t.name, ts.subject_id\nFROM tutors t\nLEFT JOIN tutor_subjects ts ON ts.tutor_id = t.id\nWHERE t.id = 8;",
      options: ["Lina Hartono | NULL", "(no rows)", "Lina Hartono | 0", "It fails with an error"],
      explanation: "Lina teaches nothing: one row, NULL subject.",
      hints: ["Does tutor 8 have any subjects?", "LEFT JOIN keeps her."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM students st\nLEFT JOIN bookings b ON b.student_id = st.id\nWHERE b.id IS NULL;",
      prompt: "How many students have never booked? Type what this returns.",
      explanation: "Nanda, Ulfa and Wahyu: 3.",
      hints: ["Rows with no booking have b.id NULL.", "Each unmatched student gives one row."],
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: tutors with no slots at all.",
      code: "SELECT t.name\nFROM tutors t\n[___] JOIN slots sl ON sl.tutor_id = t.id\nWHERE sl.id [___];",
      answers: [["LEFT", "left"], ["IS NULL", "is null"]],
      explanation: "Left join, then keep the unmatched rows.",
      hints: ["Which join keeps every tutor?", "Unmatched means NULL."],
    },
  ],
  check: [
    {
      kind: "sqlResult",
      code: "SELECT st.name, count(*)\nFROM students st\nLEFT JOIN bookings b ON b.student_id = st.id\nWHERE st.id IN (20, 21)\nGROUP BY st.name\nORDER BY st.name;",
      prompt: "count(*) counts rows per student (chapter 3). What does this return?",
      options: ["Ulfa Siregar | 1\nVina Setiawan | 1", "Ulfa Siregar | 0\nVina Setiawan | 1", "Vina Setiawan | 1", "Ulfa Siregar | 0"],
      explanation: "Ulfa has no booking but the left join still gives her one row, so count(*) is 1. Count b.id instead to get 0 (chapter 3).",
    },
    {
      kind: "sqlMistake",
      code: "SELECT t.name, sl.id\nFROM tutors t\nLEFT JOIN slots sl ON sl.tutor_id = t.id\nWHERE sl.minutes = 90\nORDER BY t.name;",
      wrongLine: 4,
      fixed: "  AND sl.minutes = 90",
      prompt: "This should list every tutor, with their 90-minute slots if they have any. Which line is wrong?",
      explanation: "WHERE on the right table drops tutors without 90-minute slots. Changing WHERE to AND moves the condition into the join's ON, where it belongs.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns the name of every subject that has no upcoming booking (no booking with status 'booked').",
      solution: "SELECT s.name FROM subjects s LEFT JOIN bookings b ON b.subject_id = s.id AND b.status = 'booked' WHERE b.id IS NULL;",
      variants: ["UPDATE bookings SET subject_id = 3 WHERE id = 29;"],
      explanation: "The status goes in ON; then keep the subjects with no match.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns the name of every tutor who has no slot of 90 minutes.",
      solution: "SELECT t.name FROM tutors t LEFT JOIN slots sl ON sl.tutor_id = t.id AND sl.minutes = 90 WHERE sl.id IS NULL;",
      variants: ["UPDATE slots SET minutes = 60 WHERE tutor_id = 1;"],
      explanation: "The minutes condition goes in ON; then keep the unmatched tutors.",
    },
    {
      kind: "choice",
      prompt: "FROM a LEFT JOIN b … WHERE b.x = 5 behaves like…",
      options: ["A left join", "An inner join, because rows where b is NULL fail the WHERE", "A cross join", "An error"],
      answer: 1,
      explanation: "NULL = 5 is unknown, so the unmatched rows are dropped.",
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM slots sl\nLEFT JOIN bookings b ON b.slot_id = sl.id\nWHERE b.id IS NULL;",
      prompt: "How many slots were never booked? Type what this returns.",
      explanation: "65 slots, 41 bookings, each on its own slot: 24 free.",
    },
    {
      kind: "sqlResult",
      code: "SELECT b.id\nFROM bookings b\nLEFT JOIN payments p ON p.booking_id = b.id\nWHERE b.status = 'done' AND p.id IS NULL\nORDER BY b.id;",
      options: ["4\n16\n17\n22", "4\n16\n17", "3\n14\n20\n25\n31", "(no rows)"],
      explanation: "Done bookings with no payment.",
    },
    {
      kind: "multi",
      prompt: "Which queries list every student, including those who never booked?",
      options: [
        "SELECT st.name, b.id FROM students st LEFT JOIN bookings b ON b.student_id = st.id;",
        "SELECT st.name, b.id FROM students st JOIN bookings b ON b.student_id = st.id;",
        "SELECT st.name, b.id FROM bookings b RIGHT JOIN students st ON b.student_id = st.id;",
        "SELECT st.name, b.id FROM students st LEFT JOIN bookings b ON b.student_id = st.id WHERE b.status = 'done';",
      ],
      answer: [0, 2],
      explanation: "RIGHT JOIN keeps the right table (students). The WHERE on b.status drops students without done bookings.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. Many-to-Many and Self-Joins",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A tutor teaches several subjects, and a subject has several tutors. No single column can hold that, so a **link table** (`tutor_subjects`) has one row per pair. And sometimes a table points at itself: a student's `referred_by` is another student's `id`.",
      "",
      "**You will learn:**",
      "- many-to-many relationships through a link table",
      "- self-joins: the same table twice, with two aliases",
      "- turning a question into a join plan"
    ),
    md("## Through a link table", "", "Go from tutors to the link table, then on to subjects. Each row of `tutor_subjects` becomes one row of the result."),
    { kind: "sqlExample", code: "SELECT t.name AS tutor, s.name AS subject\nFROM tutors t\nJOIN tutor_subjects ts ON ts.tutor_id = t.id\nJOIN subjects s ON s.id = ts.subject_id\nWHERE t.city = 'Jakarta'\nORDER BY t.name, s.name;" },
    md("Reversed, the same join answers *who teaches Physics?*:"),
    { kind: "sqlExample", code: "SELECT t.name, t.rate\nFROM subjects s\nJOIN tutor_subjects ts ON ts.subject_id = s.id\nJOIN tutors t ON t.id = ts.tutor_id\nWHERE s.name = 'Physics'\nORDER BY t.rate;" },
    md(
      "## Self-joins",
      "",
      "To show a student next to the student who referred them, you need two rows of `students` side by side. Join the table to itself with two aliases, one per role. `LEFT JOIN` keeps the students nobody referred."
    ),
    { kind: "sqlExample", code: "SELECT st.name AS student, ref.name AS referred_by\nFROM students st\nLEFT JOIN students ref ON ref.id = st.referred_by\nWHERE st.id BETWEEN 6 AND 11\nORDER BY st.id;" },
    {
      kind: "sqlMistake",
      title: "Joining the self-reference the wrong way round",
      code: "SELECT st.name AS student, ref.name AS referred_by\nFROM students st\nJOIN students ref ON ref.referred_by = st.id\nWHERE st.id = 7;",
      explain: "This finds the students whom Galih referred (none), not the one who referred Galih. Say it in words first: the referrer's `id` equals this student's `referred_by`.",
      fix: "SELECT st.name AS student, ref.name AS referred_by\nFROM students st\nJOIN students ref ON ref.id = st.referred_by\nWHERE st.id = 7;",
    },
    md("## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "Find a Maths tutor",
      intro: "A student wants a Maths tutor in their city. " + TAIL,
      starterCode: "SELECT s.name\nFROM subjects s\nWHERE s.name = 'Maths';\n",
      steps: [
        {
          title: "Through the link table",
          instructions: "Join `tutor_subjects ts` on the subject and show `ts.tutor_id` in place of `s.name`. Sort by `ts.tutor_id`.",
          hints: ["JOIN tutor_subjects ts ON ts.subject_id = s.id", "SELECT ts.tutor_id … ORDER BY ts.tutor_id"],
          solution: "SELECT ts.tutor_id\nFROM subjects s\nJOIN tutor_subjects ts ON ts.subject_id = s.id\nWHERE s.name = 'Maths'\nORDER BY ts.tutor_id;\n",
        },
        {
          title: "Their names and cities",
          instructions: "Join `tutors t` and show `t.name` and `t.city` in place of the id. Keep sorting by tutor id.",
          hints: ["JOIN tutors t ON t.id = ts.tutor_id", "SELECT t.name, t.city"],
          solution: "SELECT t.name, t.city\nFROM subjects s\nJOIN tutor_subjects ts ON ts.subject_id = s.id\nJOIN tutors t ON t.id = ts.tutor_id\nWHERE s.name = 'Maths'\nORDER BY ts.tutor_id;\n",
        },
        {
          title: "In the student's city",
          instructions: "The student is Joko Setiawan. Join `students st` on the same city as the tutor, and keep only Joko's row.",
          hints: ["JOIN students st ON st.city = t.city", "AND st.name = 'Joko Setiawan'"],
          solution: "SELECT t.name, t.city\nFROM subjects s\nJOIN tutor_subjects ts ON ts.subject_id = s.id\nJOIN tutors t ON t.id = ts.tutor_id\nJOIN students st ON st.city = t.city\nWHERE s.name = 'Maths' AND st.name = 'Joko Setiawan'\nORDER BY ts.tutor_id;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "List the students referred by Farah Hakim (student 6), using a self-join on the referrer's name.",
      starterCode: "SELECT st.name\nFROM students st;\n",
      solution: "SELECT st.name\nFROM students st\nJOIN students ref ON ref.id = st.referred_by\nWHERE ref.name = 'Farah Hakim'\nORDER BY st.name;",
    },
    md(
      "## Summary",
      "",
      "- Many-to-many goes through a link table: one row per pair.",
      "- A self-join uses the same table twice, with an alias for each role.",
      "- Say the join in words first: whose `id` equals whose foreign key?",
      "- Joins don't have to use keys: `ON st.city = t.city` is a join too."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "choice",
      prompt: "Why does tutor_subjects exist?",
      options: ["To store subject names", "To hold many-to-many pairs: a tutor teaches many subjects, a subject has many tutors", "For speed only", "To store prices"],
      answer: 1,
      explanation: "One row per tutor-subject pair.",
      hints: ["Can one column in tutors list many subjects?", "A link table."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM tutor_subjects ts\nJOIN subjects s ON s.id = ts.subject_id\nWHERE s.name = 'Maths';",
      prompt: "How many tutors teach Maths? Type what this returns.",
      explanation: "Rina, Budi and Andi.",
      hints: ["Count the link rows for Maths.", "Maths is subject 1."],
    },
    {
      kind: "sqlResult",
      code: "SELECT ref.name\nFROM students st\nJOIN students ref ON ref.id = st.referred_by\nWHERE st.name = 'Hana Saputra';",
      options: ["Citra Permata", "Hana Saputra", "Farah Hakim", "(no rows)"],
      explanation: "Hana's referred_by is 3, Citra.",
      hints: ["Look up Hana's referred_by.", "Student 3."],
    },
    {
      kind: "choice",
      prompt: "In a self-join, why do you need two aliases?",
      options: ["Postgres requires two aliases in every join", "Both copies of the table have the same column names; aliases say which copy you mean", "To make it faster", "You don't"],
      answer: 1,
      explanation: "st.name and ref.name are different rows of the same table.",
      hints: ["The table appears twice.", "How would you say which name?"],
    },
  ],
  check: [
    {
      kind: "sqlResult",
      code: "SELECT s.name\nFROM tutors t\nJOIN tutor_subjects ts ON ts.tutor_id = t.id\nJOIN subjects s ON s.id = ts.subject_id\nWHERE t.name = 'Andi Pratama'\nORDER BY s.name;",
      options: ["Chemistry\nMaths\nPhysics", "Maths\nPhysics", "Physics\nMaths\nChemistry", "Chemistry\nPhysics"],
      explanation: "Andi teaches three subjects.",
    },
    {
      kind: "sqlMistake",
      code: "SELECT st.name, ref.name\nFROM students st\nJOIN students ref ON ref.referred_by = st.referred_by\nWHERE st.id = 8;",
      wrongLine: 3,
      fixed: "JOIN students ref ON ref.id = st.referred_by",
      prompt: "This should show student 8 and who referred them. Which line is wrong?",
      explanation: "It pairs students referred by the same person, not the referrer.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns the name of every tutor who teaches Biology, A to Z.",
      solution: "SELECT t.name FROM subjects s JOIN tutor_subjects ts ON ts.subject_id = s.id JOIN tutors t ON t.id = ts.tutor_id WHERE s.name = 'Biology' ORDER BY t.name;",
      ordered: true,
      variants: ["INSERT INTO tutor_subjects VALUES (8, 4);"],
      explanation: "subjects → tutor_subjects → tutors.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns, for every student who was referred, their name and the name of the student who referred them (two columns).",
      solution: "SELECT st.name, ref.name FROM students st JOIN students ref ON ref.id = st.referred_by;",
      variants: ["UPDATE students SET referred_by = 1 WHERE id = 3;"],
      explanation: "A self-join; an inner join leaves out students nobody referred.",
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM students st\nJOIN students ref ON ref.id = st.referred_by\nWHERE ref.name = 'Farah Hakim';",
      prompt: "How many students did Farah Hakim refer? Type what this returns.",
      explanation: "Galih, Joko, Kevin, Mira, Putri and Tegar.",
    },
    {
      kind: "sqlResult",
      code: "SELECT DISTINCT s.name\nFROM tutors t\nJOIN tutor_subjects ts ON ts.tutor_id = t.id\nJOIN subjects s ON s.id = ts.subject_id\nWHERE t.city = 'Bandung'\nORDER BY s.name;",
      options: ["Biology\nChemistry\nMaths\nPhysics", "Maths\nPhysics", "Biology\nChemistry", "Biology\nChemistry\nMaths\nPhysics\nPython"],
      explanation: "Rina (Maths, Physics) and Dewi (Chemistry, Biology).",
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: each student with the student who referred them.",
      code: "SELECT st.name, ref.name\nFROM students st\nJOIN students [___] ON ref.id = st.[___];",
      answers: [["ref"], ["referred_by"]],
      explanation: "Alias the second copy, then match its id to the referral column.",
    },
    {
      kind: "choice",
      prompt: "Can ON compare columns that aren't keys, such as st.city = t.city?",
      options: ["No, only keys", "Yes: any condition works; keys are just the usual one", "Only with LEFT JOIN", "Only for text columns"],
      answer: 1,
      explanation: "It pairs every student with every tutor in the same city.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const L5: LessonSource = {
  title: "5. More Joins, and Duplicated Rows",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "You now have the joins you'll use every day. This lesson rounds them off: `USING` for matching column names, `FULL JOIN`, `CROSS JOIN` for every combination, and the most common surprise in joins: rows that appear more than once.",
      "",
      "**You will learn:**",
      "- `USING`, `RIGHT JOIN`, `FULL JOIN` and `CROSS JOIN`",
      "- why a join can repeat rows (fan-out)",
      "- `EXISTS`, to ask *has at least one…?* without repeats"
    ),
    md("## CROSS JOIN", "", "`CROSS JOIN` pairs every row with every row: 6 subjects × 3 levels = 18 rows. Handy for building grids of combinations; dangerous by accident."),
    { kind: "sqlExample", code: "SELECT s.name, lv.level\nFROM subjects s\nCROSS JOIN (VALUES (1), (2), (3)) AS lv(level)\nWHERE s.id <= 2\nORDER BY s.name, lv.level;" },
    md(
      "`(VALUES …) AS name(column)` is a small table written inline.",
      "",
      "## FULL JOIN",
      "",
      "`FULL JOIN` keeps unmatched rows from **both** sides. It's mostly used to compare two lists: what's in one, the other, or both."
    ),
    { kind: "sqlExample", code: "SELECT a.city AS tutor_city, b.city AS student_city\nFROM (SELECT DISTINCT city FROM tutors) a\nFULL JOIN (SELECT DISTINCT city FROM students WHERE city IS NOT NULL) b ON b.city = a.city\nORDER BY COALESCE(a.city, b.city);" },
    md("## Fan-out: repeated rows", "", "A join returns one row **per match**. Join tutors to their slots and each tutor appears once per slot. That's right when you want the slots, and wrong when you only wanted the tutors."),
    {
      kind: "sqlMistake",
      title: "Tutors who have a 90-minute slot",
      code: "SELECT t.name\nFROM tutors t\nJOIN slots sl ON sl.tutor_id = t.id\nWHERE sl.minutes = 90\nORDER BY t.name;",
      explain: "A tutor with three 90-minute slots is listed three times. When the question is *which tutors*, either use `DISTINCT`, or ask with `EXISTS` (below), which never repeats.",
      fix: "SELECT t.name\nFROM tutors t\nWHERE EXISTS (SELECT 1 FROM slots sl WHERE sl.tutor_id = t.id AND sl.minutes = 90)\nORDER BY t.name;",
    },
    md(
      "## EXISTS",
      "",
      "`EXISTS (subquery)` is true if the subquery returns at least one row. The subquery can use the outer row (`t.id` above). `NOT EXISTS` is the other way to find rows with no match, and many find it clearer than `LEFT JOIN … IS NULL`.",
      "",
      "## USING",
      "",
      "When both columns have the same name, `JOIN b USING (col)` is short for `ON b.col = a.col`, and the column appears once in `SELECT *`. In TutorBook the key names differ (`id` vs `tutor_id`), so you'll mostly see `ON`."
    ),
    { kind: "sqlExample", code: "SELECT st.name\nFROM students st\nWHERE NOT EXISTS (SELECT 1 FROM bookings b WHERE b.student_id = st.id)\nORDER BY st.name;" },
    md("## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "Students and their reviews",
      intro: "Find the students who have written a review, without listing anyone twice. " + TAIL,
      starterCode: "SELECT st.name\nFROM students st\nJOIN bookings b ON b.student_id = st.id\nJOIN reviews r ON r.booking_id = b.id\nORDER BY st.name;\n",
      steps: [
        {
          title: "Spot the repeats",
          instructions: "Some names appear more than once. Add `r.stars` as a second column to see why: one row per review.",
          hints: ["SELECT st.name, r.stars", "Sort by name, then stars."],
          solution: "SELECT st.name, r.stars\nFROM students st\nJOIN bookings b ON b.student_id = st.id\nJOIN reviews r ON r.booking_id = b.id\nORDER BY st.name, r.stars;\n",
        },
        {
          title: "Each student once",
          instructions: "Rewrite it with `EXISTS`: select `st.name` from `students st` where a review exists for one of their bookings. Sort by name.",
          hints: ["WHERE EXISTS (SELECT 1 FROM bookings b JOIN reviews r ON r.booking_id = b.id WHERE b.student_id = st.id)", "The outer query has no joins any more."],
          codeChecks: [{ pattern: "EXISTS", message: "Use EXISTS." }],
          solution: "SELECT st.name\nFROM students st\nWHERE EXISTS (\n  SELECT 1 FROM bookings b JOIN reviews r ON r.booking_id = b.id\n  WHERE b.student_id = st.id\n)\nORDER BY st.name;\n",
        },
        {
          title: "And the others",
          instructions: "Now list the students who booked at least once but never reviewed: keep the `EXISTS` for bookings only, and add `NOT EXISTS` for reviews.",
          hints: ["Two conditions: EXISTS (a booking) AND NOT EXISTS (a reviewed booking).", "WHERE EXISTS (SELECT 1 FROM bookings b WHERE b.student_id = st.id) AND NOT EXISTS (…the review one…)"],
          solution: "SELECT st.name\nFROM students st\nWHERE EXISTS (SELECT 1 FROM bookings b WHERE b.student_id = st.id)\n  AND NOT EXISTS (\n    SELECT 1 FROM bookings b JOIN reviews r ON r.booking_id = b.id\n    WHERE b.student_id = st.id\n  )\nORDER BY st.name;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "List the names of tutors who have at least one booking for Python, each once, using `EXISTS`.",
      starterCode: "SELECT t.name\nFROM tutors t;\n",
      solution: "SELECT t.name\nFROM tutors t\nWHERE EXISTS (\n  SELECT 1 FROM slots sl JOIN bookings b ON b.slot_id = sl.id\n  WHERE sl.tutor_id = t.id AND b.subject_id = 6\n)\nORDER BY t.name;",
    },
    md(
      "## Summary",
      "",
      "- `CROSS JOIN`: every combination. `FULL JOIN`: unmatched rows from both sides. `USING (col)` when names match.",
      "- A join gives one row per match: watch for repeats (fan-out).",
      "- `EXISTS` / `NOT EXISTS` ask *is there at least one…?* without repeating rows."
    ),
  ],
};

const P5: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM subjects s\nCROSS JOIN tutors t;",
      explanation: "6 subjects × 8 tutors = 48 pairs.",
      hints: ["Every subject with every tutor.", "6 × 8."],
    },
    {
      kind: "choice",
      prompt: "Which join keeps unmatched rows from both tables?",
      options: ["JOIN", "LEFT JOIN", "FULL JOIN", "CROSS JOIN"],
      answer: 2,
      explanation: "FULL keeps both sides.",
      hints: ["LEFT keeps one side.", "Both sides: FULL."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM tutors t\nJOIN slots sl ON sl.tutor_id = t.id\nWHERE t.id = 1;",
      prompt: "Rina has 6 slots. How many rows does this join return for her?",
      explanation: "One row per match: 6.",
      hints: ["How many slots match tutor 1?", "Each match is a row."],
    },
    {
      kind: "choice",
      prompt: "What does EXISTS (subquery) test?",
      options: ["That a table exists", "That the subquery returns at least one row", "That a column isn't NULL", "That two tables can be joined"],
      answer: 1,
      explanation: "True as soon as there's one row.",
      hints: ["It doesn't care what the rows hold.", "At least one row."],
    },
  ],
  check: [
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM tutors t\nJOIN slots sl ON sl.tutor_id = t.id\nWHERE sl.minutes = 90;",
      prompt: "How many rows does this return? (Not the number of tutors.)",
      explanation: "One row per 90-minute slot, not per tutor.",
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM tutors t\nWHERE EXISTS (SELECT 1 FROM slots sl WHERE sl.tutor_id = t.id AND sl.minutes = 90);",
      prompt: "And this one, which counts tutors with a 90-minute slot?",
      explanation: "EXISTS counts each tutor once.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns the name of each tutor who has at least one cancelled booking, each once (use EXISTS or DISTINCT).",
      solution: "SELECT t.name FROM tutors t WHERE EXISTS (SELECT 1 FROM slots sl JOIN bookings b ON b.slot_id = sl.id WHERE sl.tutor_id = t.id AND b.status = 'cancelled');",
      variants: ["UPDATE bookings SET status = 'cancelled' WHERE id = 24;"],
      explanation: "Either way, each tutor appears once; the grader compares rows, so duplicates fail.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns the name of each student who has never had a payment made for one of their bookings, using NOT EXISTS.",
      solution: "SELECT st.name FROM students st WHERE NOT EXISTS (SELECT 1 FROM bookings b JOIN payments p ON p.booking_id = b.id WHERE b.student_id = st.id);",
      variants: ["DELETE FROM payments WHERE booking_id = 1;"],
      explanation: "The subquery looks for any paid booking of this student.",
    },
    {
      kind: "sqlResult",
      code: "SELECT s.name, x.n\nFROM subjects s\nCROSS JOIN (VALUES (1), (2)) AS x(n)\nWHERE s.id = 5\nORDER BY x.n;",
      options: ["English | 1\nEnglish | 2", "English | 1", "English", "English | 2\nEnglish | 1"],
      explanation: "One subject × two values.",
    },
    {
      kind: "sqlMistake",
      code: "SELECT st.name\nFROM students st\nJOIN bookings b ON b.student_id = st.id\nWHERE st.city = 'Jakarta'\nORDER BY st.name;",
      wrongLine: 1,
      fixed: "SELECT DISTINCT st.name",
      prompt: "This should list each Jakarta student who has booked, once each. Which line is wrong?",
      explanation: "Without DISTINCT a student appears once per booking.",
    },
    {
      kind: "multi",
      prompt: "Which ways list each tutor with at least one slot, once each?",
      options: [
        "SELECT DISTINCT t.name FROM tutors t JOIN slots sl ON sl.tutor_id = t.id;",
        "SELECT t.name FROM tutors t WHERE EXISTS (SELECT 1 FROM slots sl WHERE sl.tutor_id = t.id);",
        "SELECT t.name FROM tutors t JOIN slots sl ON sl.tutor_id = t.id;",
        "SELECT t.name FROM tutors t CROSS JOIN slots sl;",
      ],
      answer: [0, 1],
      explanation: "The plain join repeats; the cross join pairs every tutor with every slot.",
    },
    {
      kind: "choice",
      prompt: "JOIN slots USING (tutor_id) needs…",
      options: ["A column called tutor_id in both tables", "A primary key called tutor_id", "Nothing special", "An alias"],
      answer: 0,
      explanation: "USING matches same-named columns; tutors has id, not tutor_id, so it wouldn't work here.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsQuestion[] = [
  {
    kind: "sqlResult",
    code: "SELECT s.name\nFROM bookings b\nJOIN subjects s ON s.id = b.subject_id\nWHERE b.id = 10;",
    options: ["Python", "Maths", "Physics", "English"],
    explanation: "Booking 10's subject is 6, Python.",
  },
  {
    kind: "choice",
    prompt: "Which ON is right for joining payments to bookings?",
    options: ["ON b.id = p.booking_id", "ON b.id = p.id", "ON b.booking_id = p.id", "ON p.amount = b.id"],
    answer: 0,
    explanation: "The payment's foreign key to the booking's primary key.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns each payment's amount and the name of the student who made the booking (two columns).",
    solution: "SELECT p.amount, st.name FROM payments p JOIN bookings b ON b.id = p.booking_id JOIN students st ON st.id = b.student_id;",
    variants: ["UPDATE bookings SET student_id = 22 WHERE id = 1;"],
    explanation: "payments → bookings → students.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*)\nFROM bookings b\nJOIN students st ON st.id = b.student_id\nWHERE st.city = 'Semarang';",
    explanation: "Bookings by students who live in Semarang.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT b.id, t.name\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nJOIN tutors t ON t.id = sl.id\nWHERE b.id = 9;",
    wrongLine: 4,
    fixed: "JOIN tutors t ON t.id = sl.tutor_id",
    explanation: "The slot's id isn't a tutor id.",
  },
  {
    kind: "sqlResult",
    code: "SELECT st.name\nFROM students st\nLEFT JOIN bookings b ON b.student_id = st.id\nWHERE b.id IS NULL\nORDER BY st.name;",
    options: ["Nanda Permata\nUlfa Siregar\nWahyu Halim", "Ulfa Siregar\nWahyu Halim", "(no rows)", "Nanda Permata\nVina Setiawan\nWahyu Halim"],
    explanation: "The three students who never booked.",
  },
  {
    kind: "choice",
    prompt: "What does a LEFT JOIN give a left row that has three matches?",
    options: ["One row", "Three rows", "Four rows", "No rows"],
    answer: 1,
    explanation: "Like an inner join, one row per match; LEFT only changes the zero-match case.",
  },
  {
    kind: "sqlBlanks",
    prompt: "Fill in the gaps: tutors who teach nothing.",
    code: "SELECT t.name\nFROM tutors t\nLEFT JOIN tutor_subjects ts ON ts.tutor_id = t.[___]\nWHERE ts.tutor_id IS [___];",
    answers: [["id"], ["NULL", "null"]],
    explanation: "Match on the tutor's id; keep the unmatched.",
  },
  {
    kind: "sqlResult",
    code: "SELECT t.name\nFROM subjects s\nJOIN tutor_subjects ts ON ts.subject_id = s.id\nJOIN tutors t ON t.id = ts.tutor_id\nWHERE s.name = 'English'\nORDER BY t.name;",
    options: ["Maya Kusuma\nSari Lestari", "Sari Lestari", "Maya Kusuma", "Dewi Anggraini\nMaya Kusuma"],
    explanation: "Sari and Maya teach English.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the name of each tutor who teaches Python, A to Z.",
    solution: "SELECT t.name FROM tutors t JOIN tutor_subjects ts ON ts.tutor_id = t.id JOIN subjects s ON s.id = ts.subject_id WHERE s.name = 'Python' ORDER BY t.name;",
    ordered: true,
    variants: ["INSERT INTO tutor_subjects VALUES (1, 6);"],
    explanation: "Through the link table.",
  },
  {
    kind: "sqlResult",
    code: "SELECT st.name, ref.name\nFROM students st\nJOIN students ref ON ref.id = st.referred_by\nWHERE st.id = 17;",
    options: ["Raka Hakim | Bella Purnama", "Bella Purnama | Raka Hakim", "Raka Hakim | NULL", "(no rows)"],
    explanation: "Raka was referred by student 2, Bella.",
  },
  {
    kind: "multi",
    prompt: "Which are true?",
    options: ["An inner join drops rows with no match", "A LEFT JOIN never returns more rows than the left table has", "A join can return a row more than once per left row", "CROSS JOIN needs an ON"],
    answer: [0, 2],
    explanation: "A LEFT JOIN returns one row per match, so it can return more rows; CROSS JOIN has no ON.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(DISTINCT sl.tutor_id)\nFROM slots sl\nJOIN bookings b ON b.slot_id = sl.id;",
    prompt: "How many different tutors have at least one booking? Type what this returns.",
    explanation: "Everyone but Lina: 7.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT DISTINCT t.name, b.id\nFROM tutors t\nLEFT JOIN slots sl ON sl.tutor_id = t.id\nJOIN bookings b ON b.slot_id = sl.id AND b.status = 'booked'\nORDER BY t.name, b.id;",
    wrongLine: 4,
    fixed: "LEFT JOIN bookings b ON b.slot_id = sl.id AND b.status = 'booked'",
    prompt: "This should list every tutor with their upcoming bookings (status 'booked'), keeping tutors who have none. Which line is wrong?",
    explanation: "The inner join on bookings drops every tutor without an upcoming booking.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the id of each slot that nobody booked and that lasts 90 minutes.",
    solution: "SELECT sl.id FROM slots sl LEFT JOIN bookings b ON b.slot_id = sl.id WHERE b.id IS NULL AND sl.minutes = 90;",
    variants: ["DELETE FROM reviews WHERE booking_id = 4; DELETE FROM bookings WHERE id = 4;"],
    explanation: "Anti-join plus a condition on the left table (safe in WHERE).",
  },
  {
    kind: "choice",
    prompt: "Which is another way to write \"students with no booking\"?",
    options: [
      "WHERE NOT EXISTS (SELECT 1 FROM bookings b WHERE b.student_id = st.id)",
      "WHERE st.id <> b.student_id",
      "JOIN bookings b ON b.student_id <> st.id",
      "WHERE b.id = NULL",
    ],
    answer: 0,
    explanation: "NOT EXISTS; the others either compare to every booking or never match.",
  },
  {
    kind: "sqlResult",
    code: "SELECT r.stars, st.name\nFROM reviews r\nJOIN bookings b ON b.id = r.booking_id\nJOIN students st ON st.id = b.student_id\nWHERE r.stars = 2\nORDER BY st.name;",
    options: ["2 | Aditya Utami\n2 | Farah Hakim", "2 | Farah Hakim", "2 | Aditya Utami", "2 | Farah Hakim\n2 | Aditya Utami"],
    explanation: "The two 2-star reviews were by Farah (booking 9) and Aditya (booking 21).",
  },
  {
    kind: "sqlOrder",
    prompt: "Put the query in order: every subject's tutors.",
    lines: ["SELECT s.name, t.name", "FROM subjects s", "JOIN tutor_subjects ts ON ts.subject_id = s.id", "JOIN tutors t ON t.id = ts.tutor_id", "ORDER BY s.name, t.name;"],
    explanation: "Through the link table, then sort.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*)\nFROM subjects s\nCROSS JOIN subjects s2;",
    explanation: "6 × 6.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the name of each student, and the name of the student who referred them, or NULL if nobody did (two columns, every student).",
    solution: "SELECT st.name, ref.name FROM students st LEFT JOIN students ref ON ref.id = st.referred_by;",
    variants: ["UPDATE students SET referred_by = 4 WHERE id = 1;"],
    explanation: "A LEFT self-join keeps students nobody referred.",
  },
  {
    kind: "sqlResult",
    code: "SELECT DISTINCT t.city\nFROM tutors t\nJOIN slots sl ON sl.tutor_id = t.id\nJOIN bookings b ON b.slot_id = sl.id\nWHERE b.status = 'cancelled'\nORDER BY t.city;",
    options: ["Jakarta\nSurabaya\nYogyakarta", "Surabaya\nYogyakarta", "Bandung\nJakarta\nSurabaya\nYogyakarta", "Yogyakarta"],
    explanation: "Cancellations were with Maya (Yogyakarta), Sari (Surabaya) and Budi (Jakarta).",
  },
  {
    kind: "sqlBlanks",
    prompt: "Fill in the gaps: tutors who have at least one booking.",
    code: "SELECT t.name FROM tutors t\nWHERE [___] (\n  SELECT 1 FROM slots sl JOIN bookings b ON b.slot_id = sl.id\n  WHERE sl.tutor_id = [___]\n);",
    answers: [["EXISTS", "exists"], ["t.id"]],
    explanation: "EXISTS, using the outer tutor's id.",
  },
  {
    kind: "choice",
    prompt: "A query joins tutors to slots to bookings and returns Rina's name 4 times. Most likely?",
    options: ["Postgres has duplicate rows for Rina", "Rina has 4 matching bookings: one row per match", "The ON is missing", "DISTINCT is on"],
    answer: 1,
    explanation: "Fan-out.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT st.name AS student, ref.name AS referrer\nFROM students st\nLEFT JOIN students ref ON st.id = ref.id\nWHERE st.id = 10;",
    wrongLine: 3,
    fixed: "LEFT JOIN students ref ON ref.id = st.referred_by",
    explanation: "It pairs Joko with himself.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*)\nFROM tutors t\nLEFT JOIN slots sl ON sl.tutor_id = t.id;",
    prompt: "Every tutor has slots: 65 in all. How many rows does this return?",
    explanation: "One per slot; no tutor is unmatched, so nothing extra: 65.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test

const CHALLENGE: JsQuestion[] = [
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns, for each booking with status 'booked', the student's name, the tutor's name and the subject's name (three columns).",
    solution: "SELECT st.name, t.name, s.name FROM bookings b JOIN slots sl ON sl.id = b.slot_id JOIN tutors t ON t.id = sl.tutor_id JOIN students st ON st.id = b.student_id JOIN subjects s ON s.id = b.subject_id WHERE b.status = 'booked';",
    variants: ["UPDATE bookings SET status = 'booked' WHERE id = 1;"],
    explanation: "Five tables, all inner joins.",
  },
  {
    kind: "sqlResult",
    code: "SELECT t.name\nFROM tutors t\nWHERE NOT EXISTS (\n  SELECT 1 FROM slots sl JOIN bookings b ON b.slot_id = sl.id\n  WHERE sl.tutor_id = t.id AND b.status = 'done'\n)\nORDER BY t.name;",
    options: ["Lina Hartono", "Lina Hartono\nMaya Kusuma", "(no rows)", "Dewi Anggraini\nLina Hartono"],
    explanation: "Every tutor but Lina has a done booking.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*)\nFROM tutors t\nJOIN tutor_subjects ts ON ts.tutor_id = t.id\nJOIN slots sl ON sl.tutor_id = t.id\nWHERE t.id = 5;",
    prompt: "Andi teaches 3 subjects and has 10 slots. How many rows does this return?",
    explanation: "Each subject row pairs with each slot row: 3 × 10 = 30. Joining two unrelated lists of one tutor multiplies them.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the name of each student who has booked a tutor living in the same city as the student, each student once.",
    solution: "SELECT DISTINCT st.name FROM bookings b JOIN students st ON st.id = b.student_id JOIN slots sl ON sl.id = b.slot_id JOIN tutors t ON t.id = sl.tutor_id WHERE t.city = st.city;",
    variants: ["UPDATE students SET city = 'Jakarta' WHERE id = 3;"],
    explanation: "Compare a column of each side in WHERE; DISTINCT for repeat bookings.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT t.name, s.name\nFROM tutors t\nLEFT JOIN tutor_subjects ts ON ts.tutor_id = t.id\nJOIN subjects s ON s.id = ts.subject_id\nORDER BY t.name;",
    wrongLine: 4,
    fixed: "LEFT JOIN subjects s ON s.id = ts.subject_id",
    prompt: "This should list every tutor with their subjects, keeping tutors who teach nothing. Which line is wrong?",
    explanation: "An inner join after a left join drops the NULL rows again: Lina disappears.",
  },
  {
    kind: "sqlResult",
    code: "SELECT a.name, b.name\nFROM tutors a\nJOIN tutors b ON b.city = a.city AND b.id > a.id\nWHERE a.city = 'Jakarta'\nORDER BY a.name, b.name;",
    options: ["Andi Pratama | Fajar Nugroho\nBudi Santoso | Andi Pratama\nBudi Santoso | Fajar Nugroho", "Budi Santoso | Andi Pratama\nBudi Santoso | Fajar Nugroho", "Andi Pratama | Budi Santoso\nAndi Pratama | Fajar Nugroho\nBudi Santoso | Fajar Nugroho", "Andi Pratama | Andi Pratama"],
    explanation: "Each pair of Jakarta tutors once: b.id > a.id stops pairs repeating or pairing a tutor with themself.",
  },
  {
    kind: "choice",
    prompt: "Why is b.id > a.id used in a self-join that pairs tutors from the same city?",
    options: ["To sort them", "So each pair appears once and nobody is paired with themself", "Because ids must be different types", "It makes the join faster"],
    answer: 1,
    explanation: "Without it you get (A, B), (B, A) and (A, A).",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the name of each tutor who has a free (unbooked) slot of 60 minutes, each once, A to Z.",
    solution: "SELECT DISTINCT t.name FROM tutors t JOIN slots sl ON sl.tutor_id = t.id LEFT JOIN bookings b ON b.slot_id = sl.id WHERE b.id IS NULL AND sl.minutes = 60 ORDER BY t.name;",
    ordered: true,
    variants: ["DELETE FROM slots WHERE tutor_id = 8;"],
    explanation: "Anti-join on bookings, then DISTINCT.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*)\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nJOIN tutor_subjects ts ON ts.tutor_id = sl.tutor_id AND ts.subject_id = b.subject_id;",
    prompt: "This counts bookings whose subject is one the tutor teaches. What does it return?",
    explanation: "All 41: every booking is for a subject its tutor teaches.",
  },
  {
    kind: "multi",
    prompt: "Which return each student who has written a review, once each?",
    options: [
      "SELECT DISTINCT st.name FROM students st JOIN bookings b ON b.student_id = st.id JOIN reviews r ON r.booking_id = b.id;",
      "SELECT st.name FROM students st WHERE EXISTS (SELECT 1 FROM bookings b JOIN reviews r ON r.booking_id = b.id WHERE b.student_id = st.id);",
      "SELECT st.name FROM students st JOIN bookings b ON b.student_id = st.id JOIN reviews r ON r.booking_id = b.id;",
      "SELECT st.name FROM students st LEFT JOIN bookings b ON b.student_id = st.id;",
    ],
    answer: [0, 1],
    explanation: "The plain join repeats students with several reviews; the last lists everyone.",
  },
  {
    kind: "sqlResult",
    code: "SELECT st.name, COALESCE(ref.name, '-') AS ref\nFROM students st\nLEFT JOIN students ref ON ref.id = st.referred_by\nWHERE st.city = 'Bandung'\nORDER BY st.name;",
    options: ["Eka Ramadhan | -\nJoko Setiawan | Farah Hakim\nOki Gunawan | -\nUlfa Siregar | Bella Purnama", "Joko Setiawan | Farah Hakim\nUlfa Siregar | Bella Purnama", "Eka Ramadhan | NULL\nJoko Setiawan | Farah Hakim\nOki Gunawan | NULL\nUlfa Siregar | Bella Purnama", "Eka Ramadhan | -\nJoko Setiawan | -\nOki Gunawan | -\nUlfa Siregar | -"],
    explanation: "LEFT self-join with a fallback.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT st.name\nFROM students st\nWHERE NOT EXISTS (\n  SELECT 1 FROM bookings b\n  WHERE b.student_id = b.id\n);",
    wrongLine: 5,
    fixed: "  WHERE b.student_id = st.id",
    prompt: "This should list students who never booked. Which line is wrong?",
    explanation: "The subquery must refer to the outer student (st.id); as written it never depends on the student.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the name of each tutor and the name of each subject they could teach but don't (every tutor × subject pair with no tutor_subjects row).",
    solution: "SELECT t.name, s.name FROM tutors t CROSS JOIN subjects s WHERE NOT EXISTS (SELECT 1 FROM tutor_subjects ts WHERE ts.tutor_id = t.id AND ts.subject_id = s.id);",
    variants: ["INSERT INTO tutor_subjects VALUES (8, 1);"],
    explanation: "All pairs, minus the ones that exist.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*)\nFROM tutors t\nCROSS JOIN subjects s\nWHERE NOT EXISTS (SELECT 1 FROM tutor_subjects ts WHERE ts.tutor_id = t.id AND ts.subject_id = s.id);",
    explanation: "48 pairs minus the 13 that exist.",
  },
  {
    kind: "choice",
    prompt: "Where should b.status = 'done' go to list every student with their done bookings, if any?",
    options: ["In WHERE", "In the ON of LEFT JOIN bookings b", "In SELECT", "In ORDER BY"],
    answer: 1,
    explanation: "In ON it limits matches; in WHERE it drops students without done bookings.",
  },
  {
    kind: "sqlResult",
    code: "SELECT st.name, b.id\nFROM students st\nLEFT JOIN bookings b ON b.student_id = st.id AND b.status = 'cancelled'\nWHERE st.id IN (11, 12, 20)\nORDER BY st.id, b.id;",
    options: ["Kevin Halim | 14\nKevin Halim | 20\nLaras Utami | 3\nUlfa Siregar | NULL", "Kevin Halim | 14\nKevin Halim | 20\nLaras Utami | 3", "Kevin Halim | 14\nLaras Utami | 3\nUlfa Siregar | NULL", "Ulfa Siregar | NULL"],
    explanation: "Kevin has two cancellations, Laras one, Ulfa none (kept by the left join).",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the name of each student who has booked both Maths (subject 1) and Biology (subject 4).",
    solution: "SELECT st.name FROM students st WHERE EXISTS (SELECT 1 FROM bookings b WHERE b.student_id = st.id AND b.subject_id = 1) AND EXISTS (SELECT 1 FROM bookings b WHERE b.student_id = st.id AND b.subject_id = 4);",
    variants: ["UPDATE bookings SET subject_id = 1 WHERE id = 6;"],
    explanation: "Two EXISTS, one per subject. A single join with subject_id = 1 AND subject_id = 4 can never match one row.",
  },
  {
    kind: "sqlBlanks",
    prompt: "Fill in the gaps: pairs of different students from the same city, each pair once.",
    code: "SELECT a.name, b.name\nFROM students a\nJOIN students b ON b.city = a.city AND b.id [___] a.id;",
    answers: [[">"]],
    explanation: "> (or <) keeps each pair once and skips self-pairs.",
  },
  {
    kind: "sqlResult",
    code: "SELECT s.name, t.name\nFROM subjects s\nLEFT JOIN tutor_subjects ts ON ts.subject_id = s.id\nLEFT JOIN tutors t ON t.id = ts.tutor_id AND t.level = 3\nWHERE s.name = 'Chemistry'\nORDER BY t.name;",
    options: ["Chemistry | Andi Pratama\nChemistry | NULL", "Chemistry | Andi Pratama", "Chemistry | Andi Pratama\nChemistry | Dewi Anggraini", "Chemistry | NULL"],
    explanation: "Dewi teaches Chemistry but isn't level 3, so her tutor columns are NULL; the link row stays. NULLs sort last.",
  },
  {
    kind: "multi",
    prompt: "Which are true about FULL JOIN?",
    options: ["It keeps unmatched rows from both sides", "Unmatched columns are filled with NULL", "It needs an ON or USING", "It's the same as CROSS JOIN"],
    answer: [0, 1, 2],
    explanation: "CROSS JOIN pairs everything; FULL JOIN matches, then adds the leftovers.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT DISTINCT t.name\nFROM tutors t\nJOIN slots sl ON sl.tutor_id = t.id\nJOIN bookings b ON b.slot_id = sl.id\nWHERE b.status = 'done' OR b.status = 'booked' AND t.level = 3;",
    wrongLine: 5,
    fixed: "WHERE (b.status = 'done' OR b.status = 'booked') AND t.level = 3;",
    prompt: "This should list level-3 tutors with a done or booked session. Which line is wrong?",
    explanation: "AND binds first, so every tutor with a done session is listed whatever their level.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*)\nFROM students a\nJOIN students b ON b.referred_by = a.id;",
    prompt: "How many referrals are there? (This counts every pair: referrer, referred.)",
    explanation: "One row per referred student.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the id of each done booking that has a review but no payment.",
    solution: "SELECT b.id FROM bookings b WHERE b.status = 'done' AND EXISTS (SELECT 1 FROM reviews r WHERE r.booking_id = b.id) AND NOT EXISTS (SELECT 1 FROM payments p WHERE p.booking_id = b.id);",
    variants: ["DELETE FROM payments WHERE booking_id = 2;"],
    explanation: "One EXISTS and one NOT EXISTS.",
  },
  {
    kind: "choice",
    prompt: "Which join would you use to list every pair (student, subject), for a sign-up grid?",
    options: ["JOIN … ON", "LEFT JOIN", "CROSS JOIN", "FULL JOIN"],
    answer: 2,
    explanation: "Every combination, no condition.",
  },
  {
    kind: "sqlOrder",
    prompt: "Put the query in order: free slots with their tutor's name.",
    lines: ["SELECT t.name, sl.starts_at", "FROM slots sl", "JOIN tutors t ON t.id = sl.tutor_id", "LEFT JOIN bookings b ON b.slot_id = sl.id", "WHERE b.id IS NULL;"],
    explanation: "Inner join the tutor, left join bookings, keep the unmatched.",
  },
];

export const SQL_CH2: JsChapter = {
  course: COURSE_C,
  chapterTitle: "Chapter 2: Joining Tables",
  dataset: "tutorbook-v1",
  lessons: [P1, P2, P3, P4, P5],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
