export interface EditorFont {
    /** Font size of the code in pixels. */
    readonly size: number;
    readonly step: number;
    readonly setStep: (step: number) => void;
}
export declare function useEditorFont(): EditorFont;
export declare function FontButtons(props: Readonly<{
    font: EditorFont;
}>): import("react").JSX.Element;
