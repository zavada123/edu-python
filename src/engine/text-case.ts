import { parser } from "@lezer/python"

/**
 * Letter case for all letters. MicroPython changes the case only of Latin letters (`"мир".upper()` is "мир"), and its
 * `str` has no `capitalize`, `title` and `swapcase`. The engine runs `s.upper()` as `_mriya_text(s).upper()`: the
 * helper of `prelude.py` does it for Cyrillic too and gives other objects back as they are. The lines of the code do
 * not change, so the line of an error is the line that the student sees.
 */
const CaseMethods: ReadonlySet<string> = new Set([
  "upper", "lower", "casefold", "swapcase", "capitalize", "title", "isupper", "islower", "isalpha", "isalnum"
])

const Helper = "_mriya_text("

const mentionsCase = (code: string): boolean => [...CaseMethods].some((name) => code.includes(`.${name}`))

interface Insert {
  readonly at: number
  readonly text: string
}

/** The code with every `x.upper` (and the other methods of case) as `_mriya_text(x).upper`. */
export const withTextCase = (code: string): string => {
  if (!mentionsCase(code)) return code
  const inserts: Insert[] = []
  parser.parse(code).iterate({
    enter: (node) => {
      if (node.name !== "MemberExpression") return
      const target = node.node.firstChild
      const name = node.node.lastChild
      if (target === null || name === null || name.name !== "PropertyName") return
      if (!CaseMethods.has(code.slice(name.from, name.to))) return
      inserts.push({ at: target.from, text: Helper }, { at: target.to, text: ")" })
    }
  })
  // From the end, so that the positions stay right; a ")" goes before a "(" at the same position.
  const ordered = [...inserts].sort((a, b) => b.at - a.at || (a.text === ")" ? 1 : -1))
  return ordered.reduce((text, i) => text.slice(0, i.at) + i.text + text.slice(i.at), code)
}
