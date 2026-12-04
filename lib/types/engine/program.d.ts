/**
 * One run of a program with all its input known in advance: the way task tests run (on the server and in
 * the task editor). The output is only the text that the program prints: the prompt of `input()` and the
 * typed values are not part of it, so a test does not depend on the prompt text.
 */
import { type Engine } from "./engine.ts";
/** The error of `get_json` in a run without web data (Ukrainian, as the errors of `_mriya_web.py`). */
export declare const NoNetworkInTests = "\u0423 \u043F\u0435\u0440\u0435\u0432\u0456\u0440\u0446\u0456 \u043D\u0435\u043C\u0430\u0454 \u0456\u043D\u0442\u0435\u0440\u043D\u0435\u0442\u0443: \u0434\u0430\u043D\u0456 \u0437 \u0441\u0430\u0439\u0442\u0443 \u0442\u0443\u0442 \u043D\u0435 \u043C\u043E\u0436\u043D\u0430 \u043E\u0442\u0440\u0438\u043C\u0430\u0442\u0438.";
/** The same tags as `ProgramRun` of `@mriya/domain` (the server adds `TimeLimit`). */
export type ProgramResult = {
    readonly _tag: "Finished";
    readonly output: string;
}
/** Uncaught Python exception: the traceback text as MicroPython prints it. */
 | {
    readonly _tag: "Crashed";
    readonly output: string;
    readonly traceback: string;
}
/** The program asks for more values with `input()` than the test gives. */
 | {
    readonly _tag: "NeedsInput";
    readonly output: string;
} | {
    readonly _tag: "OutputLimit";
};
/** Runs `code` with the lines of `input`. `onOverflow` is called when the output gets to the limit (the program can still work). */
export declare const runProgram: (engine: Engine, code: string, input: string, onOverflow: () => void) => ProgramResult;
