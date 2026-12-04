/**
 * `edu-python/core`: the browser side without React and without the engine. The run session (`input()`, time and
 * output limits, Stop), the explanation of errors in Ukrainian, the scenes of turtle and tkinter, the data of the web for `get_json`, and the share link.
 */
export * from "./engine/protocol.ts"
export { explainError, type ProgramError } from "./core/errors.ts"
export { CheckSeverities, type CheckSeverity, checkCode, type CodeWarning } from "./core/code-check.ts"
export { plainPunctuation } from "./core/punctuation.ts"
export {
  browserWorker,
  createRunSession,
  idleView,
  type RunSession,
  type RunStatus,
  type RunView,
  type StopReason,
  StopReasons,
  type WorkerFactory,
  type WorkerPort
} from "./core/session.ts"
export { fetchWebData, type WebFetcher, WebTimeoutMs } from "./core/web-fetch.ts"
export { MaxWebBytes, MaxWebRequests, type WebHost, WebHosts, webUrlProblem } from "./engine/web.ts"
export { MAX_SHARED_CODE_LENGTH, shareFragmentOf, sharedCodeOf } from "./core/share-link.ts"
export { decodeDialog, decodeScene, type TkDialog, type TkScene, type TkWindow } from "./core/tk-scene.ts"
