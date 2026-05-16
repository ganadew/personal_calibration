import {
  normalizedGazeToViewportPoint,
  useGazeCursor,
} from '../../../../contexts/gaze-cursor-context';
import { useSettings } from '../../../../contexts/settings-context';
import React, { useEffect, useRef, useState, useCallback } from 'react';

export interface DwellPieProgressProps {
  id?: string;
  blocked?: boolean;
  onDwellComplete?: () => void;
  /** ms — 키보드 등에서 짧은 체류용 */
  duration?: number;
  /** ms — duration과 동일 의미(명시 우선) */
  durationMs?: number;
  /** 부모가 넘기면 이 좌표로 시선 히트(미지정 시 컨텍스트 gaze) */
  gaze?: { x: number; y: number } | null;
  onDwellActive?: (id: string) => void;
  onDwellInactive?: (id: string) => void;
  onDwellCompleteWithRect?: (rect: DOMRect) => void;
  /** px, 버튼에 맞게 작게 */
  size?: number;
  /** 진행 호 */
  color?: string;
  /** 배경 링 */
  trackColor?: string;
  children: React.ReactNode;
  className?: string;
  role?: 'button' | 'presentation';
  'aria-label'?: string;
}

const DwellPieProgress: React.FC<DwellPieProgressProps> = ({
  id,
  blocked,
  onDwellComplete,
  duration: durationProp,
  durationMs: durationMsProp,
  gaze: gazeProp,
  onDwellActive,
  onDwellInactive,
  onDwellCompleteWithRect,
  size = 48,
  color = '#E9F2C7',
  trackColor = 'rgba(233, 242, 199, 0.38)',
  children,
  className = '',
  role = 'button',
  'aria-label': ariaLabel,
}) => {
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<number | null>(null);
  const pointerInsideRef = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const wasActiveRef = useRef(false);
  const { normalizedGaze: ctxGaze } = useGazeCursor();
  const { dwellTime } = useSettings();
  const fromSettings = Math.max(200, Math.round((Number(dwellTime) || 2) * 1000));
  const dwellMs =
    durationMsProp ?? durationProp ?? fromSettings;

  const gazeRef = useRef(ctxGaze);
  gazeRef.current = gazeProp !== undefined ? gazeProp : ctxGaze;
  const onCompleteRef = useRef(onDwellComplete);
  onCompleteRef.current = onDwellComplete;
  const onRectRef = useRef(onDwellCompleteWithRect);
  onRectRef.current = onDwellCompleteWithRect;
  const dwellMsRef = useRef(dwellMs);
  dwellMsRef.current = dwellMs;
  const dwellStartRef = useRef<number | null>(null);
  const idRef = useRef(id);
  idRef.current = id;
  const onActiveRef = useRef(onDwellActive);
  onActiveRef.current = onDwellActive;
  const onInactiveRef = useRef(onDwellInactive);
  onInactiveRef.current = onDwellInactive;

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    dwellStartRef.current = null;
    setProgress(0);
  }, []);

  const fireComplete = useCallback(() => {
    const el = containerRef.current;
    if (el) onRectRef.current?.(el.getBoundingClientRect());
    clearTimer();
    onCompleteRef.current?.();
  }, [clearTimer]);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      if (blocked) {
        if (timerRef.current) clearTimer();
        if (wasActiveRef.current && idRef.current != null) {
          onInactiveRef.current?.(idRef.current);
          wasActiveRef.current = false;
        }
        raf = requestAnimationFrame(tick);
        return;
      }
      const el = containerRef.current;
      let gazeIn = false;
      const g = gazeRef.current;
      if (el && g != null) {
        const r = el.getBoundingClientRect();
        const { x, y } = normalizedGazeToViewportPoint(g);
        const pad = 10;
        gazeIn =
          x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad;
      }
      const active = pointerInsideRef.current || gazeIn;
      if (active !== wasActiveRef.current) {
        wasActiveRef.current = active;
        const sid = idRef.current;
        if (sid != null) {
          if (active) onActiveRef.current?.(sid);
          else onInactiveRef.current?.(sid);
        }
      }
      if (active) {
        if (!timerRef.current) {
          dwellStartRef.current = performance.now();
          timerRef.current = window.setInterval(() => {
            const start = dwellStartRef.current ?? performance.now();
            const ratio = Math.min((performance.now() - start) / dwellMsRef.current, 1);
            setProgress(ratio);
            if (ratio >= 1) {
              fireComplete();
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
      if (wasActiveRef.current && idRef.current != null) {
        onInactiveRef.current?.(idRef.current);
        wasActiveRef.current = false;
      }
    };
  }, [blocked, clearTimer, fireComplete]);

  const r = (size / 2) - Math.max(3, size * 0.08);
  const circumference = 2 * Math.PI * r;

  return (
    <div
      ref={containerRef}
      role={role}
      tabIndex={blocked || role !== 'button' ? -1 : 0}
      aria-disabled={blocked ? true : undefined}
      aria-label={ariaLabel}
      className={`relative inline-block cursor-pointer ${className}`}
      onMouseEnter={() => {
        if (!blocked) pointerInsideRef.current = true;
      }}
      onMouseLeave={() => {
        pointerInsideRef.current = false;
      }}
      onPointerEnter={() => {
        if (!blocked) pointerInsideRef.current = true;
      }}
      onPointerLeave={() => {
        pointerInsideRef.current = false;
      }}
      onClick={() => {
        if (!blocked) fireComplete();
      }}
    >
      <div className="pointer-events-none">{children}</div>
      {progress > 0 && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <svg width={size} height={size} className="-rotate-90">
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={trackColor}
              strokeWidth={Math.max(3, size * 0.1)}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={color}
              strokeWidth={Math.max(3, size * 0.1)}
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - progress)}
              strokeLinecap="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
};

export default DwellPieProgress;
