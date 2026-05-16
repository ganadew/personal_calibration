"use client"

export const dynamic = "force-dynamic"

import EyeMouseUI from "@/components/eye-mouse/eye-mouse-ui"
import { useEffect } from "react"

/** Electron 전체 화면 투명 오버레이 — 시선 링 + 원형 아이마우스 UI */
export default function OverlayPage() {
  useEffect(() => {
    const html = document.documentElement
    const body = document.body
    const prevHtml = html.style.background
    const prevBody = body.style.background
    html.style.background = "transparent"
    body.style.background = "transparent"
    return () => {
      html.style.background = prevHtml
      body.style.background = prevBody
    }
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0">
      <EyeMouseUI />
    </div>
  )
}
