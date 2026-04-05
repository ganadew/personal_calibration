"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useProfile, profileOptions } from "@/contexts/profile-context"
import { useSettings } from "@/contexts/settings-context"

const pointerColors = [
  { id: "red", color: "#EF4444", name: "빨간색", src: "/images/pointer-red.png" },
  { id: "yellow", color: "#EAB308", name: "노란색", src: "/images/pointer-yellow.png" },
  { id: "green", color: "#22C55E", name: "초록색", src: "/images/pointer-green.png" },
  { id: "blue", color: "#3B82F6", name: "파란색", src: "/images/pointer-blue.png" },
]

export function SettingsContent() {
  const router = useRouter()
  const { selectedProfile, setSelectedProfile, nickname, setNickname } = useProfile()
  const { darkMode, setDarkMode, ttsVoice, setTtsVoice, pointerColor, setPointerColor, dwellTime, setDwellTime } = useSettings()
  const [showProfileSelector, setShowProfileSelector] = useState(false)
  const [editNickname, setEditNickname] = useState(nickname)
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const minValue = 1
  const maxValue = 4
  const step = 0.5
  const dwellOptions = [1, 1.5, 2, 2.5, 3, 3.5, 4] as const

  const valueToPercent = (value: number) => {
    return ((value - minValue) / (maxValue - minValue)) * 100
  }

  const handleSliderInteraction = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const slider = e.currentTarget
    const rect = slider.getBoundingClientRect()
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX
    const percent = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
    const rawValue = minValue + (percent / 100) * (maxValue - minValue)
    const snappedValue = Math.round(rawValue / step) * step
    const clampedValue = Math.max(minValue, Math.min(maxValue, snappedValue))
    setDwellTime(clampedValue)
  }

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <div className={`flex min-h-screen flex-col ${darkMode ? 'bg-gray-900' : 'bg-white'}`}>
      {/* 헤더 */}
      <header className={`flex items-center justify-between border-b px-6 py-4 ${darkMode ? 'border-gray-700 bg-gray-800' : 'border-gray-100'}`}>
        <div className="flex items-center gap-6">
          <Link href="/home" className="inline-block shrink-0" aria-label="홈으로 이동">
            <Image
              src="/images/logo.png"
              alt="Focus S2 로고"
              width={120}
              height={50}
              style={{ width: 120, height: 'auto' }}
            />
          </Link>
          <h1 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-foreground'}`}>사용자 설정</h1>
        </div>
        <Link
          href="/home"
          className={`text-lg font-medium hover:opacity-70 ${darkMode ? 'text-white' : 'text-foreground'}`}
        >
          홈
        </Link>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="flex flex-1 gap-6 p-6" style={{ backgroundColor: darkMode ? "#1f2937" : "#E8E8E8" }}>
        {/* 프로필 편집 모드 */}
        {showProfileSelector ? (
          <div className="flex-1 rounded-2xl bg-gray-100 p-8">
            <div className="flex flex-col">
              <div className="mb-6 flex items-center gap-6">
                <div className="relative h-28 w-28 overflow-hidden rounded-full border-4 border-purple-100">
                  <Image
                    src={selectedProfile.src}
                    alt={selectedProfile.alt}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    value={editNickname}
                    onChange={(e) => setEditNickname(e.target.value)}
                    placeholder="닉네임"
                    className="text-xl font-semibold text-foreground bg-transparent border-b-2 border-gray-300 focus:border-blue-500 outline-none px-1 py-1"
                  />
                </div>
              </div>

              <div className="mb-auto rounded-2xl bg-yellow-50 p-6" style={{ width: "fit-content" }}>
                <div className="flex gap-6">
                  {profileOptions.map((profile) => (
                    <button
                      key={profile.id}
                      onClick={() => setSelectedProfile(profile)}
                      className={`relative h-24 w-24 overflow-hidden rounded-full border-4 transition-all ${selectedProfile.id === profile.id
                        ? "border-purple-300 ring-4 ring-purple-200"
                        : "border-purple-100 hover:border-purple-200"
                        }`}
                    >
                      <Image
                        src={profile.src}
                        alt={profile.alt}
                        fill
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-auto flex justify-center pt-8">
                <button
                  onClick={() => {
                    if (editNickname.trim()) {
                      setNickname(editNickname.trim())
                    }
                    setShowProfileSelector(false)
                  }}
                  className="rounded-full px-12 py-3 text-base font-medium text-white"
                  style={{ backgroundColor: "#7B8FB8" }}
                >
                  완료
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* 왼쪽 프로필 카드 */}
            <div className="w-80 rounded-2xl bg-gray-100 p-6">
              <div className="flex flex-col items-center">
                <div className="relative mb-4 h-32 w-32 overflow-hidden rounded-full border-4 border-purple-100">
                  <Image
                    src={selectedProfile.src}
                    alt={selectedProfile.alt}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="mb-4 flex items-center gap-1">
                  <span className="text-xl font-semibold text-foreground">{nickname || "닉네임"}</span>
                </div>

                <button
                  onClick={() => setShowProfileSelector(true)}
                  className="rounded-full px-6 py-2 text-sm font-medium text-white"
                  style={{ backgroundColor: "#7B8FB8" }}
                >
                  프로필 수정
                </button>
              </div>
            </div>

            {/* 오른쪽 설정 패널 */}
            <div className="flex-1 rounded-2xl bg-blue-50/70 p-6">
              <div className="space-y-2">

                {/* 캘리브레이션 데이터 */}
                <div className="border-b border-gray-200 py-4">
                  <button
                    onClick={() => toggleSection("calibration")}
                    className="flex w-full items-center gap-4"
                  >
                    <Image
                      src="/images/calibration-icon.png"
                      alt="캘리브레이션"
                      width={28}
                      height={28}
                      style={{ width: 28, height: 'auto' }}
                    />
                    <span className="text-lg font-medium text-foreground">캘리브레이션 데이터</span>
                  </button>

                  {expandedSection === "calibration" && (
                    <div className="mt-3 rounded-2xl bg-gray-200 p-6">
                      <p className="mb-6 text-center text-sm text-gray-600">
                        dwell time 조정 (숫자 또는 슬라이더 막대 위치에 시선을 두면 프로그레스 후 해당 초로 설정)
                      </p>

                      {/* ✅ 슬라이더 영역 — 크기 키움 */}
                      <div className="mx-auto w-full max-w-xl">
                        <div className="relative h-[130px] select-none">

                          {/* 드래그 영역 */}
                          <div
                            className="absolute left-0 right-0 top-7 z-0 h-14 cursor-pointer rounded-md"
                            onMouseDown={(e) => {
                              setIsDragging(true)
                              handleSliderInteraction(e)
                            }}
                            onMouseMove={(e) => {
                              if (isDragging) handleSliderInteraction(e)
                            }}
                            onMouseUp={() => setIsDragging(false)}
                            onMouseLeave={() => setIsDragging(false)}
                            onTouchStart={(e) => {
                              setIsDragging(true)
                              handleSliderInteraction(e)
                            }}
                            onTouchMove={(e) => {
                              if (isDragging) handleSliderInteraction(e)
                            }}
                            onTouchEnd={() => setIsDragging(false)}
                            aria-hidden
                          />

                          {/* ✅ 트랙 — h-[6px]로 굵게, top 조정 */}
                          <div
                            className="pointer-events-none absolute left-0 right-0 top-[44px] z-[1] h-[6px] rounded-full"
                            style={{ backgroundColor: "#3b82f6" }}
                          >
                            {/* ✅ 틱 — 3px 너비, 44px 높이로 키움 */}
                            {dwellOptions.map((value) => (
                              <div
                                key={`tick-${value}`}
                                className="absolute rounded-full"
                                style={{
                                  left: `${valueToPercent(value)}%`,
                                  top: "50%",
                                  transform: "translate(-50%, -50%)",
                                  width: "3px",
                                  height: "44px",
                                  backgroundColor: "#2563eb",
                                }}
                              />
                            ))}
                          </div>

                          {/* ✅ 썸(핸들) — 24px로 키움 */}
                          <div
                            className="pointer-events-none absolute z-[2] rounded-full bg-white"
                            style={{
                              width: "24px",
                              height: "24px",
                              left: `${valueToPercent(dwellTime)}%`,
                              top: "38px",
                              transform: "translate(-50%, -50%)",
                              boxShadow: "0 1px 4px rgba(0, 0, 0, 0.2)",
                            }}
                          />

                          {/* 각 초 버튼 */}
                          {dwellOptions.map((value) => (
                            <button
                              key={value}
                              type="button"
                              onClick={() => setDwellTime(value)}
                              className={`absolute z-10 flex min-h-[100px] min-w-[52px] -translate-x-1/2 flex-col items-center rounded-xl px-2 pb-2 pt-1 transition-colors ${
                                dwellTime === value
                                  ? "bg-white/90 shadow-md ring-2 ring-blue-500"
                                  : "bg-white/40 hover:bg-white/70"
                              }`}
                              style={{
                                left: `${valueToPercent(value)}%`,
                                top: "2px",
                              }}
                              aria-label={`드웰 시간 ${value}초로 설정`}
                              aria-pressed={dwellTime === value}
                            >
                              <span className="min-h-[52px] w-full flex-1 rounded-md" aria-hidden />
                              {/* ✅ 숫자도 살짝 키움 */}
                              <span className="text-base font-bold tabular-nums text-gray-900">
                                {value}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* ✅ 구분선 + 버튼 */}
                      <div className="mt-4 text-center">
                        <hr className="mb-3 border-t border-black" />
                        <button
                          className="text-sm font-medium"
                          style={{ color: "#d22916" }}
                        >
                          캘리브레이션 다시 하기
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* 아이마우스 사용법 */}
                <div className="border-b border-gray-200 py-4">
                  <button
                    onClick={() => router.push("/eye-mouse-guide")}
                    className="flex w-full items-center gap-4"
                  >
                    <Image
                      src="/images/question-icon.png"
                      alt="도움말"
                      width={28}
                      height={28}
                      style={{ width: 28, height: 'auto' }}
                    />
                    <span className="text-lg font-medium text-foreground">아이마우스 사용법</span>
                  </button>
                </div>

                {/* 화면 설정 */}
                <div className="border-b border-gray-200 py-4">
                  <button
                    onClick={() => toggleSection("display")}
                    className="flex w-full items-center gap-4"
                  >
                    <Image
                      src="/images/display-icon.png"
                      alt="화면 설정"
                      width={28}
                      height={28}
                      style={{ width: 28, height: 'auto' }}
                    />
                    <span className="text-lg font-medium text-foreground">화면 설정</span>
                  </button>

                  {expandedSection === "display" && (
                    <div className="mt-4 flex items-center justify-between pl-12 pr-4">
                      <span className="text-gray-600">다크모드</span>
                      <button
                        onClick={() => setDarkMode(!darkMode)}
                        className={`relative h-8 w-16 rounded-full transition-colors ${darkMode ? "bg-blue-500" : "bg-gray-300"}`}
                      >
                        <span
                          className={`absolute top-1 h-6 w-6 rounded-full bg-white shadow-md transition-transform ${darkMode ? "left-9" : "left-1"}`}
                        />
                      </button>
                    </div>
                  )}
                </div>

                {/* TTS 목소리 설정 */}
                <div className="border-b border-gray-200 py-4">
                  <button
                    onClick={() => toggleSection("tts")}
                    className="flex w-full items-center gap-4"
                  >
                    <Image
                      src="/images/tts-icon.png"
                      alt="TTS 설정"
                      width={28}
                      height={28}
                      style={{ width: 28, height: 'auto' }}
                    />
                    <span className="text-lg font-medium text-foreground">TTS 목소리 설정</span>
                  </button>

                  {expandedSection === "tts" && (
                    <div className="mt-4 flex gap-3 pl-12">
                      <button
                        onClick={() => setTtsVoice("female")}
                        className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${ttsVoice === "female"
                          ? "bg-pink-100 text-pink-600"
                          : "bg-gray-100 text-gray-600"
                          }`}
                      >
                        <Image
                          src="/images/music-icon.png"
                          alt="여성"
                          width={16}
                          height={16}
                          style={{ width: 16, height: 'auto' }}
                        />
                        여성
                      </button>
                      <button
                        onClick={() => setTtsVoice("male")}
                        className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${ttsVoice === "male"
                          ? "bg-green-100 text-green-600"
                          : "bg-gray-100 text-gray-600"
                          }`}
                      >
                        <Image
                          src="/images/male-voice-icon.png"
                          alt="남성"
                          width={18}
                          height={18}
                          style={{ width: 18, height: 'auto' }}
                        />
                        남성
                      </button>
                    </div>
                  )}
                </div>

                {/* 마우스 포인터 설정 */}
                <div className="py-4">
                  <button
                    onClick={() => toggleSection("pointer")}
                    className="flex w-full items-center gap-4"
                  >
                    <Image
                      src="/images/pointer-icon.png"
                      alt="포인터 설정"
                      width={28}
                      height={28}
                      style={{ width: 28, height: 'auto' }}
                    />
                    <span className="text-lg font-medium text-foreground">마우스 포인터 설정</span>
                  </button>

                  {expandedSection === "pointer" && (
                    <div className="mt-4 rounded-xl bg-gray-100 p-6">
                      <div className="flex items-center justify-center gap-10">
                        {pointerColors.map((pointer) => (
                          <div key={pointer.id} className="flex flex-col items-center gap-2">
                            <button
                              onClick={() => setPointerColor(pointer.id)}
                              className="relative flex h-10 w-10 items-center justify-center rounded-full transition-all"
                              style={{ backgroundColor: pointer.color }}
                            >
                              {pointerColor === pointer.id && (
                                <div
                                  className="absolute -inset-2 rounded-full border-2"
                                  style={{ borderColor: pointer.color }}
                                />
                              )}
                            </button>
                            {pointerColor === pointer.id && (
                              <span className="text-sm text-gray-600">{pointer.name}</span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}