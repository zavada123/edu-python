import { Option } from "effect"
import { afterEach, beforeAll, describe, expect, test, vi } from "vitest"
import { type Engine, type EngineSink, silentSink } from "../src/engine/engine.ts"
import { loadNodeEngine } from "../src/engine/sources.ts"
import { ChunkKinds, TimeLimitMs, type WorkerMessage, type WorkerRequest } from "../src/engine/protocol.ts"
import { createRunSession, type RunView, StopReasons, type WorkerFactory } from "../src/core/session.ts"
import type { WebFetcher } from "../src/core/web-fetch.ts"

let engine: Engine

beforeAll(async () => {
  engine = await loadNodeEngine()
})

afterEach(() => {
  vi.useRealTimers()
})

/** Worker that runs the real engine in this thread and sends the messages like `worker.ts` (without timers). */
const engineWorker = (log: Array<WorkerRequest>): WorkerFactory => (onMessage) => ({
  post: (request) => {
    log.push(request)
    if (request._tag === "Check") return
    setTimeout(() => {
      onMessage(request._tag === "Run" ? { _tag: "Started" } : { _tag: "Handling" })
      const progress: Array<WorkerMessage> = []
      const sink: EngineSink = {
        ...silentSink,
        chunk: (c) => progress.push({ _tag: "Progress", chunks: [c], ops: [], scenes: [], dialogs: [] }),
        op: (o) => progress.push({ _tag: "Progress", chunks: [], ops: [o], scenes: [], dialogs: [] }),
        scene: (json) => progress.push({ _tag: "Progress", chunks: [], ops: [], scenes: [json], dialogs: [] }),
        dialog: (json) => progress.push({ _tag: "Progress", chunks: [], ops: [], scenes: [], dialogs: [json] }),
        overflow: () => progress.push({ _tag: "OutputLimit" })
      }
      const result = request._tag === "Run" ? engine.run(request, sink) : engine.event(request, sink)
      progress.forEach(onMessage)
      onMessage(result._tag === "Asking" || result._tag === "NeedData" ? { ...result, event: request._tag === "Event" ? request : null } : result)
    }, 0)
  },
  terminate: () => undefined
})

/** The page of a test has no network: a program without `get_json` never asks. */
const noWeb: WebFetcher = (url) => Promise.resolve({ _tag: "Failed", url, reason: "Немає мережі в тесті." })

const settle = () => new Promise((resolve) => setTimeout(resolve, 5))

const textOf = (view: RunView): string => view.chunks.map((c) => c.text).join("")

describe("run session", () => {
  test("runs a program and shows its output", async () => {
    // Arrange
    const views: Array<RunView> = []
    const session = createRunSession(engineWorker([]), (v) => views.push(v), noWeb)

    // Act
    session.start('print("Привіт!")')
    await settle()

    // Assert
    const last = views.at(-1)
    expect(last?.status).toEqual({ _tag: "Finished" })
    expect(last && textOf(last)).toBe("Привіт!\n")
  })

  test("asks for input values and runs the program again with the same seed", async () => {
    // Arrange
    const views: Array<RunView> = []
    const requests: Array<WorkerRequest> = []
    const session = createRunSession(engineWorker(requests), (v) => views.push(v), noWeb)
    const code = 'from random import randint\nprint(randint(1, 100))\na = int(input("a? "))\nb = int(input("b? "))\nprint("Сума:", a + b)'

    // Act
    session.start(code)
    await settle()
    const firstStop = views.at(-1)
    session.provideInput("2")
    await settle()
    session.provideInput("3")
    await settle()

    // Assert
    expect(firstStop?.status).toEqual({ _tag: "WaitingInput" })
    const runs = requests.flatMap((r) => (r._tag === "Run" ? [r] : []))
    expect(runs.map((r) => r.inputs)).toEqual([[], ["2"], ["2", "3"]])
    expect(new Set(runs.map((r) => r.seed)).size).toBe(1)
    const last = views.at(-1)
    expect(last?.status).toEqual({ _tag: "Finished" })
    expect(last?.chunks.filter((c) => c.kind === ChunkKinds.Input).map((c) => c.text)).toEqual(["2\n", "3\n"])
    expect(last && textOf(last)).toMatch(/^\d+\na\? 2\nb\? 3\nСума: 5\n$/)
  })

  test("does not show shorter output while a replay repeats the start", async () => {
    // Arrange
    const views: Array<RunView> = []
    const session = createRunSession(engineWorker([]), (v) => views.push(v), noWeb)
    session.start('print("один")\nprint("два")\nx = input()\nprint(x)')
    await settle()
    const before = views.length

    // Act
    session.provideInput("три")
    await settle()

    // Assert
    const lengths = views.slice(before).map((v) => v.chunks.length)
    expect(Math.min(...lengths)).toBeGreaterThanOrEqual(2)
  })

  test("explains an error of the program", async () => {
    // Arrange
    const views: Array<RunView> = []
    const session = createRunSession(engineWorker([]), (v) => views.push(v), noWeb)

    // Act
    session.start("pritn(1)")
    await settle()

    // Assert
    const status = views.at(-1)?.status
    expect(status?._tag).toBe("Failed")
    expect(status?._tag === "Failed" && status.error.explanation).toContain("`print`")
  })

  test("stops a program that works longer than the time limit", () => {
    // Arrange
    vi.useFakeTimers()
    const views: Array<RunView> = []
    const terminate = vi.fn()
    const hanging: WorkerFactory = (onMessage) => ({
      post: () => {
        onMessage({ _tag: "Started" })
      },
      terminate
    })
    const session = createRunSession(hanging, (v) => views.push(v), noWeb)

    // Act
    session.start("while True:\n    pass")
    vi.advanceTimersByTime(TimeLimitMs + 1)

    // Assert
    expect(views.at(-1)?.status).toEqual({ _tag: "Stopped", reason: StopReasons.TimeLimit })
    expect(terminate).toHaveBeenCalledOnce()
  })

  test("ignores messages of a worker that was stopped", () => {
    // Arrange
    const views: Array<RunView> = []
    const senders: Array<(m: WorkerMessage) => void> = []
    const factory: WorkerFactory = (onMessage) => {
      senders.push(onMessage)
      return { post: () => undefined, terminate: () => undefined }
    }
    const session = createRunSession(factory, (v) => views.push(v), noWeb)
    session.start("print(1)")

    // Act
    session.stop()
    senders[0]?.({ _tag: "Finished" })

    // Assert
    expect(views.at(-1)?.status).toEqual({ _tag: "Stopped", reason: StopReasons.User })
  })

  test("keeps the window of a tkinter program and sends the user actions to it", async () => {
    // Arrange
    const views: Array<RunView> = []
    const log: Array<WorkerRequest> = []
    const session = createRunSession(engineWorker(log), (v) => views.push(v), noWeb)
    session.start("from tkinter import *\nfrom tkinter import messagebox\nw = Tk()\nButton(w, text=\"Так\", command=lambda: messagebox.showinfo(\"\", \"Добре\")).pack()\nmainloop()")
    await settle()
    const shown = views.at(-1)
    const scene = shown?.scene ?? Option.none()
    const button = Option.getOrElse(Option.flatMap(scene, (s) => Option.fromNullishOr(s.widgets.find((w) => w.text === "Так")?.id)), () => 0)

    // Act
    session.send({ _tag: "Invoke", widget: button }, [])
    await settle()

    // Assert
    expect(shown?.status).toEqual({ _tag: "Window" })
    expect(log.map((r) => r._tag)).toEqual(["Run", "Event"])
    expect(views.at(-1)?.status).toEqual({ _tag: "Window" })
    expect(views.at(-1)?.dialogs.map((d) => d.message)).toEqual(["Добре"])
  })

  test("closes the windows when the student stops the program", async () => {
    // Arrange
    const views: Array<RunView> = []
    const session = createRunSession(engineWorker([]), (v) => views.push(v), noWeb)
    session.start("from tkinter import *\nw = Tk()\nmainloop()")
    await settle()

    // Act
    session.stop()

    // Assert
    expect(views.at(-1)?.status).toEqual({ _tag: "Stopped", reason: StopReasons.User })
    expect(views.at(-1)?.scene).toEqual(Option.none())
  })

  test("gets the data for get_json and runs the program again with it", async () => {
    // Arrange
    const views: Array<RunView> = []
    const requests: Array<WorkerRequest> = []
    const asked: Array<string> = []
    const url = "https://api.open-meteo.com/v1/forecast?daily=temperature_2m_max"
    const fetchWeb: WebFetcher = (address) => {
      asked.push(address)
      return Promise.resolve({ _tag: "Body", url: address, body: '{"daily": {"temperature_2m_max": [4, 7.5]}}' })
    }
    const session = createRunSession(engineWorker(requests), (v) => views.push(v), fetchWeb)

    // Act
    session.start(`from mriya import get_json\nd = get_json("${url}")\nprint(max(d["daily"]["temperature_2m_max"]))`)
    await settle()
    await settle()

    // Assert
    expect(asked).toEqual([url])
    const runs = requests.flatMap((r) => (r._tag === "Run" ? [r] : []))
    expect(runs.map((r) => r.web?.length)).toEqual([0, 1])
    const last = views.at(-1)
    expect(last?.status).toEqual({ _tag: "Finished" })
    expect(last && textOf(last)).toBe("7.5\n")
  })

  test("gets the data for get_json in a handler of a window", async () => {
    // Arrange
    const views: Array<RunView> = []
    const log: Array<WorkerRequest> = []
    const url = "https://geocoding-api.open-meteo.com/v1/search?name=Lviv"
    const fetchWeb: WebFetcher = (address) => Promise.resolve({ _tag: "Body", url: address, body: '{"results": [{"latitude": 49.84}]}' })
    const session = createRunSession(engineWorker(log), (v) => views.push(v), fetchWeb)
    const code = `from tkinter import *\nfrom mriya import get_json\nw = Tk()\nl = Label(w, text="?")\nl.pack()\ndef go():\n    l.config(text=str(get_json("${url}")["results"][0]["latitude"]))\nButton(w, text="Де?", command=go).pack()\nmainloop()`
    session.start(code)
    await settle()
    const scene = views.at(-1)?.scene ?? Option.none()
    const button = Option.getOrElse(Option.flatMap(scene, (s) => Option.fromNullishOr(s.widgets.find((w) => w.text === "Де?")?.id)), () => 0)

    // Act
    session.send({ _tag: "Invoke", widget: button }, [])
    await settle()
    await settle()

    // Assert
    expect(log.map((r) => r._tag)).toEqual(["Run", "Event", "Event"])
    expect(views.at(-1)?.status).toEqual({ _tag: "Window" })
    expect(JSON.stringify(views.at(-1)?.scene)).toContain("49.84")
  })
})
