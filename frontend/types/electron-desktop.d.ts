import type { NormalizedGaze } from "@/contexts/gaze-cursor-context"

export type EyeMousePoint = { x: number; y: number }

export type GazeMapping = {
  screenWidth: number
  screenHeight: number
  displayX?: number
  displayY?: number
  offsetX: number
  offsetY: number
}

declare global {
  interface Window {
    desktop?: {
      platform: string
      isOverlay: boolean
      refreshGazeMapping?: () => Promise<void>
      getGazeMapping?: () => GazeMapping
      normGazeToClient?: (g: NormalizedGaze) => EyeMousePoint
      normGazeToScreen?: (g: NormalizedGaze) => EyeMousePoint
      sendGazePoint: (point: { x: number; y: number }) => void
      setOverlayPassthrough?: (enabled: boolean) => Promise<{ ok?: boolean }>
      toggleFullscreen?: () => Promise<{ ok?: boolean; fullscreen?: boolean } | void>
      globalNavBack?: () => Promise<{ ok?: boolean } | void>
      globalRefresh?: () => Promise<{ ok?: boolean } | void>
      globalToggleFullscreen?: () => Promise<{ ok?: boolean } | void>
      globalScroll?: (deltaY: number) => Promise<{ ok?: boolean } | void>
      globalZoomIn?: () => Promise<{ ok?: boolean } | void>
      globalZoomOut?: () => Promise<{ ok?: boolean } | void>
      globalTypeText?: (text: string) => Promise<{ ok?: boolean } | void>
      globalBackspace?: (count?: number) => Promise<{ ok?: boolean } | void>
      globalLeftClick?: (coords: NormalizedGaze) => Promise<{ ok?: boolean } | void>
      globalRightClick?: (coords: NormalizedGaze) => Promise<{ ok?: boolean } | void>
      globalDoubleClick?: (coords: NormalizedGaze) => Promise<{ ok?: boolean } | void>
      rightClick?: (coords: EyeMousePoint | NormalizedGaze) => Promise<{ ok?: boolean } | void>
      leftClick?: (coords: EyeMousePoint | NormalizedGaze) => Promise<{ ok?: boolean } | void>
      doubleClick?: (coords: EyeMousePoint | NormalizedGaze) => Promise<{ ok?: boolean } | void>
    }
  }
}

export {}
