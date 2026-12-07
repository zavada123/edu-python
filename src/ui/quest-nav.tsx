import { ChevronsLeft, ChevronsRight, X } from "lucide-react"
import { topicLabel } from "../quests/curriculum.ts"
import { isStepDone } from "../quests/progress.ts"
import type { Chapter, Mission, Progress, Step } from "../quests/types.ts"
import { cn } from "./kit.tsx"

// The list of the chapters and steps of a mission, on the left of the mission screen. On a wide screen it is a
// narrow column that the student can fold into a strip; it never covers the task. On a narrow screen it opens
// over the page with the menu button of the top bar.

export interface QuestNavProps {
  readonly mission: Mission
  readonly progress: Progress
  /** The step on the screen. */
  readonly viewing: string
  /** The first step that is not solved: the steps after it are closed. */
  readonly current: string
  readonly folded: boolean
  readonly onFold: () => void
  readonly onOpen: (id: string) => void
  /** Closes the list on a narrow screen. */
  readonly onClose: () => void
}

const solvedIn = (ch: Chapter, p: Progress): number => ch.steps.filter((s) => isStepDone(p, s.id)).length

function StepRow(props: Readonly<{ step: Step; solved: boolean; open: boolean; here: boolean; onOpen: () => void }>) {
  const state = props.solved ? "виконано" : props.open ? "поточний крок" : "ще закрито"
  return (
    <li>
      <button
        type="button"
        disabled={!props.open}
        onClick={props.onOpen}
        aria-current={props.here ? "step" : undefined}
        aria-label={`${props.step.title} (${state})`}
        className={cn("epq-step-row", props.solved && "is-done", props.here && "is-here")}
      >
        <span className="epq-step-mark" aria-hidden>{props.solved ? "✓" : ""}</span>
        <span className="epq-step-name">{props.step.title}</span>
      </button>
    </li>
  )
}

export function QuestNav(props: QuestNavProps) {
  const m = props.mission
  if (props.folded) {
    return (
      <nav className="epq-nav is-folded" aria-label="Кроки місії">
        <button type="button" className="epq-icon-btn" onClick={props.onFold} aria-label="Показати список кроків" title="Показати список кроків">
          <ChevronsRight aria-hidden />
        </button>
        <ol className="epq-nav-strip">
          {m.chapters.map((ch, i) => {
            const active = ch.steps.some((s) => s.id === props.viewing)
            const done = solvedIn(ch, props.progress) === ch.steps.length
            return <li key={ch.id} className={cn(active && "is-active", done && "is-done")} title={ch.title}>{done ? "✓" : i + 1}</li>
          })}
        </ol>
      </nav>
    )
  }
  return (
    <nav className="epq-nav" aria-label="Кроки місії">
      <div className="epq-nav-head">
        <span>Розділи</span>
        <button type="button" className="epq-icon-btn epq-fold" onClick={props.onFold} aria-label="Згорнути список" title="Згорнути список">
          <ChevronsLeft aria-hidden />
        </button>
        <button type="button" className="epq-icon-btn epq-close" onClick={props.onClose} aria-label="Закрити список">
          <X aria-hidden />
        </button>
      </div>
      <ol className="epq-chapters">
        {m.chapters.map((ch, i) => {
          const active = ch.steps.some((s) => s.id === props.viewing)
          const solved = solvedIn(ch, props.progress)
          const done = solved === ch.steps.length
          const first = ch.steps.find((s) => isStepDone(props.progress, s.id) || s.id === props.current)
          return (
            <li key={ch.id} className={cn("epq-ch", active && "is-active", done && "is-done")}>
              <button type="button" className="epq-ch-row" disabled={first === undefined} onClick={() => first !== undefined && props.onOpen(first.id)}>
                <span className="epq-ch-num">{i + 1}</span>
                <span className="epq-ch-title">{ch.title}</span>
                <span className="epq-ch-count">{done ? "✓ " : ""}{solved}/{ch.steps.length}</span>
              </button>
              {active && (
                <>
                  <p className="epq-ch-topics">
                    {ch.topics}
                    {ch.fits.length > 0 ? ` · у школі: ${ch.fits.map(topicLabel).join(", ")}` : ""}
                  </p>
                  <ol className="epq-steps">
                    {ch.steps.map((s) => {
                      const isSolved = isStepDone(props.progress, s.id)
                      return (
                        <StepRow
                          key={s.id}
                          step={s}
                          solved={isSolved}
                          open={isSolved || s.id === props.current}
                          here={s.id === props.viewing}
                          onOpen={() => props.onOpen(s.id)}
                        />
                      )
                    })}
                  </ol>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
