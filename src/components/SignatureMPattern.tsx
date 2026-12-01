import React, { useEffect, useRef } from 'react';
import { useIsFinePointer, usePrefersReducedMotion } from '../hooks/useAnimationHooks';
import { computeSignaturePatternProximity } from '../utils/maksabLogic';
import { mouseEngine } from '../utils/mouseEngine';
import { MAKSAB_M_MAIN_PATH, MAKSAB_M_RIGHT_LEG_PATH } from './MaksabMarkSvg';

interface SignatureMPatternProps {
  interactive?: boolean;
  cols?: number;
  rows?: number;
  baseColor?: string;
  className?: string;
}

/**
 * Staggered signature rows of crisp MAKSAB M icons.
 * When interactive=true, icons within 190px of cursor smoothly shift from #1A1A1A
 * to #FFDD00 with gentle angle response and fade smoothly back afterward.
 */
export const SignatureMPattern: React.FC<SignatureMPatternProps> = ({
  interactive = false,
  cols = 10,
  rows = 6,
  baseColor = '#1A1A1A',
  className = '',
}) => {
  const reduced = usePrefersReducedMotion();
  const fine = useIsFinePointer();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cellRefs = useRef<(HTMLDivElement | null)[]>([]);

  const total = cols * rows;

  useEffect(() => {
    if (!interactive || reduced || !fine) return;

    const container = containerRef.current;
    if (!container) return;

    let rafId = 0;
    const states = Array.from({ length: total }, () => ({
      intensity: 0,
      rot: 0,
    }));

    const tick = () => {
      if (!mouseEngine.isHidden()) {
        const ptr = mouseEngine.getSnapshot();
        const rect = container.getBoundingClientRect();
        const isNearSection =
          ptr.active &&
          ptr.y >= rect.top - 160 &&
          ptr.y <= rect.bottom + 160 &&
          ptr.x >= rect.left - 160 &&
          ptr.x <= rect.right + 160;

        for (let i = 0; i < total; i++) {
          const el = cellRefs.current[i];
          if (!el) continue;

          let targetIntensity = 0;
          let targetRot = 0;

          if (isNearSection) {
            const cRect = el.getBoundingClientRect();
            const cx = cRect.left + cRect.width / 2;
            const cy = cRect.top + cRect.height / 2;
            const prox = computeSignaturePatternProximity(ptr.x, ptr.y, cx, cy, 190);
            if (prox.active) {
              targetIntensity = prox.intensity;
              targetRot = prox.rotateDeg;
            }
          }

          const st = states[i];
          st.intensity += (targetIntensity - st.intensity) * 0.14;
          st.rot += (targetRot - st.rot) * 0.16;

          const activeOverlay = el.firstElementChild?.nextElementSibling as HTMLElement | null;
          const wrap = el.firstElementChild as HTMLElement | null;

          if (wrap) {
            wrap.style.transform =
              st.intensity > 0.01
                ? `rotate(${st.rot.toFixed(2)}deg) scale(${(1 + st.intensity * 0.14).toFixed(3)})`
                : '';
          }
          if (activeOverlay) {
            activeOverlay.style.opacity = st.intensity.toFixed(3);
            activeOverlay.style.transform =
              st.intensity > 0.01
                ? `rotate(${st.rot.toFixed(2)}deg) scale(${(1 + st.intensity * 0.14).toFixed(3)})`
                : '';
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [interactive, reduced, fine, total]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden flex flex-col justify-between ${className}`}
    >
      {Array.from({ length: rows }).map((_, rowIdx) => (
        <div
          key={rowIdx}
          className="flex items-center justify-around gap-4 sm:gap-8"
          style={{
            transform: rowIdx % 2 === 1 ? 'translateX(4%)' : 'translateX(-2%)',
          }}
        >
          {Array.from({ length: cols }).map((__, colIdx) => {
            const idx = rowIdx * cols + colIdx;
            // Deterministic subtle yellow accents built into deck signature pattern
            const isStaticYellow = !interactive && (rowIdx + colIdx) % 9 === 0;

            return (
              <div
                key={colIdx}
                ref={(el) => {
                  cellRefs.current[idx] = el;
                }}
                className="relative w-10 h-7 sm:w-14 sm:h-10 shrink-0"
              >
                {/* Base #1A1A1A (or subtle yellow accent when static) */}
                <svg
                  viewBox="0 0 200 136"
                  fill="none"
                  className="w-full h-full will-change-transform"
                >
                  <path
                    d={MAKSAB_M_MAIN_PATH}
                    fill={isStaticYellow ? '#FFDD00' : baseColor}
                    opacity={isStaticYellow ? 0.35 : 1}
                  />
                  <path
                    d={MAKSAB_M_RIGHT_LEG_PATH}
                    fill={isStaticYellow ? '#FFDD00' : baseColor}
                    opacity={isStaticYellow ? 0.35 : 1}
                  />
                </svg>

                {/* Interactive #FFDD00 cursor-lit overlay layer */}
                {interactive && (
                  <svg
                    viewBox="0 0 200 136"
                    fill="none"
                    style={{ opacity: 0 }}
                    className="absolute inset-0 w-full h-full will-change-transform"
                  >
                    <path d={MAKSAB_M_MAIN_PATH} fill="#FFDD00" />
                    <path d={MAKSAB_M_RIGHT_LEG_PATH} fill="#FFDD00" />
                  </svg>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};
