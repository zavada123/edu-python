// src/engine/web.ts
/** Hosts that a program can read, with what they give. Open services without a key, which a browser page can call. */
var WebHosts = {
	/** Weather forecast and past weather: https://open-meteo.com (free for schools, no key). */
	OpenMeteo: "api.open-meteo.com",
	/** Places by name, with their coordinates: https://open-meteo.com/en/docs/geocoding-api */
	OpenMeteoGeocoding: "geocoding-api.open-meteo.com"
};
var hosts = new Set(Object.values(WebHosts));
/** Largest answer that a program gets. */
var MaxWebBytes = 1e6;
/** Most addresses that one run can ask: a loop of `get_json` must not load the service. */
var MaxWebRequests = 10;
/** Why a program cannot read this address (Ukrainian, for the student), or "" when it can. */
var parseUrl = (url) => {
	try {
		return new URL(url);
	} catch {
		return null;
	}
};
var webUrlProblem = (url) => {
	const parsed = parseUrl(url);
	if (parsed === null) return `«${url}» — це не адреса. Адреса починається з https://`;
	if (parsed.protocol !== "https:") return "Адреса має починатися з https://";
	if (parsed.username !== "" || parsed.password !== "" || parsed.port !== "") return "У цій адресі є ім'я, пароль або порт. Такі адреси не можна.";
	if (!hosts.has(parsed.hostname)) return `Програма може брати дані лише з таких сайтів: ${[...hosts].join(", ")}.`;
	return "";
};
/** The answer for `url` in the data of a request, if it is there. */
var webDataFor = (data, url) => data.find((d) => d.url === url);
export { webUrlProblem as a, webDataFor as i, MaxWebRequests as n, WebHosts as r, MaxWebBytes as t };
