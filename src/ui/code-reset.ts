import { Option } from "effect"
import { type RefObject, useEffect, useState } from "react"
import type { EditorHandle } from "./code-editor.tsx"

// «Скинути код» and «Повернути код»: a child often resets the code by mistake, and the page saves the reset code as the
// draft at once. The code before the reset stays here, and «Повернути код» puts it back until the student changes
// the reset code.

export interface CodeReset {
  /** The code before the last reset, while the editor still shows the reset code; `None` shows «Скинути код». */
  readonly undo: Option.Option<string>
  readonly reset: () => void
  readonly restore: () => void
}

export function useCodeReset(editor: RefObject<EditorHandle | null>, code: string, resetCode: string): CodeReset {
  const [before, setBefore] = useState<Option.Option<string>>(Option.none())

  // A change after the reset makes the code before it old: the next reset keeps the new code.
  useEffect(() => {
    if (code !== resetCode) setBefore(Option.none())
  }, [code, resetCode])

  return {
    undo: code === resetCode ? before : Option.none(),
    reset: () => {
      setBefore(Option.some(code))
      editor.current?.setCode(resetCode)
    },
    restore: () => {
      Option.match(before, {
        onNone: () => undefined,
        onSome: (saved) => editor.current?.setCode(saved)
      })
      setBefore(Option.none())
    }
  }
}
