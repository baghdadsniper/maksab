import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/useAnimationHooks';
import { MAKSAB_M_MAIN_PATH, MAKSAB_M_RIGHT_LEG_PATH } from './MaksabMarkSvg';

export const LogoStorySection: React.FC = () => {
  const { lang, t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activePeak, setActivePeak] = useState(0);
  const [drawGrid, setDrawGrid] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (reduced) {
      setDrawGrid(true);
      setActivePeak(2);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawGrid(true);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top < vh * 0.78 && rect.bottom > vh * 0.15) {
        const ratio = Math.min(1, Math.max(0, (vh * 0.7 - rect.top) / (rect.height * 0.55)));
        setActivePeak(Math.min(2, Math.floor(ratio * 3)));
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced]);

  return (
    <section
      id="logo-story"
      data-nav-theme="dark"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-black text-white border-b border-white/15 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Top Metadata */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/15">
          <span className="font-mono-label text-xs text-[#FFDD00] tracking-widest">
            {t.logoStory.label}
          </span>
          <span className="font-mono-label text-xs text-neutral-400">
            45° / R12 · BRAND ANATOMY
          </span>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Yellow M Mark With Self-Drawing Technical Construction Grid */}
          <div className="lg:col-span-6">
            <div className="relative bg-[#080808] border border-white/20 p-6 sm:p-10">
              {/* Corner mono dimensions */}
              <div className="flex items-center justify-between font-mono-label text-[10px] text-neutral-400 mb-6">
                <span>GRID: 200 × 136</span>
                <span className="text-[#FFDD00]">PEAKS · SLASH · ROUNDED CUT</span>
              </div>

              <div className="relative aspect-[16/11] w-full flex items-center justify-center">
                <svg
                  viewBox="0 0 260 176"
                  fill="none"
                  className="w-full h-full"
                  aria-label="MAKSAB M mark construction geometry"
                >
                  {/* Self-drawing architectural construction lines */}
                  <motion.line
                    x1="15"
                    y1="142"
                    x2="245"
                    y2="142"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: drawGrid ? 1 : 0 }}
                    transition={{ duration: 0.7 }}
                  />
                  <motion.line
                    x1="15"
                    y1="54"
                    x2="245"
                    y2="54"
                    stroke="rgba(255,255,255,0.22)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: drawGrid ? 1 : 0 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                  />
                  {/* Diagonal 45-deg slash guide */}
                  <motion.line
                    x1="46"
                    y1="154"
                    x2="156"
                    y2="24"
                    stroke="#FFDD00"
                    strokeOpacity={activePeak === 1 ? 0.95 : 0.35}
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: drawGrid ? 1 : 0 }}
                    transition={{ duration: 0.85, delay: 0.2 }}
                  />
                  <motion.line
                    x1="138"
                    y1="154"
                    x2="232"
                    y2="36"
                    stroke="#FFDD00"
                    strokeOpacity={activePeak === 0 ? 0.95 : 0.35}
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: drawGrid ? 1 : 0 }}
                    transition={{ duration: 0.85, delay: 0.3 }}
                  />

                  {/* Unstretched centered MAKSAB M glyph in official #FFDD00 */}
                  <g transform="translate(30, 22)">
                    <path
                      d={MAKSAB_M_MAIN_PATH}
                      fill="#FFDD00"
                      opacity={activePeak === 2 ? 0.96 : 1}
                    />
                    <path
                      d={MAKSAB_M_RIGHT_LEG_PATH}
                      fill="#FFDD00"
                    />

                    {/* Sequential highlighted geometry callout circles */}
                    <motion.circle
                      cx="102"
                      cy="26"
                      r="7"
                      fill="none"
                      stroke={activePeak === 0 ? '#FFFFFF' : 'rgba(255,255,255,0.35)'}
                      strokeWidth="1.8"
                      animate={{ scale: activePeak === 0 ? [1, 1.25, 1] : 1 }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                    />
                    <motion.circle
                      cx="152"
                      cy="40"
                      r="7"
                      fill="none"
                      stroke={activePeak === 1 ? '#FFFFFF' : 'rgba(255,255,255,0.35)'}
                      strokeWidth="1.8"
                      animate={{ scale: activePeak === 1 ? [1, 1.25, 1] : 1 }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                    />
                    <motion.circle
                      cx="188"
                      cy="102"
                      r="7"
                      fill="none"
                      stroke={activePeak === 2 ? '#FFFFFF' : 'rgba(255,255,255,0.35)'}
                      strokeWidth="1.8"
                      animate={{ scale: activePeak === 2 ? [1, 1.25, 1] : 1 }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                    />
                  </g>
                </svg>
              </div>

              {/* Peak Callout Selector Strip */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-white/15">
                {t.logoStory.callouts.map((c, i) => {
                  const isActive = activePeak === i;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActivePeak(i)}
                      onMouseEnter={() => setActivePeak(i)}
                      className={`text-start p-3 border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#FFDD00] text-black border-[#FFDD00]'
                          : 'bg-black text-white border-white/15 hover:border-[#FFDD00]'
                      }`}
                    >
                      <div
                        className={`font-mono-label text-[10px] font-bold ${
                          isActive ? 'text-black' : 'text-[#FFDD00]'
                        }`}
                      >
                        [{c.id}] {c.title}
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-snug ${
                          isActive ? 'text-black/85 font-medium' : 'text-neutral-400'
                        }`}
                      >
                        {c.detail}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Editorial Logo Story Copy + Palette Discipline Specimen */}
          <div className="lg:col-span-6 space-y-8">
            <h2
              data-cursor="headline"
              className={`leading-[0.9] text-white ${
                lang === 'ar'
                  ? 'font-display-ar text-4xl sm:text-6xl leading-[1.15]'
                  : 'font-display-en text-5xl sm:text-7xl uppercase tracking-tight'
              }`}
            >
              <span className="block">{t.logoStory.headlineLines[0]}</span>
              <span className="block text-[#FFDD00]">{t.logoStory.headlineLines[1]}</span>
            </h2>

            <p className="text-lg sm:text-xl text-neutral-300 leading-relaxed max-w-xl">
              {t.logoStory.subtext}
            </p>

            {/* Editorial High-Contrast Palette Specimen Box (inspired by deck specimen slide) */}
            <div className="border border-white/20 bg-[#0A0A0A] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div>
                <div
                  className={`text-2xl sm:text-3xl text-white ${
                    lang === 'ar' ? 'font-display-ar' : 'font-display-en uppercase'
                  }`}
                >
                  {t.logoStory.paletteTitle}
                </div>
                <div className="mt-1 text-sm text-[#FFDD00] font-medium">
                  {t.logoStory.paletteSubtitle}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {t.logoStory.paletteNames.map((name, idx) => (
                    <span
                      key={name}
                      className="inline-flex items-center gap-2 px-2.5 py-1 border border-white/15 font-mono-label text-[10px] text-neutral-300"
                    >
                      <span
                        className="w-2.5 h-2.5 border border-white/25"
                        style={{
                          backgroundColor:
                            idx === 0 ? '#000000' : idx === 1 ? '#EDEBE5' : '#FFDD00',
                        }}
                      />
                      <span>{name}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Oversized High-Contrast Editorial Typographic Specimen */}
              <div
                aria-hidden="true"
                className="shrink-0 w-24 h-24 sm:w-28 sm:h-28 bg-[#EDEBE5] text-black flex items-center justify-center border border-white/20 select-none"
              >
                <span
                  className={`leading-none ${
                    lang === 'ar'
                      ? 'font-display-ar text-6xl'
                      : 'font-editorial-en italic font-bold text-7xl'
                  }`}
                >
                  {lang === 'ar' ? 'م' : 'a'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
