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
  eyeMouseGlobalBack,
  eyeMouseGlobalRefresh,
  eyeMouseGlobalToggleFullscreen,
  eyeMouseLeftClick,
  eyeMouseRightClick,
} from "./eye-mouse-desktop"

function useGlobalEyeMouse() {
  return typeof window !== "undefined" && Boolean(window.desktop?.globalLeftClick)
}

export default function EyeMouseUI() {
  const { normalizedGaze } = useGazeCursor()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeFunction, setActiveFunction] = useState("cursor")
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null)
  const [isDraggable, setIsDraggable] = useState(false)
  const [keyboardOpen, setKeyboardOpen] = useState(false)

  const gazeRef = useRef(normalizedGaze)
  gazeRef.current = normalizedGaze
  const modeRef = useRef(activeFunction)
  modeRef.current = activeFunction
  const globalMode = useGlobalEyeMouse()
  const lastZoomYRef = useRef(0.5)
  const zoomThrottleRef = useRef(0)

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
    const onKeyboardVisibility = (ev: Event) => {
      const open = Boolean((ev as CustomEvent<{ open?: boolean }>).detail?.open)
      setKeyboardOpen(open)
    }
    window.addEventListener("focus2:keyboardVisibility" as never, onKeyboardVisibility)
    return () => {
      window.removeEventListener("focus2:keyboardVisibility" as never, onKeyboardVisibility)
    }
  }, [])

  useEffect(() => {
    let raf = 0
    let lastY = 0.5
    const loop = () => {
      const mode = modeRef.current
      const g = gazeRef.current
      if (mode === "scroll" && g) {
        const dy = (g.y - lastY) * window.innerHeight * 1.2
        if (Math.abs(dy) > 1) {
          if (globalMode && window.desktop?.globalScroll) {
            void window.desktop.globalScroll(dy)
          } else {
            window.scrollBy({ top: dy, behavior: "auto" })
          }
        }
        lastY = g.y
      } else {
        lastY = g?.y ?? 0.5
      }

      if (mode === "zoom" && g && globalMode) {
        const now = performance.now()
        const delta = g.y - lastZoomYRef.current
        if (Math.abs(delta) > 0.018 && now - zoomThrottleRef.current > 180) {
          zoomThrottleRef.current = now
          if (delta > 0) void window.desktop?.globalZoomOut?.()
          else void window.desktop?.globalZoomIn?.()
        }
        lastZoomYRef.current = g.y
      } else if (mode !== "zoom") {
        lastZoomYRef.current = g?.y ?? 0.5
      }

      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [globalMode])

  useEffect(() => {
    if (activeFunction !== "zoom" || globalMode) {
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
  }, [activeFunction, normalizedGaze, globalMode])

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
      const g = normalizedGaze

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
        lastZoomYRef.current = g?.y ?? 0.5
        return
      }

      if (id === "right-click") {
        if (g) await eyeMouseRightClick(pt ?? { x: 0, y: 0 }, g)
        setActiveFunction("cursor")
        return
      }

      if (id === "left-click") {
        if (g) await eyeMouseLeftClick(pt ?? { x: 0, y: 0 }, g)
        setActiveFunction("cursor")
        return
      }

      if (id === "double-click") {
        if (g) await eyeMouseDoubleClick(pt ?? { x: 0, y: 0 }, g)
        setActiveFunction("cursor")
        return
      }

      if (id === "keyboard") {
        window.dispatchEvent(
          new CustomEvent("focus2:openKeyboard", {
            detail: { global: true },
          }),
        )
        setActiveFunction("cursor")
        return
      }
    },
    [gazePointPx, normalizedGaze],
  )

  useEffect(() => {
    if (!window.desktop?.setOverlayPassthrough) return
    const allowPassthrough = !isMenuOpen && !isDraggable && !keyboardOpen
    void window.desktop.setOverlayPassthrough(allowPassthrough)
  }, [isMenuOpen, isDraggable, keyboardOpen])

  const handleBack = useCallback(() => {
    void eyeMouseGlobalBack()
  }, [])

  const handleRefresh = useCallback(() => {
    void eyeMouseGlobalRefresh()
  }, [])

  const handleViewAll = useCallback(() => {
    void eyeMouseGlobalToggleFullscreen()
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
