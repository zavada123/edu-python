import { ChevronRight, Lock, MessageCircleQuestion } from "lucide-react"
import type { Requirement, TrialResult } from "../quests/check.ts"
import { Speakers, type StoryLine } from "../quests/types.ts"
import { CodeText } from "./code-text.tsx"
import { cn } from "./kit.tsx"

// Parts of the step column of a mission (`python-quest.tsx`): the brief, the requirements, the trials, the hints
// and the sample solution. The texts are short and in a business tone: there is no character.

/** The story of a step: the order of the client in a box, the notes of the course as plain text. */
export function Brief(props: Readonly<{ lines: readonly StoryLine[] }>) {
  const notes = props.lines.filter((l) => l.speaker === Speakers.Note)
  const orders = props.lines.filter((l) => l.speaker === Speakers.Client)
  return (
    <>
      {notes.map((l, i) => <p key={`n${i}`} className="epq-note"><CodeText text={l.text} /></p>)}
      {orders.length > 0 && (
        <div className="epq-order">
          <span className="epq-box-title">Замовлення</span>
          {orders.map((l, i) => <p key={i}><CodeText text={l.text} /></p>)}
        </div>
      )}
    </>
  )
}

const shown = (text: string): string => (text === "" ? "(нічого)" : text)

/** The trials of a check: ✓ or ✗ for each, and for a wrong one the explanation and the output next to the wanted one. */
export function TrialList(props: Readonly<{ trials: readonly TrialResult[] }>) {
  const passed = props.trials.filter((t) => t._tag === "Passed").length
  return (
    <div className="epq-trials" role="status">
      <p className="epq-section-title">Тести: {passed} з {props.trials.length}</p>
      <ul>
        {props.trials.map((t, i) => (
          <li key={i} className={cn(t._tag === "Passed" ? "is-ok" : "is-bad")}>
            <span className="epq-trial-mark" aria-label={t._tag === "Passed" ? "пройдено" : "не пройдено"}>{t._tag === "Passed" ? "✓" : "✗"}</span>
            <span className="epq-trial-label">{t.label}</span>
            {t._tag === "Wrong" && (
              <div className="epq-trial-why">
                <p><CodeText text={t.message} /></p>
                {t.compare._tag === "Output" && (
                  <div className="epq-compare">
                    <div><span>Програма вивела</span><pre>{shown(t.compare.got)}</pre></div>
                    <div><span>Очікувалось</span><pre>{shown(t.compare.want)}</pre></div>
                  </div>
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** The requirements of a task: a check box for each, updated while the student types and after each check. */
export function RequirementList(props: Readonly<{ items: readonly Requirement[] }>) {
  const met = props.items.filter((r) => r.met).length
  return (
    <div className="epq-reqs">
      <p className="epq-section-title">Вимоги <span className="epq-count">{met} з {props.items.length}</span></p>
      <ul>
        {props.items.map((r) => (
          <li key={r.text} className={cn(r.met && "is-met")}>
            <span className="epq-req-mark" aria-label={r.met ? "виконано" : "ще ні"}>{r.met ? "✓" : ""}</span>
            <span><CodeText text={r.text} /></span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Hints that open one by one: the opened hints, then a button for the next one, then the closed ones. The sample
 * solution opens only after the step is solved, so the student does not copy it.
 */
export function HintLadder(props: Readonly<{ hints: readonly string[]; shown: number; onOpen: () => void }>) {
  return (
    <div className="epq-hints">
      {props.hints.map((h, i) => {
        if (i < props.shown) {
          return (
            <div key={i} className="epq-hint is-open">
              <span className="epq-hint-title">Підказка {i + 1}</span>
              <p><CodeText text={h} /></p>
            </div>
          )
        }
        if (i === props.shown) {
          return (
            <button key={i} type="button" className="epq-hint is-next" onClick={props.onOpen}>
              <span>Підказка {i + 1}</span>
              <ChevronRight aria-hidden />
            </button>
          )
        }
        return (
          <div key={i} className="epq-hint is-locked" aria-disabled>
            <span>Підказка {i + 1} відкриється після підказки {i}</span>
            <Lock aria-hidden />
          </div>
        )
      })}
      <div className="epq-hint is-locked" aria-disabled>
        <span>Зразок розв'язку відкриється, коли пройдеш крок</span>
        <Lock aria-hidden />
      </div>
    </div>
  )
}

/** The program of the author, shown after the step is solved: another way to compare with. */
export function SampleSolution(props: Readonly<{ code: string }>) {
  return (
    <details className="epq-solution">
      <summary>Зразок розв'язку</summary>
      <p className="epq-muted">Твоя програма правильна. Порівняй її з цією: ту саму задачу часто можна розв'язати по-різному.</p>
      <pre>{props.code}</pre>
    </details>
  )
}

/** «Не виходить?»: a button that sends the code of the step to the teacher; the host app shows the form. */
export function HelpBlock(props: Readonly<{ label: string; onAsk: () => void }>) {
  return (
    <div className="epq-help">
      <span>Не виходить знайти помилку? Учитель побачить твій код і відповість.</span>
      <button type="button" className="epq-hint is-next" onClick={props.onAsk}>
        <MessageCircleQuestion aria-hidden />
        <span>{props.label}</span>
      </button>
    </div>
  )
}
