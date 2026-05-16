"use client"

import { normalizedGazeToViewportPoint, useGazeCursor } from "@/contexts/gaze-cursor-context"
import { useSettings } from "@/contexts/settings-context"
import { Check, Crosshair } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"

export default function IntroPage() {
  const router = useRouter()
  const { normalizedGaze } = useGazeCursor()
  const { dwellTime } = useSettings()
  const dwellMs = Math.max(200, Math.round((Number(dwellTime) || 2) * 1000))

  const navigatedRef = useRef(false)
  const btnRef = useRef<HTMLButtonElement>(null)
  const gazeRef = useRef(normalizedGaze)
  gazeRef.current = normalizedGaze
  const pointerInsideRef = useRef(false)
  const dwellMsRef = useRef(dwellMs)
  dwellMsRef.current = dwellMs
  const dwellStartRef = useRef<number | null>(null)

  const [progress, setProgress] = useState(0)
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const cursorPos = useMemo(() => {
    if (typeof window === "undefined") return { x: 0, y: 0 }
    if (normalizedGaze) {
      const p = normalizedGazeToViewportPoint(normalizedGaze)
      return { x: p.x, y: p.y }
    }
    return mousePos
  }, [normalizedGaze, mousePos])

  useEffect(() => {
    let raf = 0
    let timer: number | null = null

    const clearTimer = () => {
      if (timer !== null) {
        clearInterval(timer)
        timer = null
      }
      dwellStartRef.current = null
      setProgress(0)
    }

    const tick = () => {
      const btn = btnRef.current
      let gazeIn = false
      const g = gazeRef.current
      if (btn && g) {
        const r = btn.getBoundingClientRect()
        const { x, y } = normalizedGazeToViewportPoint(g)
        const pad = 12
        gazeIn =
          x >= r.left - pad &&
          x <= r.right + pad &&
          y >= r.top - pad &&
          y <= r.bottom + pad
      }
      const active = pointerInsideRef.current || gazeIn

      if (active) {
        if (timer === null) {
          dwellStartRef.current = performance.now()
          timer = window.setInterval(() => {
            const start = dwellStartRef.current ?? performance.now()
            const ratio = Math.min((performance.now() - start) / dwellMsRef.current, 1)
            setProgress(Math.round(ratio * 100))
            if (ratio >= 1) {
              clearTimer()
              if (!navigatedRef.current) {
                navigatedRef.current = true
                router.push("/game?autoplay=1")
              }
            }
          }, 33)
        }
      } else if (timer !== null) {
        clearTimer()
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimer()
    }
  }, [router])

  return (
    <>
      <style jsx global>{`
        @font-face {
          font-family: 'MemomentKkukkukk';
          src: url('/fonts/MemomentKkukkukk.ttf') format('truetype');
          font-weight: normal;
          font-style: normal;
        }

        .font-memom {
          font-family: 'MemomentKkukkukk', sans-serif;
        }
      `}</style>

      <div className="font-memom relative flex h-screen w-full items-center justify-center overflow-hidden bg-[#d8e8dd]">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center opacity-80"
          style={{ backgroundImage: "url(/intro/intro_bg.png)" }}
        />

        <div className="relative z-10 flex h-full w-full max-w-[1400px] flex-col px-12 pb-12 pt-14">
          <div className="mb-10 w-full text-center">
            <h1 className="text-5xl font-extrabold tracking-tight text-[#192c4a] drop-shadow-sm md:text-[55px]">
              시선으로 떠나는 나만의 하루!
            </h1>
          </div>

          <div className="relative flex w-full flex-1">
            <div className="relative z-10 ml-4 mt-2 flex w-[720px] flex-col">
              <div className="relative top-[-20px] z-10 rounded-[40px] border-[8px] border-[#315287] bg-[#ced6e0] p-8 shadow-2xl">
                <h2 className="mb-4 text-center text-[35px] font-extrabold tracking-tight text-[#264069]">
                  ✅ 오늘의 TO-DO LIST
                </h2>

                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-6 rounded-[24px] bg-white p-4 shadow-sm">
                    <div className="h-10 w-10 flex-shrink-0 rounded-xl border-[3px] border-gray-300" />
                    <img
                      src="/intro/t_icon.png"
                      alt="Tennis"
                      className="h-16 w-16 object-contain drop-shadow-sm"
                    />
                    <span className="text-[30px] font-bold tracking-tight text-gray-800">
                      테니스 연습: 타겟 맞추기
                    </span>
                  </div>

                  <div className="flex items-center gap-6 rounded-[24px] bg-white p-4 shadow-sm">
                    <div className="h-10 w-10 flex-shrink-0 rounded-xl border-[3px] border-gray-300" />
                    <img
                      src="/intro/ta_icon.png"
                      alt="Tart"
                      className="h-16 w-16 object-contain drop-shadow-sm"
                    />
                    <span className="text-[30px] font-bold tracking-tight text-gray-800">
                      나만의 타르트 만들기: 데코레이션
                    </span>
                  </div>

                  <div className="flex items-center gap-6 rounded-[24px] bg-white p-4 shadow-sm">
                    <div className="h-10 w-10 flex-shrink-0 rounded-xl border-[3px] border-gray-300" />
                    <img
                      src="/intro/d_icon.png"
                      alt="Notebook"
                      className="h-16 w-16 object-contain drop-shadow-sm"
                    />
                    <span className="text-[30px] font-bold tracking-tight text-gray-800">
                      하루 마무리: 감정 일기
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-[1px] right-[-250px] z-20 h-[230px] w-[600px] rounded-[36px] border border-white/50 bg-white/40 p-5 shadow-xl backdrop-blur-md">
                <h3 className="sr-only">시선 조작 안내</h3>
                <div className="mb-6 flex items-center justify-center gap-6">
                  <Crosshair className="h-12 w-16 text-[#315287]" strokeWidth={2} />
                  <span className="text-3xl font-bold text-gray-400">→</span>
                  <div className="relative h-12 w-16">
                    <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 36 36">
                      <path
                        className="text-[#d1e2d6]"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="5"
                      />
                      <path
                        className="text-[#315287]"
                        strokeDasharray="60, 100"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="5"
                      />
                    </svg>
                  </div>
                  <span className="text-3xl font-bold text-gray-400">→</span>
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#315287] shadow-inner">
                    <Check className="h-10 w-10 text-white" strokeWidth={4} />
                  </div>
                </div>
                <p className="text-center text-[33px] font-bold leading-snug tracking-tight text-gray-800">
                  원하는 곳을 바라보고, <br /> <span className="text-[#315287]">2초</span> 동안 시선을 고정하세요!
                </p>
              </div>
            </div>

            <div className="pointer-events-none absolute bottom-[-120px] right-[-600px] z-10 h-[1400px] w-[1400px]">
              <img
                src="/intro/g_icon.png"
                alt="Character"
                className="h-full w-full object-contain object-bottom drop-shadow-2xl"
              />
            </div>
          </div>

          <div
            className="pointer-events-none fixed z-[100] text-[#315287] opacity-80"
            style={{
              left: `${cursorPos.x}px`,
              top: `${cursorPos.y}px`,
              transform: "translate(-50%, -50%)",
            }}
          >
            <Crosshair className="h-16 w-16" strokeWidth={2} />
          </div>

          <button
            ref={btnRef}
            type="button"
            onMouseEnter={() => {
              pointerInsideRef.current = true
            }}
            onMouseLeave={() => {
              pointerInsideRef.current = false
            }}
            onPointerEnter={() => {
              pointerInsideRef.current = true
            }}
            onPointerLeave={() => {
              pointerInsideRef.current = false
            }}
            className="absolute bottom-16 right-7 z-30 flex cursor-pointer items-center gap-4 rounded-full border border-gray-100 bg-white px-12 py-6 shadow-2xl transition-transform hover:scale-105"
          >
            <div className="relative h-12 w-12">
              <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 36 36">
                <path
                  className="text-[#a9b9d1]"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                />
                <path
                  className="text-[#315287] transition-all duration-75 ease-linear"
                  strokeDasharray={`${progress}, 100`}
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                />
              </svg>
            </div>
            <span className="text-[30px] font-extrabold tracking-tight text-[#2c3e2e]">시작하기</span>
          </button>
        </div>
      </div>
    </>
  )
}