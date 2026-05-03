"use client"

import DwellPieProgress from "@/game/diary_y/src/components/DwellPieProgress"
import { cn } from "@/lib/utils"
import type { NormalizedGaze } from "@/contexts/gaze-cursor-context"
import {
  ArrowUpDown,
  Clipboard,
  Copy,
  GripVertical,
  Keyboard,
  MousePointer2,
  ZoomIn,
} from "lucide-react"
import Image from "next/image"
import { useCallback } from "react"
import DwellSplitCenterRing from "./dwell-split-center-ring"

function RightClickIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="6" y="4" width="12" height="17" rx="6" />
      <line x1="12" y1="4" x2="12" y2="12" />
      <path d="M12 4 C12 4 18 4 18 10 L18 12 L12 12 Z" fill="currentColor" opacity="0.35" />
      <path d="M12 4 C12 2 12 1 12 1" />
    </svg>
  )
}

function LeftClickIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="6" y="4" width="12" height="17" rx="6" />
      <line x1="12" y1="4" x2="12" y2="12" />
      <path d="M12 4 C12 4 6 4 6 10 L6 12 L12 12 Z" fill="currentColor" opacity="0.35" />
      <path d="M12 4 C12 2 12 1 12 1" />
    </svg>
  )
}

function DoubleClickIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="6" y="7" width="12" height="17" rx="6" />
      <line x1="12" y1="7" x2="12" y2="15" />
      <path d="M12 7 C12 5 12 4 12 4" />
      <line x1="10" y1="2" x2="9" y2="0" />
      <line x1="14" y1="2" x2="15" y2="0" />
      <rect x="17" y="3" width="10" height="8" rx="2" fill="currentColor" stroke="none" />
      <text
        x="22"
        y="9.5"
        textAnchor="middle"
        fontSize="7"
        fontWeight="bold"
        fill="white"
        stroke="none"
        fontFamily="sans-serif"
      >
        2x
      </text>
    </svg>
  )
}

type FunctionItem = {
  id: string
  label: string
  icon: React.ReactNode
  description?: string
}

// ✅ 크기 키운 부분
const RADIAL_ICON = 30      // 아이콘 크기 (유지)
const RADIAL_BTN = 64       // 버튼 크기 (30 → 64)
const RADIAL_DWELL = 76     // 프로그레스 원 크기 (42 → 76)

const functions: FunctionItem[] = [
  { id: "cursor", label: "기본 커서", icon: <MousePointer2 size={RADIAL_ICON} /> },
  { id: "scroll", label: "스크롤", icon: <ArrowUpDown size={RADIAL_ICON} /> },
  { id: "zoom", label: "확대", icon: <ZoomIn size={RADIAL_ICON} /> },
  { id: "right-click", label: "우클릭", icon: <RightClickIcon size={RADIAL_ICON} /> },
  { id: "left-click", label: "좌클릭", icon: <LeftClickIcon size={RADIAL_ICON} /> },
  { id: "drag-full", label: "전문 복사", icon: <GripVertical size={RADIAL_ICON} />, description: "드래그" },
  { id: "drag-partial", label: "일부 복사", icon: <Copy size={RADIAL_ICON} />, description: "드래그" },
  { id: "paste", label: "붙여넣기", icon: <Clipboard size={RADIAL_ICON} /> },
  { id: "double-click", label: "더블클릭", icon: <DoubleClickIcon size={RADIAL_ICON} /> },
  { id: "keyboard", label: "가상키보드", icon: <Keyboard size={RADIAL_ICON} /> },
]

interface RadialMenuProps {
  isOpen: boolean
  gaze: NormalizedGaze | null
  onToggle: () => void
  activeFunction: string
  onSelectFunction: (id: string) => void
  onCenterHalfComplete?: () => void
  isDraggable?: boolean
  avatarSrc?: string
}

export default function RadialMenu({
  isOpen,
  gaze,
  onToggle,
  activeFunction,
  onSelectFunction,
  onCenterHalfComplete,
  isDraggable = false,
  avatarSrc = "/icons/female_icon.svg",
}: RadialMenuProps) {
  // ✅ 버튼이 커졌으니 radius도 조금 늘려서 겹치지 않게
  const radius = 200

  const handleSelect = useCallback(
    (id: string) => {
      onSelectFunction(id)
      onToggle()
    },
    [onSelectFunction, onToggle],
  )

  const circleShadowStyle = {
    boxShadow: "0 8px 4px rgba(130, 211, 255, 0.35)",
  }

  return (
    // ✅ 전체 컨테이너도 버튼 크기에 맞게 조정
    <div className="relative" style={{ width: isOpen ? 520 : 120, height: isOpen ? 520 : 120 }}>
      <div
        className={cn(
          "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#0566FF]/10 transition-all duration-500",
          isOpen ? "h-[420px] w-[420px] opacity-100" : "h-0 w-0 opacity-0",
        )}
      />

      {functions.map((fn, index) => {
        const angle = (index * 360) / functions.length - 90
        const rad = (angle * Math.PI) / 180
        const x = Math.cos(rad) * radius
        const y = Math.sin(rad) * radius

        return (
          <div
            key={fn.id}
            className={cn(
              "absolute z-20 flex flex-col items-center transition-all ease-out",
              isOpen ? "duration-500 scale-100 opacity-100" : "pointer-events-none duration-300 scale-0 opacity-0",
            )}
            style={{
              left: `calc(50% + ${x}px)`,
              top: `calc(50% + ${y}px)`,
              transform: "translate(-50%, -50%)",
              transitionDelay: isOpen ? `${index * 50}ms` : "0ms",
            }}
          >
            <DwellPieProgress
              id={`eye-radial-${fn.id}`}
              gaze={gaze}
              blocked={!isOpen}
              durationMs={1000}
              size={RADIAL_DWELL}
              color="#00B550"
              trackColor="rgba(0, 181, 80, 0.2)"
              onDwellComplete={() => handleSelect(fn.id)}
            >
              <button
                type="button"
                className={cn(
                  "flex items-center justify-center rounded-full transition-all duration-200",
                  activeFunction === fn.id
                    ? "bg-[#0566FF] text-white shadow-lg shadow-[#0566FF]/25"
                    : "border border-[#e5e7eb] bg-white text-[#374151] hover:border-[#0566FF] hover:text-[#0566FF] hover:shadow-md",
                )}
                style={{ width: RADIAL_BTN, height: RADIAL_BTN }}
                aria-label={fn.label}
              >
                {fn.icon}
              </button>
            </DwellPieProgress>
            <span
              className={cn(
                "mt-1 text-[13px] font-semibold whitespace-nowrap",
                activeFunction === fn.id ? "text-[#0566FF]" : "text-[#4b5563]",
              )}
            >
              {fn.label}
            </span>
            {fn.description && (
              <span className="text-[10px] whitespace-nowrap text-[#9ca3af]">{fn.description}</span>
            )}
          </div>
        )
      })}

      <div className="absolute top-1/2 left-1/2 z-30 -translate-x-1/2 -translate-y-1/2">
        <DwellSplitCenterRing
          size={isOpen ? 84 : 136}
          strokeWidth={4}
          duration={1500}
          splitColor
          onDwellComplete={onToggle}
          onHalfComplete={onCenterHalfComplete}
        >
          <button
            type="button"
            className={cn(
              "flex items-center justify-center overflow-hidden rounded-full transition-all duration-500",
              isDraggable ? "ring-2 ring-[#F2D178] ring-offset-2" : "",
              isOpen ? "h-[72px] w-[72px] bg-[#f0f4f8]" : "h-[120px] w-[120px] bg-[#f0f4f8]",
            )}
            style={circleShadowStyle}
            aria-label={isOpen ? "메뉴 닫기" : "메뉴 열기"}
          >
            {isOpen ? (
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#374151"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="rotate-90 transition-transform duration-500"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <Image
                src={avatarSrc}
                alt=""
                width={isOpen ? 64 : 80}
                height={isOpen ? 64 : 80}
                className="object-contain"
                priority
              />
            )}
          </button>
        </DwellSplitCenterRing>
      </div>
    </div>
  )
}