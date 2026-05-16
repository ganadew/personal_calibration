"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import KoreanKeyboard from "@/game/diary_y/src/components/KoreanKeyboard"
import EnglishKeyboard from "@/game/diary_y/src/components/EnglishKeyboard"
import { useGazeCursor } from "@/contexts/gaze-cursor-context"

type ActiveTarget = HTMLInputElement | HTMLTextAreaElement

export const HOME_TTS_DIRECT_INPUT_ID = "home-tts-direct-input"

function isTextInput(el: Element | null): el is ActiveTarget {
  if (!el) return false
  if (!(el instanceof HTMLElement)) return false
  if (el instanceof HTMLTextAreaElement) return !el.readOnly && !el.disabled
  if (el instanceof HTMLInputElement) {
    if (el.readOnly || el.disabled) return false
    const type = (el.type || "text").toLowerCase()
    return ["text", "search", "email", "url", "tel", "password", "number"].includes(type)
  }
  return false
}

function moveCaretToEnd(el: ActiveTarget) {
  try {
    const end = el.value.length
    el.setSelectionRange(end, end)
  } catch {
    /* ignore */
  }
}

function setNativeInputValue(el: ActiveTarget, value: string) {
  if (el instanceof HTMLInputElement) {
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set
    setter?.call(el, value)
    return
  }
  const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value")?.set
  setter?.call(el, value)
}

export function VirtualKeyboardOverlay() {
  const { sendToGazeServer, normalizedGaze } = useGazeCursor() // ✅ 추가
  const [open, setOpen] = useState(false)
  const [language, setLanguage] = useState<"ko" | "en">("ko")
  const openRef = useRef(false)
  const [typedText, setTypedText] = useState("")
  const [, rerenderForActiveField] = useState(0)
  const activeRef = useRef<ActiveTarget | null>(null)
  const globalModeRef = useRef(false)
  const globalTypedRef = useRef("")

  useEffect(() => {
    openRef.current = open
  }, [open])

  const notifyKeyboardVisibility = useCallback((visible: boolean) => {
    window.dispatchEvent(
      new CustomEvent("focus2:keyboardVisibility", { detail: { open: visible } }),
    )
  }, [])

  const mirrorFullTextToActiveInput = useCallback((full: string) => {
    const el = activeRef.current
    if (!el) return
    try {
      if (el.value === full) {
        moveCaretToEnd(el)
        return
      }
      setNativeInputValue(el, full)
      el.dispatchEvent(new InputEvent("input", { bubbles: true, composed: true }))
      if (el.id === HOME_TTS_DIRECT_INPUT_ID) {
        if (full.trim()) el.setAttribute("data-tts-utterance", full.trim())
        else el.removeAttribute("data-tts-utterance")
      }
      moveCaretToEnd(el)
    } catch {
      /* ignore */
    }
  }, [])

  const syncGlobalText = useCallback(async (full: string) => {
    const prev = globalTypedRef.current
    if (full === prev) return

    if (full.length > prev.length) {
      const added = full.slice(prev.length)
      if (added && window.desktop?.globalTypeText) {
        await window.desktop.globalTypeText(added)
      }
    } else if (full.length < prev.length) {
      const removed = prev.length - full.length
      if (window.desktop?.globalBackspace) {
        await window.desktop.globalBackspace(removed)
      }
    }

    globalTypedRef.current = full
    setTypedText(full)
  }, [])

  const closeKeyboard = useCallback(() => {
    const el = activeRef.current
    const id = el?.id ?? ""
    let v = ""
    if (el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement) {
      v = el.value
    }
    openRef.current = false
    setOpen(false)
    setLanguage("ko")
    globalModeRef.current = false
    globalTypedRef.current = ""
    activeRef.current = null
    setTypedText("")
    notifyKeyboardVisibility(false)
    if (id === HOME_TTS_DIRECT_INPUT_ID) {
      queueMicrotask(() => {
        window.dispatchEvent(new CustomEvent("focus2:directInputCommit", { detail: { value: v } }))
      })
    }
  }, [notifyKeyboardVisibility])

  const handleDisplayTextChange = useCallback(
    (full: string) => {
      if (globalModeRef.current) {
        void syncGlobalText(full)
        return
      }
      mirrorFullTextToActiveInput(full)
    },
    [mirrorFullTextToActiveInput, syncGlobalText],
  )

  // ✅ handleSendSample: closeKeyboard 밖, 독립된 함수로 선언
  const handleSendSample = useCallback((targetX: number, targetY: number, gazeX: number, gazeY: number) => {
    sendToGazeServer({
      type: "profile_gaze_sample",
      target_x: targetX,
      target_y: targetY,
      gaze_x: gazeX,
      gaze_y: gazeY,
    })
  }, [sendToGazeServer])

  useEffect(() => {
    const onOpen = (ev: Event) => {
      const ce = ev as CustomEvent<{ element?: Element | null; global?: boolean }>
      if (ce.detail?.global) {
        globalModeRef.current = true
        globalTypedRef.current = ""
        activeRef.current = null
        setTypedText("")
        setLanguage("ko")
        openRef.current = true
        setOpen(true)
        notifyKeyboardVisibility(true)
        return
      }

      const el = ce.detail?.element ?? null
      if (isTextInput(el)) {
        if (el instanceof HTMLElement && el.tabIndex < 0) {
          el.tabIndex = 0
        }
        const prevActive = activeRef.current
        const switchingField = prevActive !== el
        activeRef.current = el
        if (!openRef.current || switchingField) {
          setTypedText(el.value ?? "")
          setLanguage("ko")
        }
        openRef.current = true
        setOpen(true)
        notifyKeyboardVisibility(true)
        rerenderForActiveField((n) => n + 1)
        try {
          el.focus()
          moveCaretToEnd(el)
        } catch {
          /* ignore */
        }
      }
    }

    const onFocusIn = (ev: FocusEvent) => {
      const t = ev.target as Element | null
      if (isTextInput(t)) {
        if (t instanceof HTMLElement && t.tabIndex < 0) {
          t.tabIndex = 0
        }
        const prevActive = activeRef.current
        const switchingField = prevActive !== t
        activeRef.current = t
        if (!openRef.current || switchingField) {
          setTypedText(t.value ?? "")
          setLanguage("ko")
        }
        openRef.current = true
        setOpen(true)
        notifyKeyboardVisibility(true)
        rerenderForActiveField((n) => n + 1)
        moveCaretToEnd(t)
      }
    }

    window.addEventListener("focus2:openKeyboard" as never, onOpen)
    window.addEventListener("focusin", onFocusIn)
    return () => {
      window.removeEventListener("focus2:openKeyboard" as never, onOpen)
      window.removeEventListener("focusin", onFocusIn)
    }
  }, [notifyKeyboardVisibility])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[99998] pointer-events-none">
      <div className="absolute inset-0 bg-black/10" />

      <div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-auto"
        data-vk-root
        onMouseDown={(e) => e.preventDefault()}
        onPointerDown={(e) => e.preventDefault()}
      >
        {language === "ko" ? (
          <KoreanKeyboard
            activeField={activeRef.current?.name || activeRef.current?.id || "active-input"}
            typedText={typedText}
            setTypedText={setTypedText}
            onDisplayTextChange={handleDisplayTextChange}
            onClose={closeKeyboard}
            onSwitchLanguage={() => setLanguage("en")}
            gaze={normalizedGaze}            // ✅ 추가
            onSendSample={handleSendSample}  // ✅ 추가
          />
        ) : (
          <EnglishKeyboard
            typedText={typedText}
            setTypedText={setTypedText}
            onDisplayTextChange={handleDisplayTextChange}
            onClose={closeKeyboard}
            onSwitchLanguage={() => setLanguage("ko")}
          />
        )}
      </div>
    </div>
  )
}