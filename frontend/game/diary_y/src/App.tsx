import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Send, Keyboard } from 'lucide-react';
import StarBackground from './components/StarBackground';
import KoreanKeyboard from './components/KoreanKeyboard';
import DwellPieProgress from './components/DwellPieProgress';
import { AppScreen, DiaryData, Emotion } from './types';
import { useGazeCursor } from '../../../contexts/gaze-cursor-context'; // ✅ 추가

const EMOTION_COLORS: Record<Emotion, string> = {
  '행복': '#facc15',
  '평범': '#ffffff',
  '피곤': '#a855f7',
  '짜증': '#ef4444',
  '슬픔': '#3b82f6',
};

const SparkleStar = ({ color, size = 24, className = "" }: { color: string; size?: number; className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M12 0C12 6 18 12 24 12C18 12 12 18 12 24C12 18 6 12 0 12C6 12 12 6 12 0Z" fill={color} />
  </svg>
);

export default function App() {
  const { normalizedGaze, sendToGazeServer } = useGazeCursor() // ✅ 추가
  const [screen, setScreen] = useState<AppScreen>('start');
  const [diaryData, setDiaryData] = useState<DiaryData>({
    food: '',
    emotion: null,
    moment: null,
  });
  const [isCustomMoment, setIsCustomMoment] = useState(false);
  const [showKeyboard, setShowKeyboard] = useState(false);
  const [activeField, setActiveField] = useState<'food' | 'moment' | null>(null);
  const [composing, setComposing] = useState("");

  useEffect(() => {
    if (screen === 'orbit') {
      const timer = setTimeout(() => {
        setScreen('start');
        setDiaryData({ food: '', emotion: null, moment: null });
      }, 6500);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  const handleStart = () => {
    setScreen('diary');
  };

  const openKeyboard = (field: 'food' | 'moment') => {
    setActiveField(field);
    setShowKeyboard(true);
  };

  const handleSubmit = () => {
    if (!diaryData.food || !diaryData.emotion || !diaryData.moment) {
      alert('모든 질문에 답해주세요!');
      return;
    }
    setScreen('transforming');
    setTimeout(() => {
      setScreen('orbit');
    }, 3000);
  };

  const handleNext = () => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'GAME_NEXT', game: 'diary_y' }, '*');
    }
    window.dispatchEvent(new CustomEvent('game-next'));
  };
  const handleSendSample = useCallback((targetX: number, targetY: number, gazeX: number, gazeY: number) => {
    if (screen === 'orbit') return  // ✅ orbit 화면에서는 전송 안 함
    sendToGazeServer({
      type: "game_calibration_sample",
      pred_x: gazeX,
      pred_y: gazeY,
      target_x: targetX,
      target_y: targetY,
    })
  }, [sendToGazeServer, screen])

  return (
    <div
      className="relative min-h-screen w-full flex items-center justify-center font-sans text-white overflow-hidden"
    >
      <StarBackground />

      <AnimatePresence mode="wait">
        {screen === 'start' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center z-10"
          >
            <motion.h1
              className="memoment-title text-4xl md:text-5xl font-medium mb-12 tracking-widest text-white/90"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              오늘 하루는 어떠셨나요?
            </motion.h1>
            <DwellPieProgress
              onDwellComplete={handleStart}
              size={52}
              className="mx-auto block"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(255,255,255,0.2)" }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-lg tracking-widest hover:bg-white/10 transition-all flex items-center gap-3 mx-auto"
              >
                기록 시작하기 <ChevronRight size={20} />
              </motion.button>
            </DwellPieProgress>
          </motion.div>
        )}

        {screen === 'diary' && (
          <motion.div
            key="diary"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0,
              x: 0,
              y: 0,
              filter: 'blur(20px)',
              transition: { duration: 0.8, ease: "backIn" }
            }}
            className="z-10 w-full max-w-2xl px-6"
          >
            <div className="bg-white/10 backdrop-blur-xl text-blue-50 p-8 md:p-12 rounded-2xl shadow-2xl border border-white/20 relative overflow-hidden">
              <div className="absolute -top-24 -left-24 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl" />
              <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl" />

              <h2 className="memoment-title text-3xl font-medium mb-8 border-b border-blue-500/20 pb-4 text-blue-300 tracking-widest">
                나의 작은 기록
              </h2>

              <div className="space-y-10">
                {/* Q1 */}
                <section>
                  <label className="block text-lg font-medium mb-3 text-blue-200">
                    Q1. 오늘 가장 기억에 남는 음식은?
                  </label>
                  <div className="relative">
                    <DwellPieProgress
                      className="w-full block"
                      size={44}
                      onDwellComplete={() => openKeyboard('food')}
                    >
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.01 }}
                        className="w-full bg-white/5 border-b-2 border-blue-500/30 p-3 cursor-pointer hover:border-blue-400 transition-colors text-lg flex items-center justify-between"
                      >
                        <span className={diaryData.food || (activeField === 'food' && composing) ? 'text-white' : 'text-blue-300/50'}>
                          {diaryData.food}
                          {activeField === 'food' && (
                            <span className="text-blue-400 border-b border-blue-400">{composing}</span>
                          )}
                          {!diaryData.food && activeField !== 'food' && "음식 이름을 입력하세요..."}
                        </span>
                        <Keyboard size={20} className="text-blue-400" />
                      </motion.button>
                    </DwellPieProgress>
                  </div>
                </section>

                {/* Q2 */}
                <section>
                  <label className="block text-lg font-medium mb-4 text-blue-200">
                    Q2. 오늘 가장 많이 느낀 감정은?
                  </label>
                  <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                    {(['행복', '평범', '피곤', '짜증', '슬픔'] as Emotion[]).map((emotion) => (
                      <DwellPieProgress
                        key={emotion}
                        className="w-full"
                        size={40}
                        onDwellComplete={() => setDiaryData(prev => ({ ...prev, emotion }))}
                      >
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.05, y: -2 }}
                          whileTap={{ scale: 0.95 }}
                          className={`
                            w-full py-3 rounded-lg border transition-all flex flex-col items-center gap-1
                            ${diaryData.emotion === emotion
                              ? 'bg-blue-600 text-white border-blue-400 shadow-lg shadow-blue-500/20'
                              : 'bg-white/5 text-blue-200 border-blue-500/20 hover:border-blue-400'}
                          `}
                        >
                          <span className="text-xl">
                            {emotion === '행복' && '😊'}
                            {emotion === '평범' && '😐'}
                            {emotion === '피곤' && '😴'}
                            {emotion === '짜증' && '😡'}
                            {emotion === '슬픔' && '😢'}
                          </span>
                          <span className="text-sm font-medium">{emotion}</span>
                        </motion.button>
                      </DwellPieProgress>
                    ))}
                  </div>
                </section>

                {/* Q3 */}
                <section>
                  <label className="block text-lg font-medium mb-4 text-blue-200">
                    Q3. 오늘 가장 기억에 남는 순간은?
                  </label>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {['학교', '공부', '운동', '친구', '휴식'].map((moment) => (
                      <DwellPieProgress
                        key={moment}
                        size={36}
                        onDwellComplete={() => {
                          setDiaryData(prev => ({ ...prev, moment }));
                          setIsCustomMoment(false);
                        }}
                      >
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className={`
                            px-4 py-2 rounded-full border transition-all
                            ${diaryData.moment === moment && !isCustomMoment
                              ? 'bg-blue-600 text-white border-blue-400 shadow-md'
                              : 'bg-white/5 text-blue-200 border-blue-500/20 hover:border-blue-400'}
                          `}
                        >
                          {moment}
                        </motion.button>
                      </DwellPieProgress>
                    ))}
                    <DwellPieProgress size={36} onDwellComplete={() => setIsCustomMoment(true)}>
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`
                          px-4 py-2 rounded-full border transition-all
                          ${isCustomMoment ? 'bg-blue-600 text-white border-blue-400' : 'bg-white/5 text-blue-200 border-blue-500/20 hover:border-blue-400'}
                        `}
                      >
                        직접 입력
                      </motion.button>
                    </DwellPieProgress>
                  </div>
                  {isCustomMoment && (
                    <DwellPieProgress
                      className="w-full block"
                      size={44}
                      onDwellComplete={() => openKeyboard('moment')}
                    >
                      <motion.button
                        type="button"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="w-full bg-white/5 border-b-2 border-blue-500/30 p-2 cursor-pointer hover:border-blue-400 transition-colors text-white"
                      >
                        {diaryData.moment}
                        {activeField === 'moment' && (
                          <span className="text-blue-400 border-b border-blue-400">{composing}</span>
                        )}
                        {!diaryData.moment && activeField !== 'moment' && "순간을 기록하세요..."}
                      </motion.button>
                    </DwellPieProgress>
                  )}
                </section>
              </div>

              <div className="mt-12 flex justify-center">
                <DwellPieProgress onDwellComplete={handleSubmit} size={52}>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05, backgroundColor: '#2563eb' }}
                    whileTap={{ scale: 0.95 }}
                    className="px-12 py-4 bg-blue-600 text-white rounded-full font-medium tracking-widest flex items-center gap-3 shadow-xl shadow-blue-900/40"
                  >
                    기록 완료하기 <Send size={18} />
                  </motion.button>
                </DwellPieProgress>
              </div>
            </div>
          </motion.div>
        )}

        {screen === 'transforming' && (
          <motion.div
            key="transforming"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="z-20 relative flex items-center justify-center"
          >
            <div className="relative w-0 h-0">
              {Array.from({ length: 100 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    backgroundColor: diaryData.emotion ? EMOTION_COLORS[diaryData.emotion] : '#fff',
                    width: Math.random() * 4 + 1,
                    height: Math.random() * 4 + 1,
                    boxShadow: `0 0 10px ${diaryData.emotion ? EMOTION_COLORS[diaryData.emotion] : '#fff'}`,
                  }}
                  initial={{
                    x: (Math.random() - 0.5) * 1200,
                    y: (Math.random() - 0.5) * 1200,
                    opacity: 0,
                    scale: 1
                  }}
                  animate={{
                    x: 0,
                    y: 0,
                    opacity: [0, 1, 1, 0],
                    scale: [1, 2, 0.5, 0],
                  }}
                  transition={{
                    duration: 2.5,
                    delay: Math.random() * 0.5,
                    ease: "circIn"
                  }}
                />
              ))}

              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full blur-md"
                style={{
                  backgroundColor: diaryData.emotion ? EMOTION_COLORS[diaryData.emotion] : '#fff',
                }}
                initial={{ width: 0, height: 0, opacity: 0 }}
                animate={{
                  width: [0, 300, 60],
                  height: [0, 300, 60],
                  opacity: [0, 1, 1],
                  filter: ['blur(20px)', 'blur(60px)', 'blur(10px)']
                }}
                transition={{ duration: 3, ease: "easeInOut" }}
              />

              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white z-40"
                initial={{ width: 0, height: 0, opacity: 0 }}
                animate={{
                  width: [0, 1000, 0],
                  height: [0, 1000, 0],
                  opacity: [0, 1, 0]
                }}
                transition={{ delay: 2.8, duration: 0.4 }}
              />

              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full z-30"
                style={{
                  backgroundColor: diaryData.emotion ? EMOTION_COLORS[diaryData.emotion] : '#fff',
                  boxShadow: `0 0 30px ${diaryData.emotion ? EMOTION_COLORS[diaryData.emotion] : '#fff'}`,
                }}
                initial={{ width: 0, height: 0 }}
                animate={{ width: 16, height: 16 }}
                transition={{ delay: 2.5, duration: 0.5 }}
              />
            </div>
          </motion.div>
        )}

        {screen === 'orbit' && (
          <motion.div
            key="orbit"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="z-10 w-full h-full absolute inset-0 flex items-center justify-center"
          >
            <div className="relative w-[400px] h-[400px]">
              <motion.div
                className="absolute z-30"
                style={{
                  top: '50%',
                  left: '50%',
                  marginTop: -6,
                  marginLeft: -6,
                }}
                key="orbit-rotation"
                animate={{
                  rotate: 360,
                  opacity: [1, 1, 0],
                }}
                transition={{
                  rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                  opacity: { duration: 1, delay: 5, ease: "easeOut" }
                }}
              >
                <div style={{ transform: 'translateX(200px)' }}>
                  <motion.div
                    className="relative"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <SparkleStar
                      color={diaryData.emotion ? EMOTION_COLORS[diaryData.emotion] : '#fff'}
                      size={24}
                      className="drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                    />
                    <div
                      className="absolute inset-[-12px] rounded-full blur-xl opacity-40"
                      style={{
                        backgroundColor: diaryData.emotion ? EMOTION_COLORS[diaryData.emotion] : '#fff',
                      }}
                    />
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute top-[450px] left-1/2 -translate-x-1/2 text-center w-full"
              >
                <p className="text-white/60 text-sm tracking-widest uppercase mb-2">당신의 기록이 별이 되었습니다</p>

                <DwellPieProgress
                  className="mt-8 inline-block"
                  size={44}
                  onDwellComplete={() => {
                    setScreen('start');
                    setDiaryData({ food: '', emotion: null, moment: null });
                  }}
                >
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 rounded-full border border-white/20 text-sm hover:bg-white/5 transition-colors"
                  >
                    다시 기록하기
                  </motion.button>
                </DwellPieProgress>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard Overlay */}
      <AnimatePresence>
        {showKeyboard && (
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
          >
            <div className="relative">
              <KoreanKeyboard
                activeField={activeField}
                typedText={activeField === 'food' ? diaryData.food : diaryData.moment || ''}
                setTypedText={(text) => {
                  if (typeof text === 'function') {
                    setDiaryData(prev => {
                      const currentVal = activeField === 'food' ? prev.food : (prev.moment || '');
                      const newVal = text(currentVal);
                      return activeField === 'food'
                        ? { ...prev, food: newVal }
                        : { ...prev, moment: newVal };
                    });
                  } else {
                    setDiaryData(prev => activeField === 'food'
                      ? { ...prev, food: text }
                      : { ...prev, moment: text }
                    );
                  }
                }}
                onComposingChange={setComposing}
                onClose={() => {
                  setShowKeyboard(false);
                  setActiveField(null);
                  setComposing("");
                }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Info */}
      <div className="fixed bottom-6 left-6 text-white/20 text-xs tracking-tighter pointer-events-none uppercase">
        Stellar Diary System v1.0 // Calibration Simulation
      </div>

      {/* Overlay assets */}
      <div className="fixed top-10 left-20 z-0 pointer-events-none">
        <div className="relative">
          <img
            src="/assets/other_sign.png"
            alt="시간 및 타이틀 구름 표지"
            className="block w-[250px] h-auto"
            draggable={false}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight -translate-y-0">
            <p className="diary-sign-text text-white text-[35px]" style={{ fontFamily: 'MemomentKkukkukk' }}>20:00</p>
            <p className="diary-sign-text text-[#E9F2C7] text-[40px] mt-2" style={{ fontFamily: 'MemomentKkukkukk' }}>일기 쓰기</p>
          </div>
          <style>{`
            @font-face {
              font-family: 'Griun';
              src: url('/assets/Griun_Myoeunddobak-Rg.ttf') format('truetype');
              font-weight: normal;
              font-style: normal;
            }
            @font-face {
              font-family: 'MemomentKkukkukk';
              src: url('/assets/MemomentKkukkukk.ttf') format('truetype');
              font-weight: normal;
              font-style: normal;
            }
            .cake-sign-text {
              font-family: 'Griun', sans-serif;
              text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
              white-space: nowrap;
            }
            .memoment-title {
              font-family: 'MemomentKkukkukk', sans-serif;
            }
          `}</style>
          <img
            src="/assets/diary_time.png"
            alt="일기 타이머 캐릭터"
            className="absolute top-[-5px] left-[-20px] w-[76px] h-auto"
            draggable={false}
          />
        </div>
      </div>

      {/* 다음 버튼 - 오른쪽 하단 고정 */}
      <div
        style={{
          position: 'fixed',
          right: '16px',
          bottom: '16px',
          zIndex: 40,
        }}
      >
        <DwellPieProgress
          onDwellComplete={handleNext}
          size={56}
          className="border-0 bg-transparent p-0"
          role="button"
          aria-label="다음"
        >
          <img
            src="/assets/diary_next.png"
            alt="다음 캐릭터"
            className="block w-[200px] h-auto"
            draggable={false}
          />
        </DwellPieProgress>
      </div>

      <style>{`
        @font-face {
          font-family: 'GriunMyoeunddobak';
          src: url('/assets/Griun_Myoeunddobak-Rg.ttf') format('truetype');
          font-weight: 400;
          font-style: normal;
        }
        .diary-sign-text {
          font-family: 'GriunMyoeunddobak', sans-serif;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
          white-space: nowrap;
        }
      `}</style>
    </div>
  );
}
