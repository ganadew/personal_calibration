"use client"

import DwellPieProgress from "@/game/diary_y/src/components/DwellPieProgress"
import { cn } from "@/lib/utils"
import type { NormalizedGaze } from "@/contexts/gaze-cursor-context"
import { ArrowLeft, Maximize2, RefreshCw } from "lucide-react"

interface ShortcutButtonsProps {
  isMenuOpen: boolean
  gaze: NormalizedGaze | null
  onBack: () => void
  onRefresh: () => void
  onViewAll: () => void
}

const circleShadowStyle = {
  boxShadow: "0 8px 4px rgba(130, 211, 255, 0.35)",
}

export default function ShortcutButtons({
  isMenuOpen,
  gaze,
  onBack,
  onRefresh,
  onViewAll,
}: ShortcutButtonsProps) {
  return (
    <div
      className={cn(
        "transition-all duration-500",
        isMenuOpen ? "pointer-events-none scale-75 opacity-0" : "scale-100 opacity-100",
      )}
    >
      <div className="relative" style={{ width: 280, height: 180 }}>
        <div
          className="absolute flex flex-col items-center gap-1"
          style={{ left: "50%", top: 0, transform: "translateX(-50%)" }}
        >
          <DwellPieProgress
            id="eye-shortcut-refresh"
            gaze={gaze}
            durationMs={1000}
            size={74}
            color="#00B550"
            trackColor="rgba(0, 181, 80, 0.2)"
            onDwellComplete={onRefresh}
          >
            <button
              type="button"
              className="flex h-[62px] w-[62px] items-center justify-center rounded-full border-2 border-[#e5e7eb] bg-white text-[#0566FF] transition-all duration-200 hover:bg-[#e8f0ff]"
              style={circleShadowStyle}
              aria-label="새로고침"
            >
              <RefreshCw size={30} strokeWidth={1.8} />
            </button>
          </DwellPieProgress>
          <span className="text-[11px] font-medium text-[#6b7280]">새로고침</span>
        </div>

        <div className="absolute flex flex-col items-center gap-1" style={{ left: 0, top: 85 }}>
          <DwellPieProgress
            id="eye-shortcut-back"
            gaze={gaze}
            durationMs={1000}
            size={70}
            color="#00B550"
            trackColor="rgba(0, 181, 80, 0.2)"
            onDwellComplete={onBack}
          >
            <button
              type="button"
              className="flex h-[58px] w-[58px] items-center justify-center rounded-full border-2 border-[#e5e7eb] bg-white text-[#0566FF] transition-all duration-200 hover:bg-[#e8f0ff]"
              style={circleShadowStyle}
              aria-label="뒤로가기"
            >
              <ArrowLeft size={28} strokeWidth={1.8} />
            </button>
          </DwellPieProgress>
          <span className="text-[11px] font-medium text-[#6b7280]">뒤로가기</span>
        </div>

        <div className="absolute flex flex-col items-center gap-1" style={{ right: 0, top: 85 }}>
          <DwellPieProgress
            id="eye-shortcut-fullscreen"
            gaze={gaze}
            durationMs={1000}
            size={70}
            color="#00B550"
            trackColor="rgba(0, 181, 80, 0.2)"
            onDwellComplete={onViewAll}
          >
            <button
              type="button"
              className="flex h-[58px] w-[58px] items-center justify-center rounded-full border-2 border-[#e5e7eb] bg-white text-[#0566FF] transition-all duration-200 hover:bg-[#e8f0ff]"
              style={circleShadowStyle}
              aria-label="전체창보기"
            >
              <Maximize2 size={28} strokeWidth={1.8} />
            </button>
          </DwellPieProgress>
          <span className="text-[11px] font-medium text-[#6b7280]">전체 창 보기</span>
        </div>
      </div>
    </div>
  )
}
