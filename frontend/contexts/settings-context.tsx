"use client"

import { createContext, useContext, useState, useEffect, useCallback, useRef, ReactNode } from "react"

interface SettingsContextType {
  darkMode: boolean
  setDarkMode: (value: boolean) => void
  ttsVoice: "female" | "male"
  setTtsVoice: (value: "female" | "male") => void
  pointerColor: string
  setPointerColor: (value: string) => void
  /** 시선 고정(응시) 클릭 시간 (초) */
  dwellTime: number
  setDwellTime: (value: number) => void
  speakText: (text: string) => void
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined)

/** 서버에 OPENAI_API_KEY 또는 TTS_HTTP_URL 이 있을 때만 true — 없으면 POST 503 을 내지 않고 브라우저 TTS 만 씀 */
let httpTtsAvailabilityPromise: Promise<boolean> | null = null
function getHttpTtsAvailability(): Promise<boolean> {
  if (!httpTtsAvailabilityPromise) {
    httpTtsAvailabilityPromise = fetch("/api/tts", { method: "GET", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : { available: false }))
      .then((data: unknown) => {
        if (data && typeof data === "object" && "available" in data) {
          return Boolean((data as { available: unknown }).available)
        }
        return false
      })
      .catch(() => false)
  }
  return httpTtsAvailabilityPromise
}

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [darkMode, setDarkMode] = useState(false)
  const [ttsVoice, setTtsVoice] = useState<"female" | "male">("female")
  const [pointerColor, setPointerColor] = useState("black")
  const [dwellTime, setDwellTime] = useState(2)

  /** Chrome 등: getVoices() 가 voiceschanged 이후에만 채워지는 경우가 많음 */
  const speechVoicesRef = useRef<SpeechSynthesisVoice[]>([])

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return
    const sync = () => {
      speechVoicesRef.current = window.speechSynthesis.getVoices()
    }
    sync()
    window.speechSynthesis.addEventListener("voiceschanged", sync)
    return () => window.speechSynthesis.removeEventListener("voiceschanged", sync)
  }, [])

  // 다크모드는 각 컴포넌트에서 darkMode 상태를 사용하여 직접 적용

  // 마우스 포인터 색상 적용
  useEffect(() => {
    const colors: Record<string, string> = {
      black: "#000000",
      red: "#EF4444",
      yellow: "#EAB308",
      green: "#22C55E",
      blue: "#3B82F6",
    }
    
    // 커스텀 커서 스타일 적용
    const cursorColor = colors[pointerColor] || colors.black
    const cursorSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='${cursorColor}'><path d='M4 4l16 8-8 2-2 8z'/></svg>`
    const pointerSvg = `<svg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='${cursorColor}'><path d='M7 2l10 10-4 1-1 4-5-15z'/></svg>`
    const encodedCursor = `url("data:image/svg+xml,${encodeURIComponent(cursorSvg)}") 0 0, auto`
    const encodedPointer = `url("data:image/svg+xml,${encodeURIComponent(pointerSvg)}") 6 0, pointer`
    
    // 모든 요소에 커서 스타일 적용을 위한 style 태그 생성
    const styleId = "custom-cursor-style"
    let styleEl = document.getElementById(styleId) as HTMLStyleElement
    if (!styleEl) {
      styleEl = document.createElement("style")
      styleEl.id = styleId
      document.head.appendChild(styleEl)
    }
    
    styleEl.textContent = `
      * { cursor: ${encodedCursor} !important; }
      a, button, [role="button"], input[type="submit"], input[type="button"], 
      input[type="checkbox"], input[type="radio"], select, label[for], 
      [onclick], [tabindex]:not([tabindex="-1"]) { cursor: ${encodedPointer} !important; }
    `
    
    return () => {
      if (styleEl && styleEl.parentNode) {
        styleEl.parentNode.removeChild(styleEl)
      }
    }
  }, [pointerColor])

  // dwell time 저장/복원
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("focus2:dwellTime")
      if (saved) {
        const v = Number(saved)
        const halfStep = Math.abs(v * 2 - Math.round(v * 2)) < 1e-6
        if (Number.isFinite(v) && halfStep && v >= 1 && v <= 4) setDwellTime(v)
      }
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    try {
      window.localStorage.setItem("focus2:dwellTime", String(dwellTime))
    } catch {
      /* ignore */
    }
  }, [dwellTime])

  const httpAudioRef = useRef<HTMLAudioElement | null>(null)
  const httpAudioUrlRef = useRef<string | null>(null)

  const stopHttpTts = useCallback(() => {
    const a = httpAudioRef.current
    if (a) {
      try {
        a.pause()
        a.src = ""
      } catch {
        /* ignore */
      }
      httpAudioRef.current = null
    }
    const u = httpAudioUrlRef.current
    if (u) {
      try {
        URL.revokeObjectURL(u)
      } catch {
        /* ignore */
      }
      httpAudioUrlRef.current = null
    }
  }, [])

  useEffect(() => () => stopHttpTts(), [stopHttpTts])

  // 첫 포인터 입력 시 음성 합성 잠금 해제(일부 브라우저는 사용자 제스처 후에만 speak 허용)
  useEffect(() => {
    const unlock = () => {
      try {
        if (typeof window !== "undefined" && "speechSynthesis" in window) {
          const u = new SpeechSynthesisUtterance("\u00A0")
          u.volume = 0
          window.speechSynthesis.speak(u)
          window.speechSynthesis.cancel()
        }
      } catch {
        /* ignore */
      }
      window.removeEventListener("pointerdown", unlock, true)
    }
    window.addEventListener("pointerdown", unlock, { capture: true, once: true })
  }, [])

  /** 브라우저 내장 TTS 폴백 */
  const speakWithWebSpeech = useCallback((trimmed: string, voiceGender: "female" | "male") => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return

    const synth = window.speechSynthesis
    try {
      synth.cancel()
      if (synth.paused) synth.resume()
    } catch {
      /* ignore */
    }

    const utterance = new SpeechSynthesisUtterance(trimmed)
    utterance.lang = "ko-KR"

    let voices = speechVoicesRef.current
    if (voices.length === 0) {
      voices = synth.getVoices()
      speechVoicesRef.current = voices
    }
    const koreanVoices = voices.filter((v) => v.lang.toLowerCase().includes("ko"))

    if (koreanVoices.length > 0) {
      if (voiceGender === "female") {
        const femaleVoice =
          koreanVoices.find(
            (v) =>
              v.name.toLowerCase().includes("female") ||
              v.name.toLowerCase().includes("woman") ||
              v.name.includes("여성") ||
              v.name.includes("Yuna") ||
              v.name.includes("Sora"),
          ) || koreanVoices[0]
        utterance.voice = femaleVoice
      } else {
        const maleVoice =
          koreanVoices.find(
            (v) =>
              v.name.toLowerCase().includes("male") ||
              v.name.toLowerCase().includes("man") ||
              v.name.includes("남성") ||
              v.name.includes("Jihun"),
          ) || koreanVoices[koreanVoices.length > 1 ? 1 : 0]
        utterance.voice = maleVoice
      }
    }

    utterance.pitch = voiceGender === "female" ? 1.1 : 0.9
    utterance.rate = 0.9
    utterance.volume = 1

    try {
      synth.speak(utterance)
    } catch {
      /* ignore */
    }
  }, [])

  // TTS: 서버에 키/URL 이 있을 때만 POST /api/tts, 없으면 바로 브라우저 speechSynthesis (503·콘솔 스팸 방지)
  const speakText = useCallback(
    (text: string) => {
      if (typeof window === "undefined") return
      const trimmed = text.trim()
      if (!trimmed) return

      stopHttpTts()
      try {
        window.speechSynthesis.cancel()
      } catch {
        /* ignore */
      }

      void (async () => {
        try {
          const httpEnabled = await getHttpTtsAvailability()
          if (!httpEnabled) {
            speakWithWebSpeech(trimmed, ttsVoice)
            return
          }

          const res = await fetch("/api/tts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: trimmed, voice: ttsVoice }),
          })

          if (!res.ok) {
            speakWithWebSpeech(trimmed, ttsVoice)
            return
          }

          const blob = await res.blob()
          const url = URL.createObjectURL(blob)
          httpAudioUrlRef.current = url
          const audio = new Audio()
          httpAudioRef.current = audio
          audio.src = url

          const cleanup = () => {
            if (httpAudioUrlRef.current === url) {
              try {
                URL.revokeObjectURL(url)
              } catch {
                /* ignore */
              }
              httpAudioUrlRef.current = null
            }
            if (httpAudioRef.current === audio) httpAudioRef.current = null
          }

          audio.onended = cleanup
          audio.onerror = () => {
            cleanup()
            speakWithWebSpeech(trimmed, ttsVoice)
          }

          await audio.play()
        } catch {
          speakWithWebSpeech(trimmed, ttsVoice)
        }
      })()
    },
    [ttsVoice, speakWithWebSpeech, stopHttpTts],
  )

  return (
    <SettingsContext.Provider value={{ 
      darkMode, 
      setDarkMode, 
      ttsVoice, 
      setTtsVoice, 
      pointerColor, 
      setPointerColor,
      dwellTime,
      setDwellTime,
      speakText 
    }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const context = useContext(SettingsContext)
  if (context === undefined) {
    throw new Error("useSettings must be used within a SettingsProvider")
  }
  return context
}
