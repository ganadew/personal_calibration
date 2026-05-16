"use client"

import { GazeCursorProvider } from "@/contexts/gaze-cursor-context"
import { usePathname } from "next/navigation"
import type { ReactNode } from "react"

/** 인트로에서는 시선 UI 끔. Electron 오버레이/메인 창 역할 분리. */
export function GazeRootProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  if (pathname === "/overlay") {
    return (
      <GazeCursorProvider showOverlay overlayMode>
        {children}
      </GazeCursorProvider>
    )
  }

  const onIntro = pathname === "/intro"
  const isElectronMain =
    typeof window !== "undefined" &&
    !!window.desktop &&
    !window.desktop.isOverlay

  return (
    <GazeCursorProvider
      showOverlay={!isElectronMain && !onIntro}
      enableDwell={isElectronMain && !onIntro}
    >
      {children}
    </GazeCursorProvider>
  )
}
