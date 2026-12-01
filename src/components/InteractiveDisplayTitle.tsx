import React, { useEffect, useRef } from 'react';
import { useIsFinePointer, usePrefersReducedMotion } from '../hooks/useAnimationHooks';
import { mouseEngine } from '../utils/mouseEngine';

interface InteractiveDisplayTitleProps {
  text: string;
  lang: 'en' | 'ar';
  className?: string;
}

/**
 * Giant editorial section headline where letters push away from the cursor
 * and spring back smoothly (per-character for English, per-word for Arabic).
 */
export const InteractiveDisplayTitle: React.FC<InteractiveDisplayTitleProps> = ({
  text,
  lang,
  className = '',
}) => {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const fine = useIsFinePointer();

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reduced || !fine) return;

    const nodes = Array.from(el.querySelectorAll<HTMLElement>('[data-push-unit]'));
    const physics = nodes.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    let rafId = 0;

    const tick = () => {
      if (!mouseEngine.isHidden()) {
        const ptr = mouseEngine.getSnapshot();
        const radius = 160;
        const stiffness = 0.16;
        const damping = 0.74;

        for (let i = 0; i < nodes.length; i++) {
          const node = nodes[i];
          const p = physics[i];
          let tx = 0;
          let ty = 0;

          if (ptr.active) {
            const rect = node.getBoundingClientRect();
            const cx = rect.left + rect.width / 2 - p.x;
            const cy = rect.top + rect.height / 2 - p.y;
            const dx = cx - ptr.x;
            const dy = cy - ptr.y;
            const dist = Math.hypot(dx, dy);

            if (dist < radius && dist > 0.5) {
              const force = (1 - dist / radius) * 26;
              tx = (dx / dist) * force;
              ty = (dy / dist) * force;
            }
          }

          p.vx = (p.vx + (tx - p.x) * stiffness) * damping;
          p.vy = (p.vy + (ty - p.y) * stiffness) * damping;
          p.x += p.vx;
          p.y += p.vy;

          if (Math.abs(p.x) > 0.05 || Math.abs(p.y) > 0.05) {
            node.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0)`;
          } else if (node.style.transform) {
            node.style.transform = '';
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reduced, fine, text, lang]);

  const words = text.split(' ');

  return (
    <h2 ref={containerRef} data-cursor="headline" className={className}>
      {words.map((word, wIdx) => (
        <React.Fragment key={`${word}-${wIdx}`}>
          {lang === 'en' ? (
            <span className="inline-block whitespace-nowrap">
              {word.split('').map((ch, cIdx) => (
                <span
                  key={cIdx}
                  data-push-unit
                  className="inline-block will-change-transform"
                >
                  {ch}
                </span>
              ))}
            </span>
          ) : (
            <span data-push-unit className="inline-block will-change-transform">
              {word}
            </span>
          )}
          {wIdx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </h2>
  );
};
