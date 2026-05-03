"use client"

import { GazeCursorProvider } from "@/contexts/gaze-cursor-context"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"

/** 인트로에서는 전역 검정 시선 링만 끄고, 시선 WebSocket 값은 그대로 사용 */
export function GazeRootProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const showOverlay = pathname !== "/intro"

  return <GazeCursorProvider showOverlay={showOverlay}>{children}</GazeCursorProvider>
}
