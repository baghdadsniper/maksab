import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useIsFinePointer, usePrefersReducedMotion } from '../hooks/useAnimationHooks';
import { mouseEngine } from '../utils/mouseEngine';

type CursorMode = 'default' | 'link' | 'view' | 'service' | 'headline' | 'drag' | 'scroll';

interface RippleRing {
  id: number;
  x: number;
  y: number;
}

export const CustomCursor: React.FC = () => {
  const { dir, t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const fine = useIsFinePointer();

  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const velShapeRef = useRef<HTMLDivElement | null>(null);
  const serviceArrowRef = useRef<HTMLDivElement | null>(null);

  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);
  const [pressScale, setPressScale] = useState<'idle' | 'down' | 'release'>('idle');
  const [ripples, setRipples] = useState<RippleRing[]>([]);

  const modeRef = useRef<CursorMode>('default');
  const visibleRef = useRef(false);

  // Add class to root HTML so reduced-motion still keeps system cursor cleanly
  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reduced);
  }, [reduced]);

  useEffect(() => {
    if (reduced || !fine) return;

    const dotEl = dotRef.current;
    const ringEl = ringRef.current;
    if (!dotEl || !ringEl) return;

    const ringXTo = gsap.quickTo(ringEl, 'x', { duration: 0.26, ease: 'power3.out' });
    const ringYTo = gsap.quickTo(ringEl, 'y', { duration: 0.26, ease: 'power3.out' });
    const dotXTo = gsap.quickTo(dotEl, 'x', { duration: 0.08, ease: 'power2.out' });
    const dotYTo = gsap.quickTo(dotEl, 'y', { duration: 0.08, ease: 'power2.out' });

    let activeRowEl: HTMLElement | null = null;
    let serviceAngle = 0;
    let stretchAmount = 0;
    let moveAngleDeg = 0;
    let rafId = 0;

    const resolveMode = (target: HTMLElement | null) => {
      let next: CursorMode = 'default';
      activeRowEl = null;

      const dragZone = target?.closest('[data-dragging="true"]');
      const cursorTarget = target?.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target?.closest('a, button, input, textarea, [role="button"]');

      if (dragZone) {
        next = 'drag';
      } else if (interactive && cursorTarget?.getAttribute('data-cursor') !== 'view') {
        next = 'link';
      } else if (cursorTarget) {
        const attr = cursorTarget.getAttribute('data-cursor');
        if (attr === 'view') next = 'view';
        else if (attr === 'scroll') next = 'scroll';
        else if (attr === 'service') {
          next = 'service';
          activeRowEl = cursorTarget;
        } else if (attr === 'headline') {
          next = 'headline';
        } else if (attr === 'drag') {
          next = 'drag';
        }
      }

      if (next !== modeRef.current) {
        modeRef.current = next;
        setMode(next);
      }
    };

    const unsub = mouseEngine.subscribe((ptr) => {
      if (!ptr.active) {
        if (visibleRef.current) {
          visibleRef.current = false;
          setVisible(false);
        }
        return;
      }
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      dotXTo(ptr.x);
      dotYTo(ptr.y);
      ringXTo(ptr.x);
      ringYTo(ptr.y);

      if (ptr.speed > 1.5) {
        moveAngleDeg = (Math.atan2(ptr.vy, ptr.vx) * 180) / Math.PI;
        stretchAmount = Math.min(0.28, ptr.speed * 0.0085);
      }

      resolveMode(ptr.target);
    });

    const onDown = (e: MouseEvent) => {
      setPressScale('down');
      const id = Date.now() + Math.random();
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 540);
    };

    const onUp = () => {
      setPressScale('release');
      window.setTimeout(() => setPressScale('idle'), 240);
    };

    const tick = () => {
      if (!mouseEngine.isHidden()) {
        // Relax velocity stretch smoothly back to 0 when cursor slows
        stretchAmount *= 0.86;
        if (velShapeRef.current) {
          if (stretchAmount > 0.008 && (modeRef.current === 'default' || modeRef.current === 'headline')) {
            const sx = 1 + stretchAmount;
            const sy = 1 - stretchAmount * 0.42;
            velShapeRef.current.style.transform = `rotate(${moveAngleDeg.toFixed(1)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`;
          } else if (velShapeRef.current.style.transform) {
            velShapeRef.current.style.transform = '';
          }
        }

        // Rotate service arrow toward hovered row center
        if (modeRef.current === 'service' && serviceArrowRef.current && activeRowEl) {
          const ptr = mouseEngine.getSnapshot();
          const rect = activeRowEl.getBoundingClientRect();
          const ry = rect.top + rect.height / 2;
          const rx = dir === 'rtl' ? rect.left + rect.width * 0.25 : rect.right - rect.width * 0.25;
          const targetDeg = (Math.atan2(ry - ptr.y, rx - ptr.x) * 180) / Math.PI;
          serviceAngle += (targetDeg - serviceAngle) * 0.18;
          serviceArrowRef.current.style.transform = `rotate(${serviceAngle.toFixed(1)}deg)`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousedown', onDown, { passive: true });
    window.addEventListener('mouseup', onUp, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      unsub();
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, [reduced, fine, dir]);

  if (reduced || !fine) return null;

  const useDifference = mode === 'default' || mode === 'headline';
  const showDot = mode === 'default' || mode === 'headline';
  const pressTransformClass =
    pressScale === 'down'
      ? 'scale-[0.8] transition-transform duration-100 ease-out'
      : pressScale === 'release'
      ? 'scale-[1.08] transition-transform duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)]'
      : 'scale-100 transition-transform duration-200 ease-out';

  const circleText = `${t.cursor.view} • ${t.cursor.view} • ${t.cursor.view} • `;

  return (
    <>
      {/* Yellow click burst ripple */}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          style={{ left: r.x, top: r.y }}
          className="fixed z-[93] pointer-events-none -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-[1.5px] border-[#FFDD00] animate-[maksab-cursor-ripple_0.52s_cubic-bezier(0.16,1,0.3,1)_forwards]"
        />
      ))}

      {/* Inner 10px yellow dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[96] pointer-events-none will-change-transform ${
          visible && showDot ? 'opacity-100' : 'opacity-0'
        } transition-opacity duration-150`}
      >
        <div className="-translate-x-1/2 -translate-y-1/2 w-[10px] h-[10px] rounded-full bg-[#FFDD00]" />
      </div>

      {/* Outer trailing spring ring / state badge */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 z-[95] pointer-events-none will-change-transform ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${useDifference ? 'mix-blend-difference' : ''} transition-opacity duration-150`}
      >
        <div className={`-translate-x-1/2 -translate-y-1/2 ${pressTransformClass}`}>
          <div ref={velShapeRef} className="will-change-transform">
            {mode === 'view' ? (
              <div className="relative w-[110px] h-[110px] rounded-full bg-[#FFDD00] text-black flex items-center justify-center">
                <svg
                  viewBox="0 0 110 110"
                  className="absolute inset-0 w-full h-full animate-spin-slow"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="maksab-view-circle-path"
                      d="M 55, 55 m -39, 0 a 39,39 0 1,1 78,0 a 39,39 0 1,1 -78,0"
                    />
                  </defs>
                  <text
                    fill="#000000"
                    fontSize="10.5"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, IBM Plex Sans Arabic, sans-serif"
                    letterSpacing="2.2"
                  >
                    <textPath href="#maksab-view-circle-path" startOffset="0%">
                      {circleText}
                    </textPath>
                  </text>
                </svg>
                <span className="font-mono-label text-xs font-bold tracking-widest">
                  {t.cursor.view}
                </span>
              </div>
            ) : mode === 'scroll' ? (
              <div className="w-[74px] h-[74px] rounded-full bg-[#FFDD00] text-black flex items-center justify-center border border-black">
                <span className="font-mono-label text-[10px] font-bold tracking-widest uppercase">
                  {t.cursor.scroll}
                </span>
              </div>
            ) : mode === 'drag' ? (
              <div className="h-14 px-4 rounded-full bg-[#FFDD00] text-black flex items-center gap-2 font-mono-label text-xs font-bold tracking-widest">
                <span>←</span>
                <span>{t.cursor.drag}</span>
                <span>→</span>
              </div>
            ) : mode === 'service' ? (
              <div className="w-14 h-14 rounded-full bg-[#FFDD00] text-black flex items-center justify-center">
                <div ref={serviceArrowRef} className="flex items-center justify-center">
                  <ArrowRight className="w-5 h-5" strokeWidth={1.75} />
                </div>
              </div>
            ) : mode === 'link' ? (
              <div className="w-14 h-14 rounded-full bg-[#FFDD00]/30 border-2 border-[#FFDD00]" />
            ) : mode === 'headline' ? (
              <div className="w-12 h-12 rounded-full bg-[#FFDD00]" />
            ) : (
              <div className="w-9 h-9 rounded-full border-[1.5px] border-white" />
            )}
          </div>
        </div>
      </div>
    </>
  );
};
