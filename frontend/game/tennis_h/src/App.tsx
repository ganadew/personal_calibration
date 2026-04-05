/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useGazeCursor } from '../../../contexts/gaze-cursor-context';
import { useSettings } from '../../../contexts/settings-context';
import { useEffect, useRef, useState } from 'react';
import TennisGame from './components/TennisGame';

function DwellNextButton({ onActivate }: { onActivate: () => void }) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const { normalizedGaze } = useGazeCursor();
  const { dwellTime } = useSettings();
  const dwellMs = Math.max(200, Math.round((Number(dwellTime) || 2) * 1000));

  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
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
        const x = g.x * window.innerWidth;
        const y = g.y * window.innerHeight;
        const pad = 14;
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
      aria-label="다음"
      className="absolute right-6 bottom-1 z-40 bg-transparent border-0 p-0 cursor-pointer"
    >
      <div className="relative">
        <img
          src="/assets/tennis_next.png"
          alt="다음 캐릭터"
          className="block w-[170px] h-auto relative z-10"
          draggable={false}
        />
        {progress > 0 && (
          <svg
            className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 -rotate-90 pointer-events-none"
            width="64"
            height="64"
            viewBox="0 0 100 100"
          >
            <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(59,130,246,0.25)" strokeWidth="8" />
            <circle
              cx="50"
              cy="50"
              r="42"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={263.89}
              strokeDashoffset={263.89 * (1 - progress)}
            />
          </svg>
        )}
      </div>
    </button>
  );
}

export default function App() {
  const handleNext = () => {
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'GAME_NEXT', game: 'tennis_h' }, '*');
    }
    window.dispatchEvent(new CustomEvent('game-next'));
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-white font-sans">
      <div className="tennis-guide-text absolute top-[60px] w-full text-center pointer-events-none text-[#2c3e50] text-[35px] font-[800] z-10">
        타겟을 클릭하여 공을 받아치세요!
      </div>

      <div className="absolute top-8 left-30 z-40 pointer-events-none">
        <div className="relative">
          <img
            src="/assets/tennis_sign.png"
            alt="시간 및 타이틀 구름 표지"
            className="block w-[230px] h-auto"
            draggable={false}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight -translate-y-1">
            <p className="tennis-sign-text text-black text-[32px]">12:00</p>
            <p className="tennis-sign-text text-[#0274FF] text-[35px] mt-2">종수와 테니스</p>
          </div>
          <img
            src="/assets/tennis_time.png"
            alt="테니스 타이머 캐릭터"
            className="absolute top-[-5px] left-[-30px] w-[76px] h-auto"
            draggable={false}
          />
        </div>
      </div>

      <TennisGame />

      <DwellNextButton onActivate={handleNext} />

      <style>{`
        @font-face {
          font-family: 'MemomentKkukkukk';
          src: url('/assets/MemomentKkukkukk.ttf') format('truetype');
          font-weight: 400;
          font-style: normal;
        }
        @font-face {
          font-family: 'MemomentKkukkukk';
          src: url('/assets/MemomentKkukkukk.ttf') format('truetype');
          font-weight: 400;
          font-style: normal;
        }

        .tennis-guide-text {
          font-family: 'MemomentKkukkukk', sans-serif;
        }

        .tennis-sign-text {
          font-family: 'MemomentKkukkukk', sans-serif;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
          white-space: nowrap;
        }
      `}</style>
    </div>
  );
}
