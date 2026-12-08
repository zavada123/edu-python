import { Option } from "effect"
import { Download, FileCode2, FolderOpen, Maximize2, Minimize2, Play, Square, Trash2 } from "lucide-react"
import type { Extension } from "@codemirror/state"
import { type ChangeEvent, type ReactNode, useEffect, useRef, useState } from "react"
import type { WorkerFactory } from "../core/session.ts"
import { Button, ButtonSizes, ButtonVariants, cn } from "./kit.tsx"
import { CodeEditor, EditorHeights, type EditorHandle } from "./code-editor.tsx"
import { canStop, Console, ConsoleLayouts, errorLineOf, Problem, statusLine, usePythonRun, useSyntaxCheck } from "./run-output.tsx"
import { FontButtons, useEditorFont } from "./editor-font.tsx"
import { TkWindows } from "./tk-window.tsx"
import { TurtleCanvas } from "./turtle-canvas.tsx"

// Online IDE for Python in the light style of the mission screen: one top bar with the file and the buttons, then
// the programs of the page (optional), the editor and the result in columns at the full height of the block. On a
// phone the columns become the tabs «Програми», «Код» and «Результат»; "Запустити" opens «Результат». MicroPython runs
// in a Web Worker with `input()`, turtle and tkinter windows. The page owns the files: where they are kept (browser
// or account), the list of programs and the share link (`core/share-link.ts`). The page sets the height with
// `--epy-ide-height`.

/** Largest file that "Відкрити файл" reads: a program, not a data set. */
const MAX_OPEN_FILE_BYTES = 200_000

/** Tabs of a narrow screen. On a wide screen all the columns show. */
const IdeTabs = { Files: "files", Code: "code", Output: "output" } as const
type IdeTab = (typeof IdeTabs)[keyof typeof IdeTabs]

const tabTitles: Record<IdeTab, string> = { [IdeTabs.Files]: "Програми", [IdeTabs.Code]: "Код", [IdeTabs.Output]: "Результат" }

const pythonFileName = (name: string): string => (/\.py$/i.test(name) ? name : `${name.replace(/\s+/g, "_")}.py`)

/** Saves the code as a `.py` file on the device of the student. */
const downloadCode = (fileName: string, code: string): void => {
  const url = URL.createObjectURL(new Blob([code], { type: "text/x-python;charset=utf-8" }))
  const link = document.createElement("a")
  link.href = url
  link.download = pythonFileName(fileName)
  link.click()
  URL.revokeObjectURL(url)
}

export interface PythonIdeProps {
  readonly worker: WorkerFactory
  /** Name on the file tab and of the downloaded file. */
  readonly fileName: string
  /** Code at the start. The page gives a new `key` to open another program. */
  readonly initialCode: string
  readonly onCodeChange: (code: string) => void
  /** Text about where the code is kept ("Збережено в кабінеті"). */
  readonly saveNote: string
  /** Buttons of the page at the end of the toolbar (share, new program). */
  readonly actions: ReactNode
  /** Panel to the left of the editor (the programs of a student); `null` for a guest. */
  readonly sidebar: ReactNode
  /** More CodeMirror extensions of the page (the shared editing of a class board), added when the editor is created. */
  readonly editorExtensions?: Extension
  /** Each new value starts the program, as the "Запустити" button ("run in all browsers" of a class board). */
  readonly runRequest?: number
}

export function PythonIde(props: PythonIdeProps) {
  const editor = useRef<EditorHandle | null>(null)
  const fileInput = useRef<HTMLInputElement>(null)
  const [code, setCode] = useState(props.initialCode)
  const [full, setFull] = useState(false)
  const [tab, setTab] = useState<IdeTab>(IdeTabs.Code)
  const [notice, setNotice] = useState("")
  const font = useEditorFont()
  const run = usePythonRun(props.worker)
  const check = useSyntaxCheck(props.worker)
  const onCodeChange = useRef(props.onCodeChange)

  useEffect(() => {
    onCodeChange.current = props.onCodeChange
  }, [props.onCodeChange])

  useEffect(() => {
    if (!full) return
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFull(false)
    }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [full])

  const change = (next: string) => {
    setCode(next)
    onCodeChange.current(next)
  }

  const runCode = (source: string) => {
    setTab(IdeTabs.Output)
    run.start(source)
  }
  const start = () => runCode(code)

  // The code of the editor at the time of the request: the newest code, not the code of the last render.
  const latestCode = useRef(code)
  latestCode.current = code
  const runRequest = props.runRequest ?? 0
  useEffect(() => {
    if (runRequest > 0) runCode(latestCode.current)
    // Only a new request starts a run; the code comes from the ref.
  }, [runRequest])

  const openFile = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    event.target.value = ""
    if (file === undefined) return
    if (file.size > MAX_OPEN_FILE_BYTES) return setNotice("Файл завеликий: відкрий файл програми .py")
    file.text().then(
      (text) => {
        editor.current?.setCode(text)
        setTab(IdeTabs.Code)
        setNotice(`Відкрито файл ${file.name}`)
      },
      () => setNotice("Не вдалося прочитати файл")
    )
  }

  const turtle = run.view.ops.length > 0 || /\bturtle\b/.test(code)
  const status = statusLine(run.view.status)
  const files = props.sidebar !== null
  const tabs = Object.values(IdeTabs).filter((t) => files || t !== IdeTabs.Files)
  const fullTitle = full ? "Звичайний вигляд" : "На весь екран"

  return (
    <section
      aria-label="Онлайн-редактор Python"
      data-python-ide
      className={cn("epy epy-ide", full && "epy-ide--full", files && "has-files", `is-tab-${tab}`)}
    >
      <div className="epy-ide-bar">
        <span className="epy-ide-file">
          <FileCode2 aria-hidden />
          <span>{pythonFileName(props.fileName)}</span>
        </span>
        <span className="epy-ide-note" aria-live="polite">{notice !== "" ? notice : props.saveNote}</span>
        <span className="epy-ide-tools" role="group" aria-label="Файл і шрифт">
          <FontButtons font={font} />
          <button type="button" className="epq-icon-btn" onClick={() => fileInput.current?.click()} aria-label="Відкрити файл" title="Відкрити файл .py">
            <FolderOpen aria-hidden />
          </button>
          <button type="button" className="epq-icon-btn" onClick={() => downloadCode(props.fileName, code)} aria-label="Завантажити" title="Завантажити файл .py">
            <Download aria-hidden />
          </button>
          <button type="button" className="epq-icon-btn" onClick={() => setFull((f) => !f)} aria-label={fullTitle} title={fullTitle}>
            {full ? <Minimize2 aria-hidden /> : <Maximize2 aria-hidden />}
          </button>
          <input ref={fileInput} type="file" accept=".py,.txt,text/plain,text/x-python" hidden aria-label="Файл програми" onChange={openFile} />
        </span>
        <span className="epy-ide-actions">
          {props.actions}
          <Button variant={ButtonVariants.Outline} size={ButtonSizes.Sm} disabled={!canStop(run.view.status)} onClick={run.stop}>
            <Square aria-hidden /> <span className="epq-wide-only">Зупинити</span>
          </Button>
          <Button variant={ButtonVariants.Primary} size={ButtonSizes.Sm} disabled={false} onClick={start}>
            <Play aria-hidden /> Запустити
          </Button>
        </span>
      </div>
      <div className="epy-ide-tabs" role="tablist" aria-label="Що показати">
        {tabs.map((t) => (
          <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>
            {tabTitles[t]}
          </button>
        ))}
      </div>
      <div className="epy-ide-body">
        {files && <div className="epy-ide-files">{props.sidebar}</div>}
        <div className="epy-ide-code" style={{ fontSize: font.size }} title="Ctrl + Enter теж запускає програму">
          <CodeEditor
            check={check}
            initialCode={props.initialCode}
            label={`Код програми ${pythonFileName(props.fileName)}`}
            height={EditorHeights.Fill}
            errorLine={errorLineOf(run.view.status)}
            onChange={change}
            onRun={start}
            extensions={props.editorExtensions ?? []}
            onReady={(handle) => {
              editor.current = handle
            }}
          />
        </div>
        <div className="epy-ide-out">
          <div className="epy-ide-out-head">
            <span className="epy-ide-out-title">Результат</span>
            <span className="epy-ide-status" aria-live="polite">{status}</span>
            <button type="button" className="epq-icon-btn" disabled={run.view.status._tag === "Idle"} onClick={run.clear} aria-label="Очистити" title="Очистити результат">
              <Trash2 aria-hidden />
            </button>
          </div>
          <div className="epy-ide-out-scroll">
            <Problem status={run.view.status} />
            <TkWindows
              key={run.runId}
              scene={run.view.scene}
              dialogs={run.view.dialogs}
              active={run.view.status._tag === "Window"}
              onInput={(input, layout) => run.session.current?.send(input, layout)}
              onCloseDialog={() => run.session.current?.closeDialog()}
              images={run.view.images}
              ask={run.view.status._tag === "Asking" ? Option.some(run.view.status.ask) : Option.none()}
              onAnswer={(value, files) => run.session.current?.answer(value, files)}
              downloads={run.view.downloads}
              onDismissDownload={(name) => run.session.current?.dismissDownload(name)}
              openOnTop
            />
            <Console view={run.view} layout={ConsoleLayouts.Panel} onInput={run.provideInput} />
            {turtle && <TurtleCanvas ops={run.view.ops} runId={run.runId} />}
          </div>
        </div>
      </div>
    </section>
  )
}
