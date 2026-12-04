/**
 * Checks of the Python tasks: the words a program must use (on the syntax tree, the program does not run),
 * the trials (the program runs), and the answers. Every message is in Ukrainian, in the words of a teacher.
 */
import { parser } from "@lezer/python"
import { explainError } from "../core/errors.ts"
import { keyChar, keyCode, keysym } from "../core/tk-input.ts"
import { decodeDialog, decodeScene, type TkDialog, TkManagerKinds, type TkScene, type TkWidget } from "../core/tk-scene.ts"
import { KeyKinds, MouseKinds, type TkInput, type TurtleOp } from "../engine/protocol.ts"
import { type Driver, type DriverFactory, type Turn, TurnEnds } from "./run.ts"
import type { AnswerStep, ConsoleTrial, DrawingCheck, DrawingTrial, ProgramStep, Trial, WindowAction, WindowCheck, WindowTrial } from "./types.ts"

/** Output as the student sees it: `\r\n` is `\n`, spaces at the ends of lines and empty lines at the end do not count. */
export const normalizeOutput = (raw: string): string =>
  raw
    .normalize("NFC")
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t ]+$/, ""))
    .join("\n")
    .replace(/\n+$/, "")

/** An answer as the student may type it: letter case, ґ/г, apostrophes, spaces and the last full stop do not count. */
export const normalizeAnswer = (s: string): string =>
  s
    .trim()
    .toLowerCase()
    .replace(/ґ/g, "г")
    .replace(/[’ʼ`]/g, "'")
    .replace(/[.,!]+$/g, "")
    .replace(/\s+/g, " ")

export const answerIsRight = (step: AnswerStep, text: string): boolean => {
  const a = normalizeAnswer(text)
  return a !== "" && step.accepted.some((x) => normalizeAnswer(x) === a)
}

/** Keywords (`for`, `while`, `elif`…) and names (`input`, `Entry`, `mainloop`…) in the code; text in strings and comments does not count. */
export const wordsOf = (code: string): ReadonlySet<string> => {
  const words = new Set<string>()
  parser.parse(code).iterate({
    enter: (node) => {
      if (node.name === "VariableName" || node.name === "PropertyName") words.add(code.slice(node.from, node.to))
      else if (/^[a-z]+$/.test(node.name)) words.add(node.name)
    }
  })
  return words
}

/** Words of `mustUse` that the code does not have. */
export const missingWords = (step: ProgramStep, code: string): readonly string[] => {
  const words = wordsOf(code)
  return step.mustUse.filter((w) => !words.has(w))
}

/** One line of the list of requirements that the student sees while typing. Words in `backticks` are code. */
export interface Requirement {
  readonly text: string
  readonly met: boolean
}

/**
 * The requirements of a program step for the code that the student types now: each word of `mustUse` (checked on
 * the syntax tree at once) and the trials. `trialsPassed` is true only when the last check of this same code
 * passed every trial: after a change the student must check again.
 */
export const requirementsOf = (step: ProgramStep, code: string, trialsPassed: boolean): readonly Requirement[] => {
  const missing = missingWords(step, code)
  return [
    ...step.mustUse.map((w): Requirement => ({ text: `У програмі є \`${w}\``, met: !missing.includes(w) })),
    { text: `Програма проходить усі випробування (${step.trials.length})`, met: trialsPassed }
  ]
}

/** The output to compare: what the program printed and what the trial wants. */
export type Compare = { readonly _tag: "None" } | { readonly _tag: "Output"; readonly got: string; readonly want: string }

export type TrialResult =
  | { readonly _tag: "Passed"; readonly label: string }
  | { readonly _tag: "Wrong"; readonly label: string; readonly message: string; readonly compare: Compare }

const noCompare: Compare = { _tag: "None" }

/** A message about a turn that did not end as the trial needs, or "" when the turn is fine. */
const turnProblem = (turn: Turn, code: string): string => {
  switch (turn.end) {
    case TurnEnds.Finished:
    case TurnEnds.Waiting:
      return ""
    case TurnEnds.NeedInput:
      return "Програма чекає більше значень, ніж дає це випробування. Перевір, скільки разів у ній викликається `input()`."
    case TurnEnds.NeedData:
      return "Програма просить дані з адреси, якої немає в цьому завданні. Перевір адресу в `get_json()`: її треба взяти з умови без змін."
    case TurnEnds.Failed: {
      const error = explainError(turn.traceback, code)
      const line = error.line._tag === "Some" ? ` у рядку ${error.line.value}` : ""
      return `Програма зупинилася з помилкою${line}: ${error.explanation}`
    }
    case TurnEnds.OutputLimit:
      return "Програма вивела забагато тексту. Можливо, цикл ніколи не закінчується."
    case TurnEnds.TimeLimit:
      return "Програма працювала понад 5 секунд. Можливо, цикл `while` ніколи не закінчується."
    case TurnEnds.LoadFailed:
      return "Не вдалося завантажити Python. Перевір інтернет і спробуй ще раз."
  }
}

const runConsole = async (driver: Driver, code: string, trial: ConsoleTrial): Promise<TrialResult> => {
  const turn = await driver.run(code, trial.input, trial.web)
  const problem = turnProblem(turn, code)
  const got = normalizeOutput(turn.output)
  const want = normalizeOutput(trial.output)
  const compare: Compare = { _tag: "Output", got, want }
  if (problem !== "") return { _tag: "Wrong", label: trial.label, message: problem, compare }
  if (got === want) return { _tag: "Passed", label: trial.label }
  const known = trial.mistakes.find((m) => normalizeOutput(m.output) === got)
  return { _tag: "Wrong", label: trial.label, message: known === undefined ? trial.why : known.why, compare }
}

const sceneOf = (json: string): TkScene | null => {
  const update = decodeScene(json)
  return update._tag === "Scene" && update.scene.windows.some((w) => w.visible) ? update.scene : null
}

const byId = (a: TkWidget, b: TkWidget): number => a.id - b.id

/** Widgets that a geometry manager shows: a `Label` without `.pack()` is not in the window. */
const shownWidgets = (scene: TkScene): readonly TkWidget[] => scene.widgets.filter((w) => w.manager.kind !== TkManagerKinds.None)

/** The user action for a trial action, or a message when the window has no such field or button. */
const inputFor = (scene: TkScene, action: WindowAction): TkInput | string => {
  switch (action._tag) {
    case "Type": {
      const field = shownWidgets(scene).filter((w) => w.kind === "Entry").sort(byId)[action.field - 1]
      return field === undefined
        ? `У вікні немає ${action.field}-го поля для введення (\`Entry\`).`
        : { _tag: "Edit", widget: field.id, text: action.text }
    }
    case "Click": {
      const button = shownWidgets(scene).find((w) => w.kind === "Button" && w.text.trim() === action.button)
      return button === undefined ? `У вікні немає кнопки з написом «${action.button}».` : { _tag: "Invoke", widget: button.id }
    }
    case "Pick": {
      const choice = shownWidgets(scene).find((w) => (w.kind === "Checkbutton" || w.kind === "Radiobutton") && w.text.trim() === action.text)
      return choice === undefined
        ? `У вікні немає прапорця (\`Checkbutton\`) або перемикача (\`Radiobutton\`) з написом «${action.text}».`
        : { _tag: "Invoke", widget: choice.id }
    }
    case "Key": {
      const window = scene.windows.find((w) => w.visible)
      const widget = scene.focus !== 0 ? scene.focus : window === undefined ? 0 : window.id
      return { _tag: "Key", kind: KeyKinds.Press, widget, keysym: keysym(action.key), char: keyChar(action.key), keycode: keyCode(action.key), modifiers: [] }
    }
    case "Tap": {
      const window = scene.windows.find((w) => w.visible)
      if (window === undefined) return NO_WINDOW
      return {
        _tag: "Mouse",
        kind: MouseKinds.Press,
        widget: window.id,
        item: 0,
        button: 1,
        count: 1,
        buttons: 1,
        delta: 0,
        x: action.x,
        y: action.y,
        rootX: window.x + action.x,
        rootY: window.y + action.y,
        modifiers: []
      }
    }
  }
}

const NUMBER = /-?\d+(?:[.,]\d+)?(?:e[+-]?\d+)?/gi
const EPSILON = 1e-9

const lastNumber = (text: string): number => {
  const found = text.match(NUMBER)
  const last = found === null ? undefined : found.at(-1)
  return last === undefined ? Number.NaN : Number(last.replace(",", "."))
}

const isNumber = (text: string): boolean => /^-?\d+(?:[.,]\d+)?$/.test(text.trim())

/** True when a widget text shows the wanted value (see `WindowCheck` "Shows"). */
export const showsValue = (text: string, want: string): boolean =>
  isNumber(want)
    ? Math.abs(lastNumber(text) - Number(want.trim().replace(",", "."))) < EPSILON
    : text.toLowerCase().includes(want.trim().toLowerCase())

const quoted = (texts: readonly string[]): string => texts.filter((t) => t.trim() !== "").map((t) => `«${t.trim()}»`).join(", ")

/** Names of the shapes of a `Canvas`, for the messages. */
const shapeNames: Readonly<Record<string, string>> = {
  rectangle: "прямокутників (`create_rectangle`)",
  oval: "овалів (`create_oval`)",
  polygon: "многокутників (`create_polygon`)",
  line: "ліній (`create_line`)",
  text: "написів (`create_text`)"
}

/** What a trial saw: the last state of the windows, the message windows, and the fields that it filled. */
interface Seen {
  readonly scene: TkScene
  readonly dialogs: readonly TkDialog[]
  readonly typed: ReadonlySet<number>
}

/** A message when the window does not meet the check, or "". */
const windowProblem = (seen: Seen, check: WindowCheck, why: string): string => {
  const { scene, typed } = seen
  switch (check._tag) {
    case "Title": {
      const titles = scene.windows.map((w) => w.title)
      return titles.includes(check.text) ? "" : `Заголовок вікна ${quoted(titles) || "порожній"}, а треба «${check.text}». ${why}`
    }
    case "Widget":
      return shownWidgets(scene).some((w) => w.kind === check.kind && (check.text === "" || w.text.trim() === check.text))
        ? ""
        : why
    case "Shows": {
      const shown = shownWidgets(scene).filter((w) => (w.kind === "Label" || w.kind === "Entry") && !typed.has(w.id))
      if (shown.some((w) => showsValue(w.text, check.text))) return ""
      const now = quoted(shown.map((w) => w.text))
      return `${why} Треба, щоб вікно показало ${check.text}${now === "" ? "." : `, а воно показує: ${now}.`}`
    }
    case "Size": {
      const window = scene.windows.find((w) => w.visible)
      if (window !== undefined && window.width === check.width && window.height === check.height) return ""
      const now = window === undefined || window.width < 0 ? "розмір не задано" : `зараз ${window.width}x${window.height}`
      return `Вікно має бути ${check.width}x${check.height} (${now}). ${why}`
    }
    case "Background": {
      const window = scene.windows.find((w) => w.visible)
      const bg = window === undefined ? "" : window.bg.toLowerCase()
      return bg === check.color.toLowerCase() ? "" : `Фон вікна має бути «${check.color}»${bg === "" ? "" : `, а він «${bg}»`}. ${why}`
    }
    case "Message": {
      const want = check.text.toLowerCase()
      if (seen.dialogs.some((d) => d.title.toLowerCase().includes(want) || d.message.toLowerCase().includes(want))) return ""
      return seen.dialogs.length === 0
        ? `Вікно повідомлення не з'явилося. ${why}`
        : `Вікно повідомлення з'явилося, але в ньому немає «${check.text}». ${why}`
    }
    case "Draws": {
      const items = shownWidgets(scene).filter((w) => w.kind === "Canvas").flatMap((w) => w.items)
      const fits = items.filter((i) => i.type === check.shape && !i.hidden && (check.fill === "" || i.fill.toLowerCase() === check.fill.toLowerCase()))
      if (fits.length >= check.count) return ""
      const color = check.fill === "" ? "" : ` кольору «${check.fill}»`
      return `На полотні має бути щонайменше ${check.count} ${shapeNames[check.shape] ?? check.shape}${color}, а є ${fits.length}. ${why}`
    }
  }
}

const dialogsOf = (turn: Turn): readonly TkDialog[] =>
  turn.dialogs.flatMap((json) => {
    const dialog = decodeDialog(json)
    return dialog._tag === "Some" ? [dialog.value] : []
  })

const NO_WINDOW = "Вікно не відкрилося або закрилося. Перевір, що програма створює вікно `Tk()` і закінчується рядком `root.mainloop()` (з назвою твого вікна)."

const runWindow = async (driver: Driver, code: string, trial: WindowTrial): Promise<TrialResult> => {
  const wrong = (message: string): TrialResult => ({ _tag: "Wrong", label: trial.label, message, compare: noCompare })
  const first = await driver.run(code, "", [])
  const problem = turnProblem(first, code)
  if (problem !== "") return wrong(problem)
  let scene = first.end === TurnEnds.Waiting ? sceneOf(first.scene) : null
  const typed = new Set<number>()
  const dialogs: TkDialog[] = [...dialogsOf(first)]
  for (const action of trial.actions) {
    if (scene === null) return wrong(NO_WINDOW)
    const input = inputFor(scene, action)
    if (typeof input === "string") return wrong(input)
    if (input._tag === "Edit") typed.add(input.widget)
    const turn = await driver.event(input)
    const failed = turnProblem(turn, code)
    if (failed !== "") return wrong(failed)
    dialogs.push(...dialogsOf(turn))
    scene = turn.end !== TurnEnds.Waiting ? null : turn.scene === "" ? scene : sceneOf(turn.scene)
  }
  if (scene === null) return wrong(NO_WINDOW)
  const seen: Seen = { scene, dialogs, typed }
  const message = trial.expect.map((c) => windowProblem(seen, c, trial.why)).find((m) => m !== "")
  return message === undefined ? { _tag: "Passed", label: trial.label } : wrong(message)
}

/** A straight line of the turtle: from (x1, y1) to (x2, y2). */
interface Segment {
  readonly x1: number
  readonly y1: number
  readonly x2: number
  readonly y2: number
}

/** Two lines in one direction that touch are one line: `forward(50)` two times is a line of 100. */
const LINE_TOLERANCE = 1
const SAME_DIRECTION = 0.9999

const lengthOf = (s: Segment): number => Math.hypot(s.x2 - s.x1, s.y2 - s.y1)

const continues = (a: Segment, b: Segment): boolean => {
  const la = lengthOf(a)
  const lb = lengthOf(b)
  if (la === 0 || lb === 0) return false
  const touch = Math.hypot(b.x1 - a.x2, b.y1 - a.y2) < LINE_TOLERANCE / 10
  const dot = ((a.x2 - a.x1) * (b.x2 - b.x1) + (a.y2 - a.y1) * (b.y2 - b.y1)) / (la * lb)
  return touch && dot > SAME_DIRECTION
}

/** The lines that the turtle drew with the pen down, after the last `clear()`. */
export const linesOf = (ops: readonly TurtleOp[]): readonly Segment[] => {
  let lines: Segment[] = []
  let x = 0
  let y = 0
  for (const op of ops) {
    if (op._tag === "Clear") lines = []
    if (op._tag !== "Move") continue
    const segment: Segment = { x1: x, y1: y, x2: op.x, y2: op.y }
    x = op.x
    y = op.y
    if (!op.pen || lengthOf(segment) === 0) continue
    const last = lines.at(-1)
    if (last !== undefined && continues(last, segment)) lines = [...lines.slice(0, -1), { ...last, x2: op.x, y2: op.y }]
    else lines = [...lines, segment]
  }
  return lines
}

const afterClear = (ops: readonly TurtleOp[]): readonly TurtleOp[] => {
  const last = ops.findLastIndex((op) => op._tag === "Clear")
  return ops.slice(last + 1)
}

/** "4 відрізки довжиною 100, 2 відрізки довжиною 50" or "жодного відрізка". */
const linesSummary = (lines: readonly Segment[]): string => {
  const counts = new Map<number, number>()
  for (const line of lines) {
    const length = Math.round(lengthOf(line))
    counts.set(length, (counts.get(length) ?? 0) + 1)
  }
  if (counts.size === 0) return "жодного відрізка"
  const shown = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 4)
  return shown.map(([length, count]) => `${count} шт. довжиною ${length}`).join(", ")
}

const drawingProblem = (ops: readonly TurtleOp[], check: DrawingCheck, why: string): string => {
  const drawn = afterClear(ops)
  switch (check._tag) {
    case "Lines": {
      const lines = linesOf(ops)
      const fit = lines.filter((l) => Math.abs(lengthOf(l) - check.length) <= LINE_TOLERANCE).length
      if (fit === check.count) return ""
      return `Черепашка намалювала ${fit} відрізків довжиною ${check.length}, а треба ${check.count}. Зараз на малюнку: ${linesSummary(lines)}. ${why}`
    }
    case "Color": {
      const want = check.color.toLowerCase()
      const used = drawn.some((op) => op._tag === "Move" && op.pen && op.color.toLowerCase() === want)
      return used ? "" : `На малюнку немає ліній кольору «${check.color}». ${why}`
    }
    case "Fill": {
      const want = check.color.toLowerCase()
      const filled = drawn.some((op) => op._tag === "Fill" && op.color.toLowerCase() === want)
      return filled ? "" : `На малюнку немає фігури, зафарбованої кольором «${check.color}». ${why}`
    }
    case "Dots": {
      const dots = drawn.filter((op) => op._tag === "Dot").length
      return dots >= check.count ? "" : `Черепашка поставила ${dots} крапок, а треба щонайменше ${check.count}. ${why}`
    }
    case "NoLines": {
      const lines = linesOf(ops)
      return lines.length === 0 ? "" : `Черепашка лишила слід: ${linesSummary(lines)}. ${why}`
    }
  }
}

const runDrawing = async (driver: Driver, code: string, trial: DrawingTrial): Promise<TrialResult> => {
  const turn = await driver.run(code, trial.input, [])
  const problem = turnProblem(turn, code)
  const message = problem !== "" ? problem : trial.expect.map((c) => drawingProblem(turn.ops, c, trial.why)).find((m) => m !== "")
  return message === undefined ? { _tag: "Passed", label: trial.label } : { _tag: "Wrong", label: trial.label, message, compare: noCompare }
}

const runOn = (driver: Driver, code: string, trial: Trial): Promise<TrialResult> => {
  switch (trial._tag) {
    case "Console":
      return runConsole(driver, code, trial)
    case "Window":
      return runWindow(driver, code, trial)
    case "Drawing":
      return runDrawing(driver, code, trial)
  }
}

/** Runs one trial on a fresh engine: a program of the previous trial does not change the next one. */
export const runTrial = async (drivers: DriverFactory, code: string, trial: Trial): Promise<TrialResult> => {
  const driver = drivers()
  try {
    return await runOn(driver, code, trial)
  } finally {
    driver.close()
  }
}

export type ProgramVerdict =
  | { readonly _tag: "Solved"; readonly trials: readonly TrialResult[] }
  | { readonly _tag: "Failed"; readonly trials: readonly TrialResult[] }
  /** The program does not have these words of `mustUse`: it does not run. */
  | { readonly _tag: "MustUse"; readonly words: readonly string[] }
  | { readonly _tag: "LoadFailed" }

const LOAD_FAILED = "Не вдалося завантажити Python. Перевір інтернет і спробуй ще раз."

/** Checks a program: first the words it must use, then every trial. */
export const checkProgram = async (drivers: DriverFactory, step: ProgramStep, code: string): Promise<ProgramVerdict> => {
  const missing = missingWords(step, code)
  if (missing.length > 0) return { _tag: "MustUse", words: missing }
  const trials: TrialResult[] = []
  for (const trial of step.trials) trials.push(await runTrial(drivers, code, trial))
  if (trials.some((t) => t._tag === "Wrong" && t.message === LOAD_FAILED)) return { _tag: "LoadFailed" }
  return trials.every((t) => t._tag === "Passed") ? { _tag: "Solved", trials } : { _tag: "Failed", trials }
}

/** A short message about a verdict, in Ukrainian. Words in `backticks` are code. */
export const verdictMessage = (verdict: ProgramVerdict): string => {
  switch (verdict._tag) {
    case "Solved":
      return "Усі випробування пройдено!"
    case "Failed": {
      const passed = verdict.trials.filter((t) => t._tag === "Passed").length
      return `Пройдено ${passed} з ${verdict.trials.length} випробувань. Подивись, що пішло не так, виправ програму й перевір ще раз.`
    }
    case "MustUse":
      return `У цьому завданні програма має використати ${verdict.words.map((w) => `\`${w}\``).join(", ")}.`
    case "LoadFailed":
      return LOAD_FAILED
  }
}
