/**
 * Missions of the Python tasks of the course «EduPython Lab»: the student writes programs for clients, step by step. A lesson explains new words of Python, a program step asks
 * for a program that the trainer runs on trials, an answer step asks for a value that the student finds with a
 * program. In all texts, words in `backticks` are Python code.
 */
import type { WebData } from "../engine/protocol.ts";
/** The name of the course of the missions, shown in the top bar of a mission. */
export declare const courseTitle = "EduPython Lab";
/**
 * Who a story line is from. `Client`: the brief of the client who ordered the program (shown as the order).
 * `Note`: a short fact or an explanation of the course. There is no character: the texts are written in a business tone.
 */
export declare const Speakers: {
    readonly Client: "client";
    readonly Note: "note";
};
export type Speaker = (typeof Speakers)[keyof typeof Speakers];
export interface StoryLine {
    readonly speaker: Speaker;
    readonly text: string;
}
/** A wrong output that the author expects, with a precise explanation (for example, numbers glued as text). */
export interface KnownMistake {
    readonly output: string;
    readonly why: string;
}
/** A console trial: the program gets `input` (one value per line) and must print `output`. */
export interface ConsoleTrial {
    readonly _tag: "Console";
    /** What the trial is, shown to the student, e.g. "Пальне 7 і 3". */
    readonly label: string;
    readonly input: string;
    /**
     * Saved answers of the web for `get_json` (`WebData` of the engine): the trial gives the program the same data
     * every time, so the wanted output is known. Empty for a program without `get_json`.
     */
    readonly web: readonly WebData[];
    readonly output: string;
    /** Why the output is wrong when it differs and no known mistake fits. Words in `backticks` are code. */
    readonly why: string;
    readonly mistakes: readonly KnownMistake[];
}
/** A user action in the window of the program. `field` is the number of an `Entry`, from 1, in the order of the program. */
export type WindowAction = {
    readonly _tag: "Type";
    readonly field: number;
    readonly text: string;
}
/** A click on the button with this text. */
 | {
    readonly _tag: "Click";
    readonly button: string;
}
/** A key pressed in the window, as the browser names it: "a", "Enter", " ", "ArrowUp". */
 | {
    readonly _tag: "Key";
    readonly key: string;
}
/** A click on the check box (`Checkbutton`) or the radio button (`Radiobutton`) with this text. */
 | {
    readonly _tag: "Pick";
    readonly text: string;
}
/** A click with the left mouse button on the window at this point (from its top left corner): `bind("<1>", …)`. */
 | {
    readonly _tag: "Tap";
    readonly x: number;
    readonly y: number;
};
/** What the window must have after the actions of a trial. */
export type WindowCheck = 
/** A window with this title. */
{
    readonly _tag: "Title";
    readonly text: string;
}
/** A widget of this kind (`Label`, `Button`, `Entry`) with this text; "" for any text. */
 | {
    readonly _tag: "Widget";
    readonly kind: string;
    readonly text: string;
}
/**
 * A `Label` or an `Entry` shows this value. A number matches the last number of the text, so
 * "Результат: 5" and "5.0" show 5. Other text matches when the widget text has it, letter case ignored.
 */
 | {
    readonly _tag: "Shows";
    readonly text: string;
}
/** The window has this size (`geometry("400x300")`). */
 | {
    readonly _tag: "Size";
    readonly width: number;
    readonly height: number;
}
/** The window has this background colour (`root["bg"] = "yellow"`), letter case ignored. */
 | {
    readonly _tag: "Background";
    readonly color: string;
}
/** A message window (`showinfo`, `showwarning`, `showerror`) showed this text in its title or message. */
 | {
    readonly _tag: "Message";
    readonly text: string;
}
/**
 * A `Canvas` has at least `count` figures of this shape ("rectangle", "oval", "polygon", "line", "text") with
 * this fill colour; "" for any colour.
 */
 | {
    readonly _tag: "Draws";
    readonly shape: string;
    readonly fill: string;
    readonly count: number;
}
/** A visible Canvas meets the drawing geometry of the task. */
 | {
    readonly _tag: "CanvasHouse";
} | {
    readonly _tag: "CanvasTrees";
    readonly count: number;
} | {
    readonly _tag: "CanvasBoard";
};
/** A window trial: the trainer runs the program, makes the actions in its window and checks the window. */
export interface WindowTrial {
    readonly _tag: "Window";
    readonly label: string;
    readonly actions: readonly WindowAction[];
    readonly expect: readonly WindowCheck[];
    readonly why: string;
}
/** What the drawing of the turtle must have after the program ends. */
export type DrawingCheck = {
    readonly _tag: "RegularPolygon";
    readonly length: number;
    readonly count: number;
    readonly angle: number;
} | {
    readonly _tag: "DistinctDots";
    readonly count: number;
} | {
    readonly _tag: "FilledCircle";
    readonly color: string;
    readonly radius: number;
} | {
    readonly _tag: "Flag";
    readonly width: number;
    readonly height: number;
} | {
    readonly _tag: "PolygonGroup";
    readonly count: number;
    readonly sides: number;
    readonly length: number;
    readonly spacing: number;
    readonly columns: number;
}
/** Exactly `count` straight lines of this length (±1 pixel), drawn with the pen down. Lines of other lengths do not count. */
 | {
    readonly _tag: "Lines";
    readonly length: number;
    readonly count: number;
}
/** A line drawn in this colour ("red"), letter case ignored. */
 | {
    readonly _tag: "Color";
    readonly color: string;
}
/** A shape filled with this colour (`begin_fill`, `end_fill`). */
 | {
    readonly _tag: "Fill";
    readonly color: string;
}
/** At least `count` dots (`dot`). */
 | {
    readonly _tag: "Dots";
    readonly count: number;
}
/** No line drawn with the pen down: the turtle moved only with the pen up. */
 | {
    readonly _tag: "NoLines";
};
/** A turtle trial: the program gets `input` (one value per line) and draws; the trainer checks the drawing. */
export interface DrawingTrial {
    readonly _tag: "Drawing";
    readonly label: string;
    readonly input: string;
    readonly expect: readonly DrawingCheck[];
    readonly why: string;
}
export type Trial = ConsoleTrial | WindowTrial | DrawingTrial;
/** A step where the student writes a program. It is solved when the program passes every trial. */
export interface ProgramStep {
    readonly kind: "program";
    readonly id: string;
    readonly title: string;
    readonly story: readonly StoryLine[];
    readonly task: string;
    /** The reference program: the tests run the trials on it. */
    readonly solution: string;
    /** The code that the editor starts with; "" for an empty editor. */
    readonly starter: string;
    readonly trials: readonly Trial[];
    /** Python words or names that the program must have, e.g. ["for"] or ["Entry"]. Empty when any program is accepted. */
    readonly mustUse: readonly string[];
    /** Hints from gentle to almost the answer. */
    readonly hints: readonly string[];
    /** A new record for the log of the mission, shown after the step is solved. */
    readonly clue: string;
}
/** A step where the student runs or changes a program and types what it found (a number or a word). */
export interface AnswerStep {
    readonly kind: "answer";
    readonly id: string;
    readonly title: string;
    readonly story: readonly StoryLine[];
    readonly question: string;
    readonly starter: string;
    /** Accepted answers. Case, extra spaces, the last full stop and the letter ґ/г are ignored. */
    readonly accepted: readonly string[];
    readonly hints: readonly string[];
    readonly clue: string;
}
/** One word of Python and what it does, for the table of a lesson. */
export interface LessonNote {
    readonly code: string;
    readonly text: string;
}
/** A step that explains new words before the tasks that use them. It is not checked and does not change the score. */
export interface LessonStep {
    readonly kind: "lesson";
    readonly id: string;
    readonly title: string;
    readonly story: readonly StoryLine[];
    readonly explain: readonly string[];
    /** The general form, e.g. "for змінна in range(n):". */
    readonly syntax: string;
    readonly notes: readonly LessonNote[];
    /** A program that the editor starts with, so that the student can run it at once. */
    readonly example: string;
    /**
     * Python words that the lesson explains for the first time in the course (see `curriculum.ts`). A task can use
     * a word only after a lesson of the course explains it: the missions go one after another, as Python is learned.
     */
    readonly teaches: readonly string[];
}
export type TaskStep = ProgramStep | AnswerStep;
export type Step = TaskStep | LessonStep;
export interface Chapter {
    readonly id: string;
    /**
     * School topics that the chapter fits, for the teacher, e.g. ["5-27", "7-9"] (grade 5 paragraph 27, grade 7
     * paragraph 9). The course does not follow the grades: the teacher picks the chapters for a topic.
     */
    readonly fits: readonly string[];
    readonly title: string;
    /** Python topics of the chapter, for the teacher, e.g. "if, elif, else". */
    readonly topics: string;
    readonly steps: readonly Step[];
}
export interface Mission {
    readonly id: string;
    readonly title: string;
    /** One paragraph for the mission card. */
    readonly summary: string;
    /** The name of the program file in the editor, e.g. "станція.py". */
    readonly file: string;
    readonly chapters: readonly Chapter[];
    /** The story after the last step. */
    readonly ending: readonly StoryLine[];
}
/** Progress in a mission. The same shape as the progress of the SQL trainer. */
export interface Progress {
    readonly missionId: string;
    /** Ids of solved steps (lessons too), in the order they were solved. */
    readonly solved: readonly string[];
    /** The accepted program or answer of each solved task step, so that a server can check the mission again. */
    readonly answers: Readonly<Record<string, string>>;
    /** The last code in the editor of each step. */
    readonly drafts: Readonly<Record<string, string>>;
    readonly hintsUsed: Readonly<Record<string, number>>;
}
/** What the trainer reports to the host app after each solved step. */
export interface Report {
    readonly missionId: string;
    readonly stepId: string;
    /** Solved task steps; lessons do not count. */
    readonly solvedSteps: number;
    readonly totalSteps: number;
    readonly finished: boolean;
    /** From 0 to 1: each solved task step gives 1, minus 0.25 per hint, but at least 0.5. */
    readonly score: number;
    readonly progress: Progress;
}
/**
 * What the trainer reports to the host app after each check of a task step (a program or an answer), passed or not,
 * so that the teacher can see how the student came to the solution.
 */
export interface CheckReport {
    readonly missionId: string;
    readonly stepId: string;
    /** The checked program, or the answer to a question. */
    readonly code: string;
    readonly passed: boolean;
    /** The result in one line: "Усі випробування пройдено!" or the first failed test. */
    readonly message: string;
}
/** The student asks the teacher for help with a task step: the code in the editor and the result of the last check. */
export interface HelpAsk {
    readonly missionId: string;
    readonly stepId: string;
    readonly stepTitle: string;
    readonly code: string;
    /** The result of the last check of this code, or "" when the student did not check it. */
    readonly message: string;
}
/** The block «Не виходить?» of a task step; the host app shows its own form and keeps the requests. */
export interface HelpAction {
    /** Text of the button for a step: «Попросити вчителя», «Є відповідь учителя»… */
    readonly label: (stepId: string) => string;
    readonly onAsk: (ask: HelpAsk) => void;
}
