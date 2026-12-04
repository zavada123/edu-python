import { beforeAll, describe, expect, test } from "vitest"
import { loadNodeEngine } from "../src/engine/sources.ts"
import { engineDriver } from "../src/engine/quest-driver.ts"
import type { DriverFactory } from "../src/quests.ts"
import { withTextCase } from "../src/engine/text-case.ts"

// MicroPython changes the case only of Latin letters and has no `math.hypot`: the engine adds both.

let drivers: DriverFactory

beforeAll(async () => {
  drivers = engineDriver(await loadNodeEngine())
})

const output = async (code: string, input: string): Promise<string> => {
  const driver = drivers()
  try {
    const turn = await driver.run(code, input, [])
    return turn.traceback === "" ? turn.output : turn.traceback
  } finally {
    driver.close()
  }
}

describe("letter case", () => {
  test("the code keeps its lines and wraps only the object of the method", () => {
    // Act & Assert
    expect(withTextCase("s = input().strip().upper()\nprint(s.lower())")).toBe(
      "s = _mriya_text(input().strip()).upper()\nprint(_mriya_text(s).lower())"
    )
    expect(withTextCase("print(s.upper().lower())")).toBe("print(_mriya_text(_mriya_text(s).upper()).lower())")
    expect(withTextCase("print(len(s))")).toBe("print(len(s))")
  })

  test("Cyrillic letters change their case", async () => {
    // Act
    const out = await output(
      'w = input()\nprint(w.upper())\nprint("ҐАНОК ЇЖАК ЄНОТ".lower())\nprint(w.capitalize(), w.title())\nprint(f"{w.swapcase()}")\nprint(w.isalpha(), "Київ".isupper(), "мир".islower(), "а1".isalnum())\n',
      "київ і ґанок"
    )

    // Assert
    expect(out).toBe("КИЇВ І ҐАНОК\nґанок їжак єнот\nКиїв і ґанок Київ І Ґанок\nКИЇВ І ҐАНОК\nFalse False True True\n")
  })

  test("Latin letters and other objects work as before", async () => {
    // Act
    const out = await output('print("Ad Astra".upper(), "ABC".lower(), "mir".isalpha())\nclass A:\n    def upper(self):\n        return 7\nprint(A().upper())\n', "")

    // Assert
    expect(out).toBe("AD ASTRA abc True\n7\n")
  })
})

describe("math", () => {
  test("has the functions of CPython that MicroPython does not have", async () => {
    // Act
    const out = await output(
      "import math\nprint(math.hypot(3, 4), math.gcd(12, 18), math.lcm(4, 6), math.isqrt(17))\nprint(math.comb(5, 2), math.perm(5, 2), math.prod([2, 3, 4]), math.dist((0, 0), (6, 8)))\nfrom math import *\nprint(hypot(6, 8), sqrt(16), pi > 3)\n",
      ""
    )

    // Assert
    expect(out).toBe("5.0 6 12 4\n10 20 24 10.0\n10.0 4.0 True\n")
  })
})
