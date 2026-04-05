"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import KoreanKeyboard from "@/game/diary_y/src/components/KoreanKeyboard"

type ActiveTarget = HTMLInputElement | HTMLTextAreaElement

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
  const [open, setOpen] = useState(false)
  const [typedText, setTypedText] = useState("")
  const activeRef = useRef<ActiveTarget | null>(null)

  const syncTextToInput = useCallback((next: string) => {
    const el = activeRef.current
    if (!el) return
    try {
      el.focus()
      setNativeInputValue(el, next)
      el.dispatchEvent(new InputEvent("input", { bubbles: true, data: next, inputType: "insertText" }))
      el.dispatchEvent(new Event("change", { bubbles: true }))
      moveCaretToEnd(el)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    const onOpen = (ev: Event) => {
      const ce = ev as CustomEvent<{ element?: Element | null }>
      const el = ce.detail?.element ?? null
      if (isTextInput(el)) {
        if (el instanceof HTMLElement && el.tabIndex < 0) {
          // 아이트래킹 타겟으로 잡히기 위해 포커스 가능 처리
          el.tabIndex = 0
        }
        activeRef.current = el
        setTypedText(el.value ?? "")
        setOpen(true)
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
        activeRef.current = t
        setTypedText(t.value ?? "")
        setOpen(true)
        moveCaretToEnd(t)
      }
    }

    window.addEventListener("focus2:openKeyboard" as any, onOpen)
    window.addEventListener("focusin", onFocusIn)
    return () => {
      window.removeEventListener("focus2:openKeyboard" as any, onOpen)
      window.removeEventListener("focusin", onFocusIn)
    }
  }, [])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[99998] pointer-events-none">
      <div className="absolute inset-0 bg-black/10" />

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 pointer-events-auto">
        <KoreanKeyboard
          activeField={activeRef.current?.name || activeRef.current?.id || "active-input"}
          typedText={typedText}
          setTypedText={(next) => {
            setTypedText((prev) => {
              const resolved = typeof next === "function" ? next(prev) : next
              syncTextToInput(resolved)
              return resolved
            })
          }}
          onClose={() => {
            setOpen(false)
            activeRef.current = null
          }}
          onSwitchLanguage={() => {
            // 현재 로그인 화면에서는 한국어 키보드만 사용
          }}
        />
      </div>
    </div>
  )
}

