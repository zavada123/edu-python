import type { Requirement, TrialResult } from "../quests/check.ts";
/** Біт, the robot who guides the student through the missions. An original drawing. */
export declare function QuestRobot(props: Readonly<{
    size: number;
    happy: boolean;
}>): import("react").JSX.Element;
/** The trials of a check: ✓ or ✗ for each, and for a wrong one the explanation and the output next to the wanted one. */
export declare function TrialList(props: Readonly<{
    trials: readonly TrialResult[];
}>): import("react").JSX.Element;
/** The requirements of a task: a mark for each, updated while the student types. */
export declare function RequirementList(props: Readonly<{
    items: readonly Requirement[];
}>): import("react").JSX.Element;
/** The program of the author, shown after the step is solved: another way to compare with. */
export declare function AuthorSolution(props: Readonly<{
    code: string;
}>): import("react").JSX.Element;
