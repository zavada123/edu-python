/**
 * Messages between the page and the Python worker (`worker.ts`). The worker runs student code in
 * MicroPython (WebAssembly). The page owns the run: it starts the worker, enforces the time limit,
 * and stops the worker with `terminate()`.
 *
 * `input()` cannot block the worker without `SharedArrayBuffer`. Thus a run that needs a value it does not
 * have stops with `NeedInput`. The page asks the student and runs the program again from the start with
 * one more value. The seed of `random` is the same for all replays of one run, so the output repeats.
 *
 * A window program (tkinter) stops at `mainloop()` with `Waiting`: the engine keeps the program state, and
 * the page shows the windows. Each user action is an `EventRequest`; the worker calls the handlers of the
 * program and sends the new state of the windows (a scene: JSON of `tkinter/_core.py`).
 */

/** One drawing command of the turtle (`turtle.py`). Coordinates: origin in the centre, y goes up. */
export type TurtleOp =
  | { readonly _tag: "Move"; readonly x: number; readonly y: number; readonly pen: boolean; readonly color: string; readonly width: number }
  | { readonly _tag: "Turn"; readonly heading: number }
  | { readonly _tag: "Dot"; readonly x: number; readonly y: number; readonly size: number; readonly color: string }
  /** `begin_fill()`: the fill of the next `Fill` goes under everything drawn after this command. */
  | { readonly _tag: "FillStart" }
  | { readonly _tag: "Fill"; readonly points: ReadonlyArray<number>; readonly color: string }
  | { readonly _tag: "Text"; readonly x: number; readonly y: number; readonly text: string; readonly align: string; readonly font: string; readonly color: string }
  | { readonly _tag: "Stamp"; readonly x: number; readonly y: number; readonly heading: number; readonly color: string }
  | { readonly _tag: "Background"; readonly color: string }
  | { readonly _tag: "Clear" }
  | { readonly _tag: "Visible"; readonly visible: boolean }
  | { readonly _tag: "Look"; readonly pen: string; readonly fill: string }
  | { readonly _tag: "Speed"; readonly speed: number }

/**
 * Console text: program output, the prompt of `input()`, or a value that the student typed for `input()`
 * (shown in a different style). Task tests compare only `Output`: the prompt text is free.
 */
export const ChunkKinds = { Output: "output", Prompt: "prompt", Input: "input" } as const
export type ChunkKind = (typeof ChunkKinds)[keyof typeof ChunkKinds]

/**
 * Type of a value that `print` shows (`prelude.py`): the console colors it as the editor does, so
 * `print("10", 10)` shows a string and a number in different colors. Text without a type (separators,
 * `sys.stdout.write`, lists and other objects) has no `value`.
 */
export const ValueKinds = { Number: "number", String: "string", Constant: "constant" } as const
export type ValueKind = (typeof ValueKinds)[keyof typeof ValueKinds]

export interface Chunk {
  readonly kind: ChunkKind
  readonly text: string
  /** Only for `Output`: the text is one value of this type that `print` shows. */
  readonly value?: ValueKind
}

/**
 * Adds `chunk` to the end of `chunks`. Program output of the same type joins the last chunk: a loop of
 * `print(i)` does not make a new chunk for every newline. Prompts and typed values stay apart.
 */
export const appendChunk = (chunks: Array<Chunk>, chunk: Chunk): void => {
  const last = chunks.at(-1)
  if (last !== undefined && chunk.kind === ChunkKinds.Output && last.kind === ChunkKinds.Output && last.value === chunk.value) {
    chunks[chunks.length - 1] = { ...last, text: last.text + chunk.text }
    return
  }
  chunks.push(chunk)
}

export const MouseKinds = { Press: "Press", Release: "Release", Motion: "Motion", Enter: "Enter", Leave: "Leave", Wheel: "Wheel" } as const
export type MouseKind = (typeof MouseKinds)[keyof typeof MouseKinds]

export const KeyKinds = { Press: "Press", Release: "Release" } as const
export type KeyKind = (typeof KeyKinds)[keyof typeof KeyKinds]

/** A user action in a window of the program (`tkinter/_page.py`). `widget` is the id of a window or widget. */
export type TkInput =
  /** Click on a button, a check box or a radio button: the `command` of the widget. */
  | { readonly _tag: "Invoke"; readonly widget: number }
  /**
   * `x`, `y`: from the top left corner of the widget; `rootX`, `rootY`: on the "screen". `item`: the canvas
   * figure under the pointer, or 0. `count`: 2 for a double click. `buttons`: pressed buttons, as in the DOM.
   */
  | {
    readonly _tag: "Mouse"
    readonly kind: MouseKind
    readonly widget: number
    readonly item: number
    readonly button: number
    readonly count: number
    readonly buttons: number
    readonly delta: number
    readonly x: number
    readonly y: number
    readonly rootX: number
    readonly rootY: number
    readonly modifiers: ReadonlyArray<string>
  }
  /** `widget`: the field with the focus, or the window. `keysym` and `char` as in Tk. */
  | {
    readonly _tag: "Key"
    readonly kind: KeyKind
    readonly widget: number
    readonly keysym: string
    readonly char: string
    readonly keycode: number
    readonly modifiers: ReadonlyArray<string>
  }
  /** New text of an Entry or a Text, or a new value of a Scale, after the student changed it. */
  | { readonly _tag: "Edit"; readonly widget: number; readonly text: string }
  /** The close button of a window. */
  | { readonly _tag: "Close"; readonly widget: number }
  /** The student dragged a window by its title bar: its new place on the "screen". */
  | { readonly _tag: "Move"; readonly widget: number; readonly x: number; readonly y: number }
  /** The page shows a window for the first time (`<Map>`, `<Expose>`, `<Configure>`). */
  | { readonly _tag: "Shown"; readonly widget: number }
  /** A timer of `after()` (the worker sends it itself). */
  | { readonly _tag: "Timer"; readonly timer: number }
  /** The student selected text in a Text: offsets in characters (code points), `caret` is the cursor. */
  | { readonly _tag: "Selection"; readonly widget: number; readonly start: number; readonly end: number; readonly caret: number }
  /** The student chose rows of a Listbox or a value of a Combobox: their numbers. */
  | { readonly _tag: "Pick"; readonly widget: number; readonly items: ReadonlyArray<number> }
  /** The student opened or closed a row of a Treeview: the number of the shown row. */
  | { readonly _tag: "Toggle"; readonly widget: number; readonly index: number }
  /** A click on a heading of a Treeview: the number of the shown column. */
  | { readonly _tag: "Heading"; readonly widget: number; readonly index: number }
  /** An arrow of a Spinbox. */
  | { readonly _tag: "Spin"; readonly widget: number; readonly up: boolean }
  /** A command of a menu: `widget` is the Menu, `index` the number of the entry. */
  | { readonly _tag: "MenuItem"; readonly widget: number; readonly index: number }
  /** The student copied or cut text in a field: `clipboard_get()` gives it. */
  | { readonly _tag: "Clipboard"; readonly text: string }

/** Place and size of a window or widget on the page, for `winfo_…`: id, x, y, width, height. */
export type TkBox = readonly [id: number, x: number, y: number, width: number, height: number]

/**
 * A file that the student gave to the program in an "Open" dialog (`tkinter.filedialog`). The engine writes
 * it to the folder of the program before the run. `name` has no folders (`safeFileName`).
 */
export interface ProgramFile {
  readonly name: string
  readonly data: Uint8Array
}

/**
 * Answers to the dialogs of `tkinter` that wait for the student (askyesno, askstring, askopenfilename…), in
 * the order the program asks. A dialog without an answer stops the run with `Asking`; the page asks and
 * sends the same request again with one more answer, as with `input()`. Each answer is JSON.
 */
export interface Answers {
  readonly answers?: ReadonlyArray<string>
  readonly files?: ReadonlyArray<ProgramFile>
  /** Answers of the web for `get_json` of the module `mriya` (`web.ts`). */
  readonly web?: ReadonlyArray<WebData>
}

/**
 * The answer of the web for one address that a program asked with `get_json`. The worker has no network: a run
 * that asks an address it does not have stops with `NeedData`. The page gets the data (`fetchWebData`) and
 * runs the program again with it, as with `input()`. Task trials give saved data, so a check does not need
 * the network and its output is known.
 */
export type WebData =
  | { readonly _tag: "Body"; readonly url: string; readonly body: string }
  /** The page could not get the data: the program gets an `OSError` with this text (Ukrainian). */
  | { readonly _tag: "Failed"; readonly url: string; readonly reason: string }

export interface EventRequest extends Answers {
  readonly _tag: "Event"
  readonly input: TkInput
  readonly layout: ReadonlyArray<TkBox>
}

export interface RunRequest extends Answers {
  readonly _tag: "Run"
  readonly code: string
  readonly inputs: ReadonlyArray<string>
  readonly seed: number
}

/** Compiles the code without running it, for the marks of the editor while the student types. */
export interface CheckRequest {
  readonly _tag: "Check"
  /** The answer carries it back: the page uses only the answer to its last check. */
  readonly id: number
  readonly code: string
}

export type WorkerRequest = RunRequest | EventRequest | CheckRequest

export type WorkerMessage =
  /** The engine is loaded and the program starts now: the time limit counts from this message. */
  | { readonly _tag: "Started" }
  /**
   * `scenes`: new states of the windows (JSON), the last one is the current; "null" when the windows are
   * closed. `dialogs`: new message windows of `tkinter.messagebox` (JSON).
   */
  | {
    readonly _tag: "Progress"
    readonly chunks: ReadonlyArray<Chunk>
    readonly ops: ReadonlyArray<TurtleOp>
    readonly scenes: ReadonlyArray<string>
    readonly dialogs: ReadonlyArray<string>
    /** Pictures of `PhotoImage` that are new or changed (JSON of `tkinter/_images.py`). */
    readonly images?: ReadonlyArray<string>
    /** Files that the program saved through a "Save" dialog: the page offers to download them. */
    readonly downloads?: ReadonlyArray<ProgramFile>
  }
  /** The worker calls the handlers of one user action or timer: the time limit counts from this message. */
  | { readonly _tag: "Handling" }
  /** The program is at `mainloop()` or the handlers are done: the windows wait for the user. */
  | { readonly _tag: "Waiting" }
  | { readonly _tag: "Finished" }
  | { readonly _tag: "NeedInput" }
  /**
   * The program asks data from the web (`get_json`) that the request does not have. `event`: the user action or
   * timer whose handler asks; null when the program asks before `mainloop()`. The page gets the data and sends
   * the request again with it.
   */
  | { readonly _tag: "NeedData"; readonly url: string; readonly event: EventRequest | null }
  /**
   * A dialog waits for the student (JSON of the question, `tkinter/_core.py` `ask`). `event`: the user action
   * or timer whose handler asks; null when the program asks before `mainloop()`. The page sends it again
   * (or runs the program again) with one more answer.
   */
  | { readonly _tag: "Asking"; readonly dialog: string; readonly event: EventRequest | null }
  /** Uncaught Python exception: the traceback text as MicroPython prints it. */
  | { readonly _tag: "Failed"; readonly traceback: string }
  | { readonly _tag: "OutputLimit" }
  | { readonly _tag: "LoadFailed"; readonly message: string }
  /** The answer to `Check`: the traceback of the SyntaxError, or "" when the code compiles. */
  | { readonly _tag: "Checked"; readonly id: number; readonly traceback: string }

/** Console limit: a loop that prints forever must not use all memory of the phone. */
export const MaxOutputChars = 200_000
/** Limit of one window state (JSON): a canvas with too many figures stops the program as too much output. */
export const MaxSceneChars = 4_000_000
/** A program that works longer than this is stopped (a loop that never ends). Waiting for input does not count. */
export const TimeLimitMs = 5_000

/** Values for `input()`: one per line of the test input. A newline at the end does not add an empty value. */
export const inputLines = (input: string): ReadonlyArray<string> => {
  const lines = input.replace(/\r\n?/g, "\n").split("\n")
  if (lines.at(-1) === "") lines.pop()
  return lines
}

/** Largest file that the student can give to a program, and that a program can give to the student. */
export const MaxFileBytes = 2 * 1024 * 1024

/**
 * A file name for the folder of the program: no folders, no control characters, no hidden files. `null`
 * when nothing is left. The same name goes to the `download` of a link on the page.
 */
export const safeFileName = (name: string): string | null => {
  const base = name.split(/[\\/]/).at(-1) ?? ""
  const clean = base.replace(/[\u0000-\u001f\u007f<>:"|?*]/g, "").trim().slice(0, 120)
  if (clean === "" || clean === "." || clean === ".." || clean.startsWith(".")) return null
  return clean
}

/** The seed of `random` in task tests: the same output on every check. */
export const TestSeed = 1
