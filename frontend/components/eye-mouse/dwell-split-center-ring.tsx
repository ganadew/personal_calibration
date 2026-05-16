"use client"

import { normalizedGazeToViewportPoint, useGazeCursor } from "@/contexts/gaze-cursor-context"
import { useSettings } from "@/contexts/settings-context"
import { useCallback, useEffect, useRef, useState } from "react"

interface DwellSplitCenterRingProps {
  size: number
  strokeWidth?: number
  duration?: number
  splitColor?: boolean
  color?: string
  bgColor?: string
  onDwellComplete: () => void
  onHalfComplete?: () => void
  children: React.ReactNode
  className?: string
  disabled?: boolean
}

/** 중앙 메뉴 버튼: 마우스 + 시선 드웰, 절반 채움 시 드래그 가능(기존 원형 UI 동작) */
export default function DwellSplitCenterRing({
  size,
  strokeWidth = 3,
  duration = 1500,
  splitColor = false,
  color = "#00B550",
  bgColor = "#e5e7eb",
  onDwellComplete,
  onHalfComplete,
  children,
  className = "",
  disabled = false,
}: DwellSplitCenterRingProps) {
  const [progress, setProgress] = useState(0)
  const [isHovering, setIsHovering] = useState(false)
  const animRef = useRef<number | null>(null)
  const startTimeRef = useRef<number>(0)
  const completedRef = useRef(false)
  const halfFiredRef = useRef(false)
  const animRunningRef = useRef(false)
  /** 드웰 완료 직후 시선이 그대로일 때 바로 재시작하지 않도록, 한 번 벗어났다가 다시 들어와야 함 */
  const lockUntilLeaveRef = useRef(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const pointerInsideRef = useRef(false)
  const { normalizedGaze } = useGazeCursor()
  const { dwellTime } = useSettings()
  const fromSettings = Math.max(200, Math.round((Number(dwellTime) || 2) * 1000))
  const dwellMs = duration > 0 ? duration : fromSettings

  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius

  const stopDwell = useCallback(() => {
    animRunningRef.current = false
    setIsHovering(false)
    if (animRef.current) {
      cancelAnimationFrame(animRef.current)
      animRef.current = null
    }
    setProgress(0)
    halfFiredRef.current = false
    completedRef.current = false
  }, [])

  const startDwell = useCallback(() => {
    if (disabled || animRunningRef.current) return
    animRunningRef.current = true
    setIsHovering(true)
    completedRef.current = false
    halfFiredRef.current = false
    startTimeRef.current = performance.now()

    const animate = (now: number) => {
      if (!animRunningRef.current) return

      const elapsed = now - startTimeRef.current

      let p: number
      if (splitColor) {
        const yellowDuration = dwellMs * 0.5
        const blueDuration = dwellMs * 0.8
        if (elapsed <= yellowDuration) {
          p = (elapsed / yellowDuration) * 0.5
        } else {
          const blueElapsed = elapsed - yellowDuration
          p = 0.5 + (blueElapsed / blueDuration) * 0.5
        }
        p = Math.min(p, 1)
      } else {
        p = Math.min(elapsed / dwellMs, 1)
      }

      setProgress(p)

      if (splitColor && p >= 0.5 && !halfFiredRef.current) {
        halfFiredRef.current = true
        onHalfComplete?.()
      }

      if (p >= 1 && !completedRef.current) {
        completedRef.current = true
        lockUntilLeaveRef.current = true
        onDwellComplete()
        setTimeout(() => {
          setProgress(0)
          setIsHovering(false)
          animRunningRef.current = false
          completedRef.current = false
        }, 200)
        return
      }

      if (p < 1) {
        animRef.current = requestAnimationFrame(animate)
      } else {
        animRunningRef.current = false
      }
    }

    animRef.current = requestAnimationFrame(animate)
  }, [disabled, dwellMs, onDwellComplete, onHalfComplete, splitColor])

  useEffect(() => {
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [])

  useEffect(() => {
    let raf = 0
    const tick = () => {
      if (disabled) {
        stopDwell()
        raf = requestAnimationFrame(tick)
        return
      }
      const el = containerRef.current
      let gazeIn = false
      if (el && normalizedGaze) {
        const r = el.getBoundingClientRect()
        const { x, y } = normalizedGazeToViewportPoint(normalizedGaze)
        const pad = 10
        gazeIn = x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad
      }
      const active = pointerInsideRef.current || gazeIn

      if (!active) {
        lockUntilLeaveRef.current = false
        if (animRunningRef.current) stopDwell()
      } else if (!lockUntilLeaveRef.current && !animRunningRef.current) {
        startDwell()
      }

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [disabled, normalizedGaze, startDwell, stopDwell])

  const dashOffset = circumference * (1 - progress)

  const renderSplitArcs = () => {
    const halfCircumference = circumference / 2
    if (progress <= 0) return null
    if (progress <= 0.5) {
      const yellowDash = circumference * progress
      return (
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F2D178"
          strokeWidth={strokeWidth}
          strokeDasharray={`${yellowDash} ${circumference - yellowDash}`}
          strokeDashoffset={circumference / 4}
          strokeLinecap="round"
          style={{ transition: "none" }}
        />
      )
    }
    const blueDash = circumference * (progress - 0.5)
    return (
      <>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#F2D178"
          strokeWidth={strokeWidth}
          strokeDasharray={`${halfCircumference} ${halfCircumference}`}
          strokeDashoffset={circumference / 4}
          strokeLinecap="round"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#0566FF"
          strokeWidth={strokeWidth}
          strokeDasharray={`${blueDash} ${circumference - blueDash}`}
          strokeDashoffset={circumference / 4 - halfCircumference}
          strokeLinecap="round"
          style={{ transition: "none" }}
        />
      </>
    )
  }

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      onMouseEnter={() => {
        if (!disabled) pointerInsideRef.current = true
      }}
      onMouseLeave={() => {
        pointerInsideRef.current = false
      }}
      onPointerEnter={() => {
        if (!disabled) pointerInsideRef.current = true
      }}
      onPointerLeave={() => {
        pointerInsideRef.current = false
      }}
      onClick={() => {
        if (!disabled) onDwellComplete()
      }}
    >
      <svg width={size} height={size} className="absolute inset-0 -rotate-90" style={{ pointerEvents: "none" }}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={isHovering ? bgColor : "transparent"}
          strokeWidth={strokeWidth}
          opacity={0.4}
        />
        {splitColor ? (
          renderSplitArcs()
        ) : (
          progress > 0 && (
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              style={{ transition: "none" }}
            />
          )
        )}
      </svg>
      <div className="relative z-10 pointer-events-none">{children}</div>
    </div>
  )
}
