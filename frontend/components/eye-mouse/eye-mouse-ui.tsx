"use client"

import {
  normalizedGazeToViewportPoint,
  useGazeCursor,
} from "@/contexts/gaze-cursor-context"
import { useCallback, useEffect, useRef, useState } from "react"
import RadialMenu from "./radial-menu"
import ShortcutButtons from "./shortcut-buttons"
import StatusIndicator from "./status-indicator"
import {
  eyeMouseDoubleClick,
  eyeMouseLeftClick,
  eyeMouseRightClick,
  eyeMouseToggleFullscreen,
} from "./eye-mouse-desktop"

export default function EyeMouseUI() {
  const { normalizedGaze } = useGazeCursor()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeFunction, setActiveFunction] = useState("cursor")
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null)
  const [isDraggable, setIsDraggable] = useState(false)

  const gazeRef = useRef(normalizedGaze)
  gazeRef.current = normalizedGaze
  const modeRef = useRef(activeFunction)
  modeRef.current = activeFunction

  useEffect(() => {
    setPosition({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    })
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggable) return
      setPosition({
        x: e.clientX,
        y: e.clientY,
      })
    }

    if (isDraggable) {
      window.addEventListener("mousemove", handleMouseMove)
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [isDraggable])

  useEffect(() => {
    let raf = 0
    let lastY = 0.5
    const loop = () => {
      const mode = modeRef.current
      const g = gazeRef.current
      if (mode === "scroll" && g) {
        const dy = (g.y - lastY) * window.innerHeight * 1.2
        if (Math.abs(dy) > 1) {
          window.scrollBy({ top: dy, behavior: "auto" })
        }
        lastY = g.y
      } else {
        lastY = g?.y ?? 0.5
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    if (activeFunction !== "zoom") {
      document.documentElement.style.zoom = ""
      return
    }
    const g = normalizedGaze
    if (!g) return
    const z = 0.75 + (1 - g.y) * 0.85
    document.documentElement.style.zoom = `${Math.min(1.6, Math.max(0.7, z))}`
    return () => {
      document.documentElement.style.zoom = ""
    }
  }, [activeFunction, normalizedGaze])

  const gazePointPx = useCallback(() => {
    const g = normalizedGaze
    if (!g) return null
    const p = normalizedGazeToViewportPoint(g)
    return { x: Math.round(p.x), y: Math.round(p.y) }
  }, [normalizedGaze])

  const handleCenterHalfComplete = useCallback(() => {
    setIsDraggable(true)
  }, [])

  const handleToggle = useCallback(() => {
    setIsMenuOpen((prev) => !prev)
    setIsDraggable(false)
  }, [])

  const handleSelectFunction = useCallback(
    async (id: string) => {
      const pt = gazePointPx()

      if (id === "cursor") {
        setActiveFunction("cursor")
        return
      }

      if (id === "scroll") {
        setActiveFunction("scroll")
        return
      }

      if (id === "zoom") {
        setActiveFunction("zoom")
        return
      }

      setActiveFunction(id)

      if (id === "right-click") {
        if (pt) await eyeMouseRightClick(pt)
        setActiveFunction("cursor")
        return
      }

      if (id === "left-click") {
        if (pt) await eyeMouseLeftClick(pt)
        setActiveFunction("cursor")
        return
      }

      if (id === "double-click") {
        if (pt) await eyeMouseDoubleClick(pt)
        setActiveFunction("cursor")
        return
      }

      if (id === "drag-full") {
        try {
          document.execCommand("selectAll")
          const sel = window.getSelection()?.toString() ?? ""
          if (sel) await navigator.clipboard.writeText(sel)
        } catch {
          /* ignore */
        }
        setActiveFunction("cursor")
        return
      }

      if (id === "drag-partial") {
        try {
          const sel = window.getSelection()?.toString()
          if (sel) await navigator.clipboard.writeText(sel)
        } catch {
          /* ignore */
        }
        setActiveFunction("cursor")
        return
      }

      if (id === "paste") {
        try {
          const text = await navigator.clipboard.readText()
          const ae = document.activeElement
          if (ae instanceof HTMLInputElement || ae instanceof HTMLTextAreaElement) {
            const start = ae.selectionStart ?? ae.value.length
            const end = ae.selectionEnd ?? ae.value.length
            const next = ae.value.slice(0, start) + text + ae.value.slice(end)
            ae.value = next
            ae.dispatchEvent(new Event("input", { bubbles: true }))
            const caret = start + text.length
            ae.setSelectionRange(caret, caret)
          } else if (ae instanceof HTMLElement && ae.isContentEditable) {
            document.execCommand("insertText", false, text)
          }
        } catch {
          /* ignore */
        }
        setActiveFunction("cursor")
        return
      }

      if (id === "keyboard") {
        window.dispatchEvent(
          new CustomEvent("focus2:openKeyboard", {
            detail: { element: document.activeElement },
          }),
        )
        setActiveFunction("cursor")
        return
      }
    },
    [gazePointPx],
  )

  const handleBack = useCallback(() => {
    window.history.back()
  }, [])

  const handleRefresh = useCallback(() => {
    window.location.reload()
  }, [])

  const handleViewAll = useCallback(() => {
    void eyeMouseToggleFullscreen()
  }, [])

  if (!position) return null

  return (
    <div
      data-eye-mouse-ui
      className="pointer-events-auto fixed z-[99990]"
      style={{
        left: position.x,
        top: position.y,
        transform: "translate(-50%, -50%)",
        cursor: isDraggable ? "move" : "default",
      }}
    >
      <div className="flex flex-col items-center gap-4">
        <ShortcutButtons
          isMenuOpen={isMenuOpen}
          gaze={normalizedGaze}
          onBack={handleBack}
          onRefresh={handleRefresh}
          onViewAll={handleViewAll}
        />

        <RadialMenu
          isOpen={isMenuOpen}
          gaze={normalizedGaze}
          onToggle={handleToggle}
          activeFunction={activeFunction}
          onSelectFunction={handleSelectFunction}
          onCenterHalfComplete={handleCenterHalfComplete}
          isDraggable={isDraggable}
        />

        <StatusIndicator activeFunction={activeFunction} isMenuOpen={isMenuOpen} />
      </div>
    </div>
  )
}
