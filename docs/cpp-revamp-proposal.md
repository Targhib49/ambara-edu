# C++ course revamp: inventory and proposed plan

Drafted 2026-12-11. Status: **first answers in (section 3); structure proposed, waiting for his OK (section 5).**
Nothing has been built or changed. The inventory is from the content files in
`scripts/` and the PDFs in `../C++/`, not from production. A read-only prod
inventory (Valen's submissions, progress, guided-block saves, sessions and
billing links, the maintenance flag) needs his OK first.

Course: **"C++ Programming 2: Object-Oriented Programming"**. It follows the
university course KIE1008 Programming 2. The slides are another lecturer's
material, so the course stays `access: ENROLLED` and is never listed on
Explore.

---

## 1. Inventory (from the content files)

Built by `scripts/setup-cpp.ts` (add-only, idempotent) and checked by
`scripts/check-cpp.ts`, which compiles and runs every program with
`CXX=/usr/bin/g++`.

**One chapter**, "Object-Oriented Programming in C++", with **5 lessons**.
Each lesson has the same blocks, in this order:

1. MARKDOWN "In this module" outline (from the deck's headings)
2. FILE_ATTACHMENT: the lecturer's deck, shown inline
3. "See it run": the `object_lifetime` visualization (Modules 1, 2, 3, 5;
   scenarios scope, static_count, composition, inheritance)
4. "Hands-on practice": 2 CODE_EDITOR blocks (C++ via Wandbox, with expected
   output)
5. GUIDED_CODE: a 5-step guided exercise (Valen may have saved progress here)

| # | Lesson (deck, pages) | Exercise (CLASSIC, graded) | Hands-on tasks | Guided exercise |
|---|---|---|---|---|
| 1 | Introduction to Classes (33 pp) | 9 q | Counter class; Temperature class | Build a BankAccount class |
| 2 | Interface and Implementation (27 pp) | 11 q | static object counter; class owning a dynamic array | Student records: const, static, this |
| 3 | Composition (21 pp) | 11 q | Person has an Address; friend compare | An Event has a Date |
| 4 | Operator Overloading (23 pp) | 10 q | Money `+`; `<<` | A Fraction class with operators |
| 5 | Inheritance (31 pp) | 11 q | Dog from Animal; Shape → Rectangle → Square | Employees, Managers, Directors |

**The 52 exercise questions** (`scripts/content/cpp-oop.ts`), per exercise
about 4–5 concept MC, 2–3 predict-the-output, 1 find-the-wrong-line and
2 "write a program". They become:

- 23 MULTIPLE_CHOICE (concepts)
- 13 predict-the-output, stored as NUMERIC or SHORT_TEXT (an exact match on
  what the program prints)
- 5 FIND_MISTAKE (find the line only, with no typed correction)
- 10 WORKED "write a program" (tutor-marked; rubric + model solution; the
  student pastes code and the printed line)

Points: 1–2 for short questions, 6–8 for WORKED.

**What it doesn't have** (compared with Basic Python and Math Kelas 7):

- One chapter for everything, not one topic per Bab.
- No Pemanasan + Uji pemahaman pair after each lesson. Each lesson has one
  CLASSIC exercise instead.
- No chapter tests and no final.
- No Playground sets.
- No auto-graded coding questions. Every "write a program" goes to the
  review queue.
- Teaching material is only the lecturer's slides plus a short outline. No
  step-by-step explanation of our own.

**Other facts that matter:**

- `../C++/` also has **`8_Linked-List Data Structure (1).pdf`** (27 pp),
  which is not in the course. Decks 6 and 7 are missing; in a typical
  Programming 2 these are polymorphism/virtual functions and templates or
  exceptions.
- The language is English (titles, outlines, questions). That was a default
  chosen to match the slides, and it was **never confirmed**.

## 2. What the app can and can't do for C++ quizzes today

| Kind | Works for C++ now? | Notes |
|---|---|---|
| Predict the output (MC or typed) | Yes | Already used |
| Which line won't compile / which error (MC) | Yes | Plain MC |
| FIND_MISTAKE | Yes | Already used |
| ORDER_LINES (Parsons) | Yes | Language-agnostic. Braces need their own lines; every line must depend on the one before |
| FILL_BLANKS | Mostly | `sameCode()` treats `'a'` = `"a"` (a Python rule). In C++ that's a char versus a string. Avoid char literals in blanks, or make it language-aware (small change, no migration) |
| "Order of construction/destruction" | Yes, via ORDER_LINES on output lines or MC | Very C++-specific; the lifetime viz already teaches it |
| WORKED "write a program" | Yes | Tutor-marked |
| **CODE (auto-graded write / fix the code)** | **No** | The quiz code runner is Pyodide (Python) only. See below |

**Auto-graded C++ CODE questions need a code change.** No migration is
needed, because the language can go in the question's JSON. The work:

- a C++ path in `codeRunner.ts`
- a server route that runs all of a question's test cases in **one**
  Wandbox call. `/api/run/cpp` has a 2 s per-user cooldown, so it can't run
  one call per case.
- submit-time grading

The risk is that grading in a timed test depends on Wandbox, a free public
service, being up. A failed run would need to fall back to the review queue,
not to a zero.

## 3. Decisions so far (Targhib, 2026-12-11)

- **Language: English.**
- **Revamp decks 1–8 now.** Pointers have already been covered in his
  class.
- **Auto-graded C++ coding questions: yes.** Build the C++ CODE runner.
- **Visual first, with real use cases.** Every topic gets an animation tied to
  the code (for example linked-list nodes and arrows moving as each line
  runs), plus a real application of the theory. A different structure from
  the other courses is fine.
- **The use cases focus on microprocessors / embedded systems,** not circuit
  theory. C++ is used far beyond EE, so the quiz items may draw on everyday
  cases too.

### The KIE1008 syllabus (from the UM course proforma, given by Targhib)

| Week | Topic | Deck we have |
|---|---|---|
| 1 | Intro to data structures and OOP, revision of advanced class topics | 1–4 (classes, interface, composition, operators) |
| 2–3 | OOP: Inheritance | 5 |
| 4–5 | OOP: Polymorphism | **6–7, missing** (almost certainly polymorphism: virtual functions and dynamic binding; abstract classes, pure virtual, virtual destructors) |
| 6–7 | Linked lists, then the mid-semester test | 8 |
| 8 | Stacks | none yet |
| 9 | Queues | none yet |
| 10 | Searching and hashing | none yet |
| 11 | Sorting | none yet |
| 12 | Binary trees and B-trees | none yet |
| 13 | Graphs | none yet |
| 14 | Comprehensive case study | none yet |

The deck numbers don't match the weeks. Decks 1–4 are the week-1 revision
of class topics. So **decks 6–7 are Polymorphism**, and the midterm falls
right after Linked Lists. The course is really "OOP + Data Structures": the
title "Object-Oriented Programming" covers only its first half.

## 4. Proposed structure

### Part 1, built now: OOP and Linked Lists (decks 1–8, up to the midterm)

| Bab | Title | Slides | Use case: one running project, **"MCU Lab"** (a simulated microcontroller board) |
|---|---|---|---|
| 1 | Classes and Objects | deck 1 | A `Led` / `DigitalPin` class: pin number, `on()`, `off()`, `toggle()`; constructor sets the pin mode, destructor switches it off |
| 2 | Interface and Implementation | deck 2 | `Sensor.h` / `Sensor.cpp`; `const` getters for readings; a `static` device-ID counter; `this` chaining for a config builder (`uart.baud(9600).parity(NONE)`); `new`/`delete` of a sample buffer |
| 3 | Composition | deck 3 | A `Board` has a `Led`, a `Button` and a `TempSensor` (construction order); a `friend` debug dump; a proxy class hiding a register layout |
| 4 | Operator Overloading | deck 4 | A `Register8` with `\|`, `&`, `~`, `<<`, `[]` for bit fields; a `Vector3` for accelerometer readings (`+`, `*`, `<<`) |
| 5 | Inheritance | deck 5 | `Device` → `Sensor` → `TempSensor` / `LightSensor`; `Device` → `Actuator` → `Motor` / `Servo`; constructor order through the levels |
| 6 | Polymorphism I: virtual functions | deck 6 (missing) | A `Device*` array on the board; `virtual void update()` and `read()` in one main loop; static versus dynamic binding |
| 7 | Polymorphism II: abstract classes | deck 7 (missing) | An abstract `Peripheral` driver interface (pure virtual `init()` / `read()`); a virtual destructor (a leak without one); what a vtable costs on a small MCU |
| 8 | Linked Lists | deck 8 | A cooperative **task scheduler**: tasks in a linked list, insert by priority, remove finished tasks, search by name, reverse |
| — | **Midterm** | | Covers Bab 1–8, in the shape of the university mid-sem test |

If he can get the real decks 6–7 from Valen, they become the slide lessons of
Bab 6–7. Until then those two Bab use our own material.

**Everyday cases** (a music playlist, undo history, a bank account, a
library) appear in Pemanasan/Uji items and the tests, so the theory isn't
tied to one domain. MCU Lab is the running project, not the only context.

### Part 2, later: Data Structures (weeks 8–14)

This part comes later, when Valen's class gets there (or now, if you'd
rather have it ready). It follows the same shape, and each topic has a
natural microprocessor use:

| Bab | Topic | MCU Lab use |
|---|---|---|
| 9 | Stacks | interrupt nesting / call stack; an RPN calculator on a keypad |
| 10 | Queues | the UART receive **ring buffer**; an event queue from button presses |
| 11 | Searching and hashing | a serial command lookup table (`"LED ON"` → handler); a sensor-ID hash |
| 12 | Sorting | a median filter over sensor samples; sorting log entries by timestamp |
| 13 | Binary trees and B-trees | a BST of settings; why flash file systems use B-trees |
| 14 | Graphs | a device-state machine; shortest route for a line-following robot |
| 15 | Case study | a mini RTOS / smart-home controller that uses all of it |
| — | Final Exam | |

### Each Bab, in order

1. **Lecture slides.** The existing lesson for decks 1–5, a new one for
   deck 8: the outline and the deck inline. This is reference material, in
   his class's own words.
2. **2–4 visual lessons, one concept each.** A short explanation, then a
   **code-linked animation**, then "try it" (the C++ editor), then a
   **Pemanasan + Uji pemahaman** pair.
3. **MCU Lab step.** That Bab's piece of the running project, as a
   multi-step GUIDED_CODE block (C++, saved progress, no score), followed by
   an Uji pemahaman with auto-graded coding questions.
4. **Unit Test** for the Bab.

Part 1 adds up to about 8 slide lessons (5 exist), about 22 visual lessons
and 8 MCU Lab lessons.

### The animations (new visualizations, no database change)

- **`cpp_trace`**: steps through C++ code line by line.
  - **Panels:** a code panel (the current line highlighted), stack frames,
    heap objects (boxes with members), pointer arrows, and the output so far.
  - **Controls:** step forward/back and play.
  - **Replaces `object_lifetime`** in general form.
  - **How scenarios are made:** written as data. `check-cpp.ts` compiles
    each scenario and fails if its output differs from a real g++ run.
- **A virtual board panel:** a picture of a microcontroller board with LEDs,
  a button, a 7-segment display and a serial monitor. It reacts to what the
  student's program prints:
  - a line like `#LED 13 ON` lights LED 13
  - plain lines appear in the serial monitor

  This works with the existing Wandbox runner, so MCU Lab code "drives
  hardware" without real hardware. It is used in MCU Lab steps and "try it"
  editors.
- **`linked_list_lab`**, interactive:
  - **Buttons:** insertAtFirst, insertAt(i), deleteKey, reverse and the rest
    animate the nodes and arrows.
  - **Code link:** the matching lines of the slide's `List` class light up
    as each step runs.
  - **Reused later:** Part 2 gets stack, queue and tree versions.
- **Other uses of `cpp_trace` in Part 1:**
  - `this` and `static`
  - `new`/`delete` and a dangling pointer
  - member construction order
  - `a + b` → `operator+(a, b)`
  - the base part inside a derived object
  - the **vtable lookup** of a virtual call (Bab 6)
  - a missing virtual destructor (Bab 7)
- **Mock up first.** These get mocked up on the Design canvas for his OK
  before they're built.

### Quiz kinds (English, auto-graded where possible)

| Kind | Stored as | Used in |
|---|---|---|
| Predict the output | MC / SHORT_TEXT / NUMERIC | everywhere |
| Which line won't compile / which error | MC | pairs, tests |
| Find the mistake | FIND_MISTAKE | pairs, tests |
| Order the lines (Parsons) | ORDER_LINES | Pemanasan, Uji |
| Fill in the code | FILL_BLANKS (made C++-aware: `'a'` ≠ `"a"`) | Pemanasan, Uji |
| Constructor/destructor order | ORDER_LINES of output lines | Bab 1–3, 5–7 |
| Trace the pointers ("after these lines, what is `head->next->data`?") | NUMERIC / MC | Bab 2, 6–8 |
| Which function runs (static vs dynamic binding) | MC / output | Bab 6–7 |
| Fix the code / write the function or class | **CODE, C++, auto-graded** (starter, test harness, hidden tests) | Uji, tests, midterm, final |

### Tests

- **Unit Test N** per Bab: TRYOUT, 15–20 q, 45–60′, 2 tries.
- **Midterm** after Bab 8, mirroring his mid-sem test. EXAM, 1 try:
  - Part A: MC and output
  - Part B: 3–4 auto-graded write-a-class / write-a-function problems
- **Final** after Part 2, in the same shape.
- No minus scoring.

### Playground

- A MASTERY **"Mixed Practice — Bab N"** per Bab.
- The animations and the virtual board also appear in the Playground's lab.

### Keeping existing rows and Valen's work

- **The 5 existing lessons are moved, not archived.** Each becomes lesson 1
  ("Lecture slides") of Bab 1–5. They keep their deck, lifetime viz,
  hands-on editors and guided exercise, along with Valen's lesson progress
  and guided-block saves.
- **Deck 8 gets a new slides lesson** (268 KB, under the 3 MB upload limit).
- **The 5 CLASSIC exercises are archived:** "[Arsip] …", DRAFT, detached, in
  the old chapter, which is renamed "[Arsip] …" and moved to the end.
  - Valen's submissions stay.
  - Any still PENDING_REVIEW are listed for Targhib before archiving.
  - Their verified questions may seed the new pairs. Tests use only new
    questions.
- **Course title:** maybe "C++ Programming 2: OOP and Data Structures",
  his call. It stays ENROLLED, and maintenance stays ON during the revamp.
- **Rollout (the Python order, each prod step with his OK):**
  1. Push the code: the C++ runner, `cpp_trace`, the board panel,
     `linked_list_lab` and the C++-aware FILL_BLANKS. No migration is
     expected.
  2. `plan` on prod.
  3. `apply` everything as DRAFT.
  4. Move the 5 lessons.
  5. Publish.
  6. Archive.
  7. Check.

### Build order

1. Mock up `cpp_trace`, the virtual board and `linked_list_lab` on the
   Design canvas → his OK. **Done, approved 2026-12-11** (canvas page
   "C++ visualizations").
2. Build the C++ CODE runner, the C++-aware FILL_BLANKS and the three
   visualizations, with scenario checks in `check-cpp.ts`.
3. **Pilot Bab** (question 3), built fully → his review.
4. The rest of Bab 1–8 one by one, each for review.
5. The midterm and the Playground sets.
6. Prod rollout of Part 1. Part 2 follows later.

## 5. Questions still open

1. **Part 2 (Stacks → Case study).** Plan it now and build it after Part 1,
   or only when Valen's class gets there?
2. **Decks 6–7.** Can you get the real Polymorphism slides from Valen? If
   not, Bab 6–7 use our own material only.
3. **Pilot.** Bab 8 Linked Lists (the best showcase for the animation, and
   his midterm topic) or Bab 1?
4. **Course title.** Rename it to "C++ Programming 2: OOP and Data
   Structures"?
5. **The prod inventory.** May I run one read-only inventory on prod: Valen's
   submissions, pending reviews, lesson and guided progress, sessions and
   billing links, and the maintenance flag? The command would be
   `npm run prod -- npx tsx scripts/inventory-cpp.ts`. I'd write the script
   first; it only reads.
