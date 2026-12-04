/**
 * Data from the web for `get_json` of the module `mriya`. A student program can read only open data services
 * of this list, only with GET, and gets only JSON. Nothing of the program goes out but the address. The page
 * gets the data (`core/web-fetch.ts`); the engine gives the program only what the request has (`WebData`).
 */
import type { WebData } from "./protocol.ts"

/** Hosts that a program can read, with what they give. Open services without a key, which a browser page can call. */
export const WebHosts = {
  /** Weather forecast and past weather: https://open-meteo.com (free for schools, no key). */
  OpenMeteo: "api.open-meteo.com",
  /** Places by name, with their coordinates: https://open-meteo.com/en/docs/geocoding-api */
  OpenMeteoGeocoding: "geocoding-api.open-meteo.com"
} as const
export type WebHost = (typeof WebHosts)[keyof typeof WebHosts]

const hosts: ReadonlySet<string> = new Set(Object.values(WebHosts))

/** Largest answer that a program gets. */
export const MaxWebBytes = 1_000_000

/** Most addresses that one run can ask: a loop of `get_json` must not load the service. */
export const MaxWebRequests = 10

/** Why a program cannot read this address (Ukrainian, for the student), or "" when it can. */
const parseUrl = (url: string): URL | null => {
  try {
    return new URL(url)
  } catch {
    return null
  }
}

export const webUrlProblem = (url: string): string => {
  const parsed = parseUrl(url)
  if (parsed === null) return `«${url}» — це не адреса. Адреса починається з https://`
  if (parsed.protocol !== "https:") return "Адреса має починатися з https://"
  if (parsed.username !== "" || parsed.password !== "" || parsed.port !== "") return "У цій адресі є ім'я, пароль або порт. Такі адреси не можна."
  if (!hosts.has(parsed.hostname)) return `Програма може брати дані лише з таких сайтів: ${[...hosts].join(", ")}.`
  return ""
}

/** The answer for `url` in the data of a request, if it is there. */
export const webDataFor = (data: ReadonlyArray<WebData>, url: string): WebData | undefined => data.find((d) => d.url === url)
