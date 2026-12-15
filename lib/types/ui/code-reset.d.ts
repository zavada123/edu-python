import { Option } from "effect";
import { type RefObject } from "react";
import type { EditorHandle } from "./code-editor.tsx";
export interface CodeReset {
    /** The code before the last reset, while the editor still shows the reset code; `None` shows «Скинути код». */
    readonly undo: Option.Option<string>;
    readonly reset: () => void;
    readonly restore: () => void;
}
export declare function useCodeReset(editor: RefObject<EditorHandle | null>, code: string, resetCode: string): CodeReset;
