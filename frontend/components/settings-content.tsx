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
  const { darkMode, setDarkMode, pointerColor, setPointerColor, dwellTime, setDwellTime } = useSettings()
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

  const snapToNearestOption = (rawValue: number) => {
    return dwellOptions.reduce((closest, option) =>
      Math.abs(option - rawValue) < Math.abs(closest - rawValue) ? option : closest
    , dwellOptions[0])
  }

  const handleSliderInteraction = (
    e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement> | React.PointerEvent<HTMLDivElement>
  ) => {
    const slider = e.currentTarget
    const rect = slider.getBoundingClientRect()
    const clientX = "touches" in e ? e.touches[0].clientX : e.clientX
    const percent = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100))
    const rawValue = minValue + (percent / 100) * (maxValue - minValue)
    setDwellTime(snapToNearestOption(rawValue))
  }

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section)
  }

  return (
    <div className={`flex min-h-screen flex-col ${darkMode ? "bg-gray-900" : "bg-white"}`}>

      {/* ── 헤더 ── */}
      <header className={`flex items-center justify-between px-8 py-6 ${darkMode ? "bg-gray-800" : "bg-white"}`}>
        <div className="flex items-center gap-8">
          <Link href="/home" className="inline-block shrink-0" aria-label="홈으로 이동">
            <Image
              src="/images/logo.png"
              alt="Focus S2 로고"
              width={160}
              height={67}
              style={{ width: 160, height: "auto" }}
            />
          </Link>

          <h1 className={`text-3xl font-semibold ${darkMode ? "text-white" : "text-foreground"}`}>
            사용자 설정
          </h1>
        </div>

        <Link
          href="/home"
          data-home-button="true"
          className={`text-3xl font-semibold hover:opacity-70 ${darkMode ? "text-white" : "text-foreground"}`}
          style={{ marginRight: 120 }}
        >
          홈
        </Link>
      </header>

      {/* ── 메인 콘텐츠 ── */}
      <main
        className="flex flex-1 items-start justify-center gap-12 px-8 pt-16 pb-16"
        style={{ backgroundColor: darkMode ? "#1f2937" : "#ffffff" }}
      >

        {/* 프로필 편집 모드 */}
        {showProfileSelector ? (
          <div className="w-full max-w-5xl rounded-3xl bg-gray-100 p-12">
            <div className="flex flex-col">
              <div className="mb-8 flex items-center gap-8">
                <div className="relative h-36 w-36 overflow-hidden rounded-full">
                  <Image src={selectedProfile.src} alt={selectedProfile.alt} fill className="object-cover" />
                </div>

                <div>
                  <input
                    type="text"
                    value={editNickname}
                    onChange={(e) => setEditNickname(e.target.value)}
                    placeholder="닉네임"
                    className="bg-transparent px-1 py-2 text-3xl font-semibold text-foreground outline-none border-b-2 border-gray-300 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="mb-auto rounded-3xl bg-yellow-50 p-8" style={{ width: "fit-content" }}>
                <div className="flex gap-8">
                  {profileOptions.map((profile) => (
                    <button
                      key={profile.id}
                      onClick={() => setSelectedProfile(profile)}
                      className={`relative h-32 w-32 overflow-hidden rounded-full border-4 transition-all ${
                        selectedProfile.id === profile.id
                          ? "border-purple-300 ring-4 ring-purple-200"
                          : "border-purple-100 hover:border-purple-200"
                      }`}
                    >
                      <Image src={profile.src} alt={profile.alt} fill className="object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-auto flex justify-center pt-10">
                <button
                  onClick={() => {
                    if (editNickname.trim()) setNickname(editNickname.trim())
                    setShowProfileSelector(false)
                  }}
                  className="rounded-full px-16 py-4 text-xl font-medium text-white"
                  style={{ backgroundColor: "#7B8FB8" }}
                >
                  완료
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* ── 왼쪽 프로필 카드 크게 ── */}
            <div
              className="shrink-0 rounded-4xl bg-[#EFEFEF] flex flex-col items-center relative"
              style={{
                width: 350,
                minHeight: 200,
                paddingTop: 40,
                paddingLeft: 30,
                paddingRight: 30,
                paddingBottom: 20,
              }}
            >
              {/* 프로필 이미지 */}
              <div
                className="relative mb-6 overflow-hidden rounded-full border border-black"
                style={{ width: 140, height: 140 }}
              >
                <Image src={selectedProfile.src} alt={selectedProfile.alt} fill className="object-cover" />
              </div>

              {/* 닉네임 */}
              <span className="mb-8 text-2xl font-medium text-foreground">
                {nickname || "닉네임"}
              </span>

              {/* 프로필 수정 버튼 */}
              <button
                onClick={() => setShowProfileSelector(true)}
                className="absolute left-1/2 -translate-x-1/2 rounded-full text-2xl font-semibold text-white whitespace-nowrap"
                style={{
                  backgroundColor: "#67A2EA",
                  bottom: -30,
                  paddingLeft: 30,
                  paddingRight: 30,
                  paddingTop: 14,
                  paddingBottom: 14,
                  zIndex: 10,
                }}
              >
                프로필 수정
              </button>
            </div>

            {/* ── 오른쪽 설정 패널 크게 ── */}
            <div
              className="rounded-4xl p-16"
              style={{
                backgroundColor: "#EDF6FF",
                width: 960,
                minHeight: 520,
              }}
            >
              <div className="divide-y divide-gray-300">

                {/* 캘리브레이션 데이터 */}
                <div className="py-8">
                  <button
                    onClick={() => toggleSection("calibration")}
                    className="flex w-full items-center gap-8"
                  >
                    <Image
                      src="/images/calibration-icon.png"
                      alt="캘리브레이션"
                      width={54}
                      height={54}
                      style={{ width: 54, height: "auto" }}
                    />
                    <span className="text-3xl font-semibold text-foreground">
                      캘리브레이션 데이터
                    </span>
                  </button>

                  {expandedSection === "calibration" && (
                    <div className="mt-8 rounded-3xl bg-[#ebebeb] p-8">
                      <p className="mb-8 text-center text-xl text-[gray-600]">
                        dwell time 조정
                      </p>

                      <div className="mx-auto w-full max-w-2xl">
                        <div className="relative select-none" style={{ height: 100 }}>
                          <div
                            className="absolute left-0 right-0 z-0 cursor-pointer"
                            style={{ top: 0, height: 70 }}
                            onClick={handleSliderInteraction}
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
                            onPointerDown={(e) => {
                              setIsDragging(true)
                              handleSliderInteraction(e)
                            }}
                            onPointerMove={(e) => {
                              if (isDragging) handleSliderInteraction(e)
                            }}
                            onPointerUp={() => setIsDragging(false)}
                            onPointerCancel={() => setIsDragging(false)}
                            aria-hidden
                          />

                          <div
                            className="pointer-events-none absolute left-0 right-0 z-[1] rounded-full"
                            style={{ top: 32, height: 8, backgroundColor: "#3b82f6" }}
                          >
                            {dwellOptions.map((value) => (
                              <div
                                key={`tick-${value}`}
                                className="absolute rounded-full"
                                style={{
                                  left: `${valueToPercent(value)}%`,
                                  top: "50%",
                                  transform: "translate(-50%, -50%)",
                                  width: 4,
                                  height: 40,
                                  backgroundColor: "#2563eb",
                                }}
                              />
                            ))}
                          </div>

                          <div
                            className="pointer-events-none absolute z-[2] rounded-full bg-white"
                            style={{
                              width: 30,
                              height: 30,
                              left: `${valueToPercent(dwellTime)}%`,
                              top: 21,
                              transform: "translate(-50%, -50%)",
                              boxShadow: "0 1px 4px rgba(0,0,0,0.25)",
                            }}
                          />

                          {/* 아이마우스/클릭으로도 조정되도록 레일 위 단계 버튼 제공 */}
                          <div className="absolute left-0 right-0 z-[3]" style={{ top: 0, height: 70 }}>
                            {dwellOptions.map((value) => (
                              <button
                                key={`rail-step-${value}`}
                                type="button"
                                className="absolute -translate-x-1/2 rounded-full bg-transparent"
                                style={{
                                  left: `${valueToPercent(value)}%`,
                                  top: 0,
                                  width: 44,
                                  height: 70,
                                }}
                                onClick={() => setDwellTime(value)}
                                aria-label={`드웰 시간 ${value}초로 설정`}
                              />
                            ))}
                          </div>

                          {dwellOptions.map((value) => (
                            <button
                              key={value}
                              type="button"
                              onClick={() => setDwellTime(value)}
                              className="absolute z-10 -translate-x-1/2"
                              style={{ left: `${valueToPercent(value)}%`, bottom: 0 }}
                              aria-label={`드웰 시간 ${value}초로 설정`}
                              aria-pressed={dwellTime === value}
                            >
                              <span
                                className="text-xl font-bold tabular-nums"
                                style={{ color: dwellTime === value ? "#1d4ed8" : "#374151" }}
                              >
                                {value}
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="mt-8 text-center">
                        <hr className="mb-4 border-t border-black" />
                        <button className="text-2xl font-medium" style={{ color: "#d22916" }}>
                          캘리브레이션 다시 하기
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* 아이마우스 사용법 */}
                <div className="py-8">
                  <button
                    onClick={() => router.push("/eye-mouse-guide")}
                    className="flex w-full items-center gap-8"
                  >
                    <Image
                      src="/images/question-icon.png"
                      alt="도움말"
                      width={54}
                      height={54}
                      style={{ width: 54, height: "auto" }}
                    />
                    <span className="text-3xl font-semibold text-foreground">
                      아이마우스 사용법
                    </span>
                  </button>
                </div>

                {/* 화면 설정 */}
                <div className="py-8">
                  <button
                    onClick={() => toggleSection("display")}
                    className="flex w-full items-center gap-8"
                  >
                    <Image
                      src="/images/display-icon.png"
                      alt="화면 설정"
                      width={54}
                      height={54}
                      style={{ width: 54, height: "auto" }}
                    />
                    <span className="text-3xl font-semibold text-foreground">
                      화면 설정
                    </span>
                  </button>

                  {expandedSection === "display" && (
                    <div className="mt-8 flex items-center justify-between pl-20 pr-4">
                      <span className="text-2xl text-gray-600">
                        다크모드
                      </span>

                      <button
                        onClick={() => setDarkMode(!darkMode)}
                        className={`relative h-12 w-24 rounded-full transition-colors ${
                          darkMode ? "bg-blue-500" : "bg-gray-300"
                        }`}
                      >
                        <span
                          className={`absolute top-1.5 h-9 w-9 rounded-full bg-white shadow-md transition-transform ${
                            darkMode ? "left-13" : "left-1.5"
                          }`}
                          style={{
                            left: darkMode ? 54 : 6,
                          }}
                        />
                      </button>
                    </div>
                  )}
                </div>

                {/* 마우스 포인터 설정 */}
                <div className="py-8">
                  <button
                    onClick={() => toggleSection("pointer")}
                    className="flex w-full items-center gap-8"
                  >
                    <Image
                      src="/images/pointer-icon.png"
                      alt="포인터 설정"
                      width={54}
                      height={54}
                      style={{ width: 54, height: "auto" }}
                    />
                    <span className="text-3xl font-semibold text-foreground">
                      마우스 포인터 설정
                    </span>
                  </button>

                  {expandedSection === "pointer" && (
                    <div className="mt-8 rounded-2xl bg-gray-100 p-8">
                      <div className="flex items-center justify-center gap-14">
                        {pointerColors.map((pointer) => (
                          <div key={pointer.id} className="flex flex-col items-center gap-3">
                            <button
                              onClick={() => setPointerColor(pointer.id)}
                              className="relative flex h-16 w-16 items-center justify-center rounded-full transition-all"
                              style={{ backgroundColor: pointer.color }}
                            >
                              {pointerColor === pointer.id && (
                                <div
                                  className="absolute -inset-3 rounded-full border-4"
                                  style={{ borderColor: pointer.color }}
                                />
                              )}
                            </button>

                            {pointerColor === pointer.id && (
                              <span className="text-lg text-gray-600">
                                {pointer.name}
                              </span>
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