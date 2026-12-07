import type { Mission, Progress } from "../quests/types.ts";
export interface QuestNavProps {
    readonly mission: Mission;
    readonly progress: Progress;
    /** The step on the screen. */
    readonly viewing: string;
    /** The first step that is not solved: the steps after it are closed. */
    readonly current: string;
    readonly folded: boolean;
    readonly onFold: () => void;
    readonly onOpen: (id: string) => void;
    /** Closes the list on a narrow screen. */
    readonly onClose: () => void;
}
export declare function QuestNav(props: QuestNavProps): import("react").JSX.Element;
