import { type TurtleOp } from "../engine/protocol.ts";
import { type DriverFactory } from "./run.ts";
import type { AnswerStep, ProgramStep, Trial } from "./types.ts";
/** Output as the student sees it: `\r\n` is `\n`, spaces at the ends of lines and empty lines at the end do not count. */
export declare const normalizeOutput: (raw: string) => string;
/** An answer as the student may type it: letter case, ґ/г, apostrophes, spaces and the last full stop do not count. */
export declare const normalizeAnswer: (s: string) => string;
export declare const answerIsRight: (step: AnswerStep, text: string) => boolean;
/** Keywords (`for`, `while`, `elif`…) and names (`input`, `Entry`, `mainloop`…) in the code; text in strings and comments does not count. */
export declare const wordsOf: (code: string) => ReadonlySet<string>;
/** Words of `mustUse` that the code does not have. */
export declare const missingWords: (step: ProgramStep, code: string) => readonly string[];
/** One line of the list of requirements that the student sees while typing. Words in `backticks` are code. */
export interface Requirement {
    readonly text: string;
    readonly met: boolean;
}
/**
 * The requirements of a program step for the code that the student types now: each word of `mustUse` (checked on
 * the syntax tree at once) and each trial. `passed` has a mark for each trial, in order: true only when the last
 * check of this same code passed the trial, so after a change the student must check again.
 */
export declare const requirementsOf: (step: ProgramStep, code: string, passed: readonly boolean[]) => readonly Requirement[];
/** The marks of `requirementsOf` from the results of a check: true for each trial that passed. */
export declare const passedMarks: (results: readonly TrialResult[]) => readonly boolean[];
/** The output to compare: what the program printed and what the trial wants. */
export type Compare = {
    readonly _tag: "None";
} | {
    readonly _tag: "Output";
    readonly got: string;
    readonly want: string;
};
export type TrialResult = {
    readonly _tag: "Passed";
    readonly label: string;
} | {
    readonly _tag: "Wrong";
    readonly label: string;
    readonly message: string;
    readonly compare: Compare;
};
/** True when a widget text shows the wanted value (see `WindowCheck` "Shows"). */
export declare const showsValue: (text: string, want: string) => boolean;
/** A straight line of the turtle: from (x1, y1) to (x2, y2). */
interface Segment {
    readonly x1: number;
    readonly y1: number;
    readonly x2: number;
    readonly y2: number;
}
/** The lines that the turtle drew with the pen down, after the last `clear()`. */
export declare const linesOf: (ops: readonly TurtleOp[]) => readonly Segment[];
/** Runs one trial on a fresh engine: a program of the previous trial does not change the next one. */
export declare const runTrial: (drivers: DriverFactory, code: string, trial: Trial) => Promise<TrialResult>;
export type ProgramVerdict = {
    readonly _tag: "Solved";
    readonly trials: readonly TrialResult[];
} | {
    readonly _tag: "Failed";
    readonly trials: readonly TrialResult[];
}
/** The program does not have these words of `mustUse`: it does not run. */
 | {
    readonly _tag: "MustUse";
    readonly words: readonly string[];
} | {
    readonly _tag: "LoadFailed";
};
/** Checks a program: first the words it must use, then every trial. */
export declare const checkProgram: (drivers: DriverFactory, step: ProgramStep, code: string) => Promise<ProgramVerdict>;
/** A short message about a verdict, in Ukrainian. Words in `backticks` are code. */
export declare const verdictMessage: (verdict: ProgramVerdict) => string;
/** The result of a check in one line for the teacher: the first failed test with its message, or `verdictMessage`. */
export declare const verdictLine: (verdict: ProgramVerdict) => string;
export {};
