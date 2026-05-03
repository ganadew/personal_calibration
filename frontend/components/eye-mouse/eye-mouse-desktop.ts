"use client"

import type { EyeMousePoint } from "@/types/electron-desktop"

function getApi() {
  if (typeof window === "undefined") return undefined
  return window.desktop
}

export async function eyeMouseToggleFullscreen() {
  const api = getApi()
  if (api?.toggleFullscreen) return api.toggleFullscreen()
  if (typeof document !== "undefined" && document.documentElement.requestFullscreen) {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen()
      else await document.exitFullscreen()
    } catch {
      /* ignore */
    }
  }
}

export async function eyeMouseRightClick(coords: EyeMousePoint) {
  const api = getApi()
  if (api?.rightClick) return api.rightClick(coords)
}

export async function eyeMouseLeftClick(coords: EyeMousePoint) {
  const api = getApi()
  if (api?.leftClick) return api.leftClick(coords)
}

export async function eyeMouseDoubleClick(coords: EyeMousePoint) {
  const api = getApi()
  if (api?.doubleClick) return api.doubleClick(coords)
}
