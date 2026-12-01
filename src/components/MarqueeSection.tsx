import React, { useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/useAnimationHooks';
import { mouseEngine } from '../utils/mouseEngine';

const GeometricDiamond: React.FC = () => (
  <svg
    viewBox="0 0 18 18"
    fill="none"
    stroke="#FFDD00"
    strokeWidth="1.5"
    className="w-4 h-4 shrink-0"
    aria-hidden="true"
  >
    <polygon points="9,1.5 16.5,9 9,16.5 1.5,9" />
  </svg>
);

export const MarqueeSection: React.FC = () => {
  const { t } = useLanguage();
  const reduced = usePrefersReducedMotion();

  const skewTopRef = useRef<HTMLDivElement | null>(null);
  const skewBotRef = useRef<HTMLDivElement | null>(null);
  const topInnerRef = useRef<HTMLDivElement | null>(null);
  const botInnerRef = useRef<HTMLDivElement | null>(null);
  const hoveredRef = useRef(false);

  useEffect(() => {
    if (reduced) return;

    let lastY = window.scrollY;
    let scrollVel = 0;
    let currentSkew = 0;
    let speedMultiplier = 1;
    let offsetTop = 0;
    let offsetBot = -50;
    let prevTime = performance.now();
    let rafId = 0;

    const onScroll = () => {
      const nowY = window.scrollY;
      scrollVel = Math.min(48, Math.abs(nowY - lastY));
      const dy = nowY - lastY;
      lastY = nowY;
      currentSkew = Math.max(-6.5, Math.min(6.5, dy * 0.16));
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - prevTime) / 1000 || 0.016);
      prevTime = now;

      if (!mouseEngine.isHidden()) {
        scrollVel *= 0.92;
        currentSkew *= 0.88;

        const baseTarget = hoveredRef.current ? 0.25 : 1 + scrollVel * 0.085;
        speedMultiplier += (baseTarget - speedMultiplier) * 0.1;

        offsetTop = (offsetTop - dt * 3.1 * speedMultiplier) % 50;
        if (offsetTop <= -50) offsetTop += 50;

        offsetBot = (offsetBot + dt * 2.7 * speedMultiplier) % 50;
        if (offsetBot > 0) offsetBot -= 50;

        if (topInnerRef.current) {
          topInnerRef.current.style.transform = `translate3d(${offsetTop.toFixed(3)}%, 0, 0)`;
        }
        if (botInnerRef.current) {
          botInnerRef.current.style.transform = `translate3d(${offsetBot.toFixed(3)}%, 0, 0)`;
        }
        if (skewTopRef.current) {
          skewTopRef.current.style.transform = `skewX(${currentSkew.toFixed(2)}deg)`;
        }
        if (skewBotRef.current) {
          skewBotRef.current.style.transform = `skewX(${(-currentSkew).toFixed(2)}deg)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  const englishTrack = [...t.marquee.englishItems, ...t.marquee.englishItems];
  const arabicTrack = [...t.marquee.arabicItems, ...t.marquee.arabicItems];

  return (
    <section
      id="marquee"
      data-nav-theme="dark"
      aria-label="Core Capabilities Ticker"
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      className="relative z-10 border-y border-white/15 bg-[#070707] overflow-hidden select-none"
    >
      {/* Top English Band */}
      <div ref={skewTopRef} className="py-4 sm:py-5 border-b border-white/15 overflow-hidden">
        <div ref={topInnerRef} className="flex w-max will-change-transform">
          {englishTrack.map((word, idx) => (
            <div key={`en-${idx}`} className="flex items-center gap-6 sm:gap-8 pe-6 sm:pe-8">
              <span className="font-display-en text-2xl sm:text-4xl text-white tracking-wide whitespace-nowrap">
                {word}
              </span>
              <GeometricDiamond />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Reversed Arabic Band */}
      <div ref={skewBotRef} className="py-4 sm:py-5 overflow-hidden" dir="rtl">
        <div ref={botInnerRef} className="flex w-max will-change-transform">
          {arabicTrack.map((word, idx) => (
            <div key={`ar-${idx}`} className="flex items-center gap-6 sm:gap-8 pe-6 sm:pe-8">
              <span className="font-display-ar text-2xl sm:text-3xl text-neutral-300 whitespace-nowrap">
                {word}
              </span>
              <GeometricDiamond />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
