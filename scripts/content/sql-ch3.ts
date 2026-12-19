/**
 * Databases: SQL and PostgreSQL from Queries to Advanced — Chapter 3:
 * Aggregation and Grouping (Dec 2026). Built by
 * scripts/setup-fullstack-chapter.ts c3, on the TutorBook practice data
 * (public/sql-datasets/tutorbook-v1.sql).
 */
import { COURSE_C, md, type JsChapter, type JsQuestion, type LessonSource, type PairedLesson } from "./fullstack-quiz";

const TAIL =
  "Do one step, then press **✓ Check step**. Your SQL runs on a fresh copy of the TutorBook data, and what Postgres prints is compared with the *Expected output*. Once it matches, the next step opens and you keep building on the same query.";

// ───────────────────────────────────────────────────────────── Lesson 1

const L1: LessonSource = {
  title: "1. Aggregate Functions",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "So far every query returned rows from the tables. Often you want a **summary** instead: how many bookings, the total paid, the average rating, the cheapest rate. **Aggregate functions** turn many rows into one value.",
      "",
      "**You will learn:**",
      "- `count`, `sum`, `avg`, `min` and `max`",
      "- the difference between `count(*)` and `count(column)`",
      "- how aggregates treat NULL",
      "- `count(DISTINCT …)`"
    ),
    md("## Many rows in, one row out", "", "An aggregate reads every row that passes `WHERE` and returns a single row."),
    { kind: "sqlExample", code: "SELECT count(*) AS payments, sum(amount) AS total, min(amount) AS smallest, max(amount) AS largest\nFROM payments;" },
    {
      kind: "sqlExample",
      lead: "`avg` gives a decimal number with many places; round it for people to read.",
      code: "SELECT avg(stars) AS raw, round(avg(stars), 2) AS rounded\nFROM reviews;",
    },
    md(
      "## count(*) vs count(column)",
      "",
      "`count(*)` counts **rows**. `count(column)` counts rows where that column **isn't NULL**. Every aggregate except `count(*)` skips NULLs: the average of 4, NULL and 2 is 3, not 2."
    ),
    { kind: "sqlExample", code: "SELECT count(*) AS students, count(email) AS with_email, count(grade) AS with_grade\nFROM students;" },
    { kind: "sqlExample", lead: "`count(DISTINCT column)` counts the different non-NULL values:", code: "SELECT count(city) AS cities_given, count(DISTINCT city) AS different_cities\nFROM students;" },
    {
      kind: "sqlMistake",
      title: "Mixing aggregates with plain columns",
      code: "SELECT name, max(rate)\nFROM tutors;",
      explain: "`max(rate)` is one value for the whole table, but `name` is one value per row: Postgres can't put 8 names next to one maximum, and refuses. To get *who* has the highest rate, sort and limit (or use a subquery, chapter 4).",
      fix: "SELECT name, rate\nFROM tutors\nORDER BY rate DESC\nLIMIT 1;",
    },
    md("## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "November in numbers",
      intro: "Summarise the payments made in November 2026. " + TAIL,
      starterCode: "SELECT amount\nFROM payments\nWHERE paid_on BETWEEN '2026-11-01' AND '2026-11-30';\n",
      steps: [
        {
          title: "How many",
          instructions: "Replace `amount` with `count(*) AS payments`.",
          hints: ["One aggregate in SELECT.", "SELECT count(*) AS payments"],
          solution: "SELECT count(*) AS payments\nFROM payments\nWHERE paid_on BETWEEN '2026-11-01' AND '2026-11-30';\n",
        },
        {
          title: "How much",
          instructions: "Add `sum(amount) AS total` after the count.",
          hints: ["Separate with a comma.", "SELECT count(*) AS payments, sum(amount) AS total"],
          solution: "SELECT count(*) AS payments, sum(amount) AS total\nFROM payments\nWHERE paid_on BETWEEN '2026-11-01' AND '2026-11-30';\n",
        },
        {
          title: "On average",
          instructions: "Add a third column `average`: the average amount, rounded to whole rupiah (`round(…)` with no places).",
          hints: ["round(avg(amount))", "…, round(avg(amount)) AS average"],
          solution: "SELECT count(*) AS payments, sum(amount) AS total, round(avg(amount)) AS average\nFROM payments\nWHERE paid_on BETWEEN '2026-11-01' AND '2026-11-30';\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "How many students have a city recorded, and how many different cities is that? Two columns.",
      starterCode: "SELECT count(*)\nFROM students;\n",
      solution: "SELECT count(city) AS with_city, count(DISTINCT city) AS cities\nFROM students;",
    },
    md(
      "## Summary",
      "",
      "- `count`, `sum`, `avg`, `min`, `max` turn many rows into one.",
      "- `count(*)` counts rows; `count(col)` counts non-NULL values; other aggregates skip NULLs too.",
      "- `count(DISTINCT col)` counts different values.",
      "- Without grouping, you can't select plain columns next to aggregates."
    ),
  ],
};

const P1: PairedLesson = {
  lesson: L1,
  warmup: [
    {
      kind: "sqlValue",
      code: "SELECT max(rate) FROM tutors;",
      explanation: "Andi's 175 is the highest rate.",
      hints: ["max picks the largest.", "The rates go up to 175."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(email) FROM students;",
      prompt: "22 students, 3 without an email. What does this return?",
      explanation: "count(email) skips the NULLs: 19.",
      hints: ["count(column) skips NULL.", "22 − 3."],
    },
    {
      kind: "choice",
      prompt: "What's the average of 4, NULL and 2 in SQL?",
      options: ["2", "3", "NULL", "6"],
      answer: 1,
      explanation: "NULL is skipped: (4 + 2) / 2.",
      hints: ["Aggregates skip NULL.", "Two values."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(DISTINCT method) FROM payments;",
      explanation: "transfer, e-wallet and cash.",
      hints: ["Different values only.", "How do people pay?"],
    },
  ],
  check: [
    {
      kind: "sqlValue",
      code: "SELECT min(joined_on) FROM tutors;",
      explanation: "The earliest date: Andi joined first.",
    },
    {
      kind: "sqlResult",
      code: "SELECT count(*), count(city), count(DISTINCT city)\nFROM students;",
      options: ["22 | 20 | 5", "22 | 22 | 5", "20 | 20 | 5", "22 | 20 | 20"],
      explanation: "Rows, non-NULL cities, different cities.",
    },
    {
      kind: "sqlMistake",
      code: "SELECT city, count(*)\nFROM tutors;",
      wrongLine: 1,
      fixed: "SELECT count(*)",
      prompt: "This should count the tutors. Which line is wrong?",
      explanation: "A plain column next to an aggregate, without GROUP BY, is an error.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns the total amount paid by e-wallet (one value).",
      solution: "SELECT sum(amount) FROM payments WHERE method = 'e-wallet';",
      variants: ["UPDATE payments SET method = 'e-wallet' WHERE id = 1;"],
      explanation: "WHERE first, then sum what's left.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns two columns: the lowest and the highest star rating in the reviews.",
      solution: "SELECT min(stars), max(stars) FROM reviews;",
      variants: ["UPDATE reviews SET stars = 1 WHERE id = 1;"],
      explanation: "Two aggregates side by side are fine.",
    },
    {
      kind: "multi",
      prompt: "Which return 22 on the students table?",
      options: ["count(*)", "count(id)", "count(email)", "count(name)"],
      answer: [0, 1, 3],
      explanation: "id and name are never NULL; email sometimes is.",
    },
    {
      kind: "sqlValue",
      code: "SELECT round(avg(rate), 1) FROM tutors WHERE level = 2;",
      explanation: "(120 + 110 + 130 + 95) / 4 = 113.75, rounded to 113.8.",
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: how many different students have booked.",
      code: "SELECT count([___] student_id)\nFROM [___];",
      answers: [["DISTINCT", "distinct"], ["bookings"]],
      explanation: "Each student once.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 2

const L2: LessonSource = {
  title: "2. GROUP BY",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "One total for everything is rarely enough. You want *bookings per tutor*, *revenue per month*, *students per city*. `GROUP BY` splits the rows into groups and runs the aggregates once per group.",
      "",
      "**You will learn:**",
      "- `GROUP BY` one or more columns",
      "- the rule: every selected column is grouped or aggregated",
      "- sorting groups by their aggregate",
      "- grouping by an expression, such as the month"
    ),
    md("## One row per group", "", "Rows with the same value of the `GROUP BY` columns form one group; the result has one row per group."),
    { kind: "sqlExample", code: "SELECT city, count(*) AS tutors\nFROM tutors\nGROUP BY city\nORDER BY city;" },
    { kind: "sqlExample", lead: "Order by the aggregate to rank the groups:", code: "SELECT status, count(*) AS bookings\nFROM bookings\nGROUP BY status\nORDER BY bookings DESC;" },
    md(
      "## The rule",
      "",
      "Every column in `SELECT` must be either **in the GROUP BY** or **inside an aggregate**. A group of three Jakarta tutors has one city, but three names: which name should Postgres show?"
    ),
    {
      kind: "sqlMistake",
      title: "A column that isn't grouped",
      code: "SELECT city, name, count(*)\nFROM tutors\nGROUP BY city;",
      explain: "`name` differs within a city, so the group has no single name. Either group by it too (one row per city and name, which counts nothing useful), or aggregate it, for example `string_agg(name, ', ')` (lesson 5).",
      fix: "SELECT city, count(*)\nFROM tutors\nGROUP BY city\nORDER BY city;",
    },
    md("## Several columns, and expressions", "", "`GROUP BY a, b` makes one group per combination. You can also group by an expression: `date_trunc('month', paid_on)` puts all of a month's payments together."),
    { kind: "sqlExample", code: "SELECT date_trunc('month', paid_on)::date AS month, count(*) AS payments, sum(amount) AS total\nFROM payments\nGROUP BY month\nORDER BY month;" },
    md("`::date` converts the result to a plain date (date_trunc returns a timestamp). Postgres lets `GROUP BY` and `ORDER BY` use an output alias such as `month`.", "", "## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "Payment methods",
      intro: "Find out how students like to pay. " + TAIL,
      starterCode: "SELECT method, amount\nFROM payments\nORDER BY method;\n",
      steps: [
        {
          title: "One row per method",
          instructions: "Group by `method` and show `count(*) AS payments` in place of `amount`.",
          hints: ["GROUP BY method goes before ORDER BY.", "SELECT method, count(*) AS payments … GROUP BY method"],
          solution: "SELECT method, count(*) AS payments\nFROM payments\nGROUP BY method\nORDER BY method;\n",
        },
        {
          title: "And the totals",
          instructions: "Add `sum(amount) AS total`.",
          hints: ["Another aggregate.", "…, sum(amount) AS total"],
          solution: "SELECT method, count(*) AS payments, sum(amount) AS total\nFROM payments\nGROUP BY method\nORDER BY method;\n",
        },
        {
          title: "Biggest first",
          instructions: "Sort by the total, largest first.",
          hints: ["ORDER BY the alias.", "ORDER BY total DESC"],
          solution: "SELECT method, count(*) AS payments, sum(amount) AS total\nFROM payments\nGROUP BY method\nORDER BY total DESC;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "How many students are in each grade? Show `grade` and the count, by grade.",
      starterCode: "SELECT grade\nFROM students;\n",
      solution: "SELECT grade, count(*) AS students\nFROM students\nGROUP BY grade\nORDER BY grade;",
    },
    md(
      "## Summary",
      "",
      "- `GROUP BY cols` makes one result row per group; aggregates run per group.",
      "- Every selected column is grouped or aggregated.",
      "- Group by several columns for combinations, or by an expression such as `date_trunc('month', d)`.",
      "- NULLs form a group of their own."
    ),
  ],
};

const P2: PairedLesson = {
  lesson: L2,
  warmup: [
    {
      kind: "sqlResult",
      code: "SELECT level, count(*)\nFROM tutors\nGROUP BY level\nORDER BY level;",
      options: ["1 | 2\n2 | 4\n3 | 2", "1 | 2\n2 | 4", "2 | 1\n4 | 2\n2 | 3", "8"],
      explanation: "Two level-1, four level-2, two level-3 tutors.",
      hints: ["One row per level.", "Count the tutors at each level."],
    },
    {
      kind: "choice",
      prompt: "With GROUP BY city, which SELECT is allowed?",
      options: ["SELECT city, name", "SELECT city, count(*)", "SELECT name, count(*)", "SELECT *"],
      answer: 1,
      explanation: "city is grouped; count(*) is an aggregate.",
      hints: ["Grouped or aggregated.", "name isn't either."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM bookings\nWHERE status = 'done';",
      prompt: "How many done bookings are there? (A plain count, as a warm-up for grouping.)",
      explanation: "22 done.",
      hints: ["count(*) with a WHERE.", "More than 20."],
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: the number of slots per length.",
      code: "SELECT minutes, count(*)\nFROM slots\n[___] [___] minutes;",
      answers: [["GROUP", "group"], ["BY", "by"]],
      explanation: "GROUP BY minutes.",
      hints: ["Two words.", "GROUP BY."],
    },
  ],
  check: [
    {
      kind: "sqlResult",
      code: "SELECT status, count(*)\nFROM bookings\nGROUP BY status\nORDER BY count(*) DESC;",
      options: ["done | 22\nbooked | 14\ncancelled | 5", "booked | 14\ncancelled | 5\ndone | 22", "done | 22", "cancelled | 5\nbooked | 14\ndone | 22"],
      explanation: "Largest group first.",
    },
    {
      kind: "sqlMistake",
      code: "SELECT method, paid_on, sum(amount)\nFROM payments\nGROUP BY method\nORDER BY method;",
      wrongLine: 1,
      fixed: "SELECT method, sum(amount)",
      prompt: "This should give the total per method. Which line is wrong?",
      explanation: "paid_on is neither grouped nor aggregated.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns each city with the number of students who live there (two columns). Leave out students with no city.",
      solution: "SELECT city, count(*) FROM students WHERE city IS NOT NULL GROUP BY city;",
      variants: ["UPDATE students SET city = 'Bandung' WHERE id = 1;"],
      explanation: "WHERE removes the NULL group before grouping.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns, for each tutor_id in slots, the number of slots and the total minutes offered (three columns).",
      solution: "SELECT tutor_id, count(*), sum(minutes) FROM slots GROUP BY tutor_id;",
      variants: ["DELETE FROM slots WHERE id = 2;"],
      explanation: "Two aggregates per group.",
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM (SELECT city, level FROM tutors GROUP BY city, level) g;",
      prompt: "How many different (city, level) combinations do the tutors have? Type what this returns.",
      explanation: "One group per combination that occurs.",
    },
    {
      kind: "sqlResult",
      code: "SELECT grade, count(*)\nFROM students\nWHERE grade >= 11 OR grade IS NULL\nGROUP BY grade\nORDER BY grade;",
      options: ["11 | 4\n12 | 4\nNULL | 1", "11 | 4\n12 | 4", "NULL | 1\n11 | 4\n12 | 4", "11 | 4\n12 | 4\n0 | 1"],
      explanation: "NULL forms its own group, sorted last.",
    },
    {
      kind: "choice",
      prompt: "What does GROUP BY date_trunc('month', paid_on) do?",
      options: ["Sorts by month", "Makes one group per calendar month", "Removes the day from every row permanently", "Fails: you can't group by an expression"],
      answer: 1,
      explanation: "Rows with the same truncated date share a group.",
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: the busiest status first.",
      code: "SELECT status, count(*) AS n\nFROM bookings\nGROUP BY [___]\nORDER BY [___] DESC;",
      answers: [["status"], ["n", "count(*)"]],
      explanation: "Group by status; sort by the count (alias or expression).",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 3

const L3: LessonSource = {
  title: "3. Filtering Groups with HAVING",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "*Tutors with more than 5 bookings. Months where revenue passed a million. Students who cancelled twice.* These filter on an aggregate, which `WHERE` can't do: it runs before the groups exist. `HAVING` filters the groups.",
      "",
      "**You will learn:**",
      "- `HAVING`, and how it differs from `WHERE`",
      "- the order a query is really carried out in",
      "- using both in one query"
    ),
    md(
      "## WHERE before, HAVING after",
      "",
      "Postgres works through a query in this order, not the order you write it:",
      "",
      "1. `FROM` and joins: build the rows",
      "2. `WHERE`: drop rows",
      "3. `GROUP BY`: form groups",
      "4. `HAVING`: drop groups",
      "5. `SELECT`: compute the output columns",
      "6. `ORDER BY`, then `LIMIT`",
      "",
      "So `WHERE` can't see `count(*)`, and `HAVING` can."
    ),
    { kind: "sqlExample", code: "SELECT student_id, count(*) AS bookings\nFROM bookings\nGROUP BY student_id\nHAVING count(*) >= 3\nORDER BY bookings DESC, student_id;" },
    {
      kind: "sqlMistake",
      title: "An aggregate in WHERE",
      code: "SELECT student_id, count(*)\nFROM bookings\nWHERE count(*) >= 3\nGROUP BY student_id;",
      explain: "When `WHERE` runs, no groups exist yet, so there's nothing to count. Conditions on aggregates go in `HAVING`.",
      fix: "SELECT student_id, count(*)\nFROM bookings\nGROUP BY student_id\nHAVING count(*) >= 3\nORDER BY student_id;",
    },
    md("## Both together", "", "Use `WHERE` for conditions on single rows (it's also faster: fewer rows to group), and `HAVING` for conditions on the group."),
    { kind: "sqlExample", code: "-- Students with two or more cancelled bookings\nSELECT student_id, count(*) AS cancelled\nFROM bookings\nWHERE status = 'cancelled'\nGROUP BY student_id\nHAVING count(*) >= 2;" },
    md("## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "Busy tutors",
      intro: "Which tutors are busiest? Count bookings per tutor, then keep the busy ones. " + TAIL,
      starterCode: "SELECT sl.tutor_id, b.id\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nORDER BY sl.tutor_id;\n",
      steps: [
        {
          title: "Bookings per tutor",
          instructions: "Group by `sl.tutor_id` and show `count(*) AS bookings` in place of `b.id`.",
          hints: ["GROUP BY sl.tutor_id", "SELECT sl.tutor_id, count(*) AS bookings"],
          solution: "SELECT sl.tutor_id, count(*) AS bookings\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nGROUP BY sl.tutor_id\nORDER BY sl.tutor_id;\n",
        },
        {
          title: "Not cancelled",
          instructions: "Only count bookings that weren't cancelled.",
          hints: ["A condition on single rows: WHERE.", "WHERE b.status <> 'cancelled'"],
          solution: "SELECT sl.tutor_id, count(*) AS bookings\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nWHERE b.status <> 'cancelled'\nGROUP BY sl.tutor_id\nORDER BY sl.tutor_id;\n",
        },
        {
          title: "The busy ones",
          instructions: "Keep only tutors with at least 6 such bookings.",
          hints: ["A condition on the group: HAVING.", "HAVING count(*) >= 6"],
          solution: "SELECT sl.tutor_id, count(*) AS bookings\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nWHERE b.status <> 'cancelled'\nGROUP BY sl.tutor_id\nHAVING count(*) >= 6\nORDER BY sl.tutor_id;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "Which payment methods brought in more than 1,000,000 in total? Show the method and its total.",
      starterCode: "SELECT method, sum(amount)\nFROM payments\nGROUP BY method;\n",
      solution: "SELECT method, sum(amount) AS total\nFROM payments\nGROUP BY method\nHAVING sum(amount) > 1000000;",
    },
    md(
      "## Summary",
      "",
      "- `WHERE` filters rows before grouping; `HAVING` filters groups after.",
      "- Aggregates can't appear in `WHERE`.",
      "- Order of work: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT."
    ),
  ],
};

const P3: PairedLesson = {
  lesson: L3,
  warmup: [
    {
      kind: "choice",
      prompt: "Where does count(*) >= 3 go to keep students with three or more bookings?",
      options: ["WHERE", "HAVING", "ORDER BY", "SELECT"],
      answer: 1,
      explanation: "It's a condition on a group.",
      hints: ["Does WHERE see groups?", "HAVING."],
    },
    {
      kind: "sqlOrder",
      prompt: "Put the clauses in the order you write them.",
      lines: ["SELECT method, sum(amount)", "FROM payments", "WHERE paid_on >= '2026-11-15'", "GROUP BY method", "HAVING sum(amount) > 300000;"],
      explanation: "WHERE before GROUP BY, HAVING after.",
      hints: ["WHERE comes right after FROM.", "HAVING comes right after GROUP BY."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM (\n  SELECT student_id FROM bookings\n  GROUP BY student_id\n  HAVING count(*) >= 3\n) busy;",
      prompt: "How many students have 3 or more bookings? Type what this returns.",
      explanation: "The inner query keeps the busy students; the outer one counts them.",
      hints: ["The inner query has one row per busy student.", "count(*) counts those rows."],
    },
    {
      kind: "choice",
      prompt: "Which runs first?",
      options: ["HAVING", "WHERE", "SELECT", "ORDER BY"],
      answer: 1,
      explanation: "WHERE filters rows before any grouping.",
      hints: ["Rows before groups.", "WHERE."],
    },
  ],
  check: [
    {
      kind: "sqlResult",
      code: "SELECT student_id, count(*)\nFROM bookings\nWHERE status = 'cancelled'\nGROUP BY student_id\nHAVING count(*) >= 2\nORDER BY student_id;",
      options: ["11 | 2\n15 | 2", "11 | 2", "15 | 2", "12 | 1\n11 | 2\n15 | 2"],
      explanation: "Kevin (11) and Oki (15) each cancelled twice.",
    },
    {
      kind: "sqlMistake",
      code: "SELECT method, sum(amount)\nFROM payments\nGROUP BY method\nHAVING count(*) > 1000000;",
      wrongLine: 4,
      fixed: "HAVING sum(amount) > 1000000;",
      prompt: "This should list the methods that brought in more than 1,000,000. Which line is wrong?",
      explanation: "count(*) counts payments; the money is sum(amount).",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns each subject_id with at least 8 bookings, and its number of bookings.",
      solution: "SELECT subject_id, count(*) FROM bookings GROUP BY subject_id HAVING count(*) >= 8;",
      variants: ["UPDATE bookings SET subject_id = 3 WHERE id IN (1, 2, 3, 4, 5);"],
      explanation: "Group, count, keep the big groups.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns each review stars value (1–5) that was given by at least 3 reviews whose comment isn't NULL, with that number (two columns).",
      solution: "SELECT stars, count(*) FROM reviews WHERE comment IS NOT NULL GROUP BY stars HAVING count(*) >= 3;",
      variants: ["UPDATE reviews SET comment = NULL WHERE id IN (6, 7, 8);"],
      explanation: "WHERE on the comment (rows), HAVING on the count (groups).",
    },
    {
      kind: "multi",
      prompt: "Which conditions could go in HAVING?",
      options: ["count(*) > 2", "sum(amount) >= 500000", "avg(stars) < 4", "status = 'done' (status not grouped)"],
      answer: [0, 1, 2],
      explanation: "HAVING sees groups: aggregates and grouped columns. A plain column that isn't grouped belongs in WHERE.",
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM (\n  SELECT sl.tutor_id\n  FROM bookings b JOIN slots sl ON sl.id = b.slot_id\n  GROUP BY sl.tutor_id\n  HAVING count(*) > 5\n) t;",
      prompt: "How many tutors have more than 5 bookings? Type what this returns.",
      explanation: "Count the groups that pass HAVING.",
    },
    {
      kind: "choice",
      prompt: "Why put row conditions in WHERE rather than HAVING when both would work?",
      options: ["HAVING can't compare text", "WHERE drops rows before grouping, so there's less to group", "WHERE sorts the rows", "There's no difference at all"],
      answer: 1,
      explanation: "Same result, less work.",
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: months with more than 5 payments.",
      code: "SELECT date_trunc('month', paid_on) AS month, count(*)\nFROM payments\nGROUP BY month\n[___] count(*) [___] 5;",
      answers: [["HAVING", "having"], [">"]],
      explanation: "HAVING count(*) > 5.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 4

const L4: LessonSource = {
  title: "4. Aggregating Across Joins",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "Real reports group by names, not ids: *bookings per tutor name, revenue per subject*. That means joining, then grouping. Two traps wait here: groups that vanish because nothing matched, and totals that double because a join repeated rows.",
      "",
      "**You will learn:**",
      "- grouping joined rows",
      "- `LEFT JOIN` plus `count(column)` to keep zeros",
      "- spotting and avoiding double counting"
    ),
    { kind: "sqlExample", code: "SELECT s.name AS subject, count(*) AS bookings\nFROM bookings b\nJOIN subjects s ON s.id = b.subject_id\nGROUP BY s.name\nORDER BY bookings DESC, subject;" },
    md(
      "## Keeping the zeros",
      "",
      "Count bookings per tutor with an inner join and Lina disappears: she has no bookings, so no rows. Use `LEFT JOIN`, and count a column from the right side: `count(b.id)` skips the NULL, giving 0. `count(*)` would count her one NULL row as 1."
    ),
    { kind: "sqlExample", code: "SELECT t.name, count(b.id) AS bookings\nFROM tutors t\nLEFT JOIN slots sl ON sl.tutor_id = t.id\nLEFT JOIN bookings b ON b.slot_id = sl.id\nGROUP BY t.name\nORDER BY bookings, t.name;" },
    md("Group by the tutor's `id` if two tutors might share a name; Postgres then lets you select any column of `tutors`, because the id decides them all."),
    {
      kind: "sqlMistake",
      title: "Double counting",
      code: "-- Revenue and number of subjects per tutor\nSELECT t.name, sum(p.amount) AS revenue, count(ts.subject_id) AS subjects\nFROM tutors t\nJOIN slots sl ON sl.tutor_id = t.id\nJOIN bookings b ON b.slot_id = sl.id\nJOIN payments p ON p.booking_id = b.id\nJOIN tutor_subjects ts ON ts.tutor_id = t.id\nWHERE t.id = 5\nGROUP BY t.name;",
      explain: "Andi teaches 3 subjects, so every payment row is repeated three times: once per subject. The revenue is tripled, and *subjects* counts payments × subjects. Two independent one-to-many joins multiply. Aggregate each in its own subquery (chapter 4), or here, count subjects separately.",
      fix: "SELECT t.name, sum(p.amount) AS revenue,\n  (SELECT count(*) FROM tutor_subjects ts WHERE ts.tutor_id = t.id) AS subjects\nFROM tutors t\nJOIN slots sl ON sl.tutor_id = t.id\nJOIN bookings b ON b.slot_id = sl.id\nJOIN payments p ON p.booking_id = b.id\nWHERE t.id = 5\nGROUP BY t.id, t.name;",
    },
    md("## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "Revenue per tutor",
      intro: "Build the revenue report: every tutor, with what they've been paid. " + TAIL,
      starterCode: "SELECT t.name, p.amount\nFROM tutors t\nJOIN slots sl ON sl.tutor_id = t.id\nJOIN bookings b ON b.slot_id = sl.id\nJOIN payments p ON p.booking_id = b.id\nORDER BY t.name;\n",
      steps: [
        {
          title: "One row per tutor",
          instructions: "Group by `t.name` and show `sum(p.amount) AS revenue`.",
          hints: ["GROUP BY t.name before ORDER BY.", "SELECT t.name, sum(p.amount) AS revenue"],
          solution: "SELECT t.name, sum(p.amount) AS revenue\nFROM tutors t\nJOIN slots sl ON sl.tutor_id = t.id\nJOIN bookings b ON b.slot_id = sl.id\nJOIN payments p ON p.booking_id = b.id\nGROUP BY t.name\nORDER BY t.name;\n",
        },
        {
          title: "Every tutor",
          instructions: "Tutors without payments are missing. Make all three joins `LEFT JOIN`s.",
          hints: ["An inner join anywhere in the chain drops them again.", "LEFT JOIN slots … LEFT JOIN bookings … LEFT JOIN payments …"],
          solution: "SELECT t.name, sum(p.amount) AS revenue\nFROM tutors t\nLEFT JOIN slots sl ON sl.tutor_id = t.id\nLEFT JOIN bookings b ON b.slot_id = sl.id\nLEFT JOIN payments p ON p.booking_id = b.id\nGROUP BY t.name\nORDER BY t.name;\n",
        },
        {
          title: "Zero, not blank",
          instructions: "Lina's revenue shows as NULL (sum of nothing). Show 0 instead with `COALESCE`, and sort by revenue, highest first.",
          hints: ["COALESCE(sum(p.amount), 0) AS revenue", "ORDER BY revenue DESC"],
          solution: "SELECT t.name, COALESCE(sum(p.amount), 0) AS revenue\nFROM tutors t\nLEFT JOIN slots sl ON sl.tutor_id = t.id\nLEFT JOIN bookings b ON b.slot_id = sl.id\nLEFT JOIN payments p ON p.booking_id = b.id\nGROUP BY t.name\nORDER BY revenue DESC;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "For every student, show their name and how many bookings they have, including 0. Most bookings first, then name.",
      starterCode: "SELECT st.name\nFROM students st;\n",
      solution: "SELECT st.name, count(b.id) AS bookings\nFROM students st\nLEFT JOIN bookings b ON b.student_id = st.id\nGROUP BY st.id, st.name\nORDER BY bookings DESC, st.name;",
    },
    md(
      "## Summary",
      "",
      "- Join, then group by the names you want to show (or by the id, for safety).",
      "- To keep groups with nothing: `LEFT JOIN` and `count(right.id)`; `COALESCE(sum(…), 0)`.",
      "- Two independent one-to-many joins multiply rows: sums and counts come out too big."
    ),
  ],
};

const P4: PairedLesson = {
  lesson: L4,
  warmup: [
    {
      kind: "sqlResult",
      code: "SELECT t.name, count(b.id)\nFROM tutors t\nLEFT JOIN slots sl ON sl.tutor_id = t.id\nLEFT JOIN bookings b ON b.slot_id = sl.id\nWHERE t.id = 8\nGROUP BY t.name;",
      options: ["Lina Hartono | 0", "Lina Hartono | 9", "Lina Hartono | 1", "(no rows)"],
      explanation: "Her 9 slots give 9 rows, all with b.id NULL: count(b.id) is 0.",
      hints: ["count(column) skips NULL.", "No bookings."],
    },
    {
      kind: "choice",
      prompt: "After a LEFT JOIN, which counts 0 for a row with no match?",
      options: ["count(*)", "count(right_table.id)", "sum(*)", "count(1)"],
      answer: 1,
      explanation: "count(*) counts the row itself.",
      hints: ["Which one skips NULLs?", "count of a column."],
    },
    {
      kind: "sqlValue",
      code: "SELECT count(*)\nFROM bookings b\nJOIN subjects s ON s.id = b.subject_id\nWHERE s.name = 'Python';",
      explanation: "Python bookings.",
      hints: ["Join, then filter by name.", "Count the rows."],
    },
    {
      kind: "choice",
      prompt: "A tutor teaches 2 subjects and has 4 payments. Join tutors to both tutor_subjects and payments: how many rows for the tutor?",
      options: ["4", "6", "8", "2"],
      answer: 2,
      explanation: "Each payment pairs with each subject: 4 × 2.",
      hints: ["Two independent lists multiply.", "4 × 2."],
    },
  ],
  check: [
    {
      kind: "sqlResult",
      code: "SELECT s.name, count(b.id)\nFROM subjects s\nLEFT JOIN bookings b ON b.subject_id = s.id AND b.status = 'cancelled'\nGROUP BY s.name\nORDER BY s.name;",
      options: ["Biology | 2\nChemistry | 0\nEnglish | 2\nMaths | 0\nPhysics | 0\nPython | 1", "Biology | 2\nEnglish | 2\nPython | 1", "Biology | 2\nChemistry | 1\nEnglish | 2\nMaths | 1\nPhysics | 1\nPython | 1", "Biology | 5"],
      explanation: "Cancellations per subject, with zeros kept by the LEFT JOIN and count(b.id).",
    },
    {
      kind: "sqlMistake",
      code: "SELECT st.name, count(*) AS bookings\nFROM students st\nLEFT JOIN bookings b ON b.student_id = st.id\nGROUP BY st.name\nORDER BY bookings, st.name;",
      wrongLine: 1,
      fixed: "SELECT st.name, count(b.id) AS bookings",
      prompt: "Students who never booked should show 0. Which line is wrong?",
      explanation: "count(*) counts their one unmatched row as 1.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns each subject's name and the total paid for bookings of that subject (two columns; only subjects with payments).",
      solution: "SELECT s.name, sum(p.amount) FROM payments p JOIN bookings b ON b.id = p.booking_id JOIN subjects s ON s.id = b.subject_id GROUP BY s.name;",
      variants: ["UPDATE payments SET amount = 1 WHERE id = 1;"],
      explanation: "payments → bookings → subjects, grouped by subject.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns every tutor's name and their number of slots that nobody booked (0 if none), two columns.",
      solution: "SELECT t.name, count(sl.id) FROM tutors t LEFT JOIN slots sl ON sl.tutor_id = t.id AND NOT EXISTS (SELECT 1 FROM bookings b WHERE b.slot_id = sl.id) GROUP BY t.id, t.name;",
      variants: ["DELETE FROM slots WHERE tutor_id = 4 AND id NOT IN (SELECT slot_id FROM bookings);"],
      explanation: "Keep every tutor; count only free slots. (Several shapes work; the grader compares rows.)",
    },
    {
      kind: "sqlValue",
      code: "SELECT sum(p.amount)\nFROM tutors t\nJOIN tutor_subjects ts ON ts.tutor_id = t.id\nJOIN slots sl ON sl.tutor_id = t.id\nJOIN bookings b ON b.slot_id = sl.id\nJOIN payments p ON p.booking_id = b.id\nWHERE t.id = 1;",
      prompt: "Rina has been paid 225000 in total, and teaches 2 subjects. What does this (flawed) query return?",
      explanation: "Each payment appears once per subject: 225000 × 2.",
    },
    {
      kind: "multi",
      prompt: "Which give every tutor's revenue, 0 for tutors never paid?",
      options: [
        "COALESCE(sum(p.amount), 0) with LEFT JOINs all the way to payments",
        "sum(p.amount) with inner joins",
        "count(p.id) with LEFT JOINs",
        "COALESCE(sum(p.amount), 0) with an inner join to payments",
      ],
      answer: [0],
      explanation: "Inner joins drop unpaid tutors; count(p.id) counts payments, not money.",
    },
    {
      kind: "sqlResult",
      code: "SELECT t.city, count(DISTINCT b.student_id)\nFROM tutors t\nJOIN slots sl ON sl.tutor_id = t.id\nJOIN bookings b ON b.slot_id = sl.id\nGROUP BY t.city\nORDER BY t.city;",
      options: ["Bandung | 6\nJakarta | 13\nSurabaya | 6\nYogyakarta | 7", "Bandung | 7\nJakarta | 20\nSurabaya | 7\nYogyakarta | 7", "Jakarta | 13", "Bandung | 6\nJakarta | 13\nSurabaya | 6"],
      explanation: "Different students per tutor city: DISTINCT stops repeat bookings counting twice.",
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: every student and their number of payments, 0 included.",
      code: "SELECT st.name, count([___])\nFROM students st\n[___] JOIN bookings b ON b.student_id = st.id\nLEFT JOIN payments p ON p.booking_id = b.id\nGROUP BY st.id, st.name;",
      answers: [["p.id"], ["LEFT", "left"]],
      explanation: "LEFT JOIN all the way; count a payment column.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Lesson 5

const L5: LessonSource = {
  title: "5. Conditional Aggregates and Lists",
  blocks: [
    md(
      "## Why this lesson",
      "",
      "A dashboard row often has several counts side by side: done, upcoming and cancelled bookings per tutor. You could run three queries, or count conditionally in one. PostgreSQL also builds lists for you: every tutor's subjects, comma-separated, in one cell.",
      "",
      "**You will learn:**",
      "- `count(*) FILTER (WHERE …)` and the portable `sum(CASE …)`",
      "- percentages from aggregates",
      "- `string_agg` and `array_agg`"
    ),
    md("## FILTER", "", "`aggregate FILTER (WHERE condition)` only feeds the matching rows to that one aggregate. Other columns of the same query see every row."),
    { kind: "sqlExample", code: "SELECT sl.tutor_id,\n  count(*) FILTER (WHERE b.status = 'done') AS done,\n  count(*) FILTER (WHERE b.status = 'booked') AS upcoming,\n  count(*) FILTER (WHERE b.status = 'cancelled') AS cancelled\nFROM bookings b\nJOIN slots sl ON sl.id = b.slot_id\nGROUP BY sl.tutor_id\nORDER BY sl.tutor_id;" },
    md("`FILTER` is PostgreSQL (and SQLite). In other databases you'll see the same thing written with `CASE`: `sum(CASE WHEN b.status = 'done' THEN 1 ELSE 0 END)`.", "", "## Percentages"),
    {
      kind: "sqlMistake",
      title: "A percentage that's always 0",
      code: "SELECT count(*) FILTER (WHERE status = 'cancelled') * 100 / count(*) AS pct_cancelled_wrong,\n       count(*) FILTER (WHERE status = 'cancelled') / count(*) AS share\nFROM bookings;",
      explain: "`count` returns whole numbers, so `5 / 41` is integer division: 0. Multiply by `100.0` (a decimal) **first**, then divide and round.",
      fix: "SELECT round(count(*) FILTER (WHERE status = 'cancelled') * 100.0 / count(*), 1) AS pct_cancelled\nFROM bookings;",
    },
    md("## Lists", "", "`string_agg(text, separator ORDER BY …)` joins a group's values into one text. `array_agg` makes a Postgres array instead."),
    { kind: "sqlExample", code: "SELECT t.name, string_agg(s.name, ', ' ORDER BY s.name) AS teaches\nFROM tutors t\nJOIN tutor_subjects ts ON ts.tutor_id = t.id\nJOIN subjects s ON s.id = ts.subject_id\nGROUP BY t.name\nORDER BY t.name;" },
    md("## Guided exercise"),
    {
      kind: "sqlGuided",
      title: "A student dashboard",
      intro: "One row per student with the numbers the app shows on their dashboard. " + TAIL,
      starterCode: "SELECT b.student_id, count(*) AS total\nFROM bookings b\nGROUP BY b.student_id\nORDER BY b.student_id;\n",
      steps: [
        {
          title: "Done sessions",
          instructions: "Add a column `done`: the student's bookings with status `done`, counted with `FILTER`.",
          hints: ["count(*) FILTER (WHERE …)", "count(*) FILTER (WHERE b.status = 'done') AS done"],
          codeChecks: [{ pattern: "FILTER", message: "Use FILTER (WHERE …)." }],
          solution: "SELECT b.student_id, count(*) AS total,\n  count(*) FILTER (WHERE b.status = 'done') AS done\nFROM bookings b\nGROUP BY b.student_id\nORDER BY b.student_id;\n",
        },
        {
          title: "Their subjects",
          instructions: "Add `subjects`: the different subject ids they've booked, as a list sorted by id, with `string_agg(DISTINCT b.subject_id::text, ',' ORDER BY b.subject_id::text)`.",
          hints: ["string_agg needs text: subject_id::text.", "string_agg(DISTINCT b.subject_id::text, ',' ORDER BY b.subject_id::text) AS subjects"],
          solution: "SELECT b.student_id, count(*) AS total,\n  count(*) FILTER (WHERE b.status = 'done') AS done,\n  string_agg(DISTINCT b.subject_id::text, ',' ORDER BY b.subject_id::text) AS subjects\nFROM bookings b\nGROUP BY b.student_id\nORDER BY b.student_id;\n",
        },
        {
          title: "Regulars only",
          instructions: "Keep only students with at least 2 done sessions.",
          hints: ["A condition on an aggregate: HAVING.", "HAVING count(*) FILTER (WHERE b.status = 'done') >= 2"],
          solution: "SELECT b.student_id, count(*) AS total,\n  count(*) FILTER (WHERE b.status = 'done') AS done,\n  string_agg(DISTINCT b.subject_id::text, ',' ORDER BY b.subject_id::text) AS subjects\nFROM bookings b\nGROUP BY b.student_id\nHAVING count(*) FILTER (WHERE b.status = 'done') >= 2\nORDER BY b.student_id;\n",
        },
      ],
    },
    {
      kind: "sqlPad",
      title: "Try it",
      task: "For each payment method, show the number of payments over 150000 and the number at or under it, as two columns.",
      starterCode: "SELECT method, count(*)\nFROM payments\nGROUP BY method;\n",
      solution: "SELECT method,\n  count(*) FILTER (WHERE amount > 150000) AS big,\n  count(*) FILTER (WHERE amount <= 150000) AS small\nFROM payments\nGROUP BY method\nORDER BY method;",
    },
    md(
      "## Summary",
      "",
      "- `agg(…) FILTER (WHERE …)` aggregates only matching rows; `sum(CASE WHEN … THEN 1 ELSE 0 END)` does the same anywhere.",
      "- For percentages, multiply by `100.0` before dividing.",
      "- `string_agg(x, ', ' ORDER BY …)` and `array_agg(x)` collect a group's values."
    ),
  ],
};

const P5: PairedLesson = {
  lesson: L5,
  warmup: [
    {
      kind: "sqlValue",
      code: "SELECT count(*) FILTER (WHERE stars = 5) FROM reviews;",
      explanation: "Five-star reviews.",
      hints: ["Only rows with 5 stars are counted.", "Count the 5s in the reviews table."],
    },
    {
      kind: "sqlValue",
      code: "SELECT 5 * 100 / 41;",
      prompt: "Integer arithmetic: what does Postgres return?",
      explanation: "500 / 41 = 12, remainder dropped.",
      hints: ["Multiplication first: 500.", "Whole-number division."],
    },
    {
      kind: "sqlResult",
      code: "SELECT string_agg(name, ' / ' ORDER BY name)\nFROM subjects\nWHERE id <= 3;",
      options: ["Chemistry / Maths / Physics", "Maths / Physics / Chemistry", "Chemistry/Maths/Physics", "Chemistry\nMaths\nPhysics"],
      explanation: "One text, sorted, with the separator between.",
      hints: ["One row, one value.", "Sorted by name."],
    },
    {
      kind: "choice",
      prompt: "What does count(*) FILTER (WHERE status = 'done') count?",
      options: ["Every row", "Only rows whose status is done", "Different statuses", "Done groups"],
      answer: 1,
      explanation: "FILTER limits the rows that one aggregate sees.",
      hints: ["Read it like a WHERE for one column.", "Only done rows."],
    },
  ],
  check: [
    {
      kind: "sqlResult",
      code: "SELECT count(*) FILTER (WHERE method = 'cash'),\n       count(*) FILTER (WHERE method = 'transfer'),\n       count(*)\nFROM payments;",
      options: ["3 | 11 | 18", "3 | 11 | 14", "18 | 18 | 18", "3 | 10 | 18"],
      explanation: "Each FILTER counts its own subset; the last column counts all.",
    },
    {
      kind: "sqlValue",
      code: "SELECT round(count(*) FILTER (WHERE status = 'done') * 100.0 / count(*), 1)\nFROM bookings;",
      explanation: "22 of 41 bookings: 53.7%.",
    },
    {
      kind: "sqlMistake",
      code: "SELECT method,\n  sum(amount) FILTER (WHERE amount > 150000) / sum(amount) * 100 AS pct_big\nFROM payments\nGROUP BY method\nORDER BY method;",
      wrongLine: 2,
      fixed: "  round(COALESCE(sum(amount) FILTER (WHERE amount > 150000), 0) * 100 / sum(amount), 1) AS pct_big",
      prompt: "pct_big should be the share (in %) of each method's money that came from payments over 150000, with 0 rather than NULL. Which line is wrong?",
      explanation: "A method with no big payments gets NULL from the filtered sum; COALESCE makes it 0.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns each tutor_id from slots with two counts: slots of 60 minutes and slots of 90 minutes (three columns).",
      solution: "SELECT tutor_id, count(*) FILTER (WHERE minutes = 60), count(*) FILTER (WHERE minutes = 90) FROM slots GROUP BY tutor_id;",
      variants: ["UPDATE slots SET minutes = 90 WHERE id = 1;"],
      explanation: "FILTER (or sum(CASE …)) for each length.",
    },
    {
      kind: "sqlWrite",
      prompt: "Write a query that returns each subject name with the names of the tutors who teach it, as one text sorted A to Z and separated by ', ' (two columns; only subjects someone teaches).",
      solution: "SELECT s.name, string_agg(t.name, ', ' ORDER BY t.name) FROM subjects s JOIN tutor_subjects ts ON ts.subject_id = s.id JOIN tutors t ON t.id = ts.tutor_id GROUP BY s.name;",
      variants: ["INSERT INTO tutor_subjects VALUES (8, 5);"],
      explanation: "string_agg with ORDER BY inside it.",
    },
    {
      kind: "multi",
      prompt: "Which count the done bookings per tutor in one query?",
      options: [
        "count(*) FILTER (WHERE b.status = 'done')",
        "sum(CASE WHEN b.status = 'done' THEN 1 ELSE 0 END)",
        "count(CASE WHEN b.status = 'done' THEN 1 END)",
        "count(b.status = 'done')",
      ],
      answer: [0, 1, 2],
      explanation: "count(b.status = 'done') counts true and false alike (both aren't NULL); the CASE without ELSE gives NULL for the rest, which count skips.",
    },
    {
      kind: "sqlResult",
      code: "SELECT stars, count(*), count(comment)\nFROM reviews\nGROUP BY stars\nORDER BY stars;",
      options: ["2 | 2 | 1\n3 | 1 | 1\n4 | 8 | 5\n5 | 5 | 5", "2 | 2 | 2\n3 | 1 | 1\n4 | 8 | 8\n5 | 5 | 5", "2 | 2 | 1\n4 | 8 | 5\n5 | 5 | 5", "4 | 8 | 5"],
      explanation: "count(comment) skips the reviews with no comment.",
    },
    {
      kind: "sqlBlanks",
      prompt: "Fill in the gaps: the number of cancelled bookings per student.",
      code: "SELECT student_id, count(*) [___] (WHERE status = 'cancelled')\nFROM bookings\n[___] BY student_id;",
      answers: [["FILTER", "filter"], ["GROUP", "group"]],
      explanation: "FILTER for the condition, GROUP BY for the groups.",
    },
  ],
};

// ───────────────────────────────────────────────────────────── Unit Test

const UNIT: JsQuestion[] = [
  {
    kind: "sqlValue",
    code: "SELECT sum(amount) FROM payments;",
    explanation: "Every payment added up.",
  },
  {
    kind: "choice",
    prompt: "Which skips NULL values?",
    options: ["count(*)", "count(email)", "Neither", "Both"],
    answer: 1,
    explanation: "count(*) counts rows, whatever they hold.",
  },
  {
    kind: "sqlResult",
    code: "SELECT city, count(*)\nFROM tutors\nGROUP BY city\nHAVING count(*) >= 2\nORDER BY city;",
    options: ["Bandung | 2\nJakarta | 3\nSurabaya | 2", "Jakarta | 3", "Bandung | 2\nJakarta | 3\nSurabaya | 2\nYogyakarta | 1", "Bandung | 2\nSurabaya | 2"],
    explanation: "Yogyakarta has only Maya.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns each booking status with its number of bookings (two columns).",
    solution: "SELECT status, count(*) FROM bookings GROUP BY status;",
    variants: ["UPDATE bookings SET status = 'cancelled' WHERE id = 1;"],
    explanation: "Group by status.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT tutor_id, minutes, count(*)\nFROM slots\nGROUP BY tutor_id\nORDER BY tutor_id;",
    wrongLine: 3,
    fixed: "GROUP BY tutor_id, minutes",
    prompt: "This should count each tutor's slots of each length. Which line is wrong?",
    explanation: "minutes is selected but not grouped.",
  },
  {
    kind: "sqlValue",
    code: "SELECT round(avg(stars), 2) FROM reviews WHERE comment IS NULL;",
    explanation: "The average of the reviews with no comment.",
  },
  {
    kind: "sqlResult",
    code: "SELECT method, count(*)\nFROM payments\nWHERE amount >= 150000\nGROUP BY method\nORDER BY method;",
    options: ["e-wallet | 2\ntransfer | 4", "e-wallet | 2\ntransfer | 3", "cash | 0\ne-wallet | 2\ntransfer | 4", "transfer | 4"],
    explanation: "WHERE first: no cash payment is that large, so cash has no group at all.",
  },
  {
    kind: "choice",
    prompt: "In which order does Postgres carry these out?",
    options: ["SELECT, WHERE, GROUP BY, HAVING", "WHERE, GROUP BY, HAVING, SELECT", "GROUP BY, WHERE, SELECT, HAVING", "HAVING, WHERE, GROUP BY, SELECT"],
    answer: 1,
    explanation: "Rows, groups, group filter, then the output columns.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns each student_id that has more than 2 bookings, with the number of bookings.",
    solution: "SELECT student_id, count(*) FROM bookings GROUP BY student_id HAVING count(*) > 2;",
    variants: ["UPDATE bookings SET student_id = 22 WHERE id IN (1, 2, 3);"],
    explanation: "HAVING on the count.",
  },
  {
    kind: "sqlBlanks",
    prompt: "Fill in the gaps: the average rate per level, rounded.",
    code: "SELECT level, [___](avg(rate))\nFROM tutors\nGROUP BY [___];",
    answers: [["round"], ["level"]],
    explanation: "round the average; group by level.",
  },
  {
    kind: "sqlResult",
    code: "SELECT t.name, count(b.id)\nFROM tutors t\nLEFT JOIN slots sl ON sl.tutor_id = t.id\nLEFT JOIN bookings b ON b.slot_id = sl.id\nGROUP BY t.name\nORDER BY count(b.id), t.name\nLIMIT 2;",
    options: ["Lina Hartono | 0\nDewi Anggraini | 3", "Lina Hartono | 0\nRina Wijaya | 3", "Dewi Anggraini | 3\nRina Wijaya | 3", "Lina Hartono | 9\nDewi Anggraini | 5"],
    explanation: "Lina has none; then the fewest bookings, ties by name.",
  },
  {
    kind: "multi",
    prompt: "Which are true about aggregates?",
    options: ["avg skips NULLs", "sum of no rows is NULL, not 0", "count(*) of no rows is 0", "max works on text and dates too"],
    answer: [0, 1, 2, 3],
    explanation: "All four. That's why COALESCE(sum(…), 0) is so common.",
  },
  {
    kind: "sqlResult",
    code: "SELECT sum(amount) FROM payments WHERE method = 'bank';",
    prompt: "No payment has method 'bank'. What does this return?",
    options: ["NULL", "0", "(no rows)", "It fails with an error"],
    explanation: "One row (an aggregate without GROUP BY always gives one), and the sum of nothing is NULL. COALESCE(sum(amount), 0) gives 0.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the month (date_trunc('month', starts_at)) and the number of slots starting in it, for every month with slots.",
    solution: "SELECT date_trunc('month', starts_at), count(*) FROM slots GROUP BY 1;",
    variants: ["UPDATE slots SET starts_at = '2026-10-30 10:00:00' WHERE id = 2;"],
    explanation: "GROUP BY 1 means the first selected column.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT student_id, count(*)\nFROM bookings\nGROUP BY student_id\nWHERE count(*) > 2;",
    wrongLine: 4,
    fixed: "HAVING count(*) > 2;",
    explanation: "A condition on the group is HAVING, and it comes after GROUP BY.",
  },
  {
    kind: "sqlResult",
    code: "SELECT s.name, count(*)\nFROM tutor_subjects ts\nJOIN subjects s ON s.id = ts.subject_id\nGROUP BY s.name\nHAVING count(*) = 1\nORDER BY s.name;",
    options: ["(no rows)", "Biology\nChemistry", "English | 1", "Python | 1"],
    explanation: "Every subject is taught by at least two tutors.",
  },
  {
    kind: "choice",
    prompt: "Bookings per tutor, including tutors with none: which combination?",
    options: ["JOIN and count(*)", "LEFT JOIN and count(*)", "LEFT JOIN and count(b.id)", "JOIN and count(b.id)"],
    answer: 2,
    explanation: "LEFT JOIN keeps them; count(b.id) gives 0.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*) FILTER (WHERE grade >= 10) FROM students;",
    explanation: "Students in grades 10–12.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns each grade with the number of students who have an email and the number who don't (three columns; leave out the NULL grade).",
    solution: "SELECT grade, count(email), count(*) FILTER (WHERE email IS NULL) FROM students WHERE grade IS NOT NULL GROUP BY grade;",
    variants: ["UPDATE students SET email = NULL WHERE id = 1;"],
    explanation: "count(email) for those with one, FILTER for those without.",
  },
  {
    kind: "sqlResult",
    code: "SELECT string_agg(name, ', ' ORDER BY name)\nFROM tutors\nWHERE level = 3;",
    options: ["Andi Pratama, Rina Wijaya", "Rina Wijaya, Andi Pratama", "Andi Pratama\nRina Wijaya", "Andi Pratama,Rina Wijaya"],
    explanation: "One text, sorted, ', ' between.",
  },
  {
    kind: "sqlOrder",
    prompt: "Put the query in order: methods with more than 4 payments, biggest first.",
    lines: ["SELECT method, count(*) AS n", "FROM payments", "GROUP BY method", "HAVING count(*) > 4", "ORDER BY n DESC;"],
    explanation: "GROUP BY, HAVING, ORDER BY.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(DISTINCT subject_id) FROM bookings WHERE status = 'booked';",
    explanation: "Different subjects among the upcoming bookings.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT method, round(count(*) * 100 / 18, 1) AS pct\nFROM payments\nGROUP BY method\nORDER BY method;",
    wrongLine: 1,
    fixed: "SELECT method, round(count(*) * 100.0 / 18, 1) AS pct",
    prompt: "pct should be each method's share of the 18 payments, to one decimal place. Which line is wrong?",
    explanation: "Integer division drops the decimals before round sees them.",
  },
  {
    kind: "choice",
    prompt: "What does sum(CASE WHEN status = 'done' THEN 1 ELSE 0 END) compute?",
    options: ["The number of done rows", "The total of the status column", "1 if any row is done", "The number of statuses"],
    answer: 0,
    explanation: "Each done row adds 1.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns each student's name and the total they've paid, 0 for students who've paid nothing (two columns, every student).",
    solution: "SELECT st.name, COALESCE(sum(p.amount), 0) FROM students st LEFT JOIN bookings b ON b.student_id = st.id LEFT JOIN payments p ON p.booking_id = b.id GROUP BY st.id, st.name;",
    variants: ["DELETE FROM payments WHERE booking_id = 1;"],
    explanation: "LEFT JOIN all the way, COALESCE the sum.",
  },
];

// ───────────────────────────────────────────────────────────── Challenge Test

const CHALLENGE: JsQuestion[] = [
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns each tutor's name with three counts of their bookings: done, booked and cancelled (four columns; only tutors with bookings).",
    solution: "SELECT t.name, count(*) FILTER (WHERE b.status = 'done'), count(*) FILTER (WHERE b.status = 'booked'), count(*) FILTER (WHERE b.status = 'cancelled') FROM tutors t JOIN slots sl ON sl.tutor_id = t.id JOIN bookings b ON b.slot_id = sl.id GROUP BY t.id, t.name;",
    variants: ["UPDATE bookings SET status = 'cancelled' WHERE id = 1;"],
    explanation: "One group per tutor, one FILTER per status.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*) FROM (\n  SELECT student_id FROM bookings\n  GROUP BY student_id\n  HAVING count(DISTINCT subject_id) >= 2\n) x;",
    prompt: "How many students have booked at least two different subjects? Type what this returns.",
    explanation: "count(DISTINCT subject_id) per student, then count those groups.",
  },
  {
    kind: "sqlResult",
    code: "SELECT date_trunc('month', paid_on)::date AS month, sum(amount)\nFROM payments\nGROUP BY month\nORDER BY month;",
    options: ["2026-11-01 | 1920000.00\n2026-12-01 | 420000.00", "2026-11-01 | 1500000.00\n2026-12-01 | 840000.00", "2026-11-01 | 2340000.00", "2026-12-01 | 420000.00\n2026-11-01 | 1920000.00"],
    explanation: "Two December payments (225000 and 195000); everything else was in November.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT t.name, count(*) AS free_slots\nFROM tutors t\nLEFT JOIN slots sl ON sl.tutor_id = t.id\nLEFT JOIN bookings b ON b.slot_id = sl.id\nWHERE b.id IS NULL\nGROUP BY t.name\nORDER BY t.name;",
    wrongLine: 1,
    fixed: "SELECT t.name, count(sl.id) AS free_slots",
    setup: "INSERT INTO tutors VALUES (9, 'Nadia Rahman', 'nadia@tutorbook.test', 'Medan', 1, 70, '2026-12-01');",
    prompt: "A new tutor, Nadia, has no slots yet, and should show 0 free slots. Which line is wrong?",
    explanation: "Such a tutor has one row with sl.id NULL: count(*) would say 1.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns each review stars value with the percentage of all reviews that have it, rounded to 1 decimal place (two columns). Hint: count(*) of all reviews is (SELECT count(*) FROM reviews).",
    solution: "SELECT stars, round(count(*) * 100.0 / (SELECT count(*) FROM reviews), 1) FROM reviews GROUP BY stars;",
    variants: ["UPDATE reviews SET stars = 3 WHERE id IN (1, 6);"],
    explanation: "100.0 before dividing; the subquery gives the total.",
  },
  {
    kind: "sqlValue",
    code: "SELECT round(avg(cnt), 2) FROM (\n  SELECT student_id, count(*) AS cnt FROM bookings GROUP BY student_id\n) x;",
    prompt: "On average, how many bookings does a student who has booked have? Type what this returns.",
    explanation: "41 bookings over 19 students.",
  },
  {
    kind: "multi",
    prompt: "A query sums payments per tutor and also counts each tutor's subjects, joining both. Which fixes the inflated sum?",
    options: [
      "Count subjects in a subquery in SELECT instead of joining tutor_subjects",
      "Use sum(DISTINCT p.amount)",
      "Aggregate payments and subjects in separate subqueries, then join the results",
      "Add ORDER BY",
    ],
    answer: [0, 2],
    explanation: "sum(DISTINCT …) also merges two genuinely equal payments.",
  },
  {
    kind: "sqlResult",
    code: "SELECT st.city, count(*)\nFROM bookings b\nJOIN students st ON st.id = b.student_id\nGROUP BY st.city\nHAVING count(*) > 8\nORDER BY count(*) DESC, st.city;",
    options: ["Yogyakarta | 11", "Yogyakarta | 11\nJakarta | 8", "Jakarta | 8", "Yogyakarta | 11\nJakarta | 8\nSemarang | 7"],
    explanation: "Bookings per student city; only Yogyakarta's students have more than 8.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the name of each tutor whose average review is at least 4.5, with that average rounded to 2 places (two columns).",
    solution: "SELECT t.name, round(avg(r.stars), 2) FROM tutors t JOIN slots sl ON sl.tutor_id = t.id JOIN bookings b ON b.slot_id = sl.id JOIN reviews r ON r.booking_id = b.id GROUP BY t.id, t.name HAVING avg(r.stars) >= 4.5;",
    variants: ["UPDATE reviews SET stars = 5 WHERE id IN (1, 5);"],
    explanation: "Join to reviews, group by tutor, HAVING on the average.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*) FROM (\n  SELECT b.id FROM bookings b\n  JOIN payments p ON p.booking_id = b.id\n  GROUP BY b.id\n  HAVING count(*) > 1\n) x;",
    prompt: "How many bookings were paid more than once? Type what this returns.",
    explanation: "None: payments has one row per booking at most (booking_id is UNIQUE).",
  },
  {
    kind: "sqlMistake",
    code: "SELECT s.name, count(*) FILTER (WHERE b.status = 'done') AS done\nFROM subjects s\nJOIN bookings b ON b.subject_id = s.id\nWHERE b.status = 'booked'\nGROUP BY s.name\nORDER BY s.name;",
    wrongLine: 4,
    fixed: "WHERE b.status IN ('booked', 'done')",
    prompt: "This should count each subject's done bookings, but every count is 0. Which line is wrong?",
    explanation: "WHERE removes the done rows before FILTER can count them.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns each subject's name and the number of different students who've booked it, for subjects booked by at least 5 different students.",
    solution: "SELECT s.name, count(DISTINCT b.student_id) FROM subjects s JOIN bookings b ON b.subject_id = s.id GROUP BY s.name HAVING count(DISTINCT b.student_id) >= 5;",
    variants: ["UPDATE bookings SET student_id = 1 WHERE subject_id = 5;"],
    explanation: "DISTINCT inside both the count and the HAVING.",
  },
  {
    kind: "choice",
    prompt: "SELECT count(*) FROM payments WHERE amount > 999999 returns…",
    options: ["NULL", "0", "No rows", "An error"],
    answer: 1,
    explanation: "Without GROUP BY, an aggregate query always returns one row; count of nothing is 0.",
  },
  {
    kind: "sqlResult",
    code: "SELECT minutes, count(*), count(DISTINCT tutor_id)\nFROM slots\nGROUP BY minutes\nORDER BY minutes;",
    options: ["60 | 53 | 8\n90 | 12 | 5", "60 | 53 | 8\n90 | 12 | 12", "60 | 65 | 8", "90 | 12 | 5\n60 | 53 | 8"],
    explanation: "Slots per length, and how many tutors offer each.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns each student_id who has booked and never cancelled (two conditions on their group: at least one booking, no cancelled one).",
    solution: "SELECT student_id FROM bookings GROUP BY student_id HAVING count(*) FILTER (WHERE status = 'cancelled') = 0;",
    variants: ["UPDATE bookings SET status = 'cancelled' WHERE id = 1;"],
    explanation: "HAVING with a FILTER count. Every group has at least one booking already.",
  },
  {
    kind: "sqlValue",
    code: "SELECT max(n) FROM (\n  SELECT sl.tutor_id, count(*) AS n\n  FROM bookings b JOIN slots sl ON sl.id = b.slot_id\n  GROUP BY sl.tutor_id\n) x;",
    prompt: "What is the largest number of bookings any one tutor has? Type what this returns.",
    explanation: "An aggregate of an aggregate needs a subquery.",
  },
  {
    kind: "sqlBlanks",
    prompt: "Fill in the gaps: each tutor's subjects in one cell.",
    code: "SELECT t.name, [___](s.name, ', ' ORDER BY s.name)\nFROM tutors t\nJOIN tutor_subjects ts ON ts.tutor_id = t.id\nJOIN subjects s ON s.id = ts.subject_id\n[___] BY t.name;",
    answers: [["string_agg", "STRING_AGG"], ["GROUP", "group"]],
    explanation: "string_agg per group.",
  },
  {
    kind: "sqlResult",
    code: "SELECT r.stars, string_agg(DISTINCT st.city, ',' ORDER BY st.city)\nFROM reviews r\nJOIN bookings b ON b.id = r.booking_id\nJOIN students st ON st.id = b.student_id\nWHERE r.stars <= 3\nGROUP BY r.stars\nORDER BY r.stars;",
    options: ["2 | Yogyakarta\n3 | Yogyakarta", "2 | Yogyakarta,Yogyakarta\n3 | Yogyakarta", "2 | Bandung,Yogyakarta\n3 | Yogyakarta", "3 | Yogyakarta"],
    explanation: "Both low ratings came from students in Yogyakarta; DISTINCT lists each city once.",
  },
  {
    kind: "choice",
    prompt: "Why can't you write max(count(*))?",
    options: ["You can", "Aggregates can't be nested in one level: aggregate the groups in a subquery, then take max of that", "max only works on text", "count(*) has no maximum"],
    answer: 1,
    explanation: "Group in a subquery, then aggregate its rows.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns the date (paid_on) with the largest total paid, and that total (one row, two columns).",
    solution: "SELECT paid_on, sum(amount) AS total FROM payments GROUP BY paid_on ORDER BY total DESC LIMIT 1;",
    variants: ["UPDATE payments SET amount = 900000 WHERE id = 1;"],
    explanation: "Group by day, sort by the total, keep one.",
  },
  {
    kind: "sqlMistake",
    code: "SELECT student_id,\n  count(*) FILTER (WHERE status = 'cancelled') / count(*) * 100 AS pct_cancelled\nFROM bookings\nGROUP BY student_id\nHAVING count(*) FILTER (WHERE status = 'cancelled') > 0\nORDER BY student_id;",
    wrongLine: 2,
    fixed: "  round(count(*) FILTER (WHERE status = 'cancelled') * 100.0 / count(*)) AS pct_cancelled",
    prompt: "pct_cancelled should be the share of each student's bookings they cancelled, in %. Which line is wrong?",
    explanation: "Divide last, with a decimal: 1 / 2 * 100 is 0 in integers.",
  },
  {
    kind: "sqlValue",
    code: "SELECT count(*) FROM (\n  SELECT 1 FROM slots GROUP BY tutor_id, minutes\n) x;",
    prompt: "How many (tutor, slot length) combinations are there? Type what this returns.",
    explanation: "Each tutor's 60-minute slots, plus 90-minute ones for the five who have them.",
  },
  {
    kind: "multi",
    prompt: "Which are valid PostgreSQL?",
    options: [
      "SELECT city, count(*) FROM tutors GROUP BY 1;",
      "SELECT count(*) FROM tutors HAVING count(*) > 5;",
      "SELECT city FROM tutors GROUP BY city HAVING max(rate) > 150;",
      "SELECT city, name FROM tutors GROUP BY city;",
    ],
    answer: [0, 1, 2],
    explanation: "HAVING without GROUP BY treats the whole table as one group; name isn't grouped in the last.",
  },
  {
    kind: "sqlOrder",
    prompt: "Put the query in order: done sessions per tutor, busiest first.",
    lines: ["SELECT sl.tutor_id, count(*) AS done", "FROM bookings b", "JOIN slots sl ON sl.id = b.slot_id", "WHERE b.status = 'done'", "GROUP BY sl.tutor_id", "ORDER BY done DESC;"],
    explanation: "FROM/JOIN, WHERE, GROUP BY, ORDER BY.",
  },
  {
    kind: "sqlWrite",
    prompt: "Write a query that returns each payment method with its number of payments and its share of all money paid in %, rounded to 1 place (three columns).",
    solution: "SELECT method, count(*), round(sum(amount) * 100.0 / (SELECT sum(amount) FROM payments), 1) FROM payments GROUP BY method;",
    variants: ["UPDATE payments SET method = 'cash' WHERE id = 17;"],
    explanation: "The method's sum over the total, multiplied by 100.0 first.",
  },
];

export const SQL_CH3: JsChapter = {
  course: COURSE_C,
  chapterTitle: "Chapter 3: Aggregation and Grouping",
  dataset: "tutorbook-v1",
  lessons: [P1, P2, P3, P4, P5],
  unitTest: UNIT,
  challengeTest: CHALLENGE,
};
