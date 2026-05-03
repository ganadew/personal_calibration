'use client';
import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { useGazeCursor } from '../../../contexts/gaze-cursor-context'; // ✅ 추가

interface DwellContextType {
  progress: number;
  startDwell: (action: () => void) => void;
  cancelDwell: () => void;
  cursorPos: { x: number; y: number };
  showParticles: boolean;
}

const DwellContext = createContext<DwellContextType | null>(null);

export const useDwellContext = () => {
  const ctx = useContext(DwellContext);
  if (!ctx) throw new Error('Missing DwellProvider');
  return ctx;
};

export const DwellProvider = ({ children }: { children: React.ReactNode }) => {
  const [progress, setProgress] = useState(0);
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [showParticles, setShowParticles] = useState(false);
  const { normalizedGaze, sendToGazeServer } = useGazeCursor(); // ✅ 추가
  const gazeRef = useRef(normalizedGaze); // ✅ 추가
  gazeRef.current = normalizedGaze; // ✅ 추가

  const dwellState = useRef({
    isDwelling: false,
    startTime: 0,
    startPos: { x: 0, y: 0 },
    action: null as (() => void) | null,
    animationFrame: 0
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      
      if (dwellState.current.isDwelling) {
        const dx = e.clientX - dwellState.current.startPos.x;
        const dy = e.clientY - dwellState.current.startPos.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist > 50) {
          dwellState.current.startPos = { x: e.clientX, y: e.clientY };
          dwellState.current.startTime = performance.now();
          setProgress(0);
        }
      }
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const startDwell = (action: () => void) => {
    if (dwellState.current.animationFrame) cancelAnimationFrame(dwellState.current.animationFrame);
    dwellState.current.isDwelling = true;
    dwellState.current.startTime = performance.now();
    dwellState.current.startPos = { ...cursorPos };
    dwellState.current.action = action;
    
    const loop = (time: number) => {
      if (!dwellState.current.isDwelling) return;
      
      const elapsed = time - dwellState.current.startTime;
      const currentProgress = Math.min(elapsed / 2000, 1);
      setProgress(currentProgress);
      
      if (currentProgress >= 1) {
        dwellState.current.isDwelling = false;
        setProgress(0);
        
        // ✅ 캘리브레이션 샘플 전송
        const currentGaze = gazeRef.current;
        const dwellPos = dwellState.current.startPos;
        if (currentGaze) {
          sendToGazeServer({
            type: "game_calibration_sample",
            pred_x: currentGaze.x,
            pred_y: currentGaze.y,
            target_x: dwellPos.x / window.innerWidth,
            target_y: dwellPos.y / window.innerHeight,
          });
        }

        setShowParticles(true);
        setTimeout(() => setShowParticles(false), 500);

        if (dwellState.current.action) dwellState.current.action();
      } else {
        dwellState.current.animationFrame = requestAnimationFrame(loop);
      }
    };
    dwellState.current.animationFrame = requestAnimationFrame(loop);
  };

  const cancelDwell = () => {
    dwellState.current.isDwelling = false;
    setProgress(0);
    if (dwellState.current.animationFrame) cancelAnimationFrame(dwellState.current.animationFrame);
  };

  return (
    <DwellContext.Provider value={{ progress, startDwell, cancelDwell, cursorPos, showParticles }}>
      {children}
      <CursorOverlay progress={progress} cursorPos={cursorPos} showParticles={showParticles} />
    </DwellContext.Provider>
  );
};

const CursorOverlay = ({ progress, cursorPos, showParticles }: { progress: number, cursorPos: {x: number, y: number}, showParticles: boolean }) => {
  if (cursorPos.x === -100) return null;
  
  return (
    <div 
      className="pointer-events-none fixed top-0 left-0 z-50 flex items-center justify-center transition-opacity duration-100"
      style={{ 
        transform: `translate(${cursorPos.x}px, ${cursorPos.y}px) translate(-50%, -50%)`,
        width: '80px', height: '80px'
      }}
    >
      <div className="absolute w-full h-full rounded-full border-4 border-white/30 shadow-sm" />
      
      <svg className="absolute w-full h-full -rotate-90 drop-shadow-md" viewBox="0 0 100 100">
        <circle 
          cx="50" cy="50" r="46" 
          fill="none" 
          stroke="#F27D26" 
          strokeWidth="8" 
          strokeDasharray="289" 
          strokeDashoffset={289 - (289 * progress)}
          strokeLinecap="round"
          className="transition-all duration-75 ease-linear"
        />
      </svg>
      
      <div className="w-3 h-3 bg-white rounded-full shadow-lg" />

      {showParticles && (
        <div className="absolute inset-0 flex items-center justify-center">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-orange-400 rounded-full animate-ping"
              style={{
                transform: `rotate(${i * 45}deg) translateY(-30px)`,
                animationDuration: '0.5s',
                animationFillMode: 'forwards'
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};