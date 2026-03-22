/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import TennisGame from './components/TennisGame';

export default function App() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-white font-sans">
      <div className="absolute top-[30px] w-full text-center pointer-events-none text-[#2c3e50] text-[24px] font-[800] [text-shadow:0_2px_4px_rgba(255,255,255,0.8)] z-10">
        타겟을 클릭하여 공을 받아치세요!
      </div>
      <TennisGame />
    </div>
  );
}
