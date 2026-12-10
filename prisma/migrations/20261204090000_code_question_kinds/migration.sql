-- Two code-reading question kinds for the Python course. Additive: existing
-- rows and older builds are unaffected.
ALTER TYPE "QuestionType" ADD VALUE 'FILL_BLANKS';
ALTER TYPE "QuestionType" ADD VALUE 'ORDER_LINES';
