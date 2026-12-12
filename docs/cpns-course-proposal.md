# CPNS course: format research and proposed plan

Drafted 2026-12-11. Status: **approved by Targhib 2026-12-12 with the
recommended answers in section 5. Pilot built on local 2026-12-12 (Bab 1, 2, 7, 10, Tryout 1 in Bab 13; DRAFT); waiting for his review. Prod not migrated, nothing committed.**

This is the first AmbaraEdu course written from scratch for **adults sitting
an exam**, not for school students. The course prepares students for the
**SKD (Seleksi Kompetensi Dasar)** of the CPNS selection: TWK, TIU and TKP.

---

## 0. The recommendation in short

- **SKD only, no SKB.** One Indonesian course, "Persiapan SKD CPNS", in
  **13 Bab**: an orientation Bab, then 3 TWK, 5 TIU and 3 TKP topic Bab, then
  a **Simulasi SKD** Bab with **6 full tryouts** (110 questions, 100 minutes,
  one score per subtest, a pass/fail line per subtest, as in the real CAT).
- **Questions over lecture.** Each lesson is a short web page (concept →
  worked examples → common traps → quick tricks → summary), then the usual
  Pemanasan + Uji pemahaman pair. Each Bab ends with **one** Ujian Bab, not
  two. Volume goes into the tryouts and Playground drills.
- **Four app changes**, all small, and only one needs a migration:
  1. five options A–E on multiple choice (code only);
  2. **TKP graded options**: an optional `scores` map on MULTIPLE_CHOICE, so
     each option earns 1–5 (code only, no migration);
  3. **subtests on a tryout**: `Question.section` plus `Quiz.sectionRules`,
     for a score per subtest and per-subtest pass thresholds (**one
     migration**, two nullable columns);
  4. **figures** in prompts and options for TIU figural items (code only).
- **Pilot first:** Bab 1, one Bab per subtest (Bab 2, 7 and 10) and
  Tryout 1, all DRAFT, for his review before the rest is written.
- **Selling it:** a free open "Tryout SKD Gratis" course with one tryout and
  the orientation Bab, plus the full course as a paid, by-request syllabus on
  Explore (section 5, his call).

---

## 1. The SKD format (research)

### Figures

| Subtest | Questions | Scoring | Max | Passing grade (formasi umum) |
|---|---|---|---|---|
| **TWK**, Tes Wawasan Kebangsaan | 30 | right 5, wrong or blank 0 | 150 | **65** |
| **TIU**, Tes Intelegensia Umum | 35 | right 5, wrong or blank 0 | 175 | **80** |
| **TKP**, Tes Karakteristik Pribadi | 45 | every option scores **1–5**, blank 0 | 225 | **166** |
| **Total** | **110** | | **550** | must pass **all three** |

- **Time:** 100 minutes for all 110 questions, on the BKN CAT. The candidate
  moves freely between questions and sees their score at the end.
- **Five options (A–E)** for every question.
- **No minus scoring.** A blank answer costs nothing more than a wrong one, so
  every question should be answered.
- **Special formations** use a total instead of per-subtest lines:
  - cum laude graduates and diaspora: total ≥ **311** and TIU ≥ **85**;
  - candidates with disabilities (and, per some reports, Papuan candidates in
    2026): total ≥ **286** and TIU ≥ **60**.
- **Passing isn't enough.** Only the top 3× the number of openings per
  formation moves on to the SKB, so a safe target is well above the line.
- **What the passing grades mean.** TWK 65 = 13 of 30 right. TIU 80 = 16 of
  35 right. TKP 166 = an average of about 3.7 per question, so the TKP is
  where candidates fail without realising it.

### Content outline (kisi-kisi)

- **TWK:** nasionalisme, integritas, bela negara, pilar negara (Pancasila,
  UUD 1945, NKRI, Bhinneka Tunggal Ika), and bahasa negara (Bahasa
  Indonesia).
- **TIU:**
  - verbal: analogy, syllogism, analytical reasoning;
  - numerical: arithmetic, number series, quantitative comparison, word
    problems;
  - figural: analogy, odd-one-out, series.
- **TKP:** six aspects: pelayanan publik, jejaring kerja, sosial budaya,
  teknologi informasi dan komunikasi, profesionalisme, and anti-radikalisme.

### Where these figures come from, and what I'm not sure of

- **2024 (firm):** KepmenPANRB No. 321/2024 set 65 / 80 / 166 and the
  special-formation totals. 110 questions in 100 minutes has been the format
  since 2021 (BKN press release, 2021).
- **2026 (secondary sources only):** news reports (CNBC Indonesia, Bisnis,
  Medcom, 26–28 Nov 2026) say **KepmenPANRB No. 674/2026**, signed
  20 Nov 2026, keeps 65 / 80 / 166 and the 110-question format. **I haven't
  read the decree itself.** Check its Lampiran on JDIH KemenPANRB before the
  numbers go into the course.
- **The kisi-kisi** above follow PermenPANRB 27/2021. One report cites a
  December 2026 kisi-kisi on JDIH with the same six TKP aspects; I didn't read
  it either.
- **Unsure:**
  - The split of the 35 TIU questions between verbal, numerical and figural.
    It isn't published; prep material suggests about 10 / 15 / 10. The
    tryouts will use that split and say it is an estimate.
  - Whether the CPNS 2026 selection uses the TWK/TIU/TKP SKD unchanged. All
    reports say it does.
  - The exam date for the 2026 recruitment. The decree came out in late
    November, so the SKD is likely early 2027. **This sets the deadline**
    (question Q6).
- **Sekolah kedinasan** uses the same SKD with its own passing grades
  (KepmenPANRB 406/2026). The course would also serve those candidates for
  free; it only needs a sentence in the orientation Bab.

### How TKP scoring works

Each TKP question is a workplace or social situation with five responses. All
five earn points: the most fitting earns 5 and the least fitting 1. Nothing is
"wrong" except a blank answer. BKN doesn't publish its keys, so **our 1–5
rankings are our own judgement**, reasoned from the aspect definitions. Every
TKP explanation will give the ranking and the reason for it, and the
orientation Bab says plainly that this is how prep providers work.

---

## 2. Proposed structure

Course: **"Persiapan SKD CPNS"**. Subject "CPNS", level "Umum / Dewasa", in
Indonesian, DRAFT, maintenance off until launch.

| Bab | Title | Lessons (≈) | Notes |
|---|---|---|---|
| 1 | Mengenal SKD & Strategi CAT | 2: format and scoring; time and guessing strategy | Short Tes Diagnostik (TRYOUT, 30 q: 10 per subtest, 30′) |
| **TWK** | | | |
| 2 | Pilar Negara I: Pancasila | 3: history of its making; the five sila and their values; Pancasila as ideology and its practice | Facts taken from the official texts |
| 3 | Pilar Negara II: UUD 1945, NKRI & Bhinneka Tunggal Ika | 3: structure and amendments; state institutions and rights; NKRI and diversity | |
| 4 | Nasionalisme, Integritas, Bela Negara & Bahasa Negara | 3 | The case-style questions, which are the bulk of the modern TWK |
| **TIU** | | | |
| 5 | Verbal I: Analogi & Silogisme | 2 | |
| 6 | Verbal II: Penalaran Analitis | 2: arrangements and positions; logical inference | |
| 7 | Numerik I: Berhitung & Perbandingan Kuantitatif | 3: quick arithmetic (fractions, percentages, roots); comparing quantities; estimation tricks | |
| 8 | Numerik II: Deret & Soal Cerita | 3: number and letter series; ratios and work rate; speed, profit and loss | Drills fit here |
| 9 | Figural | 2: analogy and odd-one-out; series | Needs app change 4 |
| **TKP** | | | |
| 10 | Pelayanan Publik & Jejaring Kerja | 2 | All questions graded 1–5 |
| 11 | Sosial Budaya & TIK | 2 | |
| 12 | Profesionalisme & Anti-Radikalisme | 2 | |
| 13 | **Simulasi SKD** | 1 lesson: how to read your score | **Tryout 1–6**, 110 q, 100′, 2 tries each, per-subtest score and pass line |

About **29 lessons**.

### The shape of each part

- **Lessons.** Web text (MARKDOWN), not PDFs, because adults will mostly
  study on a phone. Each follows the same steps as the Python lessons:
  - why it's tested;
  - the concept;
  - 3–5 worked examples in exam format, with "cara cepat";
  - common traps;
  - a summary.
  An optional printable ringkasan PDF per subtest can come later.
- **Pair after each lesson:**
  - **Pemanasan** (WARMUP): 6–8 questions with step hints;
  - **Uji pemahaman** (CHECK): 15 questions, timed at the exam pace
    (about 55 seconds a question, so 15′ for 15 questions).
- **Ujian Bab** (TRYOUT): 25–30 questions per topic Bab, timed at the exam
  pace, 2 tries. **One per Bab, not two**: for adults the tryouts do the job
  the challenge tests did.
- **Simulasi SKD.** Six full tryouts, each a fresh set of 30 TWK, 35 TIU and
  45 TKP questions in exam order. The result page shows:
  - TWK x/150, TIU x/175, TKP x/225 and the total out of 550;
  - "Memenuhi ambang batas" or which subtest fell short.

  This counts as the course's final.
- **Playground** (practice only, not graded):
  - DRILL, with new generated skills in `lib/drills/`:
    - `numberSeries` (next term: arithmetic, geometric, alternating,
      two interleaved series, squares ± k, Fibonacci-like; harder as the
      round goes on);
    - `quickPercent` (percent of, percent change, discount on discount);
    - `quickArithmetic` (decimals, fractions, roots, estimation);
    - `speedWork` (speed–distance–time, work rate).
    - The existing `ratioSimplify` and `fractionPercent` skills can be
      reused.
  - One MASTERY **Latihan Terpadu** per subtest (TWK, TIU, TKP), as in the
    olympiad course.

### Question volume (estimate)

| Part | Questions |
|---|---|
| 29 pairs × (7 + 15) | ≈ 640 |
| 11 Ujian Bab × ~27 + Tes Diagnostik 30 | ≈ 330 |
| 6 tryouts × 110 | 660 |
| 3 Latihan Terpadu × 20 | 60 |
| **Total** | **≈ 1,700 original questions**, plus unlimited drills |

That's the biggest course yet. Q5 asks whether to launch with fewer tryouts.

### Writing the questions

- **All original.** Nothing is taken from BKN samples, prep-provider banks,
  books or past papers. The only quoted text is official legal text
  (Pancasila, UUD 1945, laws), which isn't protected by copyright under
  UU 28/2014 Pasal 42.
- **Content lives in `scripts/content/cpns-*.ts`.** It is built by
  `scripts/setup-cpns.ts <bab|tryout N> validate|plan|apply|publish`,
  following the house pattern (backup, refuses to overwrite student work,
  every key run through the real grader).
- **Checks:**
  - `scripts/check-cpns.py` recomputes every TIU numerical and series answer
    independently.
  - A duplicate check works across the whole course, so the tryouts never
    reuse Bab questions.
  - TWK facts get a manual pass against the official texts (I'll list every
    fact claim per Bab for review).
- **Tryouts are balanced by blueprint.** Each tryout follows a fixed table:
  how many questions per TWK area, per TIU type and per TKP aspect, and how
  difficulty is spread, so the six are comparable.

---

## 3. Gaps in the app, and the smallest fixes

### 3.1 Five options (A–E). Code only

MULTIPLE_CHOICE is limited to A–D today. Places to change:

- `LETTER` in `src/lib/quiz/schema.ts`;
- the `LETTERS` constants in `QuestionAnswerInput.tsx`,
  `QuestionEditor.tsx` and `ShareQuestionButton.tsx`;
- `"ABCD"` in `src/lib/quiz/format.ts`;
- the letter list in `src/lib/quiz/import.ts`.

Option shuffling (`seededPermutation`) already works for any count. No
migration: `options` is a `String[]`, and old questions with 4 options are
unaffected. MULTI_SELECT gets E too.

### 3.2 TKP graded options. Code only, no migration

Add an optional field to the MULTIPLE_CHOICE answer:

```json
{ "letter": "C", "scores": { "A": 2, "B": 4, "C": 5, "D": 1, "E": 3 } }
```

- **Validation:** `scores` must give every option a distinct score from 1 to
  5, and `letter` must be the option that scores 5. The letter keeps
  everything that only knows "the right answer" working: the answer-key view,
  `formatCorrectAnswer`, and the board's share-question.
- **Grading** (`gradeQuestion`): if `scores` is present,
  `earnedPoints = points × scores[letter] / 5`, and `correct` is true only
  for the top option. With `points: 5`, that's exactly the CAT score. A blank
  earns 0. `gradeForQuiz`'s wrongPenalty never applies (the field stays null
  on CPNS quizzes).
- **Student view:**
  - In review, every option shows its score ("+5", "+3" …).
  - Pemanasan feedback says "skor 3 dari 5" instead of a red cross.
  - `isPracticeCorrect` counts only the 5-point option as done, so mastery
    asks for the best response.
- **Tutor editor:** a "graded options (TKP)" toggle with a score box per
  option. A script is enough for the build, but the editor must at least not
  drop the field when saving.
- **Considered and rejected:**
  - A new `QuestionType` would mean an enum migration, and every switch in
    the app would need a case.
  - MULTI_PART or STEPS can't express "pick one of five, partial credit".

### 3.3 Subtests and pass lines on a tryout. One migration

Today a quiz has one score and shows a percentage. A Simulasi needs three
scores and three pass lines. Proposed:

- `Question.section String?`: `"TWK"`, `"TIU"`, `"TKP"` (null everywhere
  else).
- `Quiz.sectionRules Json?`, Zod-checked:
  `{ sections: [{ key: "TWK", label: "TWK", passMin: 65 }, …], showRaw: true }`.
  Section order is the exam order. An optional `totalMin` can come later for
  the special-formation lines.
- **Result page:** when `sectionRules` is set, show a small table (score/max
  per subtest, pass line, ✓/✗), the total out of 550, and an overall
  "Memenuhi / Belum memenuhi ambang batas". The score comes from the stored
  per-question grades, so the Submission model is unchanged.
- **Taking a tryout:** questions grouped under TWK / TIU / TKP headers in
  exam order, with free navigation. `randomizeQuestionOrder` shuffles within
  a section, not across.
- **Outline / progress:** shows "Tryout 2: 402 / 550 ✓" instead of a
  percentage, when `showRaw` is set.
- **Rollout:** two nullable columns. **Migrate prod before pushing** the code
  (Prisma selects every column).
- **Considered and rejected:**
  - Three separate quizzes per tryout breaks the one 100-minute clock and
    the single score.
  - Sections by order range inside `Quiz` JSON avoids touching `Question`
    but breaks silently when questions are reordered.

### 3.4 Figures for TIU figural items. Code only

Quiz prompts and options are plain text today: no images.

- **Proposal:** a fenced block in the prompt, `` ```figure `` followed by a
  storage path, rendered as an image by `MathText`. Options may be
  `figure:<path>`. This follows the existing fenced-code exception.
- The figures are SVGs we draw ourselves, generated by a script so they stay
  consistent, and uploaded to storage.
- **Fallback, if he'd rather not:** skip figural in v1 and fill those ~10
  TIU questions per tryout with verbal and numerical items. The tryouts then
  aren't true to the real exam, and I don't recommend it.

### 3.5 Things that already work

- TRYOUT with a 100′ limit, 2 attempts and saved progress (`TimedQuizSession`).
- Per-attempt option shuffling.
- DRILL generators.
- The by-request syllabus with a price (`list-course-on-request.ts`).
- Course art via `set-course-art.ts`.

---

## 4. Build order (after his OK)

1. **App changes 3.1–3.4 locally**, with tests on the grader (TKP scores,
   A–E, section totals, blank = 0). Checked in the browser with throwaway
   local accounts.
2. **Pilot content, DRAFT, local:** Bab 1, 2 (TWK), 7 (TIU numerical),
   10 (TKP) and Tryout 1. **His review.**
3. The rest of the Bab, tryouts 2–6, drills and Latihan Terpadu, in batches,
   each validated and checked.
4. **Prod, each step with his OK:**
   - migrate (3.3);
   - push and wait for the deploy;
   - `plan`;
   - `apply` as DRAFT;
   - course art;
   - publish;
   - the Explore listing.

---

## 5. Questions for Targhib (with my recommendation)

- **Q1. Who are the students?** I assume adults (fresh graduates to ~35) who
  study alone on a phone, mostly without sessions. The course is written to
  stand on its own, and tutoring stays an optional add-on.
  - *Recommend:* self-study first.
  - Or do you already have specific CPNS students in mind, who need
    sessions?
- **Q2. Price and access.**
  - *Recommend:*
    - a free OPEN course "Tryout SKD Gratis" (Bab 1 + Tryout 1) on Explore,
      as the hook;
    - the full course as a paid REQUEST syllabus, one-time payment with
      access until the exam.
  - The price is yours to set. Prep apps sell tryout packages cheaply, so
    the selling point is the explanations and the per-subtest feedback, not
    volume.
- **Q3. Language:** Indonesian throughout, with the EN interface only for
  the app's own labels. *Recommend:* yes.
- **Q4. SKB?**
  - *Recommend:* **not included.** The SKB differs per agency and position,
    and most CAT SKB content is technical knowledge for that job.
  - A later add-on could cover one popular formation if there's demand.
- **Q5. How much original content versus question volume?**
  - *Recommend:* lessons stay short (one screen of concept, then worked
    examples) and the effort goes into questions.
  - **Launch with 3 tryouts** and add 3 more within a few weeks, if that
    gets it out before the exam window.
- **Q6. Deadline:** do you know when the 2026 SKD is scheduled? It decides
  whether the pilot-then-full order fits, or whether a smaller first release
  (TIU + TKP + 3 tryouts) should go out first.
- **Q7. Is one migration (3.3) and the figure support (3.4) OK?**
- **Q8. TKP keys are our judgement.** Fine to say so openly in the course?
  *Recommend:* yes, because it builds trust.
