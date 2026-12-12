/**
 * The letters a multiple-choice or multi-select question's options are known
 * by, in order. Five, because the CPNS CAT has options A–E; older questions
 * simply use fewer. Kept apart from schema.ts so client components can import
 * it without zod.
 */
export const OPTION_LETTERS = ["A", "B", "C", "D", "E"] as const;
export type OptionLetter = (typeof OPTION_LETTERS)[number];
/** The most options a question may have. */
export const MAX_OPTIONS = OPTION_LETTERS.length;
