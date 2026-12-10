import { Maximize2, Menu, Minimize2, RotateCcw } from "lucide-react"
import { type FormEvent, type ReactNode, useMemo, useRef, useState } from "react"
import type { WorkerFactory } from "../core/session.ts"
import { answerIsRight, checkProgram, passedMarks, type ProgramVerdict, requirementsOf, verdictLine, verdictMessage } from "../quests/check.ts"
import { allSteps, currentStep, emptyProgress, isStepDone, makeReport, markSolved, taskSteps } from "../quests/progress.ts"
import { workerDriver } from "../quests/run.ts"
import { type CheckReport, courseTitle, type HelpAction, type LessonStep, type Mission, type Progress, type Report, type Step } from "../quests/types.ts"
import { CodeText } from "./code-text.tsx"
import { useFullScreen } from "./full-screen.ts"
import { Button, ButtonSizes, ButtonVariants, cn } from "./kit.tsx"
import { Brief, HelpBlock, HintLadder, RequirementList, SampleSolution, TrialList } from "./quest-parts.tsx"
import { QuestNav } from "./quest-nav.tsx"
import { noCheck, QuestWork } from "./quest-work.tsx"

// Missions of Python tasks (`edu-python/quests`) as one work screen, in the style of an IDE: a thin top bar, the
// list of steps on the left (it folds into a strip), the step in the middle (the order of the client, the
// requirements that mark themselves, hints that open one by one) and the editor with the result on the right, at the
// full height. On a phone the step and the code are two tabs. The block fills the height that the page gives it
// (`--epq-height`, the whole window by default). The page keeps the progress: it gets every change in `onChange`.

export interface PythonQuestProps {
  readonly mission: Mission
  readonly worker: WorkerFactory
  /** Saved progress to continue; `emptyProgress(mission)` for a new start. Progress of another mission is ignored. */
  readonly initialProgress: Progress
  /** After every change (a solved step, a hint, a draft), to save it. */
  readonly onChange: (progress: Progress) => void
  /** After every solved step. `report.finished` is true when every task step is solved. */
  readonly onStepSolved: (report: Report) => void
  /** After every check of a task step, passed or not: the host app can keep the attempts for the teacher. */
  readonly onChecked: (report: CheckReport) => void
  /** The block «Не виходить?» with a button to ask the teacher; null hides it (a guest has no teacher). */
  readonly help: HelpAction | null
  /** Shown on the final screen under the result, for example a link to the next mission. */
  readonly endExtra: ReactNode
  /** At the start of the top bar, for example a link back to the list of missions; null for none. */
  readonly back: ReactNode
}

const END = "end"
const WRONG_ANSWER = "Відповідь неправильна. Запусти програму ще раз і уважно подивись на результат."

const Tabs = { Task: "task", Code: "code" } as const
type Tab = (typeof Tabs)[keyof typeof Tabs]

type Check =
  | { readonly _tag: "Idle" }
  | { readonly _tag: "Checking" }
  /** `code`: the program that was checked. */
  | { readonly _tag: "Done"; readonly verdict: ProgramVerdict; readonly code: string }
  | { readonly _tag: "WrongAnswer" }

const idle: Check = { _tag: "Idle" }

function Lesson(props: Readonly<{ step: LessonStep }>) {
  return (
    <div className="epq-lesson">
      {props.step.explain.map((p, i) => <p key={i}><CodeText text={p} /></p>)}
      <div className="epq-syntax">
        <span className="epq-section-title">Як пишеться</span>
        <pre>{props.step.syntax}</pre>
      </div>
      <table className="epq-notes">
        <tbody>
          {props.step.notes.map((n) => (
            <tr key={n.code}>
              <th scope="row"><code>{n.code}</code></th>
              <td><CodeText text={n.text} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="epq-muted">Приклад уже в редакторі. Запусти його, а потім зміни програму й подивись, що вийде.</p>
    </div>
  )
}

/** The short result of a check under the output of the code column. */
function VerdictNote(props: Readonly<{ verdict: ProgramVerdict; onNext: () => void }>) {
  const v = props.verdict
  if (v._tag === "Solved") {
    return (
      <div className="epq-verdict is-ok" role="status">
        <p>Усі тести пройдено. Крок зараховано.</p>
        <Button variant={ButtonVariants.Primary} size={ButtonSizes.Sm} disabled={false} onClick={props.onNext}>Далі →</Button>
      </div>
    )
  }
  const wrong = v._tag === "Failed" ? v.trials.find((t) => t._tag === "Wrong") : undefined
  return (
    <div className="epq-verdict is-bad" role="status">
      {wrong !== undefined && wrong._tag === "Wrong" ? (
        <>
          <p className="epq-verdict-title">Тест не пройдено: {wrong.label}</p>
          <p><CodeText text={wrong.message} /></p>
        </>
      ) : <p><CodeText text={verdictMessage(v)} /></p>}
    </div>
  )
}

const codeOf = (step: Step): string => (step.kind === "lesson" ? step.example : step.starter)

export function PythonQuest(props: PythonQuestProps) {
  const m = props.mission
  const [progress, setProgress] = useState<Progress>(() => (props.initialProgress.missionId === m.id ? props.initialProgress : emptyProgress(m)))
  const [viewing, setViewing] = useState<string>(() => currentStep(m, progress)?.id ?? END)
  const [check, setCheck] = useState<Check>(idle)
  const [answer, setAnswer] = useState("")
  const [tab, setTab] = useState<Tab>(Tabs.Task)
  const [folded, setFolded] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const code = useRef("")
  /** The progress after the last change: a check ends later, when the student may have typed more. */
  const latest = useRef(progress)
  const drivers = useMemo(() => workerDriver(props.worker), [props.worker])
  const shell = useRef<HTMLDivElement>(null)
  const screen = useFullScreen(shell)
  const steps = allSteps(m)
  const step = steps.find((s) => s.id === viewing)
  const tasks = taskSteps(m)
  const doneTasks = tasks.filter((s) => isStepDone(progress, s.id)).length
  const next = currentStep(m, progress)

  const update = (nextProgress: Progress) => {
    latest.current = nextProgress
    setProgress(nextProgress)
    props.onChange(nextProgress)
  }

  const open = (id: string) => {
    setViewing(id)
    setCheck(idle)
    setAnswer("")
    setTab(Tabs.Task)
    setNavOpen(false)
  }

  const solve = (s: Step, accepted: string) => {
    const solved = markSolved(latest.current, s.id, accepted)
    update(solved)
    props.onStepSolved(makeReport(m, solved, s.id))
  }

  const chapter = step === undefined ? undefined : m.chapters.find((ch) => ch.steps.some((s) => s.id === step.id))
  const place = step === undefined || chapter === undefined
    ? "Місію виконано"
    : `${chapter.title} · крок ${chapter.steps.indexOf(step) + 1} з ${chapter.steps.length}`

  const bar = (
    <header className="epq-bar">
      <button type="button" className="epq-icon-btn epq-menu" onClick={() => setNavOpen(true)} aria-label="Кроки місії" aria-expanded={navOpen}>
        <Menu aria-hidden />
      </button>
      {props.back}
      <div className="epq-crumbs">
        <span className="epq-crumbs-path">Python · {courseTitle} · <span>{m.title}</span></span>
        <span className="epq-crumbs-place">{place}</span>
        <span className="epq-crumbs-step">{step === undefined ? m.title : step.title}</span>
      </div>
      <div className="epq-progress" aria-label={`Виконано ${doneTasks} з ${tasks.length} завдань`}>
        <span>Прогрес {doneTasks} / {tasks.length}</span>
        <span className="epq-progress-bar"><span style={{ width: `${tasks.length === 0 ? 0 : Math.round((doneTasks / tasks.length) * 100)}%` }} /></span>
      </div>
      <button
        type="button"
        className="epq-icon-btn"
        onClick={screen.toggle}
        aria-label={screen.full ? "Вийти з повного екрана" : "На весь екран"}
        title={screen.full ? "Вийти з повного екрана" : "На весь екран"}
      >
        {screen.full ? <Minimize2 aria-hidden /> : <Maximize2 aria-hidden />}
      </button>
    </header>
  )

  const nav = (
    <QuestNav
      mission={m}
      progress={progress}
      viewing={viewing}
      current={next?.id ?? END}
      folded={folded}
      onFold={() => setFolded((f) => !f)}
      onOpen={open}
      onClose={() => setNavOpen(false)}
    />
  )

  const frame = (body: ReactNode, end: boolean) => (
    <div ref={shell} className={cn("epy epq", screen.full && "epq--full", navOpen && "is-nav-open", end && "is-end", `is-tab-${tab}`)}>
      {bar}
      {!end && (
        <div className="epq-tabs" role="tablist" aria-label="Що показати">
          <button type="button" role="tab" aria-selected={tab === Tabs.Task} onClick={() => setTab(Tabs.Task)}>Умова</button>
          <button type="button" role="tab" aria-selected={tab === Tabs.Code} onClick={() => setTab(Tabs.Code)}>Код</button>
        </div>
      )}
      <div className={cn("epq-body", folded && "is-folded")}>
        {nav}
        <button type="button" className="epq-backdrop" aria-label="Закрити список кроків" tabIndex={-1} onClick={() => setNavOpen(false)} />
        {body}
      </div>
    </div>
  )

  if (step === undefined) {
    const report = makeReport(m, progress, "")
    const hints = Object.values(progress.hintsUsed).reduce((a, b) => a + b, 0)
    const restart = () => {
      update(emptyProgress(m))
      open(steps[0]?.id ?? END)
    }
    return frame(
      <section className="epq-task epq-end" aria-label="Підсумок місії">
        <p className="epq-kicker">Місію виконано</p>
        <h2 className="epq-step-title">{m.title}</h2>
        <Brief lines={m.ending} />
        <dl className="epq-stats">
          <div><dt>Завдань</dt><dd>{report.solvedSteps}/{report.totalSteps}</dd></div>
          <div><dt>Підказок</dt><dd>{hints}</dd></div>
          <div><dt>Оцінка</dt><dd>{Math.round(report.score * 100)}%</dd></div>
        </dl>
        {props.endExtra}
        <Button variant={ButtonVariants.Ghost} size={ButtonSizes.Sm} disabled={false} onClick={restart}>
          <RotateCcw aria-hidden /> Пройти місію знову
        </Button>
      </section>,
      true
    )
  }

  const solved = isStepDone(progress, step.id)
  const hintsShown = progress.hintsUsed[step.id] ?? 0
  const draft = progress.drafts[step.id] ?? codeOf(step)
  const goNext = () => open(currentStep(m, latest.current)?.id ?? END)

  const runCheck = async () => {
    if (step.kind !== "program") return
    const checked = code.current
    setCheck({ _tag: "Checking" })
    const verdict = await checkProgram(drivers, step, checked)
    setCheck({ _tag: "Done", verdict, code: checked })
    props.onChecked({ missionId: m.id, stepId: step.id, code: checked, passed: verdict._tag === "Solved", message: verdictLine(verdict) })
    if (verdict._tag === "Solved") solve(step, checked)
  }

  const submitAnswer = (e: FormEvent) => {
    e.preventDefault()
    if (step.kind !== "answer" || solved) return
    const right = answerIsRight(step, answer)
    props.onChecked({ missionId: m.id, stepId: step.id, code: answer.trim(), passed: right, message: right ? "Відповідь правильна." : WRONG_ANSWER })
    if (right) solve(step, answer.trim())
    else setCheck({ _tag: "WrongAnswer" })
  }

  const showHint = () => update({ ...latest.current, hintsUsed: { ...latest.current.hintsUsed, [step.id]: hintsShown + 1 } })

  const finishLesson = () => {
    const read = markSolved(latest.current, step.id, "")
    if (read !== latest.current) update(read)
    open(currentStep(m, read)?.id ?? END)
  }

  const saveDraft = (text: string) => {
    code.current = text
    if (text === draft) return
    update({ ...latest.current, drafts: { ...latest.current.drafts, [step.id]: text } })
  }

  const verdict = check._tag === "Done" ? check.verdict : null
  const askHelp = (help: HelpAction) => () => {
    const typed = step.kind === "answer" ? answer.trim() : code.current
    const checked = check._tag === "Done" && check.code === typed ? verdictLine(check.verdict) : check._tag === "WrongAnswer" ? WRONG_ANSWER : ""
    help.onAsk({ missionId: m.id, stepId: step.id, stepTitle: step.title, code: typed, message: checked })
  }
  const results = check._tag === "Done" && check.code === draft && (check.verdict._tag === "Solved" || check.verdict._tag === "Failed") ? check.verdict.trials : []
  const marks = step.kind === "program" ? (solved && results.length === 0 ? step.trials.map(() => true) : passedMarks(results)) : []

  const taskColumn = (
    <section className="epq-task" aria-label="Умова кроку">
      <div className="epq-task-scroll">
        <p className="epq-kicker">{place}</p>
        <h2 className="epq-step-title">{step.title}</h2>
        {step.kind === "lesson" ? (
          <>
            <Brief lines={step.story} />
            <Lesson step={step} />
            <Button variant={ButtonVariants.Primary} size={ButtonSizes.Md} disabled={false} onClick={finishLesson}>Далі →</Button>
          </>
        ) : (
          <>
            <Brief lines={step.story} />
            <div className="epq-goal">
              <span className="epq-box-title">{step.kind === "program" ? "Завдання" : "Питання"}</span>
              <p><CodeText text={step.kind === "program" ? step.task : step.question} /></p>
            </div>
            {step.kind === "program" && <RequirementList items={requirementsOf(step, draft, marks)} />}
            {step.kind === "answer" && (
              <form className="epq-answer" onSubmit={submitAnswer}>
                <input
                  value={solved ? (progress.answers[step.id] ?? step.accepted[0] ?? "") : answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  disabled={solved}
                  aria-label="Відповідь"
                  placeholder="Відповідь"
                />
                <button type="submit" className="epy-btn epy-btn--primary epy-btn--md" disabled={solved || answer.trim() === ""}>
                  Відповісти
                </button>
              </form>
            )}
            {check._tag === "WrongAnswer" && <p className="epq-wrong" role="status">{WRONG_ANSWER}</p>}
            {verdict !== null && (verdict._tag === "Solved" || verdict._tag === "Failed") && <TrialList trials={verdict.trials} />}
            {verdict !== null && (verdict._tag === "MustUse" || verdict._tag === "LoadFailed") && <p className="epq-wrong" role="status"><CodeText text={verdictMessage(verdict)} /></p>}
            {solved ? (
              <div className="epq-clue" role="status">
                <strong>Крок пройдено</strong>
                <p><CodeText text={step.clue} /></p>
                {step.kind === "program" && <SampleSolution code={step.solution} />}
                <Button variant={ButtonVariants.Primary} size={ButtonSizes.Md} disabled={false} onClick={goNext}>
                  {next === undefined ? "До підсумку →" : "Далі →"}
                </Button>
              </div>
            ) : step.hints.length > 0 && <HintLadder hints={step.hints} shown={hintsShown} onOpen={showHint} />}
            {!solved && props.help !== null && <HelpBlock label={props.help.label(step.id)} onAsk={askHelp(props.help)} />}
          </>
        )}
      </div>
      <div className="epq-to-code">
        <Button variant={ButtonVariants.Primary} size={ButtonSizes.Md} disabled={false} onClick={() => setTab(Tabs.Code)}>До коду</Button>
      </div>
    </section>
  )

  return frame(
    <>
      {taskColumn}
      <section className="epq-work" aria-label="Редактор програми">
        <QuestWork
          key={step.id}
          worker={props.worker}
          file={m.file}
          initialCode={draft}
          resetCode={codeOf(step)}
          onCodeChange={saveDraft}
          check={step.kind === "program" && !solved ? { _tag: "Check", busy: check._tag === "Checking", run: () => void runCheck() } : noCheck}
          verdict={verdict !== null && step.kind === "program" && check._tag === "Done" ? <VerdictNote verdict={verdict} onNext={goNext} /> : null}
        />
      </section>
    </>,
    false
  )
}
