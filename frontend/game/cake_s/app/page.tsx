'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { GameScene } from '../lib/GameScene';
import { GameState, IngredientType } from '../lib/constants';
import { motion, AnimatePresence } from 'motion/react';

const INGREDIENT_ICONS: Record<IngredientType, string> = {
  [IngredientType.STRAWBERRY]: '/assets/strawberry.png',
  [IngredientType.BLUEBERRY]: '/assets/blueberry.png',
  [IngredientType.MUSCAT]: '/assets/grape.png',
  [IngredientType.CREAM_VANILLA]: '/assets/white_cream.png',
  [IngredientType.CREAM_CHOCO]: '/assets/brown_cream.png',
  [IngredientType.CREAM_STRAWBERRY]: '/assets/red_cream.png',
  [IngredientType.CREAM_BLUEBERRY]: '/assets/yellow_cream.png',
  [IngredientType.CHOCO_PLATE]: '/assets/white_cream.png',
};

// 멘트 → PNG 경로 매핑
const PLATE_IMAGE_MAP: Record<string, string> = {
  '생일 축하해!': '/assets/HBD_kor_deco.png',
  '오늘도 행복한 하루!': '/assets/THD_deco.png',
  'Happy Birthday!': '/assets/HBD_deco.png',
};

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameSceneRef = useRef<GameScene | null>(null);
  
  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [, setDwellProgress] = useState(0);
  const [selectedIngredient, setSelectedIngredient] = useState<IngredientType | null>(null);
  const [showChocoModal, setShowChocoModal] = useState(false);
  const [chocoText, setChocoText] = useState<string | null>(null);

  useEffect(() => {
    if (containerRef.current && !gameSceneRef.current) {
      gameSceneRef.current = new GameScene(
        containerRef.current,
        setGameState,
        setDwellProgress
      );
    }
    
    return () => {
      if (gameSceneRef.current) {
        gameSceneRef.current.dispose();
        gameSceneRef.current = null;
      }
    };
  }, []);

  const handleSelectIngredient = (type: IngredientType) => {
    if (gameSceneRef.current) {
      gameSceneRef.current.selectIngredient(type);
      setSelectedIngredient(type);
    }
  };

  const handleFinish = () => {
    setShowChocoModal(true);
  };

  const submitChocoPlate = () => {
    if (!chocoText) return;
    const imageUrl = PLATE_IMAGE_MAP[chocoText];
    if (!imageUrl) return;
    setShowChocoModal(false);
    if (gameSceneRef.current) {
      gameSceneRef.current.placeChocoPlate(imageUrl);
    }
  };

  const handleNext = () => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'GAME_NEXT', game: 'cake_s' }, '*');
    }
    window.dispatchEvent(new CustomEvent('game-next'));
  };

  const handleReset = () => {
    if (gameSceneRef.current) {
      gameSceneRef.current.reset();
      setSelectedIngredient(null);
      setChocoText(null);
    }
  };

  return (
    <main className="relative w-full h-screen overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: 'url(/assets/cake_backgraound.png)' }}
        aria-hidden
      />
      <div ref={containerRef} className="absolute inset-0 z-[1]" />
      
      {/* Top Status Bar */}
      {gameState === GameState.IDLE && (
        <div className="absolute top-0 left-0 w-full p-6 pointer-events-none z-[15] flex justify-center">
          <motion.div 
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-white/40"
          >
            <h1 className="text-xl font-serif text-amber-900 font-bold" style={{ fontFamily: 'MemomentKkukkukk' }} >
              재료를 선택하여 장식을 시작하세요
            </h1>
          </motion.div>
        </div>
      )}

      {/* Bottom Status Bar for Complete */}
      {gameState === GameState.COMPLETE && (
        <div className="absolute bottom-12 left-0 w-full pointer-events-none z-[15] flex justify-center">
          <motion.div 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white/80 backdrop-blur-md px-8 py-6 rounded-[2rem] shadow-2xl border border-white/40 flex flex-col items-center gap-5 pointer-events-auto"
          >
            <motion.h1 
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="text-2xl font-serif text-amber-900 font-bold" style={{ fontFamily: 'MemomentKkukkukk' }}
            >
              멋진 타르트 완성!
            </motion.h1>
            <button
              onClick={handleReset}
              className="px-22 py-3 bg-amber-200 hover:bg-amber-300 text-amber-900 font-bold text-base rounded-full transition-all shadow-md active:scale-95"
              style={{ fontFamily: 'MemomentKkukkukk' }}
            >
              다시 꾸미기
            </button>
          </motion.div>
        </div>
      )}

      {/* Ingredient UI Panel */}
      {gameState !== GameState.COMPLETE && (
        <motion.div 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-[20]"
        >
          <div className="bg-white/35 backdrop-blur-xl p-3 rounded-3xl shadow-lg border border-white/40 flex flex-col gap-3">
            
            {/* Fruits */}
            <div className="flex gap-2 items-center justify-center">
              <span className="text-lg font-bold text-amber-800 uppercase tracking-widest w-12 text-right" style={{ fontFamily: 'MemomentKkukkukk' }} >과일</span>
              <div className="h-10 w-px bg-amber-200 mx-1" />
              <IngredientBtn 
                name="딸기" 
                type={IngredientType.STRAWBERRY} 
                onClick={() => handleSelectIngredient(IngredientType.STRAWBERRY)} 
                active={selectedIngredient === IngredientType.STRAWBERRY}
              />
              <IngredientBtn 
                name="블루베리" 
                type={IngredientType.BLUEBERRY} 
                onClick={() => handleSelectIngredient(IngredientType.BLUEBERRY)} 
                active={selectedIngredient === IngredientType.BLUEBERRY}
              />
              <IngredientBtn 
                name="샤인머스캣" 
                type={IngredientType.MUSCAT} 
                onClick={() => handleSelectIngredient(IngredientType.MUSCAT)} 
                active={selectedIngredient === IngredientType.MUSCAT}
              />
            </div>

            {/* Creams */}
            <div className="flex gap-2 items-center justify-center">
              <span className="text-lg font-bold text-amber-800 uppercase tracking-widest w-12 text-right" style={{ fontFamily: 'MemomentKkukkukk' }} >크림</span>
              <div className="h-6 w-px bg-amber-200 mx-1" />
              <IngredientBtn 
                name="흰색 크림" 
                type={IngredientType.CREAM_VANILLA} 
                onClick={() => handleSelectIngredient(IngredientType.CREAM_VANILLA)} 
                active={selectedIngredient === IngredientType.CREAM_VANILLA}
              />
              <IngredientBtn 
                name="갈색 크림" 
                type={IngredientType.CREAM_CHOCO} 
                onClick={() => handleSelectIngredient(IngredientType.CREAM_CHOCO)} 
                active={selectedIngredient === IngredientType.CREAM_CHOCO}
              />
              <IngredientBtn 
                name="빨간 크림" 
                type={IngredientType.CREAM_STRAWBERRY} 
                onClick={() => handleSelectIngredient(IngredientType.CREAM_STRAWBERRY)} 
                active={selectedIngredient === IngredientType.CREAM_STRAWBERRY}
              />
              <IngredientBtn 
                name= "노란 크림" 
                type={IngredientType.CREAM_BLUEBERRY} 
                onClick={() => handleSelectIngredient(IngredientType.CREAM_BLUEBERRY)} 
                active={selectedIngredient === IngredientType.CREAM_BLUEBERRY}
              />
            </div>

            <div className="pt-2 border-t border-amber-100 flex justify-center">
            <button 
               onClick={handleFinish}
               className="px-8 py-2.5 bg-amber-800 hover:bg-amber-900 text-white font-medium rounded-full shadow-lg transition-all hover:scale-105 active:scale-95 text-lg"
               style={{ fontFamily: 'MemomentKkukkukk' }}
               >
             장식 완료하기
            </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Chocolate Plate Modal */}
      <AnimatePresence>
        {showChocoModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white p-8 rounded-3xl shadow-2xl max-w-md w-full"
            >
              <h2 className="text-2xl font-serif font-bold text-amber-900 mb-4" style={{ fontFamily: 'MemomentKkukkukk' }}>초콜릿 메시지 추가</h2>
              <p className="text-amber-800 mb-6" style={{ fontFamily: 'MemomentKkukkukk' }}>타르트에 꽂을 초콜릿 판 메시지를 선택해 주세요.</p>

              {/* 멘트 선택 버튼 3개 */}
              <div className="flex flex-col gap-3 mb-6">
                {Object.keys(PLATE_IMAGE_MAP).map((msg) => (
                  <button
                    key={msg}
                    onClick={() => setChocoText(msg)}
                    style={{ fontFamily: 'MemomentKkukkukk' }}
                    className={`w-full py-3 px-4 rounded-xl text-lg font-medium transition-all border-2
                      ${chocoText === msg
                        ? 'bg-amber-800 text-white border-amber-800 scale-[1.02] shadow-lg'
                        : 'bg-amber-50 text-amber-900 border-amber-200 hover:border-amber-400 hover:bg-amber-100'
                      }`}
                  >
                    {msg}
                  </button>
                ))}
              </div>
              
              <div className="flex gap-4">
                <button 
                  onClick={() => { setShowChocoModal(false); setChocoText(null); }}
                  className="flex-1 py-3 px-4 rounded-xl font-medium text-amber-800 bg-amber-100 hover:bg-amber-200 transition-colors"
                  style={{ fontFamily: 'MemomentKkukkukk' }}
                >
                  취소
                </button>
                <button 
                  onClick={submitChocoPlate}
                  disabled={!chocoText}
                  className={`flex-1 py-3 px-4 rounded-xl font-medium text-white transition-colors shadow-lg
                    ${chocoText
                      ? 'bg-amber-800 hover:bg-amber-900'
                      : 'bg-amber-300 cursor-not-allowed'
                    }`}
                  style={{ fontFamily: 'MemomentKkukkukk' }}
                >
                  판 올리기
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

     {/* 구름 PNG */}
<div className="absolute top-1 left-3 z-[12] pointer-events-none">
  <img
    src="/assets/cake_sign.png"
    alt="시간 및 타이틀 구름 표지"
    className="block w-[400px] h-auto"
    draggable={false}
  />
</div>

{/* 텍스트 (완전 독립) */}
<div className="absolute top-[90px] left-[126px] z-[13] pointer-events-none">
  <div className="flex flex-col items-center leading-tight">
    <p className="cake-sign-text text-[#a38777] text-[37px]">16:00</p>
    <p className="cake-sign-text text-[#6c402a] text-[40px] mt-2">타르트 만들기</p>
  </div>
</div>

<div className="absolute right-0 bottom-0 z-[40]">
  <DwellActionButton
    onActivate={handleNext}
    ariaLabel="다음"
    className="relative bg-transparent border-0 p-0 cursor-pointer"
    ringSize={78}
    ringClassName="z-30"
  >
    <img
      src="/assets/cake_next.png"
      alt="다음 캐릭터"
      className="block w-[500px] h-auto translate-x-[120px] relative z-20"
      draggable={false}
    />
  </DwellActionButton>
</div>

      <style jsx global>{`
        @font-face {
          font-family: 'MemomentKkukkukk';
          src: url('/assets/MemomentKkukkukk.ttf') format('truetype');
          font-weight: normal;
          font-style: normal;
        }

        .cake-sign-text {
          font-family: 'MemomentKkukkukk', sans-serif;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
          white-space: nowrap;
        }

        @font-face {
          font-family: 'Griun';
          src: url('/assets/Griun_Myoeunddobak-Rg.ttf') format('truetype');
          font-weight: normal;
          font-style: normal;
         }
      `}</style>
    </main>
  );
}

function DwellActionButton({
  onActivate,
  className,
  children,
  ariaLabel,
  ringSize = 56,
  ringClassName = '',
}: {
  onActivate: () => void;
  className?: string;
  children: ReactNode;
  ariaLabel: string;
  ringSize?: number;
  ringClassName?: string;
}) {
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const DWELL_MS = 1300;
  const circumference = 2 * Math.PI * 42;

  const reset = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setProgress(0);
  };

  const start = () => {
    if (timerRef.current) return;
    const startedAt = performance.now();
    timerRef.current = window.setInterval(() => {
      const ratio = Math.min((performance.now() - startedAt) / DWELL_MS, 1);
      setProgress(ratio);
      if (ratio >= 1) {
        reset();
        onActivate();
      }
    }, 33);
  };

  useEffect(() => {
    return () => reset();
  }, []);

  return (
    <button
      type="button"
      onClick={onActivate}
      onMouseEnter={start}
      onMouseLeave={reset}
      onPointerEnter={start}
      onPointerLeave={reset}
      aria-label={ariaLabel}
      className={className}
    >
      <div className="relative">
        {children}
        {progress > 0 && (
          <svg
            className={`pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 ${ringClassName}`}
            width={ringSize}
            height={ringSize}
            viewBox="0 0 100 100"
          >
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(59,130,246,0.28)" strokeWidth="8" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - progress)}
            />
          </svg>
        )}
      </div>
    </button>
  );
}

function IngredientBtn({ name, type, onClick, active }: { name: string, type: IngredientType, onClick: () => void, active: boolean }) {
  const src = INGREDIENT_ICONS[type];
  return (
    <DwellActionButton
      onActivate={onClick}
      ariaLabel={name}
      ringSize={52}
      className={`group relative w-16 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 bg-white/25 backdrop-blur-md ${active ? 'scale-110 shadow-xl ring-4 ring-amber-400 ring-offset-2 ring-offset-transparent' : 'hover:scale-105 shadow-md hover:shadow-lg border border-white/35'}`}
    >
      <img
        src={src}
        alt=""
        style={{
          width: '200px',
          height: '200px',
          objectFit: 'contain',
          position: 'absolute',
          zIndex: 10,
        }}
        className="pointer-events-none select-none"
        draggable={false}
      />
      <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap pointer-events-none z-50">
        {name}
      </div>
    </DwellActionButton>
  );
}