"use client"

import { useRouter } from "next/navigation"
import { useEffect, useMemo, useRef, useState } from "react"

type Step =
  | { type: "video"; name: string; src: string }
  | { type: "game"; name: "tennis_h" | "cake_s" | "diary_y"; src: string }
  | { type: "transition"; name: string; bgSrc: string; buttonSrc: string }

function UnskippableVideo({
  name,
  src,
  userActivated,
  onUserActivated,
  onEnded,
}: {
  name: string
  src: string
  userActivated: boolean
  onUserActivated: () => void
  onEnded: () => void
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null)
  const [errorText, setErrorText] = useState<string | null>(null)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return

    let maxPlayed = 0

    const handleTimeUpdate = () => {
      if (v.currentTime > maxPlayed) maxPlayed = v.currentTime
    }

    const handleSeeking = () => {
      // 사용자가 뒤로 스킵하려 하면, 가장 많이 재생된 지점으로 되돌립니다.
      if (v.currentTime > maxPlayed + 0.05) v.currentTime = maxPlayed
    }

    const handleContextMenu = (e: Event) => {
      e.preventDefault()
    }

    const handleEnded = () => onEnded()
    const handleError = () => setErrorText(`${name} 영상을 재생할 수 없습니다.`)

    v.addEventListener("timeupdate", handleTimeUpdate)
    v.addEventListener("seeking", handleSeeking)
    v.addEventListener("contextmenu", handleContextMenu)
    v.addEventListener("ended", handleEnded)
    v.addEventListener("error", handleError)

    return () => {
      v.removeEventListener("timeupdate", handleTimeUpdate)
      v.removeEventListener("seeking", handleSeeking)
      v.removeEventListener("contextmenu", handleContextMenu)
      v.removeEventListener("ended", handleEnded)
      v.removeEventListener("error", handleError)
    }
  }, [name, onEnded])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (!userActivated) return

    // user click 이후에만 재생하도록 유도합니다.
    const p = v.play()
    if (p && typeof (p as any).catch === "function") {
      ;(p as Promise<void>).catch(() => {
        // 재생 실패시 UI로 인해 다시 userActivated 될 때까지 대기
      })
    }
  }, [userActivated])

  return (
    <div className="relative h-full w-full bg-black">
      {errorText && (
        <div className="loading absolute inset-0 z-10 flex items-center justify-center bg-black text-white">
          {errorText}
        </div>
      )}

      {!errorText && (
        <>
          <video
            ref={videoRef}
            src={src}
            className="block h-full w-full"
            autoPlay={false}
            muted={!userActivated}
            playsInline
            controls={false}
            preload="auto"
            // download/재생속도 변경 같은 기능 제한은 브라우저별로 다릅니다.
            disablePictureInPicture
            onLoadedData={() => {
              if (!userActivated) return
              // loadeddata 시점에 재생 시도 (자동 재생 정책 대응)
              const p = videoRef.current?.play()
              if (p && typeof (p as any).catch === "function") {
                ;(p as Promise<void>).catch(() => {})
              }
            }}
          />

          {!userActivated && (
            <div className="start-overlay absolute inset-0 z-10 grid place-items-center bg-black/60">
              <button
                type="button"
                onClick={onUserActivated}
                className="start-btn rounded-full border border-white/35 bg-white/10 px-5 py-3 text-white"
              >
                영상 시작
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default function GamePage() {
  const router = useRouter()
  const [sequenceIndex, setSequenceIndex] = useState(0)
  const [userActivated, setUserActivated] = useState(false)

  const steps = useMemo<Step[]>(() => {
    const tennisSrc = process.env.NEXT_PUBLIC_TENNIS_URL || "http://localhost:3001"
    const cakeSrc = process.env.NEXT_PUBLIC_CAKE_URL || "http://localhost:3002"
    const diarySrc = process.env.NEXT_PUBLIC_DIARY_URL || "http://localhost:3003"

    return [
      { type: "video", name: "wake_up", src: "/game-flow/wake_up.mp4" },
      { type: "game", name: "tennis_h", src: tennisSrc },
      { type: "video", name: "after_tennis", src: "/game-flow/after_tennis.mp4" },
      {
        type: "transition",
        name: "tennis_to_cake",
        bgSrc: "/game-flow/assets/tennis_to_cake.png",
        buttonSrc: "/game-flow/assets/t_to_cake.png",
      },
      { type: "video", name: "lets_baking", src: "/game-flow/lets_baking.mp4" },
      { type: "game", name: "cake_s", src: cakeSrc },
      { type: "video", name: "lets_diary", src: "/game-flow/lets_diary.mp4" },
      { type: "game", name: "diary_y", src: diarySrc },
    ]
  }, [])

  const goNext = () => {
    setSequenceIndex((prev) => {
      const next = prev + 1
      if (next < steps.length) return next
      return prev
    })
  }

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data as any
      if (!data || data.type !== "GAME_NEXT") return

      const currentStep = steps[sequenceIndex]
      if (!currentStep || currentStep.type !== "game") return

      const nextGame = data.game as string | undefined
      if (!nextGame) return

      if (currentStep.name === "diary_y") {
        // diary_y의 "다음" 클릭 -> 메인 보드로 이동
        router.push("/home")
        return
      }

      goNext()
    }

    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [router, sequenceIndex, steps])

  const step = steps[sequenceIndex]

  return (
    <div
      className="relative h-screen w-screen overflow-hidden bg-black"
      // 부모에 의해 iframe 포커스/오버레이 동작이 깔끔해지도록 기본 스타일을 맞춥니다.
    >
      <style>{`
        html, body { margin: 0; width: 100%; height: 100%; background: #000; overflow: hidden; }
      `}</style>

      {step.type === "video" && (
        <UnskippableVideo
          name={step.name}
          src={step.src}
          userActivated={userActivated}
          onUserActivated={() => setUserActivated(true)}
          onEnded={goNext}
        />
      )}

      {step.type === "transition" && (
        <div className="transition-screen relative h-full w-full overflow-hidden">
          <img
            src={step.bgSrc}
            alt=""
            className="transition-bg block h-full w-full object-cover"
            draggable={false}
          />
          <button
            type="button"
            className="transition-next absolute right-[clamp(12px,3vw,28px)] bottom-[clamp(12px,3vh,28px)] z-10 cursor-pointer border-0 bg-transparent p-0"
            onClick={goNext}
            aria-label="다음"
          >
            <img
              src={step.buttonSrc}
              alt=""
              draggable={false}
              className="block h-auto w-[min(200px,42vw)] pointer-events-none"
            />
          </button>
        </div>
      )}

      {step.type === "game" && (
        <iframe
          title={`game-${step.name}`}
          src={step.src}
          className="block h-full w-full border-0 bg-black"
          allow="autoplay; fullscreen"
          // 이미지/영상처럼 전체 화면 UI를 담는 것이 목적이라 스크롤을 숨깁니다.
          style={{ overflow: "hidden" }}
        />
      )}
    </div>
  )
}

