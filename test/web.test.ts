import { beforeAll, describe, expect, test } from "vitest"
import { type Engine, type EngineSink, silentSink } from "../src/engine/engine.ts"
import { loadNodeEngine } from "../src/engine/sources.ts"
import type { Chunk, WebData } from "../src/engine/protocol.ts"
import { webUrlProblem } from "../src/engine/web.ts"
import { explainError } from "../src/core/errors.ts"

let engine: Engine

beforeAll(async () => {
  engine = await loadNodeEngine()
})

const Forecast = "https://api.open-meteo.com/v1/forecast?latitude=50.45&longitude=30.52&daily=temperature_2m_max"

const run = (code: string, web: ReadonlyArray<WebData>) => {
  const chunks: Array<Chunk> = []
  const errors: Array<string> = []
  const sink: EngineSink = { ...silentSink, chunk: (c) => chunks.push(c) }
  const result = engine.run({ _tag: "Run", code, inputs: [], seed: 7, web }, sink)
  if (result._tag === "Failed") errors.push(result.traceback)
  return { result, output: chunks.map((c) => c.text).join(""), traceback: errors.join("") }
}

const program = (url: string, after: string) => `from mriya import get_json\nprint("до")\ndata = get_json("${url}")\n${after}`

describe("webUrlProblem", () => {
  test("allows only https addresses of the open services", () => {
    // Assert
    expect(webUrlProblem(Forecast)).toBe("")
    expect(webUrlProblem("https://geocoding-api.open-meteo.com/v1/search?name=Київ")).toBe("")
    expect(webUrlProblem("http://api.open-meteo.com/v1/forecast")).toContain("https://")
    expect(webUrlProblem("https://example.com/data.json")).toContain("api.open-meteo.com")
    expect(webUrlProblem("https://user:pass@api.open-meteo.com/")).toContain("пароль")
    expect(webUrlProblem("погода")).toContain("не адреса")
  })
})

describe("get_json", () => {
  test("stops with NeedData when the request has no answer for the address", () => {
    // Act
    const r = run(program(Forecast, "print(data)"), [])

    // Assert
    expect(r.result).toEqual({ _tag: "NeedData", url: Forecast })
    expect(r.output).toBe("до\n")
  })

  test("gives the JSON of the answer as dictionaries and lists", () => {
    // Arrange
    const body = JSON.stringify({ daily: { time: ["2026-12-01", "2026-12-02"], temperature_2m_max: [3.5, -1] } })

    // Act
    const r = run(program(Forecast, 'print(max(data["daily"]["temperature_2m_max"]), len(data["daily"]["time"]))'), [
      { _tag: "Body", url: Forecast, body }
    ])

    // Assert
    expect(r.result).toEqual({ _tag: "Finished" })
    expect(r.output).toBe("до\n3.5 2\n")
  })

  test("raises OSError with the reason when the page could not get the data", () => {
    // Act
    const r = run(program(Forecast, "print(data)"), [{ _tag: "Failed", url: Forecast, reason: "Немає зв'язку з сайтом." }])

    // Assert
    expect(r.result._tag).toBe("Failed")
    expect(explainError(r.traceback, "").message).toContain("Немає зв'язку з сайтом.")
  })

  test("raises OSError for an address of another site without asking the page", () => {
    // Act
    const r = run(program("https://example.com/a.json", "print(data)"), [])

    // Assert
    expect(r.result._tag).toBe("Failed")
    expect(r.traceback).toContain("OSError")
  })

  test("raises OSError when the answer is not JSON", () => {
    // Act
    const r = run(program(Forecast, "print(data)"), [{ _tag: "Body", url: Forecast, body: "<html>" }])

    // Assert
    expect(r.result._tag).toBe("Failed")
    expect(r.traceback).toContain("JSON")
  })

  test("except Exception in the program does not catch the stop for the data", () => {
    // Act
    const r = run(`from mriya import get_json\ntry:\n    d = get_json("${Forecast}")\nexcept Exception:\n    print("зловлено")`, [])

    // Assert
    expect(r.result).toEqual({ _tag: "NeedData", url: Forecast })
    expect(r.output).toBe("")
  })
})
