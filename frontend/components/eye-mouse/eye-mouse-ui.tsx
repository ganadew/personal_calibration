"use client"

import {
  normalizedGazeToViewportPoint,
  useGazeCursor,
} from "@/contexts/gaze-cursor-context"
import { useSettings } from "@/contexts/settings-context"
import { setEyeMouseMode, type EyeMouseMode } from "@/contexts/eye-mouse-mode"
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

const CLICK_MODES = new Set(["left-click", "right-click", "double-click"])

export default function EyeMouseUI() {
  const { normalizedGaze } = useGazeCursor()
  const { dwellTime } = useSettings()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeFunction, setActiveFunction] = useState<EyeMouseMode>("cursor")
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
  const clickDwellStartRef = useRef<number | null>(null)
  const clickDwellLockedRef = useRef(false)
  const lastClickGazeRef = useRef<{ x: number; y: number } | null>(null)
  const dwellMs = Math.max(500, Math.round((Number(dwellTime) || 2) * 1000))

  const setMode = useCallback((mode: EyeMouseMode) => {
    setActiveFunction(mode)
    setEyeMouseMode(mode)
    clickDwellStartRef.current = null
    clickDwellLockedRef.current = false
  }, [])

  useEffect(() => {
    setEyeMouseMode("cursor")
    setPosition({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2,
    })
    return () => setEyeMouseMode("cursor")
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

      if (CLICK_MODES.has(mode) && g && globalMode) {
        const { x, y } = normalizedGazeToViewportPoint(g)
        const xPx = Math.round(x)
        const yPx = Math.round(y)
        const hit = document.elementFromPoint(xPx, yPx)
        const onEyeUi =
          hit instanceof Element && Boolean(hit.closest("[data-eye-mouse-ui]"))

        if (onEyeUi) {
          clickDwellStartRef.current = null
          clickDwellLockedRef.current = false
          lastClickGazeRef.current = null
        } else if (clickDwellLockedRef.current && lastClickGazeRef.current) {
          const dist = Math.hypot(
            g.x - lastClickGazeRef.current.x,
            g.y - lastClickGazeRef.current.y,
          )
          if (dist > 0.035) {
            clickDwellLockedRef.current = false
            lastClickGazeRef.current = null
          }
        } else if (!clickDwellLockedRef.current) {
          const now = performance.now()
          if (clickDwellStartRef.current == null) {
            clickDwellStartRef.current = now
          }
          const elapsed = now - clickDwellStartRef.current
          if (elapsed >= dwellMs) {
            clickDwellLockedRef.current = true
            clickDwellStartRef.current = null
            lastClickGazeRef.current = { x: g.x, y: g.y }
            const pt = { x: xPx, y: yPx }
            if (mode === "left-click") void eyeMouseLeftClick(pt, g)
            else if (mode === "right-click") void eyeMouseRightClick(pt, g)
            else void eyeMouseDoubleClick(pt, g)
          }
        }
      } else {
        clickDwellStartRef.current = null
        if (!CLICK_MODES.has(mode)) clickDwellLockedRef.current = false
      }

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
  }, [globalMode, dwellMs])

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

  const handleCenterHalfComplete = useCallback(() => {
    setIsDraggable(true)
  }, [])

  const handleToggle = useCallback(() => {
    setIsMenuOpen((prev) => !prev)
    setIsDraggable(false)
  }, [])

  const handleSelectFunction = useCallback(
    async (id: string) => {
      const g = normalizedGaze

      if (id === "cursor") {
        setMode("cursor")
        return
      }

      if (id === "scroll") {
        setMode("scroll")
        return
      }

      if (id === "zoom") {
        setMode("zoom")
        lastZoomYRef.current = g?.y ?? 0.5
        return
      }

      if (id === "right-click" || id === "left-click" || id === "double-click") {
        setMode(id as EyeMouseMode)
        return
      }

      if (id === "keyboard") {
        window.dispatchEvent(
          new CustomEvent("focus2:openKeyboard", {
            detail: { global: true },
          }),
        )
        setMode("cursor")
        return
      }
    },
    [setMode],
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
