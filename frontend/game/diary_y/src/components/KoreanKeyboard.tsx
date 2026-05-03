import React, { useState, useCallback, useRef, useEffect, useLayoutEffect } from "react"
import {
  processConsonant,
  processVowel,
  processDelete,
  commitState,
  initialIMEState,
  resolveVowelStrokes,
  type IMEState,
  type VowelStroke,
} from "../lib/korean-ime"
import DwellPieProgress from "./DwellPieProgress"

// Consonant grid layout matching image 2
const CONSONANT_ROWS = [
  ["ㄲ", "ㄹ", "ㄸ"],
  ["ㅋ", "ㄱ", "ㄴ", "ㄷ", "ㅌ"],
  ["ㅎ", "ㅇ", null, "ㅁ"],
  ["ㅊ", "ㅈ", "ㅅ", "ㅂ", "ㅍ"],
  ["ㅉ", "ㅆ", "ㅃ"],
]

const NUMBER_ROWS = [
  ["1", "2", "3", "4", "5"],
  ["6", "7", "8", "9", "0"],
]

// 기호 (두 줄)
const PUNCTUATION_ROW_TOP = [":", "@", "#", "*", "&", "~", "%", "-"]
const PUNCTUATION_ROW_BOTTOM = ["+", "=", "\\", "/", ".", ",", "?", "!"]

const VOWEL_ROWS_DIRECT = [
  ["ㅐ", "ㅔ", "ㅘ", "ㅙ", "ㅢ"],
  ["ㅖ", "ㅒ", "ㅚ", "ㅟ", "ㅞ", "ㅝ"],
]

const NUM_KEY = 44
const PUNCT_KEY = 34
const VOWEL_KEY = 50
const CTRL_H = 42

// Vowel helpers for 천지인 style — ㅡ·ㅣ·점·쌍점·× 만 (점/쌍점이 단일·이중 아래아)
type VowelHelper = {
  label: string
  stroke: VowelStroke | "clear"
  position: "top" | "bottom" | "left" | "right"
}
const VOWEL_HELPERS: VowelHelper[] = [
  { label: "\u2015", stroke: "h", position: "top" },
  { label: "|", stroke: "v", position: "bottom" },
  { label: "\u2022", stroke: "dot", position: "left" },
  { label: "\u2022\u2022", stroke: "ddot", position: "right" },
]

interface KoreanKeyboardProps {
  activeField?: string | null
  typedText: string
  setTypedText: (text: string | ((prev: string) => string)) => void
  onComposingChange?: (composing: string) => void
  /** 확정 문자 + 조합 중 글자 전체 (연결된 입력란 실시간 미러링) */
  onDisplayTextChange?: (fullText: string) => void
  onClose: () => void
  onSwitchLanguage?: () => void
  gaze?: { x: number; y: number } | null
  onSendSample?: (targetX: number, targetY: number, gazeX: number, gazeY: number) => void
}

export default function KoreanKeyboard({
  activeField,
  typedText,
  setTypedText,
  onComposingChange,
  onDisplayTextChange,
  onClose,
  onSwitchLanguage,
  gaze,
  onSendSample,
}: KoreanKeyboardProps) {
  const [ime, setIme] = useState<IMEState>(initialIMEState)
  const [activeConsonantKey, setActiveConsonantKey] = useState<string | null>(null)
  const [activeKeyPos, setActiveKeyPos] = useState<{ top: number; left: number } | null>(null)
  const [vowelStrokes, setVowelStrokes] = useState<VowelStroke[]>([])
  const [activeDwellId, setActiveDwellId] = useState<string | null>(null)

  const consonantGridRef = useRef<HTMLDivElement>(null)
  const imeRef = useRef<IMEState>(ime)

  // Reset IME when activeField changes
  useEffect(() => {
    setIme(initialIMEState())
    imeRef.current = initialIMEState()
    setVowelStrokes([])
    setActiveConsonantKey(null)
  }, [activeField])

  useEffect(() => {
    imeRef.current = ime
  }, [ime])

  // Sync composing state to parent
  const composing = commitState(ime)
  useEffect(() => {
    onComposingChange?.(composing)
  }, [composing, onComposingChange])

  useLayoutEffect(() => {
    onDisplayTextChange?.(typedText + composing)
  }, [typedText, composing, onDisplayTextChange])

  const handleChar = useCallback((char: string) => {
    setTypedText((prev) => prev + commitState(ime) + char)
    setIme(initialIMEState())
    imeRef.current = initialIMEState()
    setVowelStrokes([])
    setActiveConsonantKey(null)
  }, [ime, setTypedText])

  const handleConsonant = useCallback((key: string, el?: HTMLElement) => {
    // If clicking the same consonant, just toggle helpers
    if (activeConsonantKey === key) {
      setActiveConsonantKey(null)
      return
    }

    // Process the consonant
    const result = processConsonant(ime, key)
    
    if (result.committed) {
      setTypedText(prev => prev + result.committed)
    }
    
    setIme(result.state)
    imeRef.current = result.state
    setActiveConsonantKey(key)
    setVowelStrokes([])

    if (el) {
      const rect = el.getBoundingClientRect()
      setActiveKeyPos({ top: rect.top, left: rect.left })
    }
  }, [ime, activeConsonantKey, setTypedText])

  const handleVowelStroke = useCallback((stroke: VowelStroke | "clear") => {
    if (stroke === "clear") {
      setVowelStrokes([])
      return
    }
    setVowelStrokes((prev) => {
      const nextStrokes = [...prev, stroke as VowelStroke]
      const vowelChar = resolveVowelStrokes(nextStrokes)
      if (vowelChar) {
        queueMicrotask(() => {
          const result = processVowel(imeRef.current, vowelChar)
          if (result.committed) {
            setTypedText((p) => p + result.committed)
          }
          imeRef.current = result.state
          setIme(result.state)
        })
        return []
      }
      return nextStrokes
    })
  }, [setTypedText])

  const handleDirectVowel = useCallback((v: string) => {
    const result = processVowel(ime, v)
    if (result.committed) {
      setTypedText(prev => prev + result.committed)
    }
    setIme(result.state)
    imeRef.current = result.state
    setActiveConsonantKey(null)
    setVowelStrokes([])
  }, [ime, setTypedText])

  /** X: ㅣ·ㅡ만 친 상태면 그대로 확정, 아니면 사방만 닫기 */
  const handleVowelXPress = useCallback(() => {
    setVowelStrokes((strokes) => {
      if (strokes.length === 1 && strokes[0] === "v") {
        queueMicrotask(() => {
          const result = processVowel(imeRef.current, "ㅣ")
          if (result.committed) setTypedText((p) => p + result.committed)
          imeRef.current = result.state
          setIme(result.state)
        })
      } else if (strokes.length === 1 && strokes[0] === "h") {
        queueMicrotask(() => {
          const result = processVowel(imeRef.current, "ㅡ")
          if (result.committed) setTypedText((p) => p + result.committed)
          imeRef.current = result.state
          setIme(result.state)
        })
      }
      return []
    })
    setActiveConsonantKey(null)
  }, [setTypedText])

  const handleClose = useCallback(() => {
    const final = commitState(ime)
    if (final) {
      setTypedText((prev) => prev + final)
    }
    onClose()
  }, [ime, onClose, setTypedText])

  const handleDelete = useCallback(() => {
    if (composing) {
      setIme(processDelete(ime))
      setVowelStrokes([])
    } else {
      setTypedText((prev) => prev.slice(0, -1))
    }
  }, [composing, ime, setTypedText])

  const handleSpace = useCallback(() => {
    handleChar(" ")
  }, [handleChar])

  const handleEnter = useCallback(() => {
    handleClose()
  }, [handleClose])

  const dwellProps = (id: string) => ({
    id,
    gaze,
    blocked: activeDwellId !== null && activeDwellId !== id,
    onDwellActive: (x: string) => setActiveDwellId(x),
    onDwellInactive: (x: string) => setActiveDwellId((prev: string | null) => (prev === x ? null : prev)),
    onDwellCompleteWithRect:
      onSendSample && gaze
        ? (rect: DOMRect) => {
            const targetX = (rect.left + rect.width / 2) / window.innerWidth
            const targetY = (rect.top + rect.height / 2) / window.innerHeight
            onSendSample(targetX, targetY, gaze.x, gaze.y)
          }
        : undefined,
  })


  return (
    <div
      className="relative bg-[#f0f2f5] rounded-2xl shadow-2xl p-4 flex flex-col gap-3 overflow-visible"
      style={{ maxWidth: "96vw", width: 920 }}
    >
      <div className="flex gap-5 overflow-visible">
        {/* LEFT: Consonant Grid */}
        <div className="flex flex-col items-center gap-1.5 pt-4 overflow-visible" ref={consonantGridRef}>
          {CONSONANT_ROWS.map((row, ri) => (
            <div key={ri} className="flex gap-1.5 justify-center">
              {row.map((key, ki) => {
                if (key === null) {
                  return <div key={ki} className="w-[60px] h-[60px]" />
                }
                const isActive = activeConsonantKey === key
                const dwellId = `consonant-${key}`
                const consonantOthersBlocked =
                  activeConsonantKey !== null && activeConsonantKey !== key
                const cDwell = dwellProps(dwellId)
                return (
                  <div key={ki} className="relative overflow-visible">
                    <DwellPieProgress
                      {...cDwell}
                      size={60}
                      duration={800}
                      blocked={cDwell.blocked || consonantOthersBlocked}
                      onDwellComplete={() => {
                        const el = consonantGridRef.current?.querySelector(`[data-key="${key}"]`) as HTMLElement | undefined
                        handleConsonant(key, el || undefined)
                      }}
                    >
                      <button
                        type="button"
                        data-key={key}
                        className={`w-[60px] h-[60px] rounded-lg font-bold text-[20px] flex items-center justify-center transition-all
                          ${consonantOthersBlocked ? "opacity-35" : ""}
                          ${isActive
                            ? "bg-[#0566FF] text-[#ffffff] shadow-md"
                            : "bg-[#ffffff] text-[#1a1a1a] shadow-sm hover:bg-[#e8f0ff]"
                          }`}
                      >
                        {key}
                      </button>
                    </DwellPieProgress>

                    {/* Vowel helpers around active consonant */}
                    {isActive && activeKeyPos && (
                      <VowelHelperOverlay
                        gaze={gaze}
                        onStroke={handleVowelStroke}
                        onXPress={handleVowelXPress}
                        strokes={vowelStrokes}
                        activeDwellId={activeDwellId}
                        setActiveDwellId={setActiveDwellId}
                        onSendSample={onSendSample}
                      />
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </div>

        {/* RIGHT: Numbers + Controls + Vowels */}
        <div className="flex flex-col gap-3 pt-4 flex-1 min-w-0">
          {/* Top row: Han/Eng toggle + Numbers */}
          <div className="flex flex-col gap-2 items-center">
            <div className="flex gap-2 items-center flex-wrap justify-center">
              <DwellPieProgress {...dwellProps("haneng")} size={NUM_KEY} duration={800} onDwellComplete={() => onSwitchLanguage?.()}>
                <button
                  type="button"
                  className="rounded bg-[#0566FF] text-[#ffffff] font-bold flex items-center justify-center shadow-sm hover:bg-[#0450cc]"
                  style={{ width: NUM_KEY, height: NUM_KEY, fontSize: 13 }}
                >
                  한영
                </button>
              </DwellPieProgress>
              {NUMBER_ROWS[0].map((n) => (
                <DwellPieProgress {...dwellProps(`num-${n}`)} key={n} size={NUM_KEY} duration={800} onDwellComplete={() => handleChar(n)}>
                  <button
                    type="button"
                    className="rounded bg-[#ffffff] text-[#1a1a1a] font-semibold flex items-center justify-center shadow-sm hover:bg-[#e8f0ff]"
                    style={{ width: NUM_KEY, height: NUM_KEY, fontSize: 22 }}
                  >
                    {n}
                  </button>
                </DwellPieProgress>
              ))}
            </div>
            <div className="flex gap-2 justify-center flex-wrap">
              {NUMBER_ROWS[1].map((n) => (
                <DwellPieProgress {...dwellProps(`num-${n}`)} key={n} size={NUM_KEY} duration={800} onDwellComplete={() => handleChar(n)}>
                  <button
                    type="button"
                    className="rounded bg-[#ffffff] text-[#1a1a1a] font-semibold flex items-center justify-center shadow-sm hover:bg-[#e8f0ff]"
                    style={{ width: NUM_KEY, height: NUM_KEY, fontSize: 22 }}
                  >
                    {n}
                  </button>
                </DwellPieProgress>
              ))}
            </div>
          </div>

          {/* Del + Enter + Space */}
          <div className="flex gap-2 justify-center flex-wrap">
            <DwellPieProgress {...dwellProps("del")} size={CTRL_H} duration={800} onDwellComplete={handleDelete}>
              <button
                type="button"
                className="rounded bg-[#ef4444] text-[#ffffff] font-bold flex items-center justify-center shadow-sm hover:bg-[#dc2626]"
                style={{ width: 68, height: CTRL_H, fontSize: 14 }}
              >
                Del
              </button>
            </DwellPieProgress>
            <DwellPieProgress {...dwellProps("enter")} size={CTRL_H} duration={800} onDwellComplete={handleEnter}>
              <button
                type="button"
                className="rounded bg-[#0566FF] text-[#ffffff] font-bold flex items-center justify-center shadow-sm hover:bg-[#0450cc]"
                style={{ width: 68, height: CTRL_H, fontSize: 14 }}
              >
                Enter
              </button>
            </DwellPieProgress>
            <DwellPieProgress {...dwellProps("space")} size={CTRL_H} duration={800} onDwellComplete={handleSpace}>
              <button
                type="button"
                className="rounded bg-[#ffffff] text-[#9ca3af] font-medium flex items-center justify-center shadow-sm hover:bg-[#e8f0ff]"
                style={{ width: 96, height: CTRL_H, fontSize: 13 }}
              >
                Space
              </button>
            </DwellPieProgress>
          </div>

          {/* 기호 (두 줄) */}
          <div className="flex flex-col gap-1.5">
            <div className="flex gap-1.5 flex-wrap justify-center">
              {PUNCTUATION_ROW_TOP.map((p) => (
                <DwellPieProgress {...dwellProps(`punct-${p}`)} key={p} size={PUNCT_KEY} duration={800} onDwellComplete={() => handleChar(p)}>
                  <button
                    type="button"
                    className="rounded bg-[#e5e7eb] text-[#1a1a1a] font-medium flex items-center justify-center shadow-sm hover:bg-[#d1d5db]"
                    style={{ width: PUNCT_KEY, height: PUNCT_KEY, fontSize: 17 }}
                  >
                    {p}
                  </button>
                </DwellPieProgress>
              ))}
            </div>
            <div className="flex gap-1.5 flex-wrap justify-center">
              {PUNCTUATION_ROW_BOTTOM.map((p) => (
                <DwellPieProgress {...dwellProps(`punct-${p}`)} key={p} size={PUNCT_KEY} duration={800} onDwellComplete={() => handleChar(p)}>
                  <button
                    type="button"
                    className="rounded bg-[#e5e7eb] text-[#1a1a1a] font-medium flex items-center justify-center shadow-sm hover:bg-[#d1d5db]"
                    style={{ width: PUNCT_KEY, height: PUNCT_KEY, fontSize: 17 }}
                  >
                    {p}
                  </button>
                </DwellPieProgress>
              ))}
            </div>
          </div>

          {/* 직접 탭 모음 (천지인 사방으로 ㅏ/ㅓ/ㅗ/ㅜ 등 입력) */}
          <div className="flex flex-col gap-2">
            {VOWEL_ROWS_DIRECT.map((row, ri) => (
              <div key={ri} className="flex gap-2 justify-center flex-wrap">
                {row.map((v) => (
                  <DwellPieProgress {...dwellProps(`vowel-${v}`)} key={v} size={VOWEL_KEY} duration={800} onDwellComplete={() => handleDirectVowel(v)}>
                    <button
                      type="button"
                      className="rounded bg-[#ffffff] text-[#1a1a1a] font-semibold flex items-center justify-center shadow-sm hover:bg-[#e8f0ff]"
                      style={{ width: VOWEL_KEY, height: VOWEL_KEY, fontSize: 22 }}
                    >
                      {v}
                    </button>
                  </DwellPieProgress>
                ))}
              </div>
            ))}
          </div>

          {/* Close Button */}
          <div className="flex justify-center mt-2">
            <DwellPieProgress {...dwellProps("close-kb")} size={36} duration={800} onDwellComplete={handleClose}>
              <button className="w-[100px] h-[36px] rounded bg-stone-800 text-white text-[12px] font-bold flex items-center justify-center shadow-sm hover:bg-stone-900">
                완료
              </button>
            </DwellPieProgress>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Vowel helper overlay – 4 circles around the active consonant key
 * ㅡ(top) 위에 X 버튼으로 사방 닫기
 */
function VowelHelperOverlay({
  gaze,
  onStroke,
  onXPress,
  strokes,
  activeDwellId,
  setActiveDwellId,
  onSendSample,
}: {
  gaze?: { x: number; y: number } | null
  onStroke: (s: VowelStroke | "clear") => void
  /** ×: ㅣ/ㅡ 단독 확정 또는 사방 닫기 */
  onXPress: () => void
  strokes: VowelStroke[]
  activeDwellId: string | null
  setActiveDwellId: (value: string | null | ((prev: string | null) => string | null)) => void
  onSendSample?: (targetX: number, targetY: number, gazeX: number, gazeY: number) => void
}) {
  const positions: Record<string, { top: string; left: string; transform: string }> = {
    top:    { top: "-88px", left: "50%", transform: "translateX(-50%)" },
    bottom: { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
    left:   { top: "50%", left: "-88px", transform: "translateY(-50%)" },
    right:  { top: "50%", left: "calc(100% + 8px)", transform: "translateY(-50%)" },
  }

  const dwellProps = (id: string) => ({
    id,
    gaze,
    blocked: activeDwellId !== null && activeDwellId !== id,
    onDwellActive: (x: string) => setActiveDwellId(x),
    onDwellInactive: (x: string) => setActiveDwellId((prev: string | null) => (prev === x ? null : prev)),
    onDwellCompleteWithRect:
      onSendSample && gaze
        ? (rect: DOMRect) => {
            const targetX = (rect.left + rect.width / 2) / window.innerWidth
            const targetY = (rect.top + rect.height / 2) / window.innerHeight
            onSendSample(targetX, targetY, gaze.x, gaze.y)
          }
        : undefined,
  })

  return (
    <>
      {/* X 버튼 - ㅡ 위에 배치, 시선 dwell 시 빨간 프로그레스로 사방 닫기 */}
      <div
        className="absolute z-30"
        style={{ top: "-200px", left: "50%", transform: "translateX(-50%)" }}
      >
        <DwellPieProgress
          {...dwellProps("vowel-close-x")}
          size={80}
          duration={800}
          onDwellComplete={onXPress}
        >
          <button
            type="button"
            className="w-[80px] h-[80px] rounded-full bg-[#9ca3af] text-white text-[28px] font-bold flex items-center justify-center hover:bg-[#6b7280] shadow-md cursor-pointer border-2 border-white"
            aria-label="사방 닫기"
          >
            ×
          </button>
        </DwellPieProgress>
      </div>
      {VOWEL_HELPERS.map((helper) => {
        const pos = positions[helper.position]
        const isUsed = helper.stroke !== "clear" && strokes.includes(helper.stroke as VowelStroke)
        const dwellId = `vowel-helper-${helper.position}`
        return (
          <div
            key={helper.position}
            className="absolute z-20"
            style={{ top: pos.top, left: pos.left, transform: pos.transform }}
          >
            <DwellPieProgress
              {...dwellProps(dwellId)}
              size={80}
              duration={800}
              onDwellComplete={() => onStroke(helper.stroke)}
            >
              <button
                className={`w-[80px] h-[80px] rounded-full border-2 border-dashed flex items-center justify-center text-[26px] font-bold transition-all
                  ${isUsed
                    ? "border-[#0566FF] bg-[#e8f0ff] text-[#0566FF]"
                    : "border-[#9ca3af] bg-[#ffffff] text-[#1a1a1a] hover:border-[#0566FF]"
                  }`}
              >
                {helper.label}
              </button>
            </DwellPieProgress>
          </div>
        )
      })}
    </>
  )
}
