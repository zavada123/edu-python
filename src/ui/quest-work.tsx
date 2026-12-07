import { Option } from "effect"
import { CheckCheck, Minus, Play, Plus, RotateCcw, Square } from "lucide-react"
import { type ReactNode, useEffect, useRef, useState } from "react"
import type { WorkerFactory } from "../core/session.ts"
import { CodeEditor, EditorHeights, type EditorHandle } from "./code-editor.tsx"
import { Button, ButtonSizes, ButtonVariants } from "./kit.tsx"
import { canStop, Console, ConsoleLayouts, errorLineOf, Problem, statusLine, usePythonRun, useSyntaxCheck } from "./run-output.tsx"
import { TkWindows } from "./tk-window.tsx"
import { TurtleCanvas } from "./turtle-canvas.tsx"

// The code column of the mission screen: the file name and the buttons on top, the editor that fills the height,
// and the result under it. There is no symbol bar for phones: the screen stays as simple as an IDE.

/** The button «Перевірити» of a program step, or none for a lesson and a question. */
export type CheckAction =
  | { readonly _tag: "None" }
  | { readonly _tag: "Check"; readonly busy: boolean; readonly run: () => void }

export const noCheck: CheckAction = { _tag: "None" }

const FONT_SIZES = [13, 14, 16, 18, 20, 22, 24] as const
const DEFAULT_FONT = 2

export interface QuestWorkProps {
  readonly worker: WorkerFactory
  readonly file: string
  readonly initialCode: string
  readonly resetCode: string
  readonly onCodeChange: (code: string) => void
  readonly check: CheckAction
  /** The short result of the last check under the output (passed or the first problem); null for none. */
  readonly verdict: ReactNode
}

export function QuestWork(props: QuestWorkProps) {
  const editor = useRef<EditorHandle | null>(null)
  const [code, setCode] = useState(props.initialCode)
  const [font, setFont] = useState(DEFAULT_FONT)
  const run = usePythonRun(props.worker)
  const syntax = useSyntaxCheck(props.worker)
  const onCodeChange = useRef(props.onCodeChange)

  useEffect(() => {
    onCodeChange.current = props.onCodeChange
  }, [props.onCodeChange])

  useEffect(() => {
    onCodeChange.current(code)
  }, [code])

  const start = () => run.start(code)
  const turtle = run.view.ops.length > 0 || /\bturtle\b/.test(code)
  const size = FONT_SIZES[font] ?? FONT_SIZES[DEFAULT_FONT]

  return (
    <div className="epq-work-inner">
      <div className="epq-work-bar">
        <span className="epq-file">{props.file}</span>
        <span className="epq-font" role="group" aria-label="Шрифт і код">
          <button type="button" className="epq-icon-btn epq-font-size" disabled={font === 0} onClick={() => setFont((f) => f - 1)} aria-label="Менший шрифт" title="Менший шрифт">
            <Minus aria-hidden />
          </button>
          <button type="button" className="epq-icon-btn epq-font-size" disabled={font === FONT_SIZES.length - 1} onClick={() => setFont((f) => f + 1)} aria-label="Більший шрифт" title="Більший шрифт">
            <Plus aria-hidden />
          </button>
          <button type="button" className="epq-icon-btn" disabled={code === props.resetCode} onClick={() => editor.current?.setCode(props.resetCode)} aria-label="Скинути код" title="Скинути код">
            <RotateCcw aria-hidden />
          </button>
        </span>
        <span className="epq-work-actions">
          <Button variant={ButtonVariants.Outline} size={ButtonSizes.Sm} disabled={!canStop(run.view.status)} onClick={run.stop}>
            <Square aria-hidden /> <span className="epq-wide-only">Зупинити</span>
          </Button>
          {props.check._tag === "Check" && (
            <Button variant={ButtonVariants.Outline} size={ButtonSizes.Sm} disabled={props.check.busy} onClick={props.check.run}>
              <CheckCheck aria-hidden /> {props.check.busy ? "Перевіряю…" : "Перевірити"}
            </Button>
          )}
          <Button variant={ButtonVariants.Primary} size={ButtonSizes.Sm} disabled={false} onClick={start}>
            <Play aria-hidden /> Запустити
          </Button>
        </span>
      </div>
      <div className="epq-editor" style={{ fontSize: size }}>
        <CodeEditor
          check={syntax}
          initialCode={props.initialCode}
          label="Код програми на Python"
          height={EditorHeights.Fill}
          errorLine={errorLineOf(run.view.status)}
          onChange={setCode}
          onRun={start}
          onReady={(handle) => {
            editor.current = handle
          }}
        />
      </div>
      <div className="epq-output">
        <p className="epy-status" aria-live="polite">{statusLine(run.view.status)}</p>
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
        />
        <Console view={run.view} layout={ConsoleLayouts.Card} onInput={run.provideInput} />
        {turtle && <TurtleCanvas ops={run.view.ops} runId={run.runId} />}
        {props.verdict}
      </div>
    </div>
  )
}
