export type EyeMousePoint = { x: number; y: number }

declare global {
  interface Window {
    desktop?: {
      platform: string
      sendGazePoint: (point: { x: number; y: number }) => void
      toggleFullscreen?: () => Promise<{ ok?: boolean; fullscreen?: boolean } | void>
      rightClick?: (coords: EyeMousePoint) => Promise<{ ok?: boolean } | void>
      leftClick?: (coords: EyeMousePoint) => Promise<{ ok?: boolean } | void>
      doubleClick?: (coords: EyeMousePoint) => Promise<{ ok?: boolean } | void>
    }
  }
}

export {}
