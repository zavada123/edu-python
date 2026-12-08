import { Minus, Plus } from "lucide-react"
import { useState } from "react"

// The A− and A+ buttons of the code editor: the mission screen and the Online IDE share them.

const FONT_SIZES = [13, 14, 16, 18, 20, 22, 24] as const
const DEFAULT_FONT = 2

export interface EditorFont {
  /** Font size of the code in pixels. */
  readonly size: number
  readonly step: number
  readonly setStep: (step: number) => void
}

export function useEditorFont(): EditorFont {
  const [step, setStep] = useState(DEFAULT_FONT)
  return { size: FONT_SIZES[step] ?? FONT_SIZES[DEFAULT_FONT], step, setStep }
}

export function FontButtons(props: Readonly<{ font: EditorFont }>) {
  const { step, setStep } = props.font
  return (
    <>
      <button type="button" className="epq-icon-btn epq-font-size" disabled={step === 0} onClick={() => setStep(step - 1)} aria-label="Менший шрифт" title="Менший шрифт">
        <Minus aria-hidden />
      </button>
      <button type="button" className="epq-icon-btn epq-font-size" disabled={step === FONT_SIZES.length - 1} onClick={() => setStep(step + 1)} aria-label="Більший шрифт" title="Більший шрифт">
        <Plus aria-hidden />
      </button>
    </>
  )
}
