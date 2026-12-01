import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useIsFinePointer, usePrefersReducedMotion } from '../hooks/useAnimationHooks';
import { mouseEngine } from '../utils/mouseEngine';
import { SignatureMPattern } from './SignatureMPattern';

const ArchitecturalTowerColumn: React.FC<{ variant: 'left' | 'right' }> = ({ variant }) => (
  <div className="w-full h-full bg-[#090909] border border-white/15 overflow-hidden relative">
    <svg
      viewBox="0 0 320 520"
      className="w-full h-full opacity-75"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {variant === 'left' ? (
        <>
          <polygon points="40,520 130,30 220,520" fill="#1A1A1A" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          <rect x="210" y="120" width="90" height="400" fill="#111111" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          {Array.from({ length: 14 }).map((_, i) => (
            <line
              key={i}
              x1="50"
              y1={80 + i * 30}
              x2="290"
              y2={60 + i * 30}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
            />
          ))}
        </>
      ) : (
        <>
          <rect x="30" y="40" width="120" height="480" fill="#181818" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          <polygon points="150,520 260,70 310,520" fill="#101010" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="20"
              y1={50 + i * 38}
              x2="300"
              y2={90 + i * 38}
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
            />
          ))}
        </>
      )}
    </svg>
  </div>
);

export const StatementSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const leftColRef = useRef<HTMLDivElement | null>(null);
  const rightColRef = useRef<HTMLDivElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const fine = useIsFinePointer();
  const [scrollOffset, setScrollOffset] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      setScrollOffset(Math.max(-55, Math.min(55, center * 0.08)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);

  useEffect(() => {
    if (reduced || !fine) return;

    const unsub = mouseEngine.subscribe((ptr) => {
      const el = sectionRef.current;
      if (!el) return;
      if (!ptr.active) {
        if (leftColRef.current) leftColRef.current.style.transform = `translate3d(0, ${(-scrollOffset).toFixed(1)}px, 0)`;
        if (rightColRef.current) rightColRef.current.style.transform = `translate3d(0, ${scrollOffset.toFixed(1)}px, 0)`;
        return;
      }

      const rect = el.getBoundingClientRect();
      const inside = ptr.y >= rect.top - 100 && ptr.y <= rect.bottom + 100;
      if (!inside) return;

      const ny = (ptr.y - rect.top) / Math.max(1, rect.height) - 0.5;
      const deltaY = ny * 40;

      if (leftColRef.current) {
        leftColRef.current.style.transform = `translate3d(0, ${(-scrollOffset + deltaY).toFixed(1)}px, 0)`;
      }
      if (rightColRef.current) {
        rightColRef.current.style.transform = `translate3d(0, ${(scrollOffset - deltaY).toFixed(1)}px, 0)`;
      }
    });

    return () => unsub();
  }, [reduced, fine, scrollOffset]);

  return (
    <section
      id="statement"
      data-nav-theme="dark"
      ref={sectionRef}
      className="relative z-10 min-h-[88vh] py-24 px-5 sm:px-8 lg:px-12 bg-black border-b border-white/15 flex items-center justify-center overflow-hidden"
    >
      {/* Signature Interactive M Pattern Wallpaper (#1A1A1A -> #FFDD00 + rotate near cursor) */}
      <SignatureMPattern
        interactive
        cols={10}
        rows={6}
        baseColor="#1A1A1A"
        className="absolute inset-0 p-4 sm:p-8 opacity-95"
      />

      <div className="relative z-10 max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Grayscale Architectural Column */}
        <div
          ref={leftColRef}
          className="hidden lg:block lg:col-span-3 h-[440px] transition-transform duration-200 ease-out"
          style={{ transform: `translate3d(0, ${(-scrollOffset).toFixed(1)}px, 0)` }}
        >
          <ArchitecturalTowerColumn variant="left" />
        </div>

        {/* Center Rotated Statement Headline */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center text-center py-10">
          <span className="font-mono-label text-xs text-[#FFDD00] tracking-widest mb-10 bg-black/80 px-3 py-1 border border-white/15">
            {t.statement.label}
          </span>

          <div className="relative flex items-center justify-center py-6">
            <h2
              data-cursor="headline"
              className={`leading-[0.88] text-white ${
                lang === 'ar'
                  ? 'font-display-ar text-6xl sm:text-8xl'
                  : 'font-display-en text-6xl sm:text-8xl lg:text-9xl uppercase lg:-rotate-90 lg:my-24'
              }`}
            >
              <span className="block">{t.statement.lines[0]}</span>
              <span className="block text-[#FFDD00]">{t.statement.lines[1]}</span>
            </h2>

            {/* Self-drawing yellow hand-drawn underline accent */}
            <svg
              viewBox="0 0 260 28"
              fill="none"
              className="hidden lg:block absolute -bottom-6 w-52 h-6 pointer-events-none"
              aria-hidden="true"
            >
              <motion.path
                d="M 8 18 Q 80 4, 150 16 T 250 10"
                stroke="#FFDD00"
                strokeWidth="3.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
          </div>

          <p className="mt-8 text-sm sm:text-base text-neutral-300 max-w-md leading-relaxed bg-black/80 px-4 py-2">
            {t.statement.caption}
          </p>
        </div>

        {/* Right Grayscale Architectural Column */}
        <div
          ref={rightColRef}
          className="hidden lg:block lg:col-span-3 h-[440px] transition-transform duration-200 ease-out"
          style={{ transform: `translate3d(0, ${scrollOffset.toFixed(1)}px, 0)` }}
        >
          <ArchitecturalTowerColumn variant="right" />
        </div>
      </div>
    </section>
  );
};
