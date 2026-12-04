/**
 * The page reads data from the web for `get_json` of a student program (`engine/web.ts`). Only GET, without
 * cookies and without the referrer, only the hosts of `WebHosts`, at most `MaxWebBytes`, with a time limit.
 * All problems become `Failed` with a Ukrainian reason: the program gets it as `OSError`.
 */
import { MaxWebBytes, webUrlProblem } from "../engine/web.ts"
import type { WebData } from "../engine/protocol.ts"

/** Gets the answer of the web for one address. The session uses `fetchWebData`; tests give saved answers. */
export type WebFetcher = (url: string) => Promise<WebData>

/** How long the page waits for a service. */
export const WebTimeoutMs = 10_000

const failed = (url: string, reason: string): WebData => ({ _tag: "Failed", url, reason })

const read = async (url: string, signal: AbortSignal): Promise<WebData> => {
  const response = await fetch(url, { method: "GET", credentials: "omit", referrerPolicy: "no-referrer", redirect: "error", signal })
  if (!response.ok) return failed(url, `Сайт відповів помилкою ${response.status}. Перевір адресу.`)
  const body = await response.text()
  if (body.length > MaxWebBytes) return failed(url, "Сайт дав забагато даних. Попроси менше: менше днів або менше значень.")
  return { _tag: "Body", url, body }
}

export const fetchWebData: WebFetcher = async (url) => {
  const problem = webUrlProblem(url)
  if (problem !== "") return failed(url, problem)
  const controller = new AbortController()
  const timer = setTimeout(() => {
    controller.abort()
  }, WebTimeoutMs)
  try {
    return await read(url, controller.signal)
  } catch {
    return failed(url, "Не вдалося отримати дані з сайту. Перевір інтернет і спробуй ще раз.")
  } finally {
    clearTimeout(timer)
  }
}
