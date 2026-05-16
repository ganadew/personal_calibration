'use client';
import { GameProvider } from './GameProvider';
import { DwellProvider } from './DwellProvider';
import { TartScene } from './TartScene';
import { UI } from './UI';

export default function TartGame() {
  return (
    <GameProvider>
      <DwellProvider>
        <div className="relative w-full h-screen overflow-hidden font-sans">
          <TartScene />
          <UI />
        </div>
      </DwellProvider>
    </GameProvider>
  );
}
