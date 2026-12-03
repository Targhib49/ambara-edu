-- Minus scoring for a quiz: the points a wrong answer costs (blank costs 0).
-- Additive and nullable, so it can run before the code that reads it is deployed.
ALTER TABLE "Quiz" ADD COLUMN "wrongPenalty" DOUBLE PRECISION;
