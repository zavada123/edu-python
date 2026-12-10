import { type ReactNode } from "react";
import type { WorkerFactory } from "../core/session.ts";
import { type CheckReport, type HelpAction, type Mission, type Progress, type Report } from "../quests/types.ts";
export interface PythonQuestProps {
    readonly mission: Mission;
    readonly worker: WorkerFactory;
    /** Saved progress to continue; `emptyProgress(mission)` for a new start. Progress of another mission is ignored. */
    readonly initialProgress: Progress;
    /** After every change (a solved step, a hint, a draft), to save it. */
    readonly onChange: (progress: Progress) => void;
    /** After every solved step. `report.finished` is true when every task step is solved. */
    readonly onStepSolved: (report: Report) => void;
    /** After every check of a task step, passed or not: the host app can keep the attempts for the teacher. */
    readonly onChecked: (report: CheckReport) => void;
    /** The block «Не виходить?» with a button to ask the teacher; null hides it (a guest has no teacher). */
    readonly help: HelpAction | null;
    /** Shown on the final screen under the result, for example a link to the next mission. */
    readonly endExtra: ReactNode;
    /** At the start of the top bar, for example a link back to the list of missions; null for none. */
    readonly back: ReactNode;
}
export declare function PythonQuest(props: PythonQuestProps): import("react").JSX.Element;
