import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';

interface DwellPieProgressProps {
  id: string;
  gaze?: { x: number; y: number } | null;
  blocked?: boolean;
  onDwellActive?: (id: string) => void;
  onDwellInactive?: (id: string) => void;
  onDwellComplete?: () => void;
  onDwellCompleteWithRect?: (rect: DOMRect) => void;
  size?: number;
  duration?: number;
  color?: string;
  children: React.ReactNode;
}

const DwellPieProgress: React.FC<DwellPieProgressProps> = ({
  id,
  blocked,
  onDwellActive,
  onDwellInactive,
  onDwellComplete,
  onDwellCompleteWithRect,
  size = 60,
  duration = 1500,
  color = "#0566FF",
  children
}) => {
  const [progress, setProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleComplete = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    onDwellComplete?.();
    if (onDwellCompleteWithRect && containerRef.current) {
      onDwellCompleteWithRect(containerRef.current.getBoundingClientRect());
    }
    setProgress(0);
    startTimeRef.current = null;
    onDwellInactive?.(id);
  }, [onDwellComplete, onDwellCompleteWithRect, onDwellInactive, id]);

  useEffect(() => {
    if (isHovered && !blocked) {
      onDwellActive?.(id);
      startTimeRef.current = Date.now();
      
      const updateProgress = () => {
        if (!startTimeRef.current) return;
        const elapsed = Date.now() - startTimeRef.current;
        const p = Math.min(elapsed / duration, 1);
        setProgress(p);
        
        if (p < 1) {
          timerRef.current = setTimeout(updateProgress, 16);
        } else {
          handleComplete();
        }
      };
      
      timerRef.current = setTimeout(updateProgress, 16);
    } else {
      if (timerRef.current) clearTimeout(timerRef.current);
      setProgress(0);
      onDwellInactive?.(id);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isHovered, blocked, duration, id, handleComplete, onDwellActive, onDwellInactive]);

  return (
    <div 
      ref={containerRef}
      role="button"
      tabIndex={blocked ? -1 : 0}
      aria-disabled={blocked ? true : undefined}
      className="relative inline-block cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={(e) => {
        if (!blocked) {
          handleComplete();
        }
      }}
    >
      {/* 내부 children은 click/hover hit-test에서 제외 (가상키/아이마우스 제어 대상은 이 wrapper) */}
      <div className="pointer-events-none">{children}</div>
      {progress > 0 && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
          <svg width={size} height={size} className="-rotate-90">
            <circle
              cx={size / 2}
              cy={size / 2}
              r={(size / 2) - 4}
              fill="none"
              stroke={color}
              strokeWidth="4"
              strokeDasharray={2 * Math.PI * ((size / 2) - 4)}
              strokeDashoffset={2 * Math.PI * ((size / 2) - 4) * (1 - progress)}
              strokeLinecap="round"
              className="opacity-60"
            />
          </svg>
        </div>
      )}
    </div>
  );
};

export default DwellPieProgress;
