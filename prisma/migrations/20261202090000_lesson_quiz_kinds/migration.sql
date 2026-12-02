-- Pemanasan and Uji pemahaman: the two quizzes that follow every lesson.
ALTER TYPE "QuizStyle" ADD VALUE 'WARMUP';
ALTER TYPE "QuizStyle" ADD VALUE 'CHECK';

-- Step hints for Pemanasan questions.
ALTER TABLE "Question" ADD COLUMN "hints" TEXT[] DEFAULT ARRAY[]::TEXT[];

-- The daily quiz keeps only each day's result, for the streak.
CREATE TABLE "DailyQuizRun" (
    "studentId" UUID NOT NULL,
    "day" TEXT NOT NULL,
    "correct" INTEGER NOT NULL,
    "total" INTEGER NOT NULL,
    "completedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "DailyQuizRun_pkey" PRIMARY KEY ("studentId","day")
);
ALTER TABLE "DailyQuizRun" ADD CONSTRAINT "DailyQuizRun_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
