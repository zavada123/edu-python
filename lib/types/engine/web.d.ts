/**
 * Data from the web for `get_json` of the module `mriya`. A student program can read only open data services
 * of this list, only with GET, and gets only JSON. Nothing of the program goes out but the address. The page
 * gets the data (`core/web-fetch.ts`); the engine gives the program only what the request has (`WebData`).
 */
import type { WebData } from "./protocol.ts";
/** Hosts that a program can read, with what they give. Open services without a key, which a browser page can call. */
export declare const WebHosts: {
    /** Weather forecast and past weather: https://open-meteo.com (free for schools, no key). */
    readonly OpenMeteo: "api.open-meteo.com";
    /** Places by name, with their coordinates: https://open-meteo.com/en/docs/geocoding-api */
    readonly OpenMeteoGeocoding: "geocoding-api.open-meteo.com";
};
export type WebHost = (typeof WebHosts)[keyof typeof WebHosts];
/** Largest answer that a program gets. */
export declare const MaxWebBytes = 1000000;
/** Most addresses that one run can ask: a loop of `get_json` must not load the service. */
export declare const MaxWebRequests = 10;
export declare const webUrlProblem: (url: string) => string;
/** The answer for `url` in the data of a request, if it is there. */
export declare const webDataFor: (data: ReadonlyArray<WebData>, url: string) => WebData | undefined;
