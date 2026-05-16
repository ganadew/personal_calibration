"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { getEyeMouseMode } from "./eye-mouse-mode"
import { useSettings } from "./settings-context"

/** 백엔드 core_only.py 와 동일: WS_PORT = 8765, 메시지 type "gaze" 의 x,y 는 화면 정규화 좌표 0~1 */
const WS_PORT = 8765

export type NormalizedGaze = { x: number; y: number }

type ElectronDesktopBridge = {
  normGazeToClient?: (g: NormalizedGaze) => { x: number; y: number }
  globalLeftClick?: (coords: NormalizedGaze) => void | Promise<unknown>
}

function getElectronDesktop(): ElectronDesktopBridge | undefined {
  if (typeof window === "undefined") return undefined
  return (window as Window & { desktop?: ElectronDesktopBridge }).desktop
}

/** 시선 0~1 좌표를 현재 문서 기준 클라이언트 픽셀로 변환 (iframe / Electron 화면 매핑 보정) */
export function normalizedGazeToViewportPoint(g: NormalizedGaze): { x: number; y: number } {
  if (typeof window === "undefined") return { x: 0, y: 0 }
  const desktop = getElectronDesktop()
  if (desktop?.normGazeToClient) {
    return desktop.normGazeToClient(g)
  }
  try {
    const top = window.top
    if (!top || window === top) {
      return { x: g.x * window.innerWidth, y: g.y * window.innerHeight }
    }
    const vw = top.innerWidth
    const vh = top.innerHeight
    const absX = g.x * vw
    const absY = g.y * vh
    const frame = window.frameElement
    if (!frame) {
      return { x: g.x * window.innerWidth, y: g.y * window.innerHeight }
    }
    const fr = frame.getBoundingClientRect()
    return { x: absX - fr.left, y: absY - fr.top }
  } catch {
    return { x: g.x * window.innerWidth, y: g.y * window.innerHeight }
  }
}

type GazeCursorContextValue = {
  connected: boolean
  /** 마지막으로 수신한 시선 (0~1). 얼굴 미검출 시 갱신 없음 */
  normalizedGaze: NormalizedGaze | null
  /** mp4 등 부하 구간: 오버레이/드웰 비활성 + 백엔드 tracking_pause 전송 */
  eyeTrackingPaused: boolean
  setEyeTrackingPaused: (paused: boolean) => void
  /** 백엔드로 JSON 전송 (캘리브레이션 등). 연결되지 않으면 무시 */
  sendToGazeServer: (payload: Record<string, unknown>) => void
}

const GazeCursorContext = createContext<GazeCursorContextValue | null>(null)

function resolveWsUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_GAZE_WS_URL
  if (fromEnv) return fromEnv
  if (typeof window !== "undefined") {
    return `ws://${window.location.hostname}:${WS_PORT}`
  }
  return `ws://localhost:${WS_PORT}`
}

export function GazeCursorProvider({
  children,
  /** false면 WebSocket 시선만 제공하고 전역 커서/드웰 오버레이는 끔 (iframe 게임 등에서 자체 UI 사용 시) */
  showOverlay = true,
  /** Electron 전체 화면 오버레이: OS 전역 드웰 클릭 활성화 */
  overlayMode = false,
  /** 커서 링 없이 앱 내 드웰만 (Electron 메인 창) */
  enableDwell = false,
}: {
  children: ReactNode
  showOverlay?: boolean
  overlayMode?: boolean
  enableDwell?: boolean
}) {
  const [connected, setConnected] = useState(false)
  const [normalizedGaze, setNormalizedGaze] = useState<NormalizedGaze | null>(null)
  const [eyeTrackingPaused, setEyeTrackingPausedState] = useState(false)
  const wsRef = useRef<WebSocket | null>(null)
  const reconnectTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const attemptRef = useRef(0)

  const sendToGazeServer = useCallback((payload: Record<string, unknown>) => {
    const ws = wsRef.current
    if (ws && ws.readyState === WebSocket.OPEN) {
      try {
        ws.send(JSON.stringify(payload))
      } catch {
        /* ignore */
      }
    }
  }, [])

  const eyeTrackingPausedRef = useRef(false)
  eyeTrackingPausedRef.current = eyeTrackingPaused

  const setEyeTrackingPaused = useCallback(
    (paused: boolean) => {
      setEyeTrackingPausedState(paused)
      if (paused) setNormalizedGaze(null)
      sendToGazeServer({ type: "tracking_pause", paused })
    },
    [sendToGazeServer],
  )

  useEffect(() => {
    let cancelled = false

    const connect = () => {
      if (cancelled) return
      const url = resolveWsUrl()
      const ws = new WebSocket(url)
      wsRef.current = ws

      ws.onopen = () => {
        if (cancelled) return
        attemptRef.current = 0
        setConnected(true)
        if (eyeTrackingPausedRef.current) {
          try {
            ws.send(JSON.stringify({ type: "tracking_pause", paused: true }))
          } catch {
            /* ignore */
          }
        }
      }

      ws.onclose = () => {
        if (cancelled) return
        setConnected(false)
        wsRef.current = null
        const delay = Math.min(5000, 500 + attemptRef.current * 400)
        attemptRef.current += 1
        reconnectTimerRef.current = setTimeout(connect, delay)
      }

      ws.onerror = () => {
        /* onclose 에서 재연결 */
      }

      ws.onmessage = (ev: MessageEvent) => {
        try {
          const msg = JSON.parse(String(ev.data)) as {
            type?: string
            x?: number
            y?: number
          }
          if (msg.type === "gaze" && typeof msg.x === "number" && typeof msg.y === "number") {
            if (eyeTrackingPausedRef.current) return
            const x = msg.x
            const y = msg.y
            console.log("받은 y값:", y) // ✅ 추가
            setNormalizedGaze({ x, y })
          }
        } catch {
          /* ignore non-json */
        }
      }
    }

    connect()

    return () => {
      cancelled = true
      if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current)
      const w = wsRef.current
      wsRef.current = null
      w?.close()
      setConnected(false)
    }
  }, [])

  const value = useMemo<GazeCursorContextValue>(
    () => ({
      connected,
      normalizedGaze,
      eyeTrackingPaused,
      setEyeTrackingPaused,
      sendToGazeServer,
    }),
    [connected, normalizedGaze, eyeTrackingPaused, setEyeTrackingPaused, sendToGazeServer],
  )

  const overlayPosition = eyeTrackingPaused ? null : normalizedGaze
  const showGazeUi = showOverlay || enableDwell

  return (
    <GazeCursorContext.Provider value={value}>
      {children}
      {showGazeUi ? (
        <GazeCursorOverlay
          position={overlayPosition}
          showCursor={showOverlay}
          overlayMode={overlayMode}
        />
      ) : null}
    </GazeCursorContext.Provider>
  )
}

function GazeCursorOverlay({
  position,
  showCursor = true,
  overlayMode = false,
}: {
  position: NormalizedGaze | null
  showCursor?: boolean
  overlayMode?: boolean
}) {
  const { pointerColor, dwellTime } = useSettings()
  const [dwellProgress, setDwellProgress] = useState(0)
  const [dwellOverlay, setDwellOverlay] = useState<{
    visible: boolean
    cx: number
    cy: number
    size: number
  }>({ visible: false, cx: 0, cy: 0, size: 64 })
  const hoveredTargetRef = useRef<HTMLElement | null>(null)
  const lastClickedTargetRef = useRef<HTMLElement | null>(null)
  const hoverStartMsRef = useRef<number | null>(null)
  const isGlobalDwellRef = useRef(false)
  const rafRef = useRef<number | null>(null)

  const dwellMs = Math.max(200, Math.round((Number(dwellTime) || 2) * 1000))
  const colorHex = useMemo(() => {
    const colors: Record<string, string> = {
      red: "#EF4444",
      yellow: "#EAB308",
      green: "#22C55E",
      blue: "#3B82F6",
      black: "#000000",
    }
    return colors[pointerColor] ?? colors.red
  }, [pointerColor])

  const colorRgb = useMemo(() => {
    // #RRGGBB -> r,g,b
    const m = /^#?([0-9a-f]{6})$/i.exec(colorHex)
    if (!m) return { r: 5, g: 102, b: 255 }
    const hex = m[1]
    const r = parseInt(hex.slice(0, 2), 16)
    const g = parseInt(hex.slice(2, 4), 16)
    const b = parseInt(hex.slice(4, 6), 16)
    return { r, g, b }
  }, [colorHex])

  // 아이마우스 커서 자체(내부 동그라미) 크기 축소
  const ringSize = 30

  useEffect(() => {
    // position 이 없으면 progress 및 타겟 리셋
    if (!position) {
      hoveredTargetRef.current = null
      hoverStartMsRef.current = null
      lastClickedTargetRef.current = null
      setDwellProgress(0)
      setDwellOverlay((p) => ({ ...p, visible: false }))
    }
  }, [position])

  useEffect(() => {
    if (!position) return

    const isDisabled = (el: HTMLElement) =>
      (el as HTMLButtonElement).disabled === true ||
      el.getAttribute("aria-disabled") === "true" ||
      el.getAttribute("disabled") !== null

    const findClickableTarget = (el: Element | null): HTMLElement | null => {
      if (!el) return null
      if (!(el instanceof HTMLElement)) return null

      // 버튼 + 입력(로그인 닉네임 같은 text input 포함)까지 폭넓게 잡아줌
      const selector =
        "button, a[href], input:not([type='hidden']), textarea, [contenteditable='true'], [role='button'], [onclick], [tabindex]:not([tabindex='-1']), label, [data-focus-target], [data-tts-utterance]"
      const target = el.closest(selector)
      if (!(target instanceof HTMLElement)) return null
      if (isDisabled(target)) return null
      const ttsOnly = target.getAttribute("data-tts-utterance")
      if (ttsOnly !== null && ttsOnly.trim() === "") return null
      return target
    }

    /** 홈 TTS 박스: 패딩만 맞춘 좌표는 button 조상이 없어 closest 가 실패할 수 있음 → 스택에서 data-tts-utterance 우선 */
    const findTtsTargetFromPoint = (xPx: number, yPx: number): HTMLElement | null => {
      const stack = document.elementsFromPoint(xPx, yPx)
      for (const node of stack) {
        if (!(node instanceof HTMLElement)) continue
        if (isDisabled(node)) continue
        const raw = node.getAttribute("data-tts-utterance")
        if (raw !== null && raw.trim() !== "") return node
      }
      return null
    }

    const tick = (now: number) => {
      const { x, y } = normalizedGazeToViewportPoint(position)
      const xPx = Math.round(x)
      const yPx = Math.round(y)
      const el = document.elementFromPoint(xPx, yPx)
      if (el instanceof Element && el.closest("[data-eye-mouse-ui]")) {
        hoveredTargetRef.current = null
        hoverStartMsRef.current = null
        lastClickedTargetRef.current = null
        setDwellOverlay((p) => ({ ...p, visible: false }))
        setDwellProgress(0)
        rafRef.current = window.requestAnimationFrame(tick)
        return
      }
      const target = findTtsTargetFromPoint(xPx, yPx) ?? findClickableTarget(el)

      if (!target) {
        if (overlayMode && position && getEyeMouseMode() === "cursor") {
          if (!isGlobalDwellRef.current) {
            isGlobalDwellRef.current = true
            hoveredTargetRef.current = null
            hoverStartMsRef.current = now
            lastClickedTargetRef.current = null
            setDwellProgress(0)
          }
          setDwellOverlay({
            visible: true,
            cx: xPx,
            cy: yPx,
            size: 72,
          })
          const start = hoverStartMsRef.current ?? now
          const elapsed = Math.max(0, now - start)
          const progress = Math.max(0, Math.min(1, elapsed / dwellMs))
          setDwellProgress(progress)
          if (progress >= 1) {
            isGlobalDwellRef.current = false
            hoverStartMsRef.current = null
            setDwellProgress(0)
            setDwellOverlay((p) => ({ ...p, visible: false }))
            void getElectronDesktop()?.globalLeftClick?.({
              x: position.x,
              y: position.y,
            })
          }
          rafRef.current = window.requestAnimationFrame(tick)
          return
        }
        isGlobalDwellRef.current = false
        hoveredTargetRef.current = null
        hoverStartMsRef.current = null
        lastClickedTargetRef.current = null
        setDwellOverlay((p) => ({ ...p, visible: false }))
        setDwellProgress(0)
        rafRef.current = window.requestAnimationFrame(tick)
        return
      }

      isGlobalDwellRef.current = false

      // 버튼/요소 위에 파란 프로그레스 링을 띄우기 위한 rect 계산
      const rect = target.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const isHomeButton = target.getAttribute("data-home-button") === "true"
      // 너무 큰 링 방지: 버튼 크기에 맞춰 더 작게 제한
      const baseSize = Math.max(44, Math.min(110, Math.max(rect.width, rect.height) * 0.78))
      // 홈 버튼은 Focus S2 로고 버튼과 동일한 링 크기로 고정
      const size = isHomeButton ? 110 : baseSize
      setDwellOverlay({ visible: true, cx, cy, size })

      // 같은 요소를 계속 응시 중인지 판별
      if (hoveredTargetRef.current !== target) {
        lastClickedTargetRef.current = null
        hoveredTargetRef.current = target
        hoverStartMsRef.current = now
        setDwellProgress(0)
      } else {
        // keep
      }

      // 클릭 직후엔 같은 타겟 재클릭 방지 (타겟이 바뀌기 전까지)
      if (lastClickedTargetRef.current === target) {
        setDwellProgress(0)
        rafRef.current = window.requestAnimationFrame(tick)
        return
      }

      const start = hoverStartMsRef.current ?? now
      const elapsed = Math.max(0, now - start)
      const progress = Math.max(0, Math.min(1, elapsed / dwellMs))
      setDwellProgress(progress)

      if (progress >= 1) {
        lastClickedTargetRef.current = target
        hoverStartMsRef.current = null
        setDwellProgress(0)
        try {
          const ttsAttr = target.getAttribute("data-tts-utterance")
          if (ttsAttr !== null && ttsAttr !== "") {
            window.dispatchEvent(
              new CustomEvent<{ text: string }>("focus2:ttsDwell", {
                detail: { text: ttsAttr },
              }),
            )
          } else {
            const focusTargetSelector = target.getAttribute("data-focus-target")
            const mappedFocusTarget =
              focusTargetSelector && focusTargetSelector.trim()
                ? (document.querySelector(focusTargetSelector) as Element | null)
                : null

            // 입력이 필요한 UI는 먼저 focus + 가상키보드 오픈 이벤트
            const inputLike =
              mappedFocusTarget ??
              (target.closest("input, textarea, [contenteditable='true']") as Element | null)
            const maybeInput = inputLike ?? target
            if (maybeInput instanceof HTMLInputElement || maybeInput instanceof HTMLTextAreaElement) {
              maybeInput.focus()
              window.dispatchEvent(
                new CustomEvent("focus2:openKeyboard", { detail: { element: maybeInput } }),
              )
            } else if (maybeInput instanceof HTMLElement && maybeInput.isContentEditable) {
              maybeInput.focus()
              window.dispatchEvent(
                new CustomEvent("focus2:openKeyboard", { detail: { element: maybeInput } }),
              )
            }
            if (mappedFocusTarget instanceof HTMLElement) {
              mappedFocusTarget.click()
            } else {
              target.click()
            }
            // 일부 컴포넌트가 click()만으로 반응 안 할 때를 대비
            ;(mappedFocusTarget instanceof HTMLElement ? mappedFocusTarget : target).dispatchEvent(
              new MouseEvent("click", { bubbles: true, cancelable: true, view: window }),
            )
          }
        } catch {
          /* ignore */
        }
      }

      rafRef.current = window.requestAnimationFrame(tick)
    }

    rafRef.current = window.requestAnimationFrame(tick)
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
  }, [position, dwellMs, overlayMode])

  if (!position) return null

  const progressDeg = Math.max(0, Math.min(1, dwellProgress)) * 360
  const mask = `conic-gradient(from -90deg, #000 0deg ${progressDeg}deg, transparent ${progressDeg}deg 360deg)`
  // “검은 점” 대신, 반투명 파란색이 안쪽에 차오르는 형태
  const fillSoft = `rgba(${colorRgb.r},${colorRgb.g},${colorRgb.b},0.14)`
  const fillStrong = `rgba(${colorRgb.r},${colorRgb.g},${colorRgb.b},0.55)`

  return (
    <>
      {/* 요소 위 프로그레스 링 (파란색, 투명도) */}
      {dwellOverlay.visible && dwellProgress > 0 && (
        <div
          aria-hidden
          className="pointer-events-none fixed z-[99998]"
          style={{
            left: dwellOverlay.cx,
            top: dwellOverlay.cy,
            width: dwellOverlay.size,
            height: dwellOverlay.size,
            transform: "translate(-50%, -50%)",
          }}
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{ backgroundColor: fillSoft }}
          />
          <div
            className="absolute inset-0 rounded-full"
            style={{
              backgroundColor: fillStrong,
              WebkitMaskImage: mask,
              WebkitMaskRepeat: "no-repeat",
              WebkitMaskSize: "100% 100%",
              maskImage: mask,
              maskRepeat: "no-repeat",
              maskSize: "100% 100%",
            }}
          />
          <div
            className="absolute inset-0 rounded-full"
            style={{
              border: `3px solid rgba(${colorRgb.r},${colorRgb.g},${colorRgb.b},0.30)`,
              boxShadow: `0 0 0 1px rgba(${colorRgb.r},${colorRgb.g},${colorRgb.b},0.12) inset`,
            }}
          />
        </div>
      )}

      {/* 아이마우스 커서 (크기 확대 + 내부 채움 + 설정 색상 연동) */}
      {showCursor && (
      <div
        aria-hidden
        className="pointer-events-none fixed z-[99999] -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${position.x * 100}vw`,
          top: `${position.y * 100}vh`,
          width: ringSize,
          height: ringSize,
        }}
      >
        <div
          className="absolute inset-0 rounded-full shadow-[0_0_0_3px_rgba(255,255,255,0.95)]"
          style={{ border: `3px solid ${colorHex}` }}
        />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            width: 12,
            height: 12,
            backgroundColor: colorHex,
            opacity: 0.9,
          }}
        />
      </div>
      )}
    </>
  )
}

export function useGazeCursor(): GazeCursorContextValue {
  const ctx = useContext(GazeCursorContext)
  if (!ctx) {
    throw new Error("useGazeCursor must be used within GazeCursorProvider")
  }
  return ctx
}

/** Provider 밖에서도 안전하게 사용 (옵션) */
export function useGazeCursorOptional(): GazeCursorContextValue | null {
  return useContext(GazeCursorContext)
}
