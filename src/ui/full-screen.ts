import { type RefObject, useEffect, useRef, useState } from "react"

/**
 * Full screen for a block of the page, for example a mission on a tablet. The block always covers the browser
 * window (CSS). Where the browser has its own full screen (desktops, Android, iPad), the block also asks for it, so
 * that the address bar and the tabs go away. An iPhone has no full screen for a block: there only the CSS works.
 * Esc and the button put the block back.
 */
export interface FullScreen {
  readonly full: boolean
  readonly toggle: () => void
}

export const useFullScreen = (block: RefObject<HTMLElement | null>): FullScreen => {
  const [full, setFull] = useState(false)
  /** The block asked the browser for its full screen, so the end of the browser's full screen ends ours too. */
  const asked = useRef(false)

  useEffect(() => {
    if (!full) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFull(false)
    }
    const onChange = () => {
      if (asked.current && document.fullscreenElement === null) {
        asked.current = false
        setFull(false)
      }
    }
    const overflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    document.addEventListener("fullscreenchange", onChange)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener("keydown", onKey)
      document.removeEventListener("fullscreenchange", onChange)
      if (asked.current && document.fullscreenElement !== null) void document.exitFullscreen().catch(() => undefined)
      asked.current = false
    }
  }, [full])

  const toggle = () => {
    if (full) {
      setFull(false)
      return
    }
    setFull(true)
    // Browsers allow their full screen only during a click, so ask for it here and not in an effect.
    const element = block.current
    if (element === null || typeof element.requestFullscreen !== "function" || !document.fullscreenEnabled) return
    if (document.fullscreenElement !== null) return
    asked.current = true
    void element.requestFullscreen().catch(() => {
      asked.current = false
    })
  }

  return { full, toggle }
}
