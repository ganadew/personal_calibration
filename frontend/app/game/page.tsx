"use client"

import { useGazeCursor } from "@/contexts/gaze-cursor-context"
import { useRouter, useSearchParams } from "next/navigation"
import {
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react"

type Step =
  | { type: "video"; name: string; src: string }
  | { type: "game"; name: "tennis_h" | "cake_s" | "diary_y"; src: string }
  | { type: "transition"; name: string; bgSrc?: string; buttonSrc: string }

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
  const triedMutedAutoplayRef = useRef(false)
  const advancedRef = useRef(false)
  const onEndedRef = useRef(onEnded)
  onEndedRef.current = onEnded

  useEffect(() => {
    const v = videoRef.current
    if (!v) return

    let maxPlayed = 0

    const handleTimeUpdate = () => {
      if (v.currentTime > maxPlayed) maxPlayed = v.currentTime
    }

    const handleSeeking = () => {
      if (v.currentTime > maxPlayed + 0.05) v.currentTime = maxPlayed
    }

    const handleContextMenu = (e: Event) => {
      e.preventDefault()
    }

    const goNextOnce = () => {
      if (advancedRef.current) return
      advancedRef.current = true
      onEndedRef.current()
    }

    const handleEnded = () => goNextOnce()
    const handleError = () => setErrorText(`${name} 영상을 재생할 수 없습니다.`)

    v.addEventListener("timeupdate", handleTimeUpdate)
    v.addEventListener("seeking", handleSeeking)
    v.addEventListener("contextmenu", handleContextMenu)
    v.addEventListener("ended", handleEnded)
    v.addEventListener("error", handleError)

    const fallbackTimer = window.setInterval(() => {
      if (!Number.isFinite(v.duration) || v.duration <= 0) return
      if (v.currentTime >= v.duration - 0.12) goNextOnce()
    }, 120)

    return () => {
      v.removeEventListener("timeupdate", handleTimeUpdate)
      v.removeEventListener("seeking", handleSeeking)
      v.removeEventListener("contextmenu", handleContextMenu)
      v.removeEventListener("ended", handleEnded)
      v.removeEventListener("error", handleError)
      window.clearInterval(fallbackTimer)
    }
  }, [name])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    if (!userActivated) return

    const tryStartPlayback = async () => {
      try {
        v.muted = false
        await v.play()
        return
      } catch {
        /* continue */
      }
      if (triedMutedAutoplayRef.current) return
      triedMutedAutoplayRef.current = true
      try {
        v.muted = true
        await v.play()
        v.muted = false
      } catch {
        /* ignore */
      }
    }

    void tryStartPlayback()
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
            preload="metadata"
            disablePictureInPicture
            onLoadedData={() => {
              if (!userActivated) return
              const v = videoRef.current
              if (!v) return
              void v.play().catch(async () => {
                if (triedMutedAutoplayRef.current) return
                triedMutedAutoplayRef.current = true
                try {
                  v.muted = true
                  await v.play()
                  v.muted = false
                } catch {
                  /* ignore */
                }
              })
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

function GameFlow() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { setEyeTrackingPaused, sendToGazeServer } = useGazeCursor() // ✅ sendToGazeServer 추가
  const [sequenceIndex, setSequenceIndex] = useState(0)
  const [userActivated, setUserActivated] = useState(false)
  const autoplayAppliedRef = useRef(false)

  useLayoutEffect(() => {
    if (autoplayAppliedRef.current) return
    if (searchParams.get("autoplay") !== "1") return
    autoplayAppliedRef.current = true
    setUserActivated(true)
    router.replace("/game", { scroll: false })
  }, [router, searchParams])

  const steps = useMemo<Step[]>(() => {
    const tennisSrc =
      process.env.NEXT_PUBLIC_TENNIS_URL || "/games/tennis_h/index.html"
    const cakeSrc =
      process.env.NEXT_PUBLIC_CAKE_URL || "/games/cake_s/index.html"
    const diarySrc =
      process.env.NEXT_PUBLIC_DIARY_URL || "/games/diary_y/index.html"

    return [
      { type: "video", name: "wake_up", src: "/game-flow/wake_up.mp4" },
      { type: "game", name: "tennis_h", src: tennisSrc },
      { type: "video", name: "after_tennis", src: "/game-flow/after_tennis.mp4" },
      {
        type: "transition",
        name: "to_baking",
        bgSrc: "/game-flow/assets/tennis_to_cake.png",
        buttonSrc: "/game-flow/assets/t_to_cake.png",
      },
      { type: "video", name: "lets_baking", src: "/game-flow/lets_baking.mp4" },
      { type: "game", name: "cake_s", src: cakeSrc },
      { type: "video", name: "lets_diary", src: "/game-flow/lets_diary.mp4" },
      { type: "game", name: "diary_y", src: diarySrc },
    ]
  }, [])

  const goNext = useCallback(() => {
    setSequenceIndex((prev) => {
      const next = prev + 1
      if (next < steps.length) return next
      return prev
    })
  }, [steps.length])

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const data = event.data as any
      if (!data || data.type !== "GAME_NEXT") return

      const currentStep = steps[sequenceIndex]
      if (!currentStep || currentStep.type !== "game") return

      const nextGame = data.game as string | undefined
      if (!nextGame) return

      if (currentStep.name === "diary_y") {
        // ✅ 마지막 게임 완료 → Affine 파인튜닝 실행 요청
        sendToGazeServer({ type: "game_calibration_complete" })
        router.push("/home")
        return
      }

      goNext()
    }

    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [router, sequenceIndex, steps, goNext, sendToGazeServer]) // ✅ sendToGazeServer 의존성 추가

  const step = steps[sequenceIndex]

  const isVideoStep = step?.type === "video"
  useLayoutEffect(() => {
    setEyeTrackingPaused(isVideoStep)
    return () => setEyeTrackingPaused(false)
  }, [isVideoStep, setEyeTrackingPaused])

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black">
      <style>{`
        html, body { margin: 0; width: 100%; height: 100%; background: #000; overflow: hidden; }
      `}</style>

      {step.type === "video" && (
        <UnskippableVideo
          key={step.name}
          name={step.name}
          src={step.src}
          userActivated={userActivated}
          onUserActivated={() => setUserActivated(true)}
          onEnded={goNext}
        />
      )}

      {step.type === "transition" && (
        <div className="transition-screen relative h-full w-full overflow-hidden bg-black">
          {step.bgSrc ? (
            <img
              src={step.bgSrc}
              alt=""
              className="transition-bg block h-full w-full object-cover object-center"
              draggable={false}
            />
          ) : null}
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
              className="block h-auto w-[min(280px,50vw)] max-h-[min(40vh,320px)] object-contain pointer-events-none"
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
          style={{ overflow: "hidden" }}
        />
      )}
    </div>
  )
}

export default function GamePage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen w-screen items-center justify-center bg-black text-white">
          로딩…
        </div>
      }
    >
      <GameFlow />
    </Suspense>
  )
}