import { beforeAll, describe, expect, test } from "vitest"
import { loadNodeEngine } from "../src/engine/sources.ts"
import { engineDriver } from "../src/engine/quest-driver.ts"
import { NoNetworkInTests, runProgram } from "../src/engine/program.ts"
import type { Engine } from "../src/engine/engine.ts"
import {
  allSteps,
  answerIsRight,
  checkProgram,
  type DriverFactory,
  missingWords,
  missions,
  normalizeAnswer,
  requirementsOf,
  type ProgramStep,
  showsValue,
  type Step,
  taskSteps,
  topicById,
  topics,
  trackedWords,
  unknownWords
} from "../src/quests.ts"

// Every mission is checked against itself: the reference programs pass every trial, the starter code does not
// solve the step, the examples of the lessons run, and the answers come from the programs.

let engine: Engine
let drivers: DriverFactory

beforeAll(async () => {
  engine = await loadNodeEngine()
  drivers = engineDriver(engine)
})

const ignore = () => undefined

const programs = missions.flatMap((m) => allSteps(m).flatMap((s): ProgramStep[] => (s.kind === "program" ? [s] : [])))
const lessons = missions.flatMap((m) => allSteps(m).flatMap((s) => (s.kind === "lesson" ? [s] : [])))

describe("missions", () => {
  test.each(missions.map((m) => [m.id, m] as const))("%s has unique step ids and at least one task", (_, m) => {
    // Act
    const ids = allSteps(m).map((s: Step) => s.id)

    // Assert
    expect(new Set(ids).size).toBe(ids.length)
    expect(ids.every((id) => /^[a-z0-9-]{1,64}$/.test(id))).toBe(true)
    expect(taskSteps(m).length).toBeGreaterThan(0)
  })

  test("step ids are unique across missions, so one record of solved steps fits all", () => {
    // Act
    const ids = missions.flatMap((m) => allSteps(m).map((s) => s.id))

    // Assert
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe("program steps", () => {
  test.each(programs.map((s) => [s.id, s] as const))("the solution of %s passes every trial", async (_, step) => {
    // Act
    const verdict = await checkProgram(drivers, step, step.solution)

    // Assert
    expect(verdict).toEqual({ _tag: "Solved", trials: step.trials.map((t) => ({ _tag: "Passed", label: t.label })) })
  })

  test.each(programs.map((s) => [s.id, s] as const))("the starter code of %s does not solve the step", async (_, step) => {
    // Act
    const verdict = await checkProgram(drivers, step, step.starter)

    // Assert
    expect(verdict._tag).not.toBe("Solved")
  })

  test.each(programs.flatMap((s) => s.trials.flatMap((t) => (t._tag === "Console" ? t.mistakes.map((m) => [s.id, t.label, m.output] as const) : []))))(
    "a known mistake of %s (%s) is not the right output",
    (id, label, output) => {
      // Arrange
      const step = programs.find((s) => s.id === id)
      const trial = step?.trials.find((t) => t.label === label)

      // Assert
      expect(trial?._tag === "Console" ? trial.output : "").not.toBe(output)
    }
  )
})

describe("lessons", () => {
  test.each(lessons.map((s) => [s.id, s.example] as const))("the example of %s runs without an error", (_, example) => {
    // Act: a name and a number, or only a number
    const results = ["Олена\n12\n", "42\n"].map((input) => runProgram(engine, example, input, ignore))

    // Assert: the tests have no network, so an example with `get_json` stops at it with the message about it
    const ends = example.includes("get_json(")
      ? results.map((r) => r._tag === "Crashed" && r.traceback.includes(NoNetworkInTests))
      : results.map((r) => r._tag === "Finished")
    expect(ends).toContain(true)
  })
})

describe("answer steps", () => {
  test("the starter of the orbit question shows a different number than the answer", () => {
    // Arrange
    const step = missions.flatMap(allSteps).find((s) => s.id === "orbit")

    // Act
    const shown = step?.kind === "answer" ? runProgram(engine, step.starter, "", ignore) : null

    // Assert
    expect(shown).toEqual({ _tag: "Finished", output: "40\n" })
    expect(step?.kind === "answer" && answerIsRight(step, "80")).toBe(true)
  })

  test("the message of the club is the reverse of the starter string", () => {
    // Arrange
    const step = missions.flatMap(allSteps).find((s) => s.id === "message")
    const mirror = programs.find((s) => s.id === "mirror")

    // Act
    const decoded = step?.kind === "answer" && mirror !== undefined
      ? runProgram(engine, step.starter.replace("print(s)", mirror.solution.replace("s = input()\n", "")), "", ignore)
      : null

    // Assert
    expect(decoded).toEqual({ _tag: "Finished", output: "Тренування перенесли на п'ятницю.\n" })
    expect(step?.kind === "answer" && answerIsRight(step, " тренування перенесли на п'ятницю ")).toBe(true)
  })
})

describe("checks", () => {
  const temperature = programs.find((s) => s.id === "temperature")

  test("finds the words that the program must use, but not in strings", () => {
    // Act & Assert
    expect(temperature === undefined ? [] : missingWords(temperature, 'print("if else")')).toEqual(["if"])
  })

  test("explains a known mistake: numbers glued as text", async () => {
    // Arrange
    const fuel = programs.find((s) => s.id === "fuel")
    if (fuel === undefined) throw new Error("no fuel step")

    // Act
    const verdict = await checkProgram(drivers, fuel, "a = input()\nb = input()\nprint(int(a + b))")

    // Assert
    expect(verdict._tag).toBe("Failed")
    const first = verdict._tag === "Failed" ? verdict.trials[0] : undefined
    expect(first?._tag === "Wrong" ? first.message : "").toContain("склеїла 7 і 3")
  })

  test("explains a crash in Ukrainian with its line", async () => {
    // Arrange
    if (temperature === undefined) throw new Error("no temperature step")

    // Act
    const verdict = await checkProgram(drivers, temperature, "t = int(input())\nif t > 24:\n    print(Жарко)\nelse:\n    print(\"Норма\")")

    // Assert
    const first = verdict._tag === "Failed" ? verdict.trials[0] : undefined
    expect(first?._tag === "Wrong" ? first.message : "").toContain("у рядку 3")
  })

  test("a window program without mainloop() gets a message about the window", async () => {
    // Arrange
    const window = programs.find((s) => s.id === "window")
    if (window === undefined) throw new Error("no window step")

    // Act
    const verdict = await checkProgram(drivers, window, 'from tkinter import *\nroot = Tk()\nroot.title("Калькулятор")\nLabel(root, text="Мій калькулятор").pack()\nmainloop')

    // Assert
    const first = verdict._tag === "Failed" ? verdict.trials[0] : undefined
    expect(first?._tag === "Wrong" ? first.message : "").toContain("mainloop")
  })

  test("a label without pack() is not in the window", async () => {
    // Arrange
    const window = programs.find((s) => s.id === "window")
    if (window === undefined) throw new Error("no window step")

    // Act
    const verdict = await checkProgram(drivers, window, window.solution.replace('"Мій калькулятор").pack()', '"Мій калькулятор")'))

    // Assert
    const first = verdict._tag === "Failed" ? verdict.trials[0] : undefined
    expect(first?._tag === "Wrong" ? first.message : "").toContain("`.pack()`")
  })

  test("a calculator without the button gets the name of the missing button", async () => {
    // Arrange
    const sum = programs.find((s) => s.id === "sum")
    if (sum === undefined) throw new Error("no sum step")

    // Act
    const verdict = await checkProgram(drivers, sum, sum.solution.replace('text="+"', 'text="Додати"'))

    // Assert
    const first = verdict._tag === "Failed" ? verdict.trials[0] : undefined
    expect(first?._tag === "Wrong" ? first.message : "").toBe("У вікні немає кнопки з написом «+».")
  })

  const stepById = (id: string): ProgramStep => {
    const step = programs.find((s) => s.id === id)
    if (step === undefined) throw new Error(`no ${id} step`)
    return step
  }

  const firstMessage = async (id: string, code: string): Promise<string> => {
    const verdict = await checkProgram(drivers, stepById(id), code)
    const wrong = verdict._tag === "Failed" ? verdict.trials.find((t) => t._tag === "Wrong") : undefined
    return wrong?._tag === "Wrong" ? wrong.message : ""
  }

  test("a square with three sides gets the lines that the turtle drew", async () => {
    // Act
    const message = await firstMessage("square", "import turtle\nfor i in range(3):\n    turtle.forward(100)\n    turtle.left(90)\n")

    // Assert
    expect(message).toContain("намалювала 3 відрізків довжиною 100, а треба 4")
  })

  test("two steps forward in one direction are one line", async () => {
    // Act
    const verdict = await checkProgram(drivers, stepById("square"), "import turtle\nfor i in range(4):\n    turtle.forward(50)\n    turtle.forward(50)\n    turtle.left(90)\n")

    // Assert
    expect(verdict._tag).toBe("Solved")
  })

  test("stars joined by lines get a message about the pen", async () => {
    // Act
    const message = await firstMessage("constellation", "import turtle\nturtle.goto(-80, 60)\nturtle.dot(10)\nturtle.goto(0, 100)\nturtle.dot(10)\nturtle.goto(70, 40)\nturtle.dot(10)\n")

    // Assert
    expect(message).toContain("лишила слід")
  })

  test("a polygon with a fixed number of sides fails the other numbers", async () => {
    // Act
    const message = await firstMessage("polygon", "import turtle\nn = int(input())\nfor i in range(5):\n    turtle.forward(50)\n    turtle.left(72)\n")

    // Assert
    expect(message).toContain("а треба 3")
  })

  test("a sun without the fill gets the colour of the fill", async () => {
    // Act
    const message = await firstMessage("sun", "import turtle\nturtle.fillcolor(\"orange\")\nturtle.begin_fill()\nturtle.circle(50)\nturtle.end_fill()\n")

    // Assert
    expect(message).toContain("немає фігури, зафарбованої кольором «yellow»")
  })

  test("a program that reads another address gets a message about the address", async () => {
    // Act
    const message = await firstMessage("hottest-day", stepById("hottest-day").solution.replace("forecast_days=7", "forecast_days=3"))

    // Assert
    expect(message).toContain("get_json")
  })

  test("the distance can come from math.hypot too", async () => {
    // Act
    const verdict = await checkProgram(drivers, stepById("distance"), "import math\na = int(input())\nb = int(input())\nprint(round(math.hypot(a, b)))\n")

    // Assert
    expect(verdict._tag).toBe("Solved")
  })

  test("an order window without the radio button gets its name", async () => {
    // Act
    const message = await firstMessage("pizza-size", stepById("pizza-size").solution.replace('text="Велика"', 'text="Гігант"'))

    // Assert
    expect(message).toBe("У вікні немає прапорця (`Checkbutton`) або перемикача (`Radiobutton`) з написом «Велика».")
  })

  test("check boxes add their prices only when they are ticked", async () => {
    // Act
    const message = await firstMessage("toppings", stepById("toppings").solution.replace("if cheese.get() == 1:", "if True:"))

    // Assert
    expect(message).toContain("Без начинок піца коштує 100 грн.")
  })

  test.each([
    ["Результат: 5", "5", true],
    ["5.0", "5", true],
    ["2 + 3 = 5", "5", true],
    ["402", "42", false],
    ["Введи число!", "введи число", true]
  ] as const)("the text %j shows %j: %s", (text, want, ok) => {
    // Act & Assert
    expect(showsValue(text, want)).toBe(ok)
  })

  test("requirements mark the words of the task while the student types", () => {
    // Arrange
    const step = stepById("weather-diary")

    // Act
    const trials = step.trials.map(() => false)
    const empty = requirementsOf(step, "counts = {}\n", trials)
    const typed = requirementsOf(step, "for w in sorted(counts):\n    print(w)\n", trials)
    const words = step.mustUse.length

    // Assert
    expect(empty.map((r) => r.met)).toEqual([...step.mustUse.map(() => false), ...trials])
    expect(typed.map((r) => r.met)).toEqual([...step.mustUse.map(() => true), ...trials])
    expect(requirementsOf(step, step.solution, step.trials.map(() => true)).every((r) => r.met)).toBe(true)
    expect(typed.slice(words).map((r) => r.text)).toEqual(step.trials.map((t) => `Тест: ${t.label}`))
  })

  test("answers ignore case, ґ and the last full stop", () => {
    // Act & Assert
    expect(normalizeAnswer("  Ґанок.  ")).toBe("ганок")
  })
})

/** The code of a step that students read or run: the reference program, the starter, the example of a lesson. */
const codesOf = (step: Step): readonly string[] => {
  switch (step.kind) {
    case "program":
      return [step.solution, step.starter]
    case "answer":
      return [step.starter]
    case "lesson":
      return [step.example]
  }
}

/** Each code of the course with the words that no lesson before it explained. The missions go in the course order. */
const untaught = (): readonly string[] => {
  const taught = new Set<string>()
  return missions.flatMap((mission) =>
    mission.chapters.flatMap((chapter) =>
      chapter.steps.flatMap((step) => {
        if (step.kind === "lesson") step.teaches.forEach((w) => taught.add(w))
        return codesOf(step).flatMap((code) => {
          const words = unknownWords(code, taught)
          return words.length === 0 ? [] : [`${mission.id}/${step.id}: ${words.join(", ")}`]
        })
      })
    )
  )
}

describe("course order", () => {
  test("topics go in the order of the school course and have unique ids", () => {
    // Act
    const order = topics.map((t) => t.grade * 100 + t.paragraph)

    // Assert
    expect(order).toEqual([...order].sort((a, b) => a - b))
    expect(new Set(topics.map((t) => t.id)).size).toBe(topics.length)
  })

  test("chapters name known school topics", () => {
    // Act
    const unknown = missions.flatMap((m) => m.chapters.flatMap((c) => c.fits.filter((id) => topicById(id) === undefined)))

    // Assert
    expect(unknown).toEqual([])
  })

  test("every program uses only words that a lesson before it explained", () => {
    // Act & Assert
    expect(untaught()).toEqual([])
  })

  test("lessons teach only words that the course tracks, each once", () => {
    // Act
    const taught = missions.flatMap((m) => allSteps(m).flatMap((s) => (s.kind === "lesson" ? s.teaches : [])))

    // Assert
    expect(taught.filter((w) => !trackedWords.has(w))).toEqual([])
    expect(taught.filter((w, i) => taught.indexOf(w) !== i)).toEqual([])
  })

  test("finds a word that no lesson explained yet", () => {
    // Act & Assert
    expect(unknownWords("n = 3\nwhile n > 0:\n    n = n - 1", new Set())).toEqual(["while"])
    expect(unknownWords("x = eval(input())", new Set(["input"]))).toEqual(["eval"])
    expect(unknownWords("s = input()\nprint(s[1:3], len(s))", new Set(["input", "print", "len"]))).toEqual(["<slice>"])
    expect(unknownWords("label.title = 1\ntitle = 2", new Set())).toEqual([".title"])
    expect(unknownWords("e.get()", new Set([".get"]))).toEqual([])
  })
})

// Regression cases: visible output violates the stated drawing requirements.
describe("drawing geometry regressions", () => {
  test.each([
  [
    "square",
    "import turtle\nfor i in range(4):\n    turtle.forward(100)\n    turtle.left(180)\n"
  ],
  [
    "flag",
    "import turtle\nfor color in ('blue', 'yellow'):\n    turtle.fillcolor(color)\n    turtle.begin_fill()\n    for i in range(3):\n        turtle.forward(40)\n        turtle.left(120)\n    turtle.end_fill()\n"
  ],
  [
    "flag",
    "import turtle\nturtle.fillcolor('yellow')\nturtle.begin_fill()\nfor i in range(2):\n    turtle.forward(200)\n    turtle.left(90)\n    turtle.forward(60)\n    turtle.left(90)\nturtle.end_fill()\nturtle.fillcolor('blue')\nturtle.begin_fill()\nfor i in range(2):\n    turtle.forward(200)\n    turtle.right(90)\n    turtle.forward(60)\n    turtle.right(90)\nturtle.end_fill()\n"
  ],
  [
    "constellation",
    "import turtle\nturtle.up()\nturtle.goto(10, 10)\nfor i in range(3):\n    turtle.dot(10)\n"
  ],
  [
    "sun",
    "import turtle\nturtle.fillcolor('yellow')\nturtle.begin_fill()\nturtle.circle(10)\nturtle.end_fill()\n"
  ],
  [
    "polygon",
    "import turtle\nn = int(input())\nfor i in range(n):\n    turtle.forward(50)\n    turtle.left(180)\n"
  ]
] as const)("%s rejects incorrect geometry (case %#)", async (id, code) => {
    const step = programs.find((s) => s.id === id)
    if (step === undefined) throw new Error(`no ${id} step`)
    const verdict = await checkProgram(drivers, step, code)
    expect(verdict._tag).toBe("Failed")
  })
})

// Additional geometric constraints from the existing task statements.
describe("drawing layout regressions", () => {
  test.each([
  [
    "hexagon",
    "import turtle\nfor i in range(6):\n    turtle.forward(80)\n    turtle.left(180)\n"
  ],
  [
    "star",
    "import turtle\nfor i in range(5):\n    turtle.forward(150)\n    turtle.left(72)\n"
  ],
  [
    "squares",
    "import turtle\nfor k in range(5):\n    for i in range(4):\n        turtle.forward(40)\n        turtle.left(90)\n    turtle.penup()\n    turtle.forward(80)\n    turtle.pendown()\n"
  ],
  [
    "pennants",
    "import turtle\nn = int(input())\nfor k in range(n):\n    for i in range(3):\n        turtle.forward(50)\n        turtle.left(120)\n    turtle.penup()\n    turtle.forward(100)\n    turtle.pendown()\n"
  ],
  [
    "tile-grid",
    "import turtle\nn = int(input())\nfor r in range(n):\n    for c in range(n):\n        turtle.penup()\n        turtle.goto(c * 50, r * 50)\n        turtle.pendown()\n        for i in range(4):\n            turtle.forward(30)\n            turtle.left(90)\n"
  ]
] as const)("%s rejects incorrect shape or spacing", async (id, code) => {
    const step = programs.find((s) => s.id === id)
    if (step === undefined) throw new Error(`no ${id} step`)
    expect((await checkProgram(drivers, step, code))._tag).toBe("Failed")
  })
  test("a translated clockwise square is valid", async () => {
    const step = programs.find((s) => s.id === "square")
    if (step === undefined) throw new Error("no square step")
    const code = "import turtle\nturtle.penup()\nturtle.goto(20, 30)\nturtle.pendown()\nfor i in range(4):\n    turtle.forward(100)\n    turtle.right(90)\n"
    expect((await checkProgram(drivers, step, code))._tag).toBe("Solved")
  })
})

// Check the geometry that the task asks for, not just the number of Canvas items.
describe("Canvas geometry regressions", () => {
  test.each([
  [
    "cover",
    "create_oval(260, 30, 320, 90",
    "create_oval(260, 30, 350, 90"
  ],
  [
    "cover",
    "create_polygon(100, 200, 220, 200, 160, 130",
    "create_polygon(100, 250, 220, 250, 160, 330"
  ],
  [
    "forest",
    "y - 100",
    "y - 50"
  ],
  [
    "forest",
    "x + a // 2",
    "x"
  ],
  [
    "game-board",
    "i * 100",
    "i * 80"
  ],
  [
    "game-board",
    "i * 100, 0, i * 100, 300",
    "i * 100, 0, i * 100, 200"
  ]
] as const)("rejects incorrect %s geometry: %s", async (id, before, after) => {
    const step = programs.find((s) => s.id === id)
    if (step === undefined) throw new Error(`no ${id} step`)
    const code = step.solution.replaceAll(before, after)
    expect(code).not.toBe(step.solution)
    expect((await checkProgram(drivers, step, code))._tag).toBe("Failed")
  })
  test("accepts reversed board lines", async () => {
    const step = programs.find((s) => s.id === "game-board")
    if (step === undefined) throw new Error("no game-board step")
    const code = step.solution.replace("i * 100, 0, i * 100, 300", "i * 100, 300, i * 100, 0")
      .replace("0, i * 100, 300, i * 100", "300, i * 100, 0, i * 100")
    expect((await checkProgram(drivers, step, code))._tag).toBe("Solved")
  })
})

// A drawing must be judged by its geometry, not by the order of independent strokes.
describe("alternative turtle drawings", () => {
  test.each([
    ["square", "import turtle\nfor x, y, heading in [(0, 0, 0), (100, 100, 180), (100, 0, 90), (0, 100, 270)]:\n    turtle.penup()\n    turtle.goto(x, y)\n    turtle.setheading(heading)\n    turtle.pendown()\n    turtle.forward(100)\n"],
    ["square", "import turtle\nfor x, y, heading in [(0, 0, 0), (100, 100, 0), (100, 0, 90), (0, 100, 270)]:\n    turtle.penup()\n    turtle.goto(x, y)\n    turtle.setheading(heading)\n    turtle.pendown()\n    turtle.forward(100)\n"]
  ] as const)("checks independent strokes of %s (case %#)", async (id, code) => {
    const step = programs.find((s) => s.id === id)
    if (step === undefined) throw new Error(`no ${id} step`)
    const expected = code.includes("(100, 100, 180)") ? "Solved" : "Failed"
    expect((await checkProgram(drivers, step, code))._tag).toBe(expected)
  })

  test("accepts squares drawn one side at a time across the row", async () => {
    const step = programs.find((s) => s.id === "squares")
    if (step === undefined) throw new Error("no squares step")
    const code = "import turtle\nfor x, y, dx, dy in [(0, 0, 40, 0), (40, 0, 0, 40), (40, 40, -40, 0), (0, 40, 0, -40)]:\n    for k in range(5):\n        turtle.penup()\n        turtle.goto(x + k * 60, y)\n        turtle.pendown()\n        turtle.goto(x + k * 60 + dx, y + dy)\n"
    expect((await checkProgram(drivers, step, code))._tag).toBe("Solved")
  })
})

// The keypad must treat entry text as arithmetic, never as Python source.
describe("safe keypad expressions", () => {
  test("the reference keypad does not execute entry text as Python", () => {
    const step = programs.find((s) => s.id === "keypad")
    if (step === undefined) throw new Error("no keypad step")
    expect(step.solution).not.toMatch(/\b(?:eval|exec)\s*\(/)
  })

  test.each([
    ["2+3*4", "14"],
    ["20/5*2", "8"],
    ["-2+5", "3"],
    ["1.5+2.25", "3.75"],
    ["1+", "Помилка"],
    ["", "Помилка"],
    ["len('abc')", "Помилка"],
    ["2**3", "Помилка"],
    ["2//1", "Помилка"],
    ["8/0", "Помилка"]
  ] as const)("checks keypad input %j", async (expression, result) => {
    const step = programs.find((s) => s.id === "keypad")
    if (step === undefined) throw new Error("no keypad step")
    const probe: ProgramStep = {
      ...step,
      trials: [{
        _tag: "Window",
        label: "Arithmetic expression",
        actions: [{ _tag: "Type", field: 1, text: expression }, { _tag: "Click", button: "=" }],
        expect: [{ _tag: "Widget", kind: "Entry", text: result }],
        why: "Check the complete result, not its last number."
      }]
    }
    expect((await checkProgram(drivers, probe, step.solution))._tag).toBe("Solved")
  })
})

test("keypad rejects an unsafe implementation even when ordinary arithmetic works", async () => {
  const step = programs.find((s) => s.id === "keypad")
  if (step === undefined) throw new Error("no keypad step")
  const code = step.solution.replace("calculate(expression))", "eval(expression))")
    .replace("except (ValueError, ZeroDivisionError, OverflowError):", "except Exception:")
  expect(code).not.toBe(step.solution)
  expect((await checkProgram(drivers, step, code))._tag).toBe("Failed")
})
