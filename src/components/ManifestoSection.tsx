import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/useAnimationHooks';

export const ManifestoSection: React.FC = () => {
  const { lang, dir, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealRatio, setRevealRatio] = useState(0.25);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setRevealRatio(1);
      return;
    }

    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.88;
      const end = vh * 0.22;
      const progress = Math.min(1, Math.max(0.15, (start - rect.top) / (start - end)));
      setRevealRatio(progress);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);

  // Flatten segments into tokens while keeping Arabic phrases intact by words (never split letters)
  const tokens: { word: string; highlight?: boolean }[] = [];
  t.manifesto.segments.forEach((seg) => {
    const words = seg.text.trim().split(/\s+/);
    words.forEach((w) => {
      if (w) tokens.push({ word: w, highlight: seg.highlight });
    });
  });

  return (
    <section
      id="about"
      data-nav-theme="dark"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-36 px-5 sm:px-8 lg:px-12 bg-black border-b border-white/15"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-9">
          <div className="font-mono-label text-xs text-[#FFDD00] tracking-widest mb-6">
            {t.manifesto.sectionLabel}
          </div>

          <p
            className={`text-3xl sm:text-4xl lg:text-5xl xl:text-[3.3rem] leading-[1.24] font-semibold ${
              lang === 'ar' ? 'font-display-ar leading-[1.42]' : ''
            }`}
          >
            {tokens.map((token, idx) => {
              const threshold = idx / Math.max(1, tokens.length);
              const active = revealRatio >= threshold;
              return (
                <React.Fragment key={`${token.word}-${idx}`}>
                  <span
                    className={`relative inline-block transition-opacity duration-200 ${
                      token.highlight ? 'text-black px-1.5 mx-0.5' : 'text-white'
                    }`}
                    style={{ opacity: active ? 1 : 0.16 }}
                  >
                    {token.highlight && (
                      <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{ scaleX: active || reduced ? 1 : 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-0 bg-[#FFDD00] -z-10"
                        style={{
                          transformOrigin: dir === 'rtl' ? 'right' : 'left',
                        }}
                      />
                    )}
                    {token.word}
                  </span>{' '}
                </React.Fragment>
              );
            })}
          </p>
        </div>

        {/* 3 Animated Counters */}
        <div className="lg:col-span-3 flex flex-row lg:flex-col gap-6 sm:gap-8 pt-2 lg:border-s lg:border-white/10 lg:ps-8">
          {t.manifesto.counters.map((counter) => (
            <div key={counter.label} className="flex-1 lg:flex-none">
              <div className="font-display-en text-5xl sm:text-6xl text-[#FFDD00] leading-none tabular-nums">
                {counter.value}
              </div>
              <div className="mt-2 text-xs sm:text-sm font-medium text-neutral-400">
                {counter.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
