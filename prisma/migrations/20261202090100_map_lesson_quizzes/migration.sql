-- Existing lesson quizzes move into the after-lesson pair (Targhib, 2026-12-02):
-- mastery practice on a lesson becomes its Pemanasan, a classic quiz on a
-- lesson becomes its Uji pemahaman. Chapter-level quizzes, drills, reviews and
-- projects keep their style.
UPDATE "Quiz" SET "style" = 'WARMUP' WHERE "style" = 'MASTERY' AND "lessonId" IS NOT NULL;
UPDATE "Quiz" SET "style" = 'CHECK' WHERE "style" = 'CLASSIC' AND "lessonId" IS NOT NULL;
