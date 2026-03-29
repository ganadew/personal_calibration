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

/** 백엔드 core_only.py 와 동일: WS_PORT = 8765, 메시지 type "gaze" 의 x,y 는 화면 정규화 좌표 0~1 */
const WS_PORT = 8765

export type NormalizedGaze = { x: number; y: number }

type GazeCursorContextValue = {
  connected: boolean
  /** 마지막으로 수신한 시선 (0~1). 얼굴 미검출 시 갱신 없음 */
  normalizedGaze: NormalizedGaze | null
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

export function GazeCursorProvider({ children }: { children: ReactNode }) {
  const [connected, setConnected] = useState(false)
  const [normalizedGaze, setNormalizedGaze] = useState<NormalizedGaze | null>(null)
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
            const x = Math.max(0, Math.min(1, msg.x))
            const y = Math.max(0, Math.min(1, msg.y))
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
      sendToGazeServer,
    }),
    [connected, normalizedGaze, sendToGazeServer],
  )

  return (
    <GazeCursorContext.Provider value={value}>
      {children}
      <GazeCursorOverlay position={normalizedGaze} />
    </GazeCursorContext.Provider>
  )
}

function GazeCursorOverlay({ position }: { position: NormalizedGaze | null }) {
  if (!position) return null

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-[99999] size-6 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-red-500 shadow-[0_0_0_2px_rgba(255,255,255,0.95)]"
      style={{
        left: `${position.x * 100}vw`,
        top: `${position.y * 100}vh`,
      }}
    />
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
