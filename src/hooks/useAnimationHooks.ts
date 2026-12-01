import { RefObject, useEffect, useState } from 'react';
import { getGccCityTime } from '../utils/maksabLogic';
import { mouseEngine } from '../utils/mouseEngine';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

export function useIsFinePointer(): boolean {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    setFine(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setFine(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return fine;
}

/**
 * Magnetic button physics within 80px radius.
 * Pulls outer button toward cursor while inner text moves 1.5x further.
 * Sets --fill-x / --fill-y on enter so yellow fill expands from the entry edge.
 */
export function useMagnetic(
  ref: RefObject<HTMLElement | null>,
  strength: number = 0.28,
  radiusPx: number = 80,
  innerTextRef?: RefObject<HTMLElement | null>
) {
  const reduced = usePrefersReducedMotion();
  const fine = useIsFinePointer();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced || !fine) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;

    const unsub = mouseEngine.subscribe((ptr) => {
      if (!ptr.active) {
        targetX = 0;
        targetY = 0;
        return;
      }
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = ptr.x - cx;
      const dy = ptr.y - cy;
      const dist = Math.hypot(dx, dy);
      const effectiveRadius = radiusPx + Math.max(rect.width, rect.height) * 0.4;

      if (dist <= effectiveRadius) {
        const pull = Math.max(0, 1 - dist / effectiveRadius);
        targetX = dx * strength * (0.4 + pull * 0.6);
        targetY = dy * strength * (0.4 + pull * 0.6);
      } else {
        targetX = 0;
        targetY = 0;
      }
    });

    const handleEnter = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const rx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
      const ry = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
      el.style.setProperty('--fill-x', `${Math.max(0, Math.min(100, rx)).toFixed(1)}%`);
      el.style.setProperty('--fill-y', `${Math.max(0, Math.min(100, ry)).toFixed(1)}%`);
    };

    const tick = () => {
      if (!mouseEngine.isHidden()) {
        currentX += (targetX - currentX) * 0.2;
        currentY += (targetY - currentY) * 0.2;

        if (Math.abs(currentX) > 0.04 || Math.abs(currentY) > 0.04) {
          el.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0)`;
          if (innerTextRef?.current) {
            // Inner text moves 1.5x total relative to rest (extra 0.5x inside button)
            innerTextRef.current.style.transform = `translate3d(${(currentX * 0.5).toFixed(2)}px, ${(currentY * 0.5).toFixed(2)}px, 0)`;
          }
        } else {
          if (el.style.transform) el.style.transform = 'translate3d(0px, 0px, 0)';
          if (innerTextRef?.current && innerTextRef.current.style.transform) {
            innerTextRef.current.style.transform = 'translate3d(0px, 0px, 0)';
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    el.addEventListener('mouseenter', handleEnter);
    rafId = requestAnimationFrame(tick);

    return () => {
      unsub();
      cancelAnimationFrame(rafId);
      el.removeEventListener('mouseenter', handleEnter);
      el.style.transform = '';
      if (innerTextRef?.current) innerTextRef.current.style.transform = '';
    };
  }, [ref, innerTextRef, strength, radiusPx, reduced, fine]);
}

export function useLiveGccClocks(cities: { name: string; tz: string }[]) {
  const [times, setTimes] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    for (const c of cities) {
      map[c.tz] = getGccCityTime(c.tz);
    }
    return map;
  });

  useEffect(() => {
    const update = () => {
      const next: Record<string, string> = {};
      for (const c of cities) {
        next[c.tz] = getGccCityTime(c.tz);
      }
      setTimes(next);
    };
    update();
    const timer = window.setInterval(update, 15000);
    return () => window.clearInterval(timer);
  }, [cities]);

  return times;
}
