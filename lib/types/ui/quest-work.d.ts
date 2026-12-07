import { type ReactNode } from "react";
import type { WorkerFactory } from "../core/session.ts";
/** The button «Перевірити» of a program step, or none for a lesson and a question. */
export type CheckAction = {
    readonly _tag: "None";
} | {
    readonly _tag: "Check";
    readonly busy: boolean;
    readonly run: () => void;
};
export declare const noCheck: CheckAction;
export interface QuestWorkProps {
    readonly worker: WorkerFactory;
    readonly file: string;
    readonly initialCode: string;
    readonly resetCode: string;
    readonly onCodeChange: (code: string) => void;
    readonly check: CheckAction;
    /** The short result of the last check under the output (passed or the first problem); null for none. */
    readonly verdict: ReactNode;
}
export declare function QuestWork(props: QuestWorkProps): import("react").JSX.Element;
