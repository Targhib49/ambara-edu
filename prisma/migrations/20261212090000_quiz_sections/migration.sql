-- Subtests on a test (CPNS SKD: TWK, TIU, TKP), each with its own pass line.
-- Additive: two nullable columns, so existing rows and old code are unaffected.
ALTER TABLE "Question" ADD COLUMN "section" TEXT;
ALTER TABLE "Quiz" ADD COLUMN "sectionRules" JSONB;
