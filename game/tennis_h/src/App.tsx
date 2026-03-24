/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import TennisGame from './components/TennisGame';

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
      <TennisGame />

      {/* Added overlay assets only; existing UI remains untouched */}
      <div className="absolute top-10 left-20 z-40 pointer-events-none">
        <div className="relative">
          <img
            src="/assets/tennis_sign.png"
            alt="시간 및 타이틀 구름 표지"
            className="block w-[250px] h-auto"
            draggable={false}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center leading-tight -translate-y-1">
            <p className="tennis-sign-text text-black text-[35px]">12:00</p>
            <p className="tennis-sign-text text-[#0274FF] text-[40px] mt-2">종수와 테니스</p>
          </div>
          <img
            src="/assets/tennis_time.png"
            alt="테니스 타이머 캐릭터"
            className="absolute top-[-5px] left-[-30px] w-[76px] h-auto"
            draggable={false}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={handleNext}
        aria-label="다음"
        className="absolute right-6 bottom-1 z-40 bg-transparent border-0 p-0 cursor-pointer"
      >
        <img
          src="/assets/tennis_next.png"
          alt="다음 캐릭터"
          className="block w-[170px] h-auto"
          draggable={false}
        />
      </button>

      <style>{`
        @font-face {
          font-family: 'GriunMyoeunddobak';
          src: url('/assets/Griun_Myoeunddobak-Rg.ttf') format('truetype');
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
          font-family: 'GriunMyoeunddobak', sans-serif;
          text-shadow: 0 1px 2px rgba(0, 0, 0, 0.35);
          white-space: nowrap;
        }
      `}</style>
    </div>
  );
}
