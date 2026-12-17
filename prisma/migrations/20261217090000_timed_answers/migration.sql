-- Save answers during a timed attempt, and let a tutor reopen a handed-in one.
ALTER TABLE "TimedQuizSession" ADD COLUMN "answers" JSONB NOT NULL DEFAULT '{}';
ALTER TABLE "TimedQuizSession" ADD COLUMN "resumesSubmission" BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE "Submission" ADD COLUMN "timeUsedSeconds" INTEGER;
