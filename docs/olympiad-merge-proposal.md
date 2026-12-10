# Olympiad course merge: inventory and proposed structure

Drafted 2026-12-10. Status: **structure approved by Targhib 2026-12-10**:
10 Bab in two parts, new quizzes on the existing PDFs, a new final with
+4/−1/0 scoring on the MC part only, and Uji Naik Level + REVIEW archived.
Nothing has been built or changed yet. The inventory comes from the content files in
`scripts/content/`, not from production. A read-only prod inventory would add
Roderick's actual submissions, progress, sessions and billing links, and it
needs his OK first.

---

## 1. Inventory

### A. "Persiapan Olimpiade Matematika SMP" (target row; was MS²C)

Built by `setup-olim.ts` + `setup-olim-levels.ts`. It has 4 chapters in this
order: Aljabar, Teori Bilangan, Kombinatorika, Geometri. Each chapter is
built the same way:

1. **Jalur Bertingkat**: three level lessons (Junior Path PDF + intro). The
   levels are ●○○ school kelas 7–8, ●●○ OSN kab/kota, and ●●● OSN
   provinsi/nasional. The quizzes sit on the lesson:
   - *Langkah demi Langkah* (MASTERY, 6 q: STEPS/MULTI_PART/FIND_MISTAKE)
   - *Latihan* (MASTERY, 10 q)
   - 0–3 *Drill* quizzes (15 drill skills in all)
   - *Uji Naik Level* (CLASSIC, 5 q). At Level 3 this is *Uji Tuntas* (6 q,
     2 WORKED).
2. **Pendalaman**: the original MS²C sessions, one PDF each. Each has a
   CLASSIC problem set *Latihan — Sesi N* (12–14 q, always 2 WORKED).
   Aljabar 5, Teori Bilangan 5, Kombinatorika 5, Geometri 6: 21 sessions.
3. **Closing tests** (chapter-level):
   - *Latihan Penguasaan* (MASTERY, 16–18 q)
   - *Try Out Penyisihan* (TRYOUT, 20 q, 60′, 2×)
   - *Simulasi Babak Final* (EXAM, 5 q incl. 3 WORKED, 60′, 1×)
   - *Review Campuran* (REVIEW; TB, Kombi and Geo only)

Totals: 33 lessons, 87 quizzes, about 520 hand-written questions, 15 drills.
All of it is PUBLISHED, and maintenance is ON.

There is also a 257-page expanded MS²C handbook (`Buku/olim-buku`). It is not
attached to the course.

### B. "Persiapan Kompetisi Matematika SMP — Kelas 7"

Built by `setup-komp7.ts` + `attach-komp7-book.ts` (in git history). There
are 12 chapters in kisi-kisi order. Each holds one lesson, *Materi Bab N*
(intro + that chapter's PDF from the 126-page book), and one chapter-level
MASTERY set, *Latihan — <topic>* (10 q).

| # | Topic | Natural home |
|---|---|---|
| 1 | Operasi Hitung Bilangan | Berhitung |
| 2 | Alphametics / Cryptarithm | Berhitung |
| 3 | Pertidaksamaan (Bilangan Rasional) | Aljabar |
| 4 | Pasangan Bilangan Bulat | Teori Bilangan |
| 5 | Pemecahan Masalah (Aplikasi) | Soal cerita |
| 6 | Aritmatika Sosial | Soal cerita |
| 7 | Keterbagian Bilangan Bulat | Teori Bilangan |
| 8 | Rasio dan Perbandingan | Soal cerita |
| 9 | Luas Bangun Datar yang Beririsan | Geometri |
| 10 | Jarak, Kecepatan, dan Waktu | Soal cerita |
| 11 | Luas Arsiran Segiempat | Geometri |
| 12 | Operasi Hitung Bentuk Aljabar | Aljabar |

Bab 1 also opens with a *Buku Lengkap* lesson that offers the full book as a
download.

A 13th chapter, **Simulasi Kompetisi**, holds six tests:
- Penyisihan Paket I/II (TRYOUT, 30 MC, 90′)
- Semifinal Paket I/II (TRYOUT, 10 MC + 5 numeric, 60′)
- Final Paket I/II (EXAM, 5 WORKED, 90′)

Totals: 13 lessons, 18 quizzes, 220 questions. PUBLISHED, maintenance ON.

### What the two courses don't have (compared with Math Kelas 7 / Basic Python)

- No **Pemanasan (WARMUP) + Uji pemahaman (CHECK)** pair after each lesson.
- No two-test pattern per chapter for the Kelas 7 topics.
- No final for the course as a whole.
- Kombinatorika has no Kelas 7 topic. Komp7's word-problem topics (arsos,
  rasio, kecepatan, pemecahan masalah) have no olympiad counterpart.

---

## 1b. Production inventory (read-only, run 2026-12-10 with his OK)

The full output is in the shared notes folder
(`olympiad-prod-inventory-2026-12-10.txt`). What it changes or confirms:

- **Prod has moved on from the content files.**
  - On every level lesson, both *Langkah demi Langkah* **and** *Latihan* are
    already WARMUP, not MASTERY.
  - Every MS²C *Latihan — Sesi N* is already CHECK, not CLASSIC.
  - So the sesi sets only need a rename. Each level *Latihan* (10 q, no
    practice rows) gets restyled WARMUP→MASTERY, which moves it to the
    Playground and leaves *Langkah* as the lesson's only Pemanasan.
- **Olympiad course** (`b9838d19…`):
  - PUBLISHED, maintenance ON.
  - Enrolled: Roderick, Testing, and the dummy student.
  - 33 lessons and 87 quizzes, as the files say.
- **Kelas 7 course** (`5d6254e7…`):
  - PUBLISHED, maintenance ON.
  - Enrolled: Roderick and the dummy student.
  - 13 lessons and 18 quizzes.
- **Roderick's work is small:**
  - **4 submissions**, all in the olympiad course:
    - *Try Out Penyisihan — Aljabar* (3 Oct, auto 10), **still
      PENDING_REVIEW**
    - *Uji Naik Level* Aljabar L1, TB L1 and TB L2, each AUTO_GRADED 100
  - 8 PracticeProgress rows (6 olympiad, 2 Kelas 7) and 1 timed session.
  - Lesson progress on 7 olympiad lessons, plus Buku Lengkap and Kelas 7
    Bab 1–2.
  - The 3 Uji Naik Level submissions stay where they are when those quizzes
    are archived.
- **Nothing to repoint.** Neither course has sessions, recurring series,
  billing plans, invoice items, allowances or syllabi, so archiving the
  Kelas 7 course touches only its own (empty) chapters and its enrolments.
- **The Testing account** is enrolled in the olympiad course only, so after
  the merge it sees the Kelas 7 material too.

## 2. Proposed structure

**Keep the olympiad course row** (its id, title and enrolments). Move the
Kelas 7 material into it, then set the Kelas 7 course to ARCHIVED with
nothing in it. The course is organised in two parts: a foundation part at
Kelas 7 competition level, then the olympiad part. Every lesson gets a
Pemanasan + Uji pemahaman pair, and every Bab gets two tests.

| Bab | Title | Lessons (in order) | From |
|---|---|---|---|
| **Bagian 1: Fondasi Kompetisi** | | | |
| 1 | Berhitung Cerdas | Buku Lengkap · Operasi Hitung · Alphametics | komp7 1, 2 |
| 2 | Soal Cerita & Aritmetika Terapan | Pemecahan Masalah · Aritmatika Sosial · Rasio · Jarak-Kecepatan-Waktu | komp7 5, 6, 8, 10 |
| 3 | Aljabar Dasar | Bentuk Aljabar · Pertidaksamaan · Level 1 · Level 2 · Level 3 | komp7 12, 3 + Aljabar levels |
| 4 | Teori Bilangan Dasar | Keterbagian · Pasangan Bilangan Bulat · Level 1–3 | komp7 7, 4 + TB levels |
| 5 | Kombinatorika Dasar | Level 1–3 | Kombi levels |
| 6 | Geometri Dasar | Luas Beririsan · Luas Arsiran · Level 1–3 | komp7 9, 11 + Geo levels |
| **Bagian 2: Pendalaman Olimpiade** | | | |
| 7 | Aljabar Olimpiade | MS²C Aljabar Sesi 1–5 | existing chapter, renamed |
| 8 | Teori Bilangan Olimpiade | MS²C TB Sesi 1–5 | existing chapter, renamed |
| 9 | Kombinatorika Olimpiade | MS²C Kombi Sesi 1–5 | existing chapter, renamed |
| 10 | Geometri Olimpiade | MS²C Geo Sesi 1–6 | existing chapter, renamed |
| **Penutup** | | | |
| 11 | Simulasi Kompetisi | (tests only) | komp7 Simulasi chapter, moved whole |
| — | Ujian Akhir Olimpiade | (final only) | new |

That's 45 lessons across 10 Bab. Each Bab holds 2–6 lessons (the Python Bab
held 3–8).

### Lesson shape: the pair after every lesson

| Lesson kind | Pemanasan (WARMUP, 5–10 q, hints) | Uji pemahaman (CHECK, graded) |
|---|---|---|
| Komp7 topic (12) | new | new, about 15–20 q |
| Level 1–3 (12) | **reuse** *Langkah demi Langkah* (already WARMUP on prod): rename, add hints | new, about 15 q |
| MS²C sesi (21) | new | **reuse** *Latihan — Sesi N* (already CHECK on prod): rename to "Uji pemahaman" |

Lesson PDFs stay as they are. No content remake is assumed (see question 2).

### Chapter tests (two per Bab, like Python)

- **Bab 7–10:** reuse *Try Out Penyisihan* (TRYOUT) and *Simulasi Babak
  Final* (EXAM) as the two tests. Rename them to "Ujian Bab N" and "Ujian
  Tantangan Bab N".
- **Bab 1–6:** new tests. *Ujian Bab* is TRYOUT, 25 q, 60′, 2×. *Ujian
  Tantangan* is EXAM, mostly hard short answers plus 2–3 WORKED, 90′, 1×.
- **Bab 11:** the six Simulasi Kompetisi tests, unchanged.
- **Final**, a new last chapter: one exam in OSN-K/P shape (MC + short answer
  + uraian), and the scoring is his call.

### Playground (Arena latihan, not graded)

- The existing MASTERY sets stay as practice in their new Bab:
  - the 12 level *Latihan* (WARMUP on prod today; restyled to MASTERY)
  - the 12 komp7 *Latihan*
  - the 4 *Latihan Penguasaan*, renamed "Latihan Terpadu — Bab N"
- All 15 drills stay with their level lesson.
- The 3 **REVIEW** sets get archived. He doesn't want REVIEW in math courses,
  and *Latihan Terpadu* takes their place.
- New: a *Latihan Terpadu* for Bab 1, 2 and 5, where none exists yet.

### Retired (archived, never deleted)

- *Uji Naik Level / Uji Tuntas* (12 small CLASSIC quizzes) are replaced by the
  new Uji pemahaman. They get the "[Arsip]" title prefix, go to DRAFT, and are
  detached from their lesson, so submissions are kept.
- The level intros say "score 80 on Uji Naik Level to move up". That line
  gets rewritten to point at the Uji pemahaman.

### Rough size of the new writing

- about 33 Pemanasan (≈ 250 q)
- 24 Uji pemahaman (≈ 420 q)
- 12 chapter tests (≈ 300 q)
- a final, plus 3 Latihan Terpadu sets

All of it gets answer-checked in Python and run through the real grader, as
`check-olim-levels.py` and `check-komp7.py` do today.

---

## 3. How rows move (no recreating)

Quizzes have no `courseId`. A quiz belongs to its chapter, and optionally to
a lesson. So the whole merge is done by updating `chapterId` / `courseId` /
`order` / `title` / `style`, and every Submission, PracticeProgress and
LessonProgress row stays attached.

1. Create the new chapters in the olympiad course as DRAFT/empty: Bab 1–6,
   and the final chapter.
2. **Kelas 7 → olympiad course:**
   - Each *Materi Bab N* lesson moves to its new Bab: `lesson.chapterId`,
     plus `order`. The *Buku Lengkap* lesson goes to the top of Bab 1.
   - Each chapter-level *Latihan* goes with it (`quiz.chapterId`).
   - The **Simulasi Kompetisi chapter row** moves whole: `chapter.courseId` +
     `order`.
3. **Level lessons → Bab 3–6:** `lesson.chapterId` for the 12 level lessons,
   **and `quiz.chapterId` for every quiz attached to them**. A lesson-attached
   quiz carries its own chapterId, so it doesn't follow its lesson on its own.
4. Rename the 4 existing chapters to Bab 7–10, and the reused quizzes as
   listed above. Restyle the 12 level *Latihan* WARMUP→MASTERY (the rest already have the right style on prod).
5. Archive the REVIEW sets and the Uji Naik Level quizzes.
6. Set the Kelas 7 course to ARCHIVED, with its 13 empty chapters left
   behind.
   - Enrolments stay in place, and Roderick is already enrolled in both
     courses.
   - Sessions, series and billing rows that point at the Kelas 7 course keep
     their history. Whether future recurring sessions should be repointed
     depends on the prod inventory.

A one-off `scripts/merge-olympiad.ts plan|apply` does steps 1–6. It writes a
JSON backup first and refuses to run if a row isn't where `plan` saw it. New
material gets built as DRAFT with setup scripts in the Python style (`setup-olim-pairs.ts`,
`setup-olim-tests.ts`). The rollout order is the Python one:

1. plan on prod
2. apply new material as DRAFT
3. merge/move
4. publish
5. archive
6. check

Every prod step waits for his OK. No schema change is expected, so there's no
migration.

---

## 4. Questions for Targhib

1. **Granularity.** Is the 10-Bab "Fondasi then Pendalaman" split right? The
   alternatives are 6 big Bab (one per pillar, with levels and MS²C sesi
   together) or a finer split.
2. **Scope of "revamp".** Is it new quizzes only (pairs, tests, final) on top
   of the existing PDFs, or also remaking lessons in the step-by-step book
   style, as Math was?
3. **Final and scoring.** Does the course get a new OSN-style final? Should it
   use +4/−1/0 minus scoring (on the MC part only, or nowhere)? Or does the
   Simulasi Kompetisi chapter serve as the final?
4. **Retiring old quizzes.** Should Uji Naik Level / Uji Tuntas and the
   REVIEW sets be archived once the new pairs are live, or kept alongside
   them?
5. Also: should the 257-page MS²C handbook be attached as a download, the way
   the Kelas 7 book is? And should the course keep its title "Persiapan
   Olimpiade Matematika SMP"? Both are defaults: yes, and keep it.

---

## 5. Production rollout plan (drafted 2026-12-10; nothing run yet)

Everything below was built and checked on the local stack only. Each step
that touches production waits for Targhib's OK in chat, and that includes the
read-only `plan` runs. Each gate below is one OK. All commands run from the
repo root.

### Gate 1: commit, push and deploy the code change

- **What deploys:** four files limit the −1 penalty to multiple choice:
  - `src/lib/quiz/grading.ts`
  - the quiz `page.tsx` and `QuizStart.tsx`
  - `src/lib/i18n/messages.ts`
- **No migration:** there is no schema change.
- **What it changes for existing quizzes:** nothing visible. The only penalty
  test so far, Ujian Akhir Tantangan Kelas 7, is all multiple choice.
- **Also committed:** the merge tooling and content, so the prod runs use
  committed code:
  - `scripts/merge-olympiad.ts`, `setup-olim-pairs.ts` and `setup-olim-tests.ts`
  - `scripts/check-olim-pairs.py`
  - `scripts/content/olim-*.ts`
  - this doc
- **Never committed:** `docs/AmbaraEdu tutoring UX revamp plan.md`.
- **Wait for the Vercel deploy to finish** before Gate 5. The final must not
  go live with the old grading, which would take a point off a wrong isian.

### Gate 2: merge plan (read-only)

```
npm run prod -- npx tsx scripts/merge-olympiad.ts plan
```

Compare it with the local plan and with the inventory in §1b. Look for three
things:
- Roderick's 4 submissions and 8 practice rows are still the only student work.
- No new quizzes or lessons have appeared on prod since 2026-12-10.
- Nothing is reported missing.

If anything differs, stop and adjust the script first.

### Gate 3: merge apply

```
npm run prod -- npx tsx scripts/merge-olympiad.ts apply
```

- **Safety:** it writes a JSON backup to `backups/` and runs in one
  transaction. A second run refuses.
- **Live immediately:** students see the new outline right away: Bab 1–11,
  the renamed quizzes, and the Kelas 7 course archived. Kelas 7 enrollees are
  enrolled in the olympiad course.
- **Timing:** do this when Roderick isn't mid-test.
- **What's missing until Gate 6:** the pairs, the Bab 1–6 tests and the final.
  The course still works without them: lessons, the old Latihan sets, and the
  Bab 7–11 tests.

### Gate 4: plan everything new (read-only)

```
for b in 1 2 3 4 5 6 7 8 9 10; do npm run prod -- npx tsx scripts/setup-olim-pairs.ts $b plan; done
for b in 1 2 3 4 5 6; do npm run prod -- npx tsx scripts/setup-olim-tests.ts $b plan; done
npm run prod -- npx tsx scripts/setup-olim-tests.ts final plan
```

Check:
- every lesson resolves to its pair
- the reused Pemanasan and Uji are found under their new names
- each Bab chapter title matches
- the final chapter would land after Bab 11

### Gate 5: apply everything as DRAFT

Run the same three loops with `apply`. This creates:
- the new Pemanasan and Uji pemahaman
- hints on the reused Pemanasan
- the 12 Bab 1–6 tests
- the final chapter and the final

Everything new is DRAFT, so students don't see it yet. The pairs script
backs up first. The tests script only adds rows.

A side effect: the empty "Ujian Akhir Olimpiade" chapter shows in the
outline until Gate 6.

### Gate 6: publish

Run the same three loops with `publish`. This:
- flips our new quizzes to PUBLISHED
- points each Kelas 7 lesson intro at its pair

### Gate 7: verify (read-only)

- **Counts:** a read-only count script, run against prod, compares lessons
  with a pair, quizzes per Bab by style and status, and question totals with
  local. Every number should match.
- **Student view:** Targhib opens the course as tutor and checks the student
  view for one Bab (Bab 1) and the final's start page, which should show
  "PG +4/−1/0". No QA accounts get created on prod.

### Still open after the rollout

- The archive step: Uji Naik Level/Tuntas and the REVIEW sets, plus the level
  intros that still mention Uji Naik Level.
- Latihan Terpadu for Bab 1, 2 and 5.
- Attaching the MS²C handbook (a default nobody has confirmed).
