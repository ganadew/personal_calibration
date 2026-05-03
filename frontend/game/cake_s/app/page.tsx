'use client';

import {
  normalizedGazeToViewportPoint,
  useGazeCursor,
} from '../../../contexts/gaze-cursor-context';
import { useSettings } from '../../../contexts/settings-context';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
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

const PLATE_IMAGE_MAP: Record<string, string> = {
  '생일 축하해!': '/assets/HBD_kor_deco.png',
  '오늘도 행복한 하루!': '/assets/THD_deco.png',
  'Happy Birthday!': '/assets/HBD_deco.png',
};

const DEFAULT_CAKE_BG = '/assets/cake_backgraound.png';

const FRUIT_BG_MAP: Partial<Record<IngredientType, string>> = {
  [IngredientType.BLUEBERRY]: '/assets/c_b.jpg',
  [IngredientType.MUSCAT]: '/assets/c_g.jpg',
  [IngredientType.STRAWBERRY]: '/assets/c_s.jpg',
};

function creamCompositeBg(fruit: IngredientType): string | null {
  switch (fruit) {
    case IngredientType.BLUEBERRY:
      return '/assets/c_b_c.jpg';
    case IngredientType.MUSCAT:
      return '/assets/c_g_c.jpg';
    case IngredientType.STRAWBERRY:
      return '/assets/c_s_c.jpg';
    default:
      return null;
  }
}

function isFruitType(t: IngredientType): boolean {
  return (
    t === IngredientType.STRAWBERRY ||
    t === IngredientType.BLUEBERRY ||
    t === IngredientType.MUSCAT
  );
}

/** 3D 타 위 드웰 링(시선 배치용) — 재료 버튼 링은 IngredientBtn 의 DwellActionButton 에서 별도 조정 */
const RING_R = 42;
const RING_C = 2 * Math.PI * RING_R;

function DwellActionButton({
  onActivate,
  className = '',
  children,
  ariaLabel,
  ringSize = 44,
  ringStrokeWidth = 5,
  trackColor = 'rgba(59,130,246,0.22)',
  progressColor = '#3b82f6',
  ringContainerClassName,
  /** 설정의 dwellTime 대신 고정 ms (예: 다음 버튼 2초) */
  dwellMsOverride,
  disabled = false,
}: {
  onActivate: () => void;
  className?: string;
  children: ReactNode;
  ariaLabel: string;
  ringSize?: number;
  ringStrokeWidth?: number;
  trackColor?: string;
  progressColor?: string;
  /** 있으면 링을 이 래퍼 정중앙에 두고(다음 캐릭터 이미지 등), 버튼 히트는 전체 유지 */
  ringContainerClassName?: string;
  dwellMsOverride?: number;
  disabled?: boolean;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const { normalizedGaze } = useGazeCursor();
  const { dwellTime } = useSettings();
  const dwellMs =
    dwellMsOverride ??
    Math.max(200, Math.round((Number(dwellTime) || 2) * 1000));

  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);
  const pointerInsideRef = useRef(false);
  const gazeRef = useRef(normalizedGaze);
  gazeRef.current = normalizedGaze;
  const onActivateRef = useRef(onActivate);
  onActivateRef.current = onActivate;
  const dwellMsRef = useRef(dwellMs);
  dwellMsRef.current = dwellMs;
  const dwellStartRef = useRef<number | null>(null);

  const clearTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    dwellStartRef.current = null;
    setProgress(0);
  };

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const btn = btnRef.current;
      let gazeIn = false;
      const g = gazeRef.current;
      if (btn && g) {
        const r = btn.getBoundingClientRect();
        const { x, y } = normalizedGazeToViewportPoint(g);
        const pad = 10;
        gazeIn =
          x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad;
      }
      const active = pointerInsideRef.current || gazeIn;
      if (active) {
        if (!timerRef.current) {
          dwellStartRef.current = performance.now();
          timerRef.current = window.setInterval(() => {
            const start = dwellStartRef.current ?? performance.now();
            const ratio = Math.min((performance.now() - start) / dwellMsRef.current, 1);
            setProgress(ratio);
            if (ratio >= 1) {
              clearTimer();
              onActivateRef.current();
            }
          }, 33);
        }
      } else if (timerRef.current) {
        clearTimer();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimer();
    };
  }, []);

  const ringSvg = progress > 0 && (
    <svg
      className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 -rotate-90"
      width={ringSize}
      height={ringSize}
      viewBox="0 0 100 100"
    >
      <circle cx="50" cy="50" r={RING_R} fill="none" stroke={trackColor} strokeWidth={ringStrokeWidth} />
      <circle
        cx="50"
        cy="50"
        r={RING_R}
        fill="none"
        stroke={progressColor}
        strokeWidth={ringStrokeWidth}
        strokeLinecap="round"
        strokeDasharray={RING_C}
        strokeDashoffset={RING_C * (1 - progress)}
      />
    </svg>
  );

  const inner = ringContainerClassName ? (
    <div className={ringContainerClassName}>
      {children}
      {ringSvg}
    </div>
  ) : (
    <div className="relative">
      {children}
      {ringSvg}
    </div>
  );

  if (disabled) {
    return (
      <button
        type="button"
        disabled
        aria-disabled
        aria-label={ariaLabel}
        className={`${className} cursor-not-allowed opacity-45`}
      >
        {ringContainerClassName ? (
          <div className={ringContainerClassName}>{children}</div>
        ) : (
          <div className="relative">{children}</div>
        )}
      </button>
    );
  }

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={onActivate}
      onMouseEnter={() => {
        pointerInsideRef.current = true;
      }}
      onMouseLeave={() => {
        pointerInsideRef.current = false;
      }}
      onPointerEnter={() => {
        pointerInsideRef.current = true;
      }}
      onPointerLeave={() => {
        pointerInsideRef.current = false;
      }}
      aria-label={ariaLabel}
      className={className}
    >
      {inner}
    </button>
  );
}

export default function Home() {
  const { normalizedGaze } = useGazeCursor();
  const containerRef = useRef<HTMLDivElement>(null);
  const gameSceneRef = useRef<GameScene | null>(null);
  const gazeRef = useRef(normalizedGaze);
  gazeRef.current = normalizedGaze;
  const mouseRef = useRef({ x: 0, y: 0 });
  const pointerGetterRef = useRef(() => ({ x: 0, y: 0 }));

  const [gameState, setGameState] = useState<GameState>(GameState.IDLE);
  const [dwellOverlay, setDwellOverlay] = useState({ progress: 0, x: 0, y: 0 });
  const [selectedIngredient, setSelectedIngredient] = useState<IngredientType | null>(null);
  const [showChocoModal, setShowChocoModal] = useState(false);
  const [chocoText, setChocoText] = useState<string | null>(null);
  const [backgroundUrl, setBackgroundUrl] = useState(DEFAULT_CAKE_BG);
  const [fruitPickedOnce, setFruitPickedOnce] = useState(false);
  const [lastFruitForBg, setLastFruitForBg] = useState<IngredientType | null>(null);
  const [preDecorationComplete, setPreDecorationComplete] = useState(false);

  const onDwellProgress = useCallback((progress: number, cx?: number, cy?: number) => {
    setDwellOverlay((prev) => ({
      progress,
      x: cx ?? prev.x,
      y: cy ?? prev.y,
    }));
  }, []);

  pointerGetterRef.current = () => {
    const g = gazeRef.current;
    if (g) return normalizedGazeToViewportPoint(g);
    return mouseRef.current;
  };

  useEffect(() => {
    mouseRef.current = {
      x: typeof window !== 'undefined' ? window.innerWidth / 2 : 0,
      y: typeof window !== 'undefined' ? window.innerHeight / 2 : 0,
    };
    const onMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    if (!containerRef.current || gameSceneRef.current) return;
    const scene = new GameScene(
      containerRef.current,
      setGameState,
      onDwellProgress,
      () => pointerGetterRef.current()
    );
    scene.setDecoratingInteractionEnabled(false);
    gameSceneRef.current = scene;

    return () => {
      if (gameSceneRef.current) {
        gameSceneRef.current.dispose();
        gameSceneRef.current = null;
      }
    };
  }, [onDwellProgress]);

  useEffect(() => {
    gameSceneRef.current?.setDecoratingInteractionEnabled(preDecorationComplete);
  }, [preDecorationComplete]);

  const handleSelectIngredient = (type: IngredientType) => {
    if (!preDecorationComplete) {
      if (isFruitType(type)) {
        setFruitPickedOnce(true);
        setLastFruitForBg(type);
        const url = FRUIT_BG_MAP[type];
        if (url) setBackgroundUrl(url);
      } else if (
        type === IngredientType.CREAM_BLUEBERRY &&
        fruitPickedOnce &&
        lastFruitForBg !== null
      ) {
        const composite = creamCompositeBg(lastFruitForBg);
        if (composite) setBackgroundUrl(composite);
      }
      setSelectedIngredient(type);
      return;
    }
    if (gameSceneRef.current) {
      gameSceneRef.current.selectIngredient(type);
      setSelectedIngredient(type);
    }
  };

  const handleFinish = () => {
    setPreDecorationComplete(true);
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
    }
    setSelectedIngredient(null);
    setChocoText(null);
    setFruitPickedOnce(false);
    setLastFruitForBg(null);
    setBackgroundUrl(DEFAULT_CAKE_BG);
    setPreDecorationComplete(false);
  };

  return (
    <main className="relative w-full h-screen overflow-hidden">
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat pointer-events-none transition-[background-image] duration-500"
        style={{ backgroundImage: `url(${backgroundUrl})` }}
        aria-hidden
      />
      <div
        ref={containerRef}
        className={`absolute inset-0 z-[1] transition-opacity duration-500 ${
          preDecorationComplete ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {(gameState === GameState.INGREDIENT_SELECTED || gameState === GameState.CREAM_SELECTED) &&
        dwellOverlay.progress > 0 && (
          <div
            className="pointer-events-none fixed z-[200]"
            style={{
              left: dwellOverlay.x,
              top: dwellOverlay.y,
              transform: 'translate(-50%, -50%)',
            }}
            aria-hidden
          >
            <svg
              className="-rotate-90"
              width={64}
              height={64}
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r={RING_R}
                fill="none"
                stroke="rgba(59,130,246,0.38)"
                strokeWidth="7"
              />
              <circle
                cx="50"
                cy="50"
                r={RING_R}
                fill="none"
                stroke="#2563eb"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={RING_C}
                strokeDashoffset={RING_C * (1 - dwellOverlay.progress)}
              />
            </svg>
          </div>
        )}

      {gameState === GameState.IDLE && !preDecorationComplete && (
        <div className="absolute top-0 left-0 w-full p-6 pointer-events-none z-[15] flex justify-center">
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-white/40"
          >
            <h1 className="text-2xl font-serif text-amber-900 font-bold" style={{ fontFamily: 'MemomentKkukkukk' }}>
              1. 과일 선택 &nbsp;&nbsp;&nbsp;&nbsp;2. 크림 선택
            </h1>
          </motion.div>
        </div>
      )}

      {gameState === GameState.COMPLETE && (
        <div className="absolute bottom-12 left-0 w-full pointer-events-none z-[15] flex justify-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white/80 backdrop-blur-md px-8 py-6 rounded-[2rem] shadow-2xl border border-white/40 flex flex-col items-center gap-5 pointer-events-auto"
          >
            <motion.h1
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="text-2xl font-serif text-amber-900 font-bold"
              style={{ fontFamily: 'MemomentKkukkukk' }}
            >
              멋진 타르트 완성!
            </motion.h1>
            <DwellActionButton
              onActivate={handleReset}
              ariaLabel="다시 꾸미기"
              ringSize={48}
              ringStrokeWidth={5}
              className="rounded-full border-0 bg-amber-200 px-22 py-3 text-amber-900 shadow-md transition-all hover:bg-amber-300 active:scale-95"
            >
              <span className="relative z-10 font-bold text-base" style={{ fontFamily: 'MemomentKkukkukk' }}>
                다시 꾸미기
              </span>
            </DwellActionButton>
          </motion.div>
        </div>
      )}

      {gameState !== GameState.COMPLETE && !preDecorationComplete && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-[20]"
        >
          <div className="bg-white/35 backdrop-blur-xl p-7 rounded-3xl shadow-lg border border-white/40 flex flex-col gap-5">
            <div className="flex gap-5 items-center justify-center">
              <span
                className="text-2xl font-bold text-amber-800 uppercase tracking-widest w-12 text-right"
                style={{ fontFamily: 'MemomentKkukkukk' }}
              >
                과일
              </span>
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

            <div className="flex gap-5 items-center justify-center">
              <span
                className="text-2xl font-bold text-amber-800 uppercase tracking-widest w-12 text-right"
                style={{ fontFamily: 'MemomentKkukkukk' }}
              >
                크림
              </span>
              <div className="h-6 w-px bg-amber-200 mx-1" />
              <IngredientBtn
                name="흰색 크림"
                type={IngredientType.CREAM_VANILLA}
                onClick={() => handleSelectIngredient(IngredientType.CREAM_VANILLA)}
                active={selectedIngredient === IngredientType.CREAM_VANILLA}
                disabled={!fruitPickedOnce}
              />
              <IngredientBtn
                name="갈색 크림"
                type={IngredientType.CREAM_CHOCO}
                onClick={() => handleSelectIngredient(IngredientType.CREAM_CHOCO)}
                active={selectedIngredient === IngredientType.CREAM_CHOCO}
                disabled={!fruitPickedOnce}
              />
              <IngredientBtn
                name="빨간 크림"
                type={IngredientType.CREAM_STRAWBERRY}
                onClick={() => handleSelectIngredient(IngredientType.CREAM_STRAWBERRY)}
                active={selectedIngredient === IngredientType.CREAM_STRAWBERRY}
                disabled={!fruitPickedOnce}
              />
              <IngredientBtn
                name="노란 크림"
                type={IngredientType.CREAM_BLUEBERRY}
                onClick={() => handleSelectIngredient(IngredientType.CREAM_BLUEBERRY)}
                active={selectedIngredient === IngredientType.CREAM_BLUEBERRY}
                disabled={!fruitPickedOnce}
              />
            </div>

            <div className="pt-3 border-t border-amber-100 flex justify-center">
              <DwellActionButton
                onActivate={handleFinish}
                ariaLabel="장식 완료하기"
                ringSize={50}
                ringStrokeWidth={6}
                className="rounded-full border-0 bg-amber-800 px-8 py-3 text-xl font-medium text-white shadow-lg transition-all hover:bg-amber-900 hover:scale-105 active:scale-95"
              >
                <span className="relative z-10" style={{ fontFamily: 'MemomentKkukkukk' }}>
                  장식 완료하기
                </span>
              </DwellActionButton>
            </div>
          </div>
        </motion.div>
      )}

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
              <h2 className="text-2xl font-serif font-bold text-amber-900 mb-4" style={{ fontFamily: 'MemomentKkukkukk' }}>
                초콜릿 메시지 추가
              </h2>
              <p className="text-amber-800 mb-6" style={{ fontFamily: 'MemomentKkukkukk' }}>
                타르트에 꽂을 초콜릿 판 메시지를 선택해 주세요.
              </p>

              <div className="flex flex-col gap-3 mb-6">
                {Object.keys(PLATE_IMAGE_MAP).map((msg) => (
                  <DwellActionButton
                    key={msg}
                    onActivate={() => setChocoText(msg)}
                    ariaLabel={msg}
                    ringSize={40}
                    ringStrokeWidth={4}
                    className={`w-full rounded-xl border-2 py-3 px-4 text-left text-lg font-medium transition-all
                      ${chocoText === msg
                        ? 'bg-amber-800 text-white border-amber-800 scale-[1.02] shadow-lg'
                        : 'bg-amber-50 text-amber-900 border-amber-200 hover:border-amber-400 hover:bg-amber-100'
                      }`}
                  >
                    <span className="relative z-10" style={{ fontFamily: 'MemomentKkukkukk' }}>
                      {msg}
                    </span>
                  </DwellActionButton>
                ))}
              </div>

              <div className="flex gap-4">
                <DwellActionButton
                  onActivate={() => {
                    setShowChocoModal(false);
                    setChocoText(null);
                    setPreDecorationComplete(false);
                  }}
                  ariaLabel="취소"
                  ringSize={40}
                  ringStrokeWidth={4}
                  className="flex-1 rounded-xl border-0 bg-amber-100 py-3 px-4 font-medium text-amber-800 transition-colors hover:bg-amber-200"
                >
                  <span className="relative z-10" style={{ fontFamily: 'MemomentKkukkukk' }}>
                    취소
                  </span>
                </DwellActionButton>
                <DwellActionButton
                  onActivate={() => {
                    if (chocoText) submitChocoPlate();
                  }}
                  ariaLabel="판 올리기"
                  ringSize={40}
                  ringStrokeWidth={4}
                  className={`flex-1 rounded-xl border-0 py-3 px-4 font-medium text-white shadow-lg transition-colors
                    ${chocoText ? 'bg-amber-800 hover:bg-amber-900' : 'bg-amber-300 cursor-not-allowed'}`}
                >
                  <span className="relative z-10" style={{ fontFamily: 'MemomentKkukkukk' }}>
                    판 올리기
                  </span>
                </DwellActionButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute top-1 left-3 z-[12] pointer-events-none">
        <img
          src="/assets/cake_sign.png"
          alt="시간 및 타이틀 구름 표지"
          className="block w-[400px] h-auto"
          draggable={false}
        />
      </div>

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
          ringSize={56}
          ringStrokeWidth={5}
          dwellMsOverride={2000}
          ringContainerClassName="relative inline-block translate-x-[120px]"
          className="relative bg-transparent border-0 p-0 cursor-pointer"
        >
          <img
            src="/assets/cake_next.png"
            alt="다음 캐릭터"
            className="relative z-20 block w-[500px] h-auto pointer-events-none"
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

function IngredientBtn({
  name,
  type,
  onClick,
  active,
  disabled = false,
}: {
  name: string;
  type: IngredientType;
  onClick: () => void;
  active: boolean;
  disabled?: boolean;
}) {
  const src = INGREDIENT_ICONS[type];
  return (
    <DwellActionButton
      onActivate={onClick}
      disabled={disabled}
      ariaLabel={name}
      ringSize={56}
      ringStrokeWidth={6}
      trackColor="rgba(37,99,235,0.35)"
      progressColor="#2563eb"
      className={`group relative flex h-16 w-22 shrink-0 items-center justify-center overflow-visible rounded-2xl transition-all duration-300 bg-white/25 backdrop-blur-md ${
        active
          ? 'scale-110 shadow-xl ring-4 ring-amber-400 ring-offset-2 ring-offset-transparent'
          : 'hover:scale-105 shadow-md hover:shadow-lg border border-white/35'
      }`}
    >
      <img
        src={src}
        alt=""
        className="pointer-events-none relative z-10 h-50 w-50 select-none object-contain"
        draggable={false}
      />
      <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap pointer-events-none z-50">
        {name}
      </div>
    </DwellActionButton>
  );
}
