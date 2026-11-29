import { type RefObject } from "react";
/**
 * Full screen for a block of the page, for example a mission on a tablet. The block always covers the browser
 * window (CSS). Where the browser has its own full screen (desktops, Android, iPad), the block also asks for it, so
 * that the address bar and the tabs go away. An iPhone has no full screen for a block: there only the CSS works.
 * Esc and the button put the block back.
 */
export interface FullScreen {
    readonly full: boolean;
    readonly toggle: () => void;
}
export declare const useFullScreen: (block: RefObject<HTMLElement | null>) => FullScreen;
