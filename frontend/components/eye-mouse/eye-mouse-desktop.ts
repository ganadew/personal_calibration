"use client"

import type { NormalizedGaze } from "@/contexts/gaze-cursor-context"
import type { EyeMousePoint } from "@/types/electron-desktop"

function getApi() {
  if (typeof window === "undefined") return undefined
  return window.desktop
}

function useGlobalClicks() {
  const api = getApi()
  return Boolean(api?.globalLeftClick)
}

/** 전면 앱 뒤로가기 (⌘[) — Safari·바탕화면 포커스 앱 등 */
export async function eyeMouseGlobalBack() {
  const api = getApi()
  if (api?.globalNavBack) return api.globalNavBack()
  if (typeof window !== "undefined") window.history.back()
}

/** 전면 앱 새로고침 (⌘R) */
export async function eyeMouseGlobalRefresh() {
  const api = getApi()
  if (api?.globalRefresh) return api.globalRefresh()
  if (typeof window !== "undefined") window.location.reload()
}

/** 전면 앱 전체화면 토글 (⌃⌘F) */
export async function eyeMouseGlobalToggleFullscreen() {
  const api = getApi()
  if (api?.globalToggleFullscreen) return api.globalToggleFullscreen()
  return eyeMouseToggleFullscreen()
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

export async function eyeMouseRightClick(
  coords: EyeMousePoint,
  normalized?: NormalizedGaze | null,
) {
  const api = getApi()
  if (useGlobalClicks() && normalized) return api!.globalRightClick!(normalized)
  if (api?.rightClick) return api.rightClick(coords)
}

export async function eyeMouseLeftClick(
  coords: EyeMousePoint,
  normalized?: NormalizedGaze | null,
) {
  const api = getApi()
  if (useGlobalClicks() && normalized) return api!.globalLeftClick!(normalized)
  if (api?.leftClick) return api.leftClick(coords)
}

export async function eyeMouseDoubleClick(
  coords: EyeMousePoint,
  normalized?: NormalizedGaze | null,
) {
  const api = getApi()
  if (useGlobalClicks() && normalized) return api!.globalDoubleClick!(normalized)
  if (api?.doubleClick) return api.doubleClick(coords)
}
