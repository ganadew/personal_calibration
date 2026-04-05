import React, { useState, useCallback, useRef, useEffect } from "react"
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

// Punctuation marks
const PUNCTUATION_ROW = [":", "@", "#", "*", "&", "~", "%", "-", "+", "=", "\\", "/", ".", ",", "?", "!"]

// Vowel helpers for 천지인 style
type VowelHelper = { label: string; stroke: VowelStroke | "clear"; position: "top" | "bottom" | "left" | "right" }
const VOWEL_HELPERS: VowelHelper[] = [
  { label: "\u2015", stroke: "h", position: "top" },       // ㅡ horizontal
  { label: "|", stroke: "v", position: "bottom" },      // ㅣ vertical
  { label: "\u2022", stroke: "dot", position: "left" },      // ㆍ dot
  { label: "\u2022\u2022", stroke: "ddot", position: "right" },      // ᆢ double dot
]

interface KoreanKeyboardProps {
  activeField?: string | null
  typedText: string
  setTypedText: (text: string | ((prev: string) => string)) => void
  onComposingChange?: (composing: string) => void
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

  // Reset IME when activeField changes
  useEffect(() => {
    setIme(initialIMEState())
    setVowelStrokes([])
    setActiveConsonantKey(null)
  }, [activeField])

  // Sync composing state to parent
  const composing = commitState(ime)
  useEffect(() => {
    onComposingChange?.(composing)
  }, [composing, onComposingChange])

  const handleChar = useCallback((char: string) => {
    setTypedText((prev) => prev + commitState(ime) + char)
    setIme(initialIMEState())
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
    const nextStrokes = [...vowelStrokes, stroke as VowelStroke]
    setVowelStrokes(nextStrokes)

    const vowelChar = resolveVowelStrokes(nextStrokes)
    if (vowelChar) {
      const result = processVowel(ime, vowelChar)
      if (result.committed) {
        setTypedText(prev => prev + result.committed)
      }
      setIme(result.state)
      setVowelStrokes([])
    }
  }, [ime, vowelStrokes, setTypedText])

  const handleDirectVowel = useCallback((v: string) => {
    const result = processVowel(ime, v)
    if (result.committed) {
      setTypedText(prev => prev + result.committed)
    }
    setIme(result.state)
    setActiveConsonantKey(null)
    setVowelStrokes([])
  }, [ime, setTypedText])

  const handleCloseVowelHelpers = useCallback(() => {
    setActiveConsonantKey(null)
    setVowelStrokes([])
  }, [])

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
    <div className="relative bg-[#f0f2f5] rounded-2xl shadow-2xl p-4 flex flex-col gap-4 overflow-visible" style={{ maxWidth: '95vw', width: 620 }}>
      {/* Keyboard Display Area */}
      <div className="w-full bg-white rounded-xl p-4 border-2 border-[#0566FF]/20 flex items-center justify-between shadow-inner">
        <div className="flex flex-col">
          <span className="text-[10px] text-[#0566FF] font-bold uppercase tracking-wider mb-1">입력 내용</span>
          <div className="text-2xl font-bold text-[#1a1a1a] min-h-[32px]">
            {typedText}<span className="text-[#0566FF] border-b-2 border-[#0566FF]">{composing}</span>
          </div>
        </div>
        <div className="flex gap-2">
          <DwellPieProgress duration={800} size={36} onDwellComplete={handleClose}>
            <button
              type="button"
              className="px-4 py-2 bg-stone-800 text-white rounded-lg text-sm font-bold hover:bg-stone-900 transition-colors"
            >
              완료
            </button>
          </DwellPieProgress>
        </div>
      </div>

      <div className="flex gap-4 overflow-visible">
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
                return (
                  <div key={ki} className="relative overflow-visible">
                    <DwellPieProgress
                      {...dwellProps(dwellId)}
                      size={60}
                      duration={800}
                      onDwellComplete={() => {
                        const el = consonantGridRef.current?.querySelector(`[data-key="${key}"]`) as HTMLElement | undefined
                        handleConsonant(key, el || undefined)
                      }}
                    >
                      <button
                        data-key={key}
                        className={`w-[60px] h-[60px] rounded-lg font-bold text-[20px] flex items-center justify-center transition-all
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
                        onClose={handleCloseVowelHelpers}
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
        <div className="flex flex-col gap-3 pt-4 flex-1">
          {/* Top row: Han/Eng toggle + Numbers */}
          <div className="flex flex-col gap-1.5 items-center">
            <div className="flex gap-1.5 items-center">
              <DwellPieProgress {...dwellProps("haneng")} size={36} duration={800} onDwellComplete={() => onSwitchLanguage?.()}>
                <button className="w-[36px] h-[36px] rounded bg-[#0566FF] text-[#ffffff] text-[11px] font-bold flex items-center justify-center shadow-sm hover:bg-[#0450cc]">
                  {"한영"}
                </button>
              </DwellPieProgress>
              {NUMBER_ROWS[0].map((n) => (
                <DwellPieProgress {...dwellProps(`num-${n}`)} key={n} size={36} duration={800} onDwellComplete={() => handleChar(n)}>
                  <button className="w-[36px] h-[36px] rounded bg-[#ffffff] text-[#1a1a1a] text-[16px] font-semibold flex items-center justify-center shadow-sm hover:bg-[#e8f0ff]">
                    {n}
                  </button>
                </DwellPieProgress>
              ))}
            </div>
            <div className="flex gap-1.5 justify-center">
              {NUMBER_ROWS[1].map((n) => (
                <DwellPieProgress {...dwellProps(`num-${n}`)} key={n} size={36} duration={800} onDwellComplete={() => handleChar(n)}>
                  <button className="w-[36px] h-[36px] rounded bg-[#ffffff] text-[#1a1a1a] text-[16px] font-semibold flex items-center justify-center shadow-sm hover:bg-[#e8f0ff]">
                    {n}
                  </button>
                </DwellPieProgress>
              ))}
            </div>
          </div>

          {/* Del + Enter + Space */}
          <div className="flex gap-1.5 justify-center">
            <DwellPieProgress {...dwellProps("del")} size={36} duration={800} onDwellComplete={handleDelete}>
              <button className="w-[56px] h-[36px] rounded bg-[#ef4444] text-[#ffffff] text-[12px] font-bold flex items-center justify-center shadow-sm hover:bg-[#dc2626]">
                Del
              </button>
            </DwellPieProgress>
            <DwellPieProgress {...dwellProps("enter")} size={36} duration={800} onDwellComplete={handleEnter}>
              <button className="w-[56px] h-[36px] rounded bg-[#0566FF] text-[#ffffff] text-[12px] font-bold flex items-center justify-center shadow-sm hover:bg-[#0450cc]">
                Enter
              </button>
            </DwellPieProgress>
            <DwellPieProgress {...dwellProps("space")} size={36} duration={800} onDwellComplete={handleSpace}>
              <button className="w-[70px] h-[36px] rounded bg-[#ffffff] text-[#9ca3af] text-[12px] font-medium flex items-center justify-center shadow-sm hover:bg-[#e8f0ff]">
                Space
              </button>
            </DwellPieProgress>
          </div>

          {/* Punctuation row */}
          <div className="flex gap-1 flex-wrap justify-center">
            {PUNCTUATION_ROW.map((p) => (
              <DwellPieProgress {...dwellProps(`punct-${p}`)} key={p} size={28} duration={800} onDwellComplete={() => handleChar(p)}>
                <button className="w-[28px] h-[28px] rounded bg-[#e5e7eb] text-[#1a1a1a] text-[13px] font-medium flex items-center justify-center shadow-sm hover:bg-[#d1d5db]">
                  {p}
                </button>
              </DwellPieProgress>
            ))}
          </div>

          {/* Vowel keys */}
          <div className="flex flex-col gap-1.5">
            <div className="flex gap-1.5 justify-center">
              {["ㅏ","ㅓ","ㅗ","ㅜ","ㅡ"].map((v) => (
                <DwellPieProgress {...dwellProps(`vowel-${v}`)} key={v} size={42} duration={800} onDwellComplete={() => handleDirectVowel(v)}>
                  <button className="w-[42px] h-[42px] rounded bg-[#ffffff] text-[#1a1a1a] text-[18px] font-semibold flex items-center justify-center shadow-sm hover:bg-[#e8f0ff]">
                    {v}
                  </button>
                </DwellPieProgress>
              ))}
            </div>
            <div className="flex gap-1.5 justify-center">
              {["ㅑ","ㅕ","ㅛ","ㅠ","ㅣ"].map((v) => (
                <DwellPieProgress {...dwellProps(`vowel-${v}`)} key={v} size={42} duration={800} onDwellComplete={() => handleDirectVowel(v)}>
                  <button className="w-[42px] h-[42px] rounded bg-[#ffffff] text-[#1a1a1a] text-[18px] font-semibold flex items-center justify-center shadow-sm hover:bg-[#e8f0ff]">
                    {v}
                  </button>
                </DwellPieProgress>
              ))}
            </div>
            <div className="flex gap-1.5 justify-center">
              {["ㅐ","ㅔ","ㅘ","ㅙ","ㅢ"].map((v) => (
                <DwellPieProgress {...dwellProps(`vowel-${v}`)} key={v} size={42} duration={800} onDwellComplete={() => handleDirectVowel(v)}>
                  <button className="w-[42px] h-[42px] rounded bg-[#ffffff] text-[#1a1a1a] text-[16px] font-semibold flex items-center justify-center shadow-sm hover:bg-[#e8f0ff]">
                    {v}
                  </button>
                </DwellPieProgress>
              ))}
            </div>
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
  onClose,
  strokes,
  activeDwellId,
  setActiveDwellId,
  onSendSample,
}: {
  gaze?: { x: number; y: number } | null
  onStroke: (s: VowelStroke | "clear") => void
  onClose: () => void
  strokes: VowelStroke[]
  activeDwellId: string | null
  setActiveDwellId: (value: string | null | ((prev: string | null) => string | null)) => void
  onSendSample?: (targetX: number, targetY: number, gazeX: number, gazeY: number) => void
}) {
  const positions: Record<string, { top: string; left: string; transform: string }> = {
    top:    { top: "-48px", left: "50%", transform: "translateX(-50%)" },
    bottom: { top: "calc(100% + 8px)", left: "50%", transform: "translateX(-50%)" },
    left:   { top: "50%", left: "-48px", transform: "translateY(-50%)" },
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
        style={{ top: "-100px", left: "50%", transform: "translateX(-50%)" }}
      >
        <DwellPieProgress
          {...dwellProps("vowel-close-x")}
          size={40}
          duration={800}
          onDwellComplete={onClose}
        >
          <button
            type="button"
            className="w-[40px] h-[40px] rounded-full bg-[#9ca3af] text-white text-[16px] font-bold flex items-center justify-center hover:bg-[#6b7280] shadow-md cursor-pointer border-2 border-white"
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
              size={40}
              duration={800}
              onDwellComplete={() => onStroke(helper.stroke)}
            >
              <button
                className={`w-[40px] h-[40px] rounded-full border-2 border-dashed flex items-center justify-center text-[16px] font-bold transition-all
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
