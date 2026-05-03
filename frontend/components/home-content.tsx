"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { HOME_TTS_DIRECT_INPUT_ID } from "@/components/virtual-keyboard-overlay"
import { useProfile } from "@/contexts/profile-context"
import { useSettings } from "@/contexts/settings-context"
import { useGazeCursor } from "@/contexts/gaze-cursor-context"

interface TTSCard {
  id: number
  text: string
  isDeleted: boolean
  bgColor: string
}

function HomeDirectTtsInput({ committedText }: { committedText: string }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  const isPlaceholder = committedText === "직접 입력"
  const defaultVal = isPlaceholder ? "" : committedText

  const sharedClass =
    "w-full min-h-[5.5rem] rounded-lg border-0 bg-transparent px-4 py-6 text-center text-3xl font-bold text-gray-700 outline-none focus:ring-2 focus:ring-blue-400/40"
  const fontStyle = { fontFamily: "'MemomentKkukkukk', sans-serif" } as const

  if (!mounted) {
    return (
      <div
        className={`${sharedClass} flex items-center justify-center`}
        style={fontStyle}
        suppressHydrationWarning
        {...(!isPlaceholder ? { "data-tts-utterance": committedText } : {})}
      >
        <span className={isPlaceholder ? "text-gray-400" : undefined}>
          {isPlaceholder ? "직접 입력" : committedText}
        </span>
      </div>
    )
  }

  return (
    <input
      key={committedText}
      id={HOME_TTS_DIRECT_INPUT_ID}
      type="text"
      defaultValue={defaultVal}
      placeholder="직접 입력"
      className={sharedClass}
      style={fontStyle}
      autoComplete="off"
      spellCheck={false}
      {...(!isPlaceholder ? { "data-tts-utterance": committedText } : {})}
      onClick={(e) => e.stopPropagation()}
      onFocus={(e) => {
        e.stopPropagation()
        e.currentTarget.focus()
        window.dispatchEvent(
          new CustomEvent("focus2:openKeyboard", { detail: { element: e.currentTarget } }),
        )
      }}
    />
  )
}

export default function HomeContent() {
  const { sendToGazeServer } = useGazeCursor() // ✅ normalizedGaze 제거 (미사용)
  const router = useRouter()
  const { selectedProfile, nickname } = useProfile()
  const { ttsVoice, setTtsVoice, speakText, darkMode } = useSettings()
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [activeCardMenu, setActiveCardMenu] = useState<number | null>(null)
  const profileMenuRef = useRef<HTMLDivElement>(null)
  const cardMenuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false)
      }
    }
    if (showProfileMenu) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [showProfileMenu])

  const cardMenuButtonRefs = useRef<{ [key: number]: HTMLButtonElement | null }>({})

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node
      const isMenuButtonClick = Object.values(cardMenuButtonRefs.current).some(
        (ref) => ref && ref.contains(target)
      )
      if (!isMenuButtonClick && cardMenuRef.current && !cardMenuRef.current.contains(target)) {
        setActiveCardMenu(null)
      }
    }
    if (activeCardMenu !== null) {
      document.addEventListener("mousedown", handleClickOutside)
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [activeCardMenu])

  const [ttsCards, setTtsCards] = useState<TTSCard[]>([
    { id: 1, text: "목말라요", isDeleted: false, bgColor: "#C3DEF2" },
    { id: 2, text: "다리가 가려워요", isDeleted: false, bgColor: "#C3DEF2" },
    { id: 3, text: "자세가 불편해요", isDeleted: false, bgColor: "#FFFBDF" },
    { id: 4, text: "소리 좀 키워주세요", isDeleted: false, bgColor: "#FFFBDF" },
    { id: 5, text: "감사합니다", isDeleted: false, bgColor: "#C3DEF2" },
    { id: 6, text: "직접 입력", isDeleted: false, bgColor: "#FFFBDF" },
  ])
  const [editingCard, setEditingCard] = useState<number | null>(null)
  const [editText, setEditText] = useState("")

  const handleDeleteCard = (id: number) => {
    setTtsCards(cards => cards.map(card =>
      card.id === id ? { ...card, isDeleted: true } : card
    ))
    setActiveCardMenu(null)
  }

  const handleRestoreCard = (id: number) => {
    setTtsCards(cards => cards.map(card =>
      card.id === id ? { ...card, isDeleted: false } : card
    ))
  }

  const handleEditStart = (id: number, currentText: string) => {
    setEditingCard(id)
    setEditText(currentText)
    setActiveCardMenu(null)
  }

  const handleEditComplete = (id: number) => {
    if (editText.trim()) {
      setTtsCards(cards => cards.map(card =>
        card.id === id ? { ...card, text: editText.trim() } : card
      ))
    }
    setEditingCard(null)
    setEditText("")
  }

  const handleCardClick = (card: TTSCard) => {
    if (card.id === 6) {
      const el = document.getElementById(HOME_TTS_DIRECT_INPUT_ID) as HTMLInputElement | null
      el?.focus()
      window.dispatchEvent(
        new CustomEvent("focus2:openKeyboard", { detail: { element: el ?? undefined } }),
      )
      return
    }
    speakText(card.text)
  }

  useEffect(() => {
    const onTtsDwell = (e: Event) => {
      const t = (e as CustomEvent<{ text: string }>).detail?.text?.trim()
      if (!t || t === "직접 입력") return
      speakText(t)
    }
    window.addEventListener("focus2:ttsDwell", onTtsDwell)
    return () => window.removeEventListener("focus2:ttsDwell", onTtsDwell)
  }, [speakText])

  useEffect(() => {
    const onCommit = (e: Event) => {
      const v = (e as CustomEvent<{ value?: string }>).detail?.value ?? ""
      setTtsCards((cards) =>
        cards.map((c) => (c.id === 6 ? { ...c, text: v.trim() || "직접 입력" } : c)),
      )
    }
    window.addEventListener("focus2:directInputCommit", onCommit)
    return () => window.removeEventListener("focus2:directInputCommit", onCommit)
  }, [])

  const handleLogout = () => {
    router.push("/")
  }

  // ✅ 재캘리브레이션 핸들러 (두 군데에서 공통 사용)
  const handleRecalibrate = () => {
    sendToGazeServer({ type: "recalibrate" })
    router.push("/game?autoplay=1")
  }

  const TTS_GRID_ORDER = [1, 2, 3, 4, 5, 6] as const
  const displayCardIds =
    editingCard === null
      ? [...TTS_GRID_ORDER]
      : [editingCard, ...TTS_GRID_ORDER.filter((id) => id !== editingCard)]

  return (
    <div className={`flex flex-col min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>

      {/* ── 전체 너비 헤더 ── */}
      <header className={`flex items-center justify-between px-6 py-5`}>
        {/* 로고 */}
        <Link href="/home" className="inline-block shrink-0" aria-label="홈으로 이동">
          <Image
            src="/images/logo.png"
            alt="Focus S2 로고"
            width={170}
            height={71}
            style={{ width: 170, height: 'auto' }}
          />
        </Link>

        {/* 홈 글자 */}
        <h1 className={`text-4xl font-semibold ml-10 mr-auto ${darkMode ? 'text-white' : ''}`}>홈</h1>

        {/* 여성/남성 버튼 */}
        <div className="flex items-center gap-7 mr-8">
          <button
            onClick={() => setTtsVoice("female")}
            className="flex items-center justify-center bg-white dark:bg-gray-800"
            style={{
              width: 150,
              height: 63,
              borderRadius: 24,
              border: ttsVoice === "female" ? "2.5px solid #C1007A" : "2.5px solid #D9E7FF",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              gap: "10px",
              padding: "0 18px",
            }}
          >
            <Image src="/icons/female_icon.svg" alt="여성" width={44} height={44} style={{ width: 44, height: 44, objectFit: "contain" }} />
            <span style={{ color: "#C1007A", fontWeight: 600, fontSize: 24 }}>여성</span>
          </button>

          <button
            onClick={() => setTtsVoice("male")}
            className="flex items-center justify-center bg-white dark:bg-gray-800"
            style={{
              width: 150,
              height: 63,
              borderRadius: 25,
              border: ttsVoice === "male" ? "2.5px solid #1326D9" : "2.5px solid #D9E7FF",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              gap: "10px",
              padding: "0 18px",
            }}
          >
            <Image src="/icons/male_icon.svg" alt="남성" width={60} height={60} style={{ width: 48, height: 48, objectFit: "contain" }} />
            <span style={{ color: "#1326D9", fontWeight: 600, fontSize: 24 }}>남성</span>
          </button>
        </div>

        {/* 프로필 */}
        <div className="relative" ref={profileMenuRef}>
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="h-17 w-17 overflow-hidden rounded-full border-1 border-black"
          >
            {selectedProfile?.src && (
              <Image
                src={selectedProfile.src}
                alt={selectedProfile.alt || "프로필"}
                width={90}
                height={90}
                className="object-cover"
                style={{ width: 90, height: 80 }}
              />
            )}
          </button>

          {showProfileMenu && (
            <div
              className="absolute right-0 top-full mt-3 z-50 w-80 rounded-2xl bg-gray-100 p-6 shadow-xl"
              style={{ border: "1.5px solid #E5E7EB" }}
            >
              <div className="mb-4 flex items-center gap-4 border-b border-gray-300 pb-4">
                {selectedProfile?.src && (
                  <Image
                    src={selectedProfile.src}
                    alt={selectedProfile.alt || "프로필"}
                    width={56}
                    height={56}
                    className="rounded-full"
                    style={{ width: 56, height: 56 }}
                  />
                )}
                <div className="flex items-center gap-2">
                  <span className="text-xl font-semibold">{nickname || "사용자"}</span>
                  <span className="text-lg">🪽</span>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <button
                  onClick={() => router.push("/settings")}
                  className="flex items-center gap-4 rounded-xl px-3 py-4 text-left text-lg text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                  설정
                </button>
                {/* ✅ handleRecalibrate 공통 함수 사용 */}
                <button
                  onClick={handleRecalibrate}
                  className="flex items-center gap-4 rounded-xl px-3 py-4 text-left text-lg text-gray-700 hover:bg-gray-200 transition-colors"
                >
                  <Image src="/images/game-icon.png" alt="캘리브레이션" width={26} height={26} style={{ width: 26, height: 'auto' }} />
                  캘리브레이션 다시하기
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* 헤더 아래 구분선 */}
      <div className="px-6">
        <div className={`border-b ${darkMode ? 'border-gray-700' : 'border-gray-300'}`} />
      </div>

      {/* ── 헤더 아래: 사이드바 + 메인 ── */}
      <div className="flex flex-1">

        {/* 왼쪽 사이드바 */}
        <aside className={`w-56 shrink-0 p-5 border-r ${darkMode ? 'bg-gray-800 border-gray-700' : 'border-gray-300'}`}>
          <h3 className={`mb-7 text-lg font-bold ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>주요 기능</h3>
          <nav className="flex flex-col gap-6">
            <Link
              href="/home"
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-base font-medium whitespace-nowrap"
              style={{ backgroundColor: "#E8F4FD", color: "#165ED2" }}
            >
              <Image src="/images/home-icon.png" alt="홈" width={20} height={20} style={{ width: 20, height: 'auto' }} />
              홈
            </Link>
            {/* ✅ Link → button으로 변경, handleRecalibrate 사용 */}
            <button
              onClick={handleRecalibrate}
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-base text-gray-600 hover:bg-gray-100 whitespace-nowrap"
            >
              <Image src="/images/game-icon.png" alt="캘리브레이션" width={20} height={26} style={{ width: 20, height: 'auto' }} />
              캘리브레이션 다시하기
            </button>
            <Link
              href="/settings"
              className="flex items-center gap-3 rounded-lg px-3 py-3 text-base text-gray-600 hover:bg-gray-100 whitespace-nowrap"
            >
              <Image src="/images/settings-icon.png" alt="설정" width={20} height={26} style={{ width: 20, height: 20 }} />
              설정
            </Link>
          </nav>
        </aside>

        {/* 메인 컨텐츠 */}
        <main className={`flex-1 ${darkMode ? 'bg-gray-900' : ''}`}>

          {/* TTS 보드 */}
          <div className="p-6 h-[calc(100vh-80px)] flex items-center justify-center">
            <div className="grid grid-cols-2 gap-x-6 gap-y-5 w-full max-w-4xl">
              {displayCardIds.map((cardId) => {
                const card = ttsCards.find((c) => c.id === cardId)
                if (!card) return null
                return (
                  <div key={card.id} className="relative">
                    {card.isDeleted ? (
                      <button
                        onClick={() => handleRestoreCard(card.id)}
                        className="w-full rounded-2xl pt-2 pb-4 px-4 border-2 border-dashed border-gray-400 bg-white hover:bg-gray-50 transition-colors"
                        style={{ minHeight: "140px" }}
                      >
                        <div className="flex items-center justify-center h-full">
                          <span className="text-gray-400 text-sm">클릭하여 추가</span>
                        </div>
                      </button>
                    ) : (
                      <div
                        className="pt-3 pb-5 px-5 transition-transform hover:scale-[1.02]"
                        style={{
                          backgroundColor: card.bgColor,
                          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.10)",
                          borderRadius: 36,
                        }}
                      >
                        {/* ••• 버튼 */}
                        <div className="flex items-center justify-end mb-2">
                          <button
                            ref={(el) => { cardMenuButtonRefs.current[card.id] = el }}
                            onClick={(e) => {
                              e.stopPropagation()
                              setActiveCardMenu(activeCardMenu === card.id ? null : card.id)
                            }}
                            className="text-4xl font-black tracking-widest leading-none hover:opacity-70 transition-opacity px-2"
                            style={{ color: "#524b44", letterSpacing: "0.2em" }}
                          >
                            •••
                          </button>
                        </div>

                        {/* 카드 메뉴 */}
                        {activeCardMenu === card.id && (
                          <div
                            ref={cardMenuRef}
                            className="absolute right-2 top-16 z-50 w-44 rounded-xl bg-white shadow-xl overflow-hidden"
                            style={{ border: "1.5px solid #E5E7EB" }}
                          >
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                handleEditStart(card.id, card.text)
                              }}
                              className="w-full px-5 py-4 text-left text-xl font-semibold text-gray-700 hover:bg-gray-100"
                            >
                              수정
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation()
                                handleDeleteCard(card.id)
                              }}
                              className="w-full px-5 py-4 text-left text-xl font-semibold text-red-500 hover:bg-gray-100"
                            >
                              삭제
                            </button>
                          </div>
                        )}

                        {/* 내부 카드 */}
                        <div
                          style={{
                            borderRadius: 24,
                            overflow: "hidden",
                            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)"
                          }}
                        >
                          <div style={{ backgroundColor: "#8F877D", height: 32, borderRadius: "24px 24px 0 0" }} />
                          <div className="text-center bg-white" style={{ borderRadius: "0 0 24px 24px" }}>
                            {editingCard === card.id ? (
                              <input
                                id={`home-tts-edit-${card.id}`}
                                type="text"
                                value={editText}
                                onChange={(e) => setEditText(e.target.value)}
                                onBlur={(e) => {
                                  const vk = document.querySelector("[data-vk-root]")
                                  if (e.relatedTarget instanceof Node && vk?.contains(e.relatedTarget)) return
                                  handleEditComplete(card.id)
                                }}
                                onKeyDown={(e) => e.key === "Enter" && handleEditComplete(card.id)}
                                autoFocus
                                className="w-full px-4 py-6 text-center text-3xl font-bold text-gray-700 outline-none border-b-2 border-blue-500"
                                style={{ fontFamily: "'MemomentKkukkukk', sans-serif" }}
                              />
                            ) : card.id === 6 ? (
                              <HomeDirectTtsInput committedText={card.text} />
                            ) : (
                              <button
                                type="button"
                                className="w-full min-h-[5.5rem] rounded-lg border-0 bg-transparent px-4 py-6 text-center text-3xl font-bold text-gray-700 cursor-pointer"
                                style={{ fontFamily: "'MemomentKkukkukk', sans-serif" }}
                                data-tts-utterance={card.text === "직접 입력" ? undefined : card.text}
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleCardClick(card)
                                }}
                              >
                                {card.text}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

        </main>
      </div>
    </div>
  )
}