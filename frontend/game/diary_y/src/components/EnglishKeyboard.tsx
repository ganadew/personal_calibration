import React, { useMemo, useState } from "react"
import DwellPieProgress from "./DwellPieProgress"

interface EnglishKeyboardProps {
  typedText: string
  setTypedText: (text: string | ((prev: string) => string)) => void
  onDisplayTextChange?: (fullText: string) => void
  onClose: () => void
  onSwitchLanguage?: () => void
  gaze?: { x: number; y: number } | null
  onSendSample?: (targetX: number, targetY: number, gazeX: number, gazeY: number) => void
}

const LETTER_ROWS = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"]

export default function EnglishKeyboard({
  typedText,
  setTypedText,
  onDisplayTextChange,
  onClose,
  onSwitchLanguage,
  gaze,
  onSendSample,
}: EnglishKeyboardProps) {
  const [shift, setShift] = useState(false)
  const [activeDwellId, setActiveDwellId] = useState<string | null>(null)

  const displayText = useMemo(() => typedText, [typedText])

  React.useLayoutEffect(() => {
    onDisplayTextChange?.(displayText)
  }, [displayText, onDisplayTextChange])

  const dwellProps = (id: string) => ({
    id,
    gaze,
    blocked: activeDwellId !== null && activeDwellId !== id,
    onDwellActive: (x: string) => setActiveDwellId(x),
    onDwellInactive: (x: string) => setActiveDwellId((prev) => (prev === x ? null : prev)),
    onDwellCompleteWithRect:
      onSendSample && gaze
        ? (rect: DOMRect) => {
            const targetX = (rect.left + rect.width / 2) / window.innerWidth
            const targetY = (rect.top + rect.height / 2) / window.innerHeight
            onSendSample(targetX, targetY, gaze.x, gaze.y)
          }
        : undefined,
  })

  const typeChar = (char: string) => {
    setTypedText((prev) => prev + char)
  }

  const deleteChar = () => {
    setTypedText((prev) => prev.slice(0, -1))
  }

  return (
    <div
      className="relative bg-[#f0f2f5] rounded-2xl shadow-2xl p-4 flex flex-col gap-3 overflow-visible"
      style={{ maxWidth: "96vw", width: 920 }}
    >
      <div className="flex flex-col gap-3 pt-2">
        <div className="flex gap-2 justify-center">
          <DwellPieProgress {...dwellProps("eng-han")} size={48} duration={800} onDwellComplete={() => onSwitchLanguage?.()}>
            <button
              type="button"
              className="rounded bg-[#0566FF] text-[#ffffff] font-bold flex items-center justify-center shadow-sm hover:bg-[#0450cc]"
              style={{ width: 72, height: 48, fontSize: 13 }}
            >
              한영
            </button>
          </DwellPieProgress>
          <DwellPieProgress {...dwellProps("eng-shift")} size={48} duration={800} onDwellComplete={() => setShift((s) => !s)}>
            <button
              type="button"
              className="rounded bg-[#ffffff] text-[#1a1a1a] font-semibold flex items-center justify-center shadow-sm hover:bg-[#e8f0ff]"
              style={{ width: 72, height: 48, fontSize: 13 }}
            >
              Shift
            </button>
          </DwellPieProgress>
          <DwellPieProgress {...dwellProps("eng-del")} size={48} duration={800} onDwellComplete={deleteChar}>
            <button
              type="button"
              className="rounded bg-[#ef4444] text-[#ffffff] font-bold flex items-center justify-center shadow-sm hover:bg-[#dc2626]"
              style={{ width: 72, height: 48, fontSize: 13 }}
            >
              Del
            </button>
          </DwellPieProgress>
          <DwellPieProgress {...dwellProps("eng-space")} size={48} duration={800} onDwellComplete={() => typeChar(" ")}>
            <button
              type="button"
              className="rounded bg-[#ffffff] text-[#9ca3af] font-medium flex items-center justify-center shadow-sm hover:bg-[#e8f0ff]"
              style={{ width: 96, height: 48, fontSize: 13 }}
            >
              Space
            </button>
          </DwellPieProgress>
        </div>

        {LETTER_ROWS.map((row) => (
          <div key={row} className="flex gap-2 justify-center flex-wrap">
            {row.split("").map((ch) => {
              const out = shift ? ch : ch.toLowerCase()
              return (
                <DwellPieProgress {...dwellProps(`eng-${out}`)} key={out} size={50} duration={800} onDwellComplete={() => typeChar(out)}>
                  <button
                    type="button"
                    className="rounded bg-[#ffffff] text-[#1a1a1a] font-semibold flex items-center justify-center shadow-sm hover:bg-[#e8f0ff]"
                    style={{ width: 50, height: 50, fontSize: 22 }}
                  >
                    {out}
                  </button>
                </DwellPieProgress>
              )
            })}
          </div>
        ))}

        <div className="flex justify-center mt-2">
          <DwellPieProgress {...dwellProps("eng-close")} size={36} duration={800} onDwellComplete={onClose}>
            <button className="w-[100px] h-[36px] rounded bg-stone-800 text-white text-[12px] font-bold flex items-center justify-center shadow-sm hover:bg-stone-900">
              완료
            </button>
          </DwellPieProgress>
        </div>
      </div>
    </div>
  )
}
