import type { WebData } from "../engine/protocol.ts";
/** Gets the answer of the web for one address. The session uses `fetchWebData`; tests give saved answers. */
export type WebFetcher = (url: string) => Promise<WebData>;
/** How long the page waits for a service. */
export declare const WebTimeoutMs = 10000;
export declare const fetchWebData: WebFetcher;
