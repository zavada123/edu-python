<h1 align="center">edu-python</h1>

<p align="center">
  <b>A Python online IDE for school: MicroPython in the browser with <code>input()</code>, turtle, tkinter windows and error explanations in Ukrainian.</b><br>
  An editor and a terminal for lessons, homework and practical works, plus the same engine for server-side checks. Made for computer science lessons in grades 5–9.
</p>

<p align="center">
  <a href="https://github.com/zavada123/edu-python/actions/workflows/pages.yml"><img alt="Build and deploy" src="https://github.com/zavada123/edu-python/actions/workflows/pages.yml/badge.svg?branch=main"></a>
  <a href="https://zavada123.github.io/edu-python/"><img alt="Live demo" src="https://img.shields.io/badge/demo-live-2ea44f?logo=githubpages&logoColor=white"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue.svg"></a>
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white">
  <img alt="React 19" src="https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black">
  <img alt="MicroPython 1.29" src="https://img.shields.io/badge/MicroPython-1.29-2b2728?logo=micropython&logoColor=white">
  <img alt="CodeMirror 6" src="https://img.shields.io/badge/CodeMirror-6-d30707">
</p>

<p align="center">
  <a href="https://zavada123.github.io/edu-python/"><b>Live demo</b></a> ·
  <a href="https://github.com/zavada123/edu-python/actions/workflows/pages.yml"><b>CI &amp; deploys</b></a> ·
  <a href="#installation">Installation</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#api">API</a>
</p>

<p align="center">
  <a href="https://zavada123.github.io/edu-python/"><img src="docs/screenshot.png" alt="edu-python: the editor on the left, the terminal with input() on the right" width="800"></a>
</p>

## Why

Students write their first programs on phones and old school computers. A server sandbox for every run is slow and costly, and Pyodide is heavy (about 6 MB). `edu-python` runs [MicroPython](https://micropython.org) (WebAssembly, about 200 KB gzipped) in a Web Worker. The first run starts in less than 0.3 s on a slow phone, and the page works without network after the first load.

School programs need more than `print()`: they ask for values with `input()`, draw with `turtle` and open windows with `tkinter`. This package gives all three in the browser, explains errors in Ukrainian in the words of a teacher, and runs the same engine in Node, so a server can check a task with the same `turtle` and `tkinter`. It was built for [EduProstir](https://eduprostir.com), a Ukrainian learning platform.

## Features

- **Online IDE** (`PythonIde`), in the same light style as the mission screen: one top bar (the file, font size buttons, open and download `.py` files, full screen, the buttons of the page, «Зупинити», «Запустити»), then the programs of the page (optional), the editor and the result in columns at the height `--epy-ide-height`. On a phone the columns are the tabs «Програми», «Код» and «Результат», and «Запустити» opens «Результат». There is no symbol bar. Esc closes the full screen, Ctrl + Enter runs.
- **Compact runner** (`PythonRunner`) for a lesson or a task: the editor grows with the code, "Скинути код" puts back the starter code.
- **`input()` in the terminal**, as in IDLE. The worker cannot wait for a value without `SharedArrayBuffer` (COOP/COEP headers on every page), so a program that asks for a value stops and runs again with all values, with the same `random` seed. The student sees one continuous run.
- **Types in the terminal**: `print` shows strings, numbers and `True` / `False` / `None` in the colors of the editor, so `print("10", 10)` shows a string and a number. The text of the output does not change (task checks compare the same text).
- **Letter case and `math` as in CPython**: MicroPython changes the case only of Latin letters, so the engine runs `s.upper()` as `_mriya_text(s).upper()` (`text-case.ts`, the lines of the code stay the same). `upper`, `lower`, `capitalize`, `title`, `swapcase`, `isupper`, `islower`, `isalpha` and `isalnum` work with Ukrainian letters. `math` gets `hypot`, `dist`, `gcd`, `lcm`, `isqrt`, `comb`, `perm`, `prod` and `fsum`.
- **turtle** with the names and the geometry of CPython `turtle` (`forward`, `circle` with `extent` and `steps`, `begin_fill`, `write` with a font, `speed`, `bgcolor`, `shape`…), animated frame by frame on a 600 × 600 canvas. `position()` and `heading()` work, because the state lives in Python.
- **tkinter**: `Tk`, `Toplevel`, `Label`, `Button`, `Entry`, `Text` (tags with colours and fonts, marks, `search`, undo/redo, clipboard), `ScrolledText`, `Checkbutton`, `Radiobutton`, `Scale`, `Spinbox`, `Listbox`, `Scrollbar`, `Menu` (menu bar, cascades, `tk_popup`), `Menubutton`, `OptionMenu`, `Frame`, `LabelFrame`, `PanedWindow`, `Canvas` (with widgets of `create_window`), `PhotoImage` (PNG and GIF), `StringVar` / `IntVar` / `DoubleVar` / `BooleanVar`, `pack` / `grid` / `place` (with the cavity of `pack`: `side=RIGHT` and `side=BOTTOM` go to the far side), events (`bind`), `after()`, `messagebox` (also `askyesno` and other questions), `simpledialog`, `colorchooser`, `filedialog` (open a file from the computer, save a file for download), `tkinter.font` (named fonts, `measure`, `nametofont`), `option_add` and `ttk` (`Style` with `configure` and `map`, `Combobox`, `Notebook`, `Treeview`, `Progressbar`, `Separator`). Buttons show `activebackground` / `activeforeground` when pressed, `overrelief` and `cursor`. Windows look like Windows windows in any page theme.
- **Windows on a screen**: `geometry("300x200+780+410")` puts a window on the 1920 × 1080 "screen" of the program: the windows stand on the page one beside another as on the screen, a small screen under them shows where each window is, and the student drags a window by its title bar (the program gets `<Configure>`). A new `Toplevel` goes a little lower and to the right, as in Windows; `minsize`, `maxsize`, `attributes("-alpha")`, `-topmost`, `lift()` and `state("zoomed")` work.
- **Windows on top of the page**: in `PythonIde` the windows of a program open on top of the page (`openOnTop` of `TkWindows`), at the exact size of `geometry()`; "На весь екран" shows them on the whole screen, "Повернути в панель" puts them back next to the terminal. `winfo_height()` and `winfo_width()` give the shown size until the page shows the window again or the program calls `update()`, as in Tk, so `root.geometry(f'400x{root.winfo_height() + 150}')` makes the window higher with each click.
- **`mainloop()` is needed**: a program that shows a window and ends without `mainloop()` gets the hint "Допиши останнім рядком `root.mainloop()`" (IDLE keeps such a window open, Python does not).
- **Safe windows**: everything a program shows (texts, file names, file contents) is drawn as text, never as HTML; an image is shown only after its bytes are checked as PNG or GIF, and a saved file is only downloaded, never opened on the page.
- **Marks while typing**: half a second after the last key a worker of its own compiles the code (the program does not run) and the editor marks the line of a syntax error with a wavy line and a dot by the line number; the hint shows the same Ukrainian explanation as after a run, for example "Між `'<1>'` і `click67` бракує коми" (`useSyntaxCheck`, `createSyntaxChecker`, `@codemirror/lint`).
- **Mistakes before the run**: when the code compiles, `checkCode` (on the syntax tree of `@lezer/python`, the program does not run) marks what Python finds only during a run: a name that is never created ("Якщо це значення, яке функція `dodavania` має отримати, додай параметр: `def dodavania(a, b):`"), a call with a different number of values than the `def` or than a function of `turtle`/`tkinter`, a function called above its `def`, `count += 1` in a function without `global`, text from `input()` in arithmetic, `x = input` and `root.mainloop` without brackets, a lost `int(a)`, checks close to Pyright (a method or a module with a typo: "У `root` (вікна) немає `titel`. Можливо, `title`?", `import turtl`, text + number, wrong values for methods such as `root.geometry(400, 300)`, a variable that gets a value only in an `if` without `else`, a `def` written twice, a method without `self`, the result of a function without `return` or of `a.sort()`), and in tkinter `command=f()`, a `bind` handler without `event`, a button `command` that needs a value.
- **Hints while typing**: as in a desktop IDE, a list of names opens while the student types (`@codemirror/autocomplete`, `completions.ts`): keywords with their usual form (`for i in range(10):`), builtins with a description in Ukrainian, the variables and functions of the program, names of `from tkinter import *`, and members after a dot: `root.` (a window from `Tk()`), `turtle.`, `pen.` (a `Turtle()`), `name.` (a string). A function is inserted with brackets and the cursor inside. The names of the modules come from the engine (`src/core/python-api.ts`, written by `UPDATE_API=1 npx vitest run test/python-api.test.ts`).
- **Errors in Ukrainian**: MicroPython often says only "invalid syntax". `explainError` finds the usual cause: no colon, a bracket or a quote not closed, `=` in a condition, no indent, smart quotes, Cyrillic letters in a Latin word, a typo in a known name ("Python не знає слова `pritn`. Можливо, мало бути `print`?"). The error line is red in the editor; the original message is under a fold.
- **Data from the web**: `from mriya import get_json` gives the JSON of an open data service as dictionaries and lists. Only the weather services of Open-Meteo (`api.open-meteo.com`, `geocoding-api.open-meteo.com`), only GET over `https`, without cookies. The worker has no network: a program that asks for data stops, the page gets it (`fetchWebData`, `web-fetch.ts`) and runs the program again with it, as with `input()`. Task trials give saved answers of the service (`ConsoleTrial.web`), so the checks need no network. A page with a Content-Security-Policy must allow these hosts in `connect-src`.
- **Limits**: 5 s of work (waiting for `input()` does not count), 200 000 characters of output, a Stop button. A loop that never ends does not freeze the page: the worker is stopped.
- **Phones**: a symbol bar (`Tab ( ) : " ' = , + - * / < > [ ] # _`) on touch screens in `PythonIde` and `PythonRunner` (the mission screen has none); smart quotes from a phone keyboard become plain quotes.
- **Share link**: the code goes in the fragment of the address (`#code=…`, base64url of UTF-8, up to 6 000 characters), which never reaches the server.
- **Server checks**: `runProgram` runs a program with the whole input known in advance and returns its output, a traceback, "needs more input" or "output limit".
- **Tasks with automatic checks** (`PythonQuest`, `edu-python/quests`): the course «EduPython Lab». The student writes programs for clients from real life (a cinema, a school, a sports club, a pizzeria, a radio club), and each mission is a set of orders. The texts are short and in a business tone, for grades 7–9: there is no character. The mission screen works like an IDE and fills the height that the page gives it (`--epq-height`, the whole window by default): a thin top bar with the progress, the list of chapters and steps on the left (it folds into a strip and never covers the task; on narrower screens it opens with the menu button), the step in the middle (the order of the client, the task, the requirements that mark themselves while the student types and after each check, hints that open one by one, the sample solution only after the step is solved) and the editor with the result on the right at the full height (font size buttons, «Зупинити», «Перевірити», «Запустити»). On a phone the step and the code are two tabs, «Умова» and «Код», and there is no symbol bar. A program step runs the student's program on trials and shows ✓ or ✗ for each, with an explanation in Ukrainian ("Програма склеїла 7 і 3 як текст…") and the output next to the wanted output. Window trials type into the fields of a tkinter window, click its buttons and read what it shows. A step can ask for words such as `for` or `while` (found on the syntax tree). The missions are one course, in the order that is best to learn Python, not by grades: «Перші замовлення» (`print`, `input`, `if`, `for`), «Черепашка-художник» (`turtle`, colours and fills, loops that draw), «Паролі й коди» (`while`, `len`, letters by number), «Ігрова студія» (`round`, `abs`, `elif`, functions, a `tkinter` window, events and `messagebox`, `Canvas`), «Свій калькулятор» (`Label`, `Button`, `Entry`) «Калькулятор Pro» (`try`, `.grid()`, `lambda`, safe evaluation), «Піцерія «Орбіта»» (`Radiobutton`, `Checkbutton`, `IntVar`, `BooleanVar`, loops in a window) «Бібліотека даних» (lists, slices, `sorted`, methods of strings, `math`) and «Метеостанція» (dictionaries, real data of the weather service Open-Meteo with `get_json`). A task uses only Python words that a lesson before it explained (`LessonStep.teaches`): `curriculum.ts` lists the tracked words, and a test checks every reference program, starter and lesson example in the course order. Each chapter names the school topics that it fits (`Chapter.fits`, shown in the list of steps as «у школі: 7 кл. §12»), so that the teacher can pick tasks for a topic. Turtle trials run the program and check the drawing: the straight lines and their lengths (two `forward(50)` in one direction are one line of 100), the colours, the fills, the dots, or that the turtle drew no line. Window trials can type into fields, click buttons, tick check boxes and radio buttons, press keys and click the window, and check the title, the size, the background, the texts, the message windows and the figures of a `Canvas`.
- **Ukrainian UI**, keyboard friendly, WCAG AA colors for the code, light and dark page themes through CSS variables.

<p align="center">
  <img src="docs/tkinter.png" alt="A tkinter window drawn next to the editor" width="49%">
  <img src="docs/turtle.png" alt="The compact runner with a turtle star" width="49%">
</p>

## Installation

Install straight from GitHub and pin a commit. The built package is committed in `lib/`, so nothing is compiled on install.

```bash
npm install github:zavada123/edu-python#<commit>
```

MicroPython, CodeMirror and lucide-react are installed with the package (versions are pinned). Peer dependencies: `effect` 4.0.0-rc.117, and `react` with `react-dom` 19 or newer for `edu-python/react` (not needed for the engine in Node).

> The UI entry point brings CodeMirror, so load the page that uses it lazily with `React.lazy`.

## Usage

### 1. Add the worker file

Programs run in a Web Worker. The page makes its own worker file, so its bundler finds the `.wasm` of MicroPython:

```ts
// src/python-worker.ts
import wasmUrl from "@micropython/micropython-webassembly-pyscript/micropython.wasm?url"
import { startPythonWorker } from "edu-python/worker"

startPythonWorker(wasmUrl)
```

With Vite, the worker is a module worker (MicroPython uses top-level await), and MicroPython must stay out of dependency pre-bundling:

```ts
// vite.config.ts
export default defineConfig({
  worker: { format: "es" },
  optimizeDeps: { exclude: ["@micropython/micropython-webassembly-pyscript"] }
})
```

### 2. Render the Online IDE

```tsx
import { browserWorker } from "edu-python/core"
import { PythonIde } from "edu-python/react"
import "edu-python/style.css"

const worker = browserWorker(() => new Worker(new URL("./python-worker.ts", import.meta.url), { type: "module" }))

<PythonIde
  worker={worker}
  fileName="main.py"
  initialCode={localStorage.getItem("main.py") ?? 'print("Привіт!")'}
  onCodeChange={(code) => localStorage.setItem("main.py", code)}
  saveNote="Код зберігається в цьому браузері"
  actions={<ShareButton />}   // your buttons at the end of the toolbar, or null
  sidebar={<MyPrograms />}    // a panel left of the editor (a list of programs), or null
/>
```

The IDE does not store files itself: the page decides where the code lives (the browser, the account of a student) and gives a new `key` to open another program.

### 3. Or the compact runner in a lesson or a task

```tsx
import { type EditorHandle, PythonRunner } from "edu-python/react"

const editor = useRef<EditorHandle | null>(null)

<PythonRunner
  worker={worker}
  initialCode={draft ?? starterCode}  // a saved draft or the starter code
  resetCode={starterCode}             // what «Скинути код» puts back
  onCodeChange={(code) => saveDraft(code)}
  onEditorReady={(handle) => { editor.current = handle }} // e.g. to put a draft from the server in later
  note="Код збережено в кабінеті"     // short text at the end of the toolbar, or ""
/>
```

### Share link

```ts
import { shareFragmentOf, sharedCodeOf } from "edu-python/core"
import { Option } from "effect"

const link = Option.map(shareFragmentOf(code), (fragment) => `${location.origin}/ide#${fragment}`) // none if the code is too long
const shared = sharedCodeOf(location.hash) // Option<string>
```

### Check a program on the server

The engine runs in Node without a browser:

```ts
import { loadNodeEngine, runProgram } from "edu-python/engine"

const engine = await loadNodeEngine()
const result = runProgram(engine, "a = int(input())\nprint(a * 2)", "21\n", () => {})
// { _tag: "Finished", output: "42\n" }
// or { _tag: "Crashed", output, traceback } | { _tag: "NeedsInput", output } | { _tag: "OutputLimit" }
```

`runProgram` does not stop a program that never ends, and MicroPython can reach JavaScript (`import js`). Never run student code in the server process: run it in a child process with a time limit, an empty environment and the [Node permission model](https://nodejs.org/api/permissions.html) (`--permission`, read access only to the engine files, `--disallow-code-generation-from-strings`), and replace the first entry of the `proxy_js_ref` table with an empty object so that `import js` gives nothing. One process per submission keeps one student from changing `builtins` for another. EduProstir does it this way in `packages/python/src/sandbox.ts`.

### Tasks with automatic checks

```tsx
import { emptyProgress, spaceStation } from "edu-python/quests"
import { PythonQuest } from "edu-python/react"

<PythonQuest
  mission={spaceStation}
  worker={worker}
  initialProgress={saved ?? emptyProgress(spaceStation)}
  onChange={(progress) => saveDraft(progress)}
  onStepSolved={(report) => report.finished && saveResult(report)}
  endExtra={null}
  back={<a href="/missions">← Місії</a>}
/>
```

The mission screen fills the height of its block: `--epq-height` (the whole window by default). Put it in a block of the full window, for example `position: fixed; inset: 0`, so that nothing else is above or below the task. `back` goes at the start of the top bar (`null` for none).

The checks run in a new worker for each trial. In Node, give the checks the engine: `checkProgram(engineDriver(engine), step, code)` (`engineDriver` is in `edu-python/engine`). `checkMission` checks all saved answers of a mission again. The tests in `test/quests.test.ts` run every reference program on its trials, so a new mission is checked when it is added.

### Theme

All colors are CSS variables on `.epy`. Set them on the page to use its own theme, also for a dark theme. A selector stronger than `.epy` wins even when `style.css` loads later:

```css
html .epy {
  --epy-primary: var(--primary);
  --epy-text: var(--foreground);
  --epy-card: var(--card);
}
```

| Variable | Used for |
|---|---|
| `--epy-primary`, `--epy-primary-hover`, `--epy-primary-text`, `--epy-primary-soft` | "Запустити", focus, the input field |
| `--epy-text`, `--epy-muted`, `--epy-muted-text` | Text, the terminal and the gutter, secondary text |
| `--epy-card`, `--epy-border`, `--epy-ring`, `--epy-radius` | Panels, borders, focus ring, corners |
| `--epy-danger`, `--epy-danger-soft`, `--epy-warning`, `--epy-warning-soft`, `--epy-info`, `--epy-info-soft` | Error, time limit and hint boxes |
| `--epy-font`, `--epy-font-mono` | Fonts of the UI and of the code |
| `--epy-code-keyword`, `--epy-code-string`, `--epy-code-number`, `--epy-code-comment`, `--epy-code-title` | Code colors (WCAG AA on `--epy-muted`) |
| `--tk-*` | tkinter windows (they keep their Windows look by default) |

## API

| Entry point | Contents |
|---|---|
| `edu-python/react` | `PythonIde`, `PythonRunner`, `PythonQuest` and their parts: `CodeEditor`, `Console`, `Problem`, `SymbolBar`, `TkWindows`, `TurtleCanvas`, `usePythonRun` |
| `edu-python/core` | `browserWorker`, `createRunSession` (the run without React), `explainError`, `plainPunctuation`, `shareFragmentOf` / `sharedCodeOf`, `decodeScene`, the worker protocol, `inputLines`, `TestSeed`. No React and no engine |
| `edu-python/quests` | Missions (`missions`, `spaceStation`, `turtleArtist`, `stationSecrets`, `gameStudio`, `calculator`, `calculatorPro`, `cafe`, `dataLibrary`, `weatherStation`), the school topics (`topics`, `unknownWords`, `topicLabel`), `checkProgram`, `checkMission`, `answerIsRight`, the progress (`emptyProgress`, `markSolved`, `currentStep`, `makeReport`) and `workerDriver`. No React |
| `edu-python/worker` | `startPythonWorker(wasmUrl)` for the worker file of the page |
| `edu-python/engine` | `loadEngine`, `loadNodeEngine`, `runProgram`, `silentSink`, the protocol and the Python texts of `turtle` and `tkinter` (`pythonLibrary`, `pythonPrelude`). For Node and for workers |
| `edu-python/style.css` | Styles of the components |

### `<PythonIde>` props

| Prop | Type | Description |
|---|---|---|
| `worker` | `WorkerFactory` | From `browserWorker(() => new Worker(...))`. A new worker starts for every run |
| `fileName` | `string` | Name on the file tab and of the downloaded file |
| `initialCode` | `string` | Code at the start. Change the component `key` to open another program |
| `onCodeChange` | `(code: string) => void` | Called after every change |
| `saveNote` | `string` | Where the code is kept, shown on the file tab |
| `actions` | `ReactNode` | Page buttons at the end of the toolbar (share, new program), or `null` |
| `sidebar` | `ReactNode` | A panel left of the editor (a list of programs), or `null` |

### `<PythonRunner>` props

| Prop | Type | Description |
|---|---|---|
| `worker` | `WorkerFactory` | As above |
| `initialCode` | `string` | Code at the start: a draft or the starter code |
| `resetCode` | `string` | Code that "Скинути код" puts back |
| `onCodeChange` | `(code: string) => void` | Called on the first render and after every change |
| `onEditorReady` | `(editor: EditorHandle) => void` | The editor handle: `setCode`, `insert`, `moveCursor`, `focus` |
| `note` | `string` | Short text at the end of the toolbar, `""` for none |

### Limits

| Constant | Value | What |
|---|---|---|
| `TimeLimitMs` | 5 000 | Work time of one run; waiting for `input()` or for a click in a window does not count |
| `MaxOutputChars` | 200 000 | Terminal output of one run |
| `MaxSceneChars` | 4 000 000 | One state of the tkinter windows (JSON) |
| `MaxFileBytes` | 2 MB | One file that the student gives to a program (`filedialog`) |
| `MAX_SHARED_CODE_LENGTH` | 6 000 | Code in a share link |
| `MaxWebRequests` | 10 | Addresses that one run can ask with `get_json` |
| `MaxWebBytes` | 1 000 000 | One answer of a service for `get_json` |
| `WebTimeoutMs` | 10 000 | How long the page waits for a service |

## Development

```bash
npm install
npm run dev        # demo: the Online IDE and the compact runner
npm test           # engine, turtle, tkinter, errors, session, share link (Node, the real MicroPython)
npm run typecheck
npm run build      # type check and build the demo into dist/
npm run build:lib  # build the package into lib/ (commit lib/ with your changes)
```

Project layout:

- `src/engine` — MicroPython loading, the worker protocol, `runProgram` and the Python texts in `py/` (`prelude.py`, `turtle.py`, `tkinter/`). No React and no page.
- `src/core` — the run session (limits, `input()` replay, Stop), error explanations, turtle and tkinter scenes, the share link and the worker code. No React.
- `src/ui` — the React components and `python.css`.
- `src/demo` — the demo page on GitHub Pages.
- `test` — tests with the real engine in Node.

Every push to `main` runs the tests and deploys the demo to GitHub Pages: see the [workflow runs](https://github.com/zavada123/edu-python/actions/workflows/pages.yml).

## Roadmap

- A few files in one project (`import` of a student module).
- `input()` without replay, when the page can send COOP/COEP headers (`SharedArrayBuffer`).
- More of `tkinter`: `ttk.Notebook`, `ttk.Treeview`, `ttk.Progressbar`, `PanedWindow`. Now they give a clear error in Ukrainian.
- Dialogs (`askyesno`, `filedialog`) in a handler without running the handler again: now the handler starts over with the answer, so what it did before the dialog happens twice.
- An English UI and error explanations.

## License

[MIT](LICENSE). MicroPython is licensed under MIT, CodeMirror under MIT, lucide under ISC.
