import type { Requirement, TrialResult } from "../quests/check.ts";
import { type StoryLine } from "../quests/types.ts";
/** The story of a step: the order of the client in a box, the notes of the course as plain text. */
export declare function Brief(props: Readonly<{
    lines: readonly StoryLine[];
}>): import("react").JSX.Element;
/** The trials of a check: ✓ or ✗ for each, and for a wrong one the explanation and the output next to the wanted one. */
export declare function TrialList(props: Readonly<{
    trials: readonly TrialResult[];
}>): import("react").JSX.Element;
/** The requirements of a task: a check box for each, updated while the student types and after each check. */
export declare function RequirementList(props: Readonly<{
    items: readonly Requirement[];
}>): import("react").JSX.Element;
/**
 * Hints that open one by one: the opened hints, then a button for the next one, then the closed ones. The sample
 * solution opens only after the step is solved, so the student does not copy it.
 */
export declare function HintLadder(props: Readonly<{
    hints: readonly string[];
    shown: number;
    onOpen: () => void;
}>): import("react").JSX.Element;
/** The program of the author, shown after the step is solved: another way to compare with. */
export declare function SampleSolution(props: Readonly<{
    code: string;
}>): import("react").JSX.Element;
/** «Не виходить?»: a button that sends the code of the step to the teacher; the host app shows the form. */
export declare function HelpBlock(props: Readonly<{
    label: string;
    onAsk: () => void;
}>): import("react").JSX.Element;
