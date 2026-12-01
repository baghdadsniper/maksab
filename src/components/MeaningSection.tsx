import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { HERO_IMAGE } from '../config/heroMedia';
import { usePrefersReducedMotion } from '../hooks/useAnimationHooks';
import { CropMarkCross } from './EditorialIcons';

export const MeaningSection: React.FC = () => {
  const { lang, dir, t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const headlineInView = useInView(headlineRef, { once: true, amount: 0.12 });
  const [cardShiftY, setCardShiftY] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      setCardShiftY(Math.max(-36, Math.min(36, center * -0.07)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);

  const showHeadline = reduced || headlineInView;

  return (
    <section
      id="meaning"
      data-nav-theme="light"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#EDEBE5] text-black overflow-hidden border-b border-black/15"
    >
      {/* Ultra-faint paper grid + 3% film grain */}
      <div className="pointer-events-none absolute inset-0 maksab-paper-grid" aria-hidden="true" />
      <div className="pointer-events-none absolute -inset-4 maksab-film-grain" aria-hidden="true" />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Top Meta Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-black/15">
          <span className="font-mono-label text-xs font-bold tracking-widest text-black/75 inline-flex items-center gap-2">
            <CropMarkCross className="w-3 h-3 text-black/75" />
            <span>{t.meaning.label}</span>
          </span>
          <span className="font-mono-label text-[11px] text-black/60">
            {t.editorialStickers.issue} · {t.editorialStickers.est}
          </span>
        </div>

        {/* Giant Overlapping Composition: Portrait Card Translating Over Giant Stacked Headline */}
        <div className="relative mt-10 sm:mt-14 pb-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Giant Stacked Typography */}
            <div className="lg:col-span-7 relative z-10">
              <h2
                ref={headlineRef}
                data-cursor="headline"
                className={`leading-[0.88] text-black ${
                  lang === 'ar'
                    ? 'font-display-ar text-[clamp(3.6rem,10vw,7.4rem)] leading-[1.08]'
                    : 'font-display-en text-[clamp(4.2rem,10.5vw,8.8rem)] uppercase tracking-tight'
                }`}
              >
                {t.meaning.headlineLines.map((line, lIdx) => {
                  const words = line.split(' ');
                  return (
                    <span key={line} className="block overflow-hidden py-1">
                      <motion.span
                        initial={reduced ? { y: '0%' } : { y: '105%' }}
                        animate={{ y: showHeadline ? '0%' : '105%' }}
                        transition={{
                          duration: 0.65,
                          delay: lIdx * 0.1,
                          ease: [0.76, 0, 0.24, 1],
                        }}
                        className="inline-block"
                      >
                        {words.map((word, wIdx) => {
                          const isWin = word === t.meaning.highlightWord;
                          return (
                            <React.Fragment key={`${lIdx}-${wIdx}`}>
                              {isWin ? (
                                <span className="relative inline-block px-2 sm:px-3 text-black">
                                  {/* Yellow block wiping behind WIN. / تكسب. */}
                                  <motion.span
                                    aria-hidden="true"
                                    initial={reduced ? { scaleX: 1 } : { scaleX: 0 }}
                                    animate={{ scaleX: showHeadline ? 1 : 0 }}
                                    transition={{
                                      duration: 0.55,
                                      delay: 0.22,
                                      ease: [0.16, 1, 0.3, 1],
                                    }}
                                    className="absolute inset-0 bg-[#FFDD00] -z-10"
                                    style={{
                                      transformOrigin: dir === 'rtl' ? 'right' : 'left',
                                    }}
                                  />
                                  {word}
                                </span>
                              ) : (
                                <span>{word}</span>
                              )}
                              {wIdx < words.length - 1 ? ' ' : ''}
                            </React.Fragment>
                          );
                        })}
                      </motion.span>
                    </span>
                  );
                })}
              </h2>

              <p className="mt-8 text-lg sm:text-xl lg:text-2xl text-black/85 leading-relaxed max-w-2xl font-medium">
                {t.meaning.body}
              </p>
            </div>

            {/* Overlapping Rounded Portrait Card Featuring Saudi Silhouette + Yellow M */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div
                style={{
                  transform: reduced
                    ? undefined
                    : `translate3d(0, ${cardShiftY.toFixed(1)}px, 0)`,
                }}
                className="relative w-full max-w-[390px] sm:max-w-[430px] rounded-[28px] bg-black border-2 border-black overflow-visible transition-transform duration-150 ease-out"
              >
                {/* Vertical Side Pill Tab Inspired by Kentyle Card */}
                <div
                  aria-hidden="true"
                  className={`hidden sm:flex items-center justify-center absolute top-10 px-3 py-1.5 rounded-full bg-[#FFDD00] text-black border border-black font-mono-label text-[10px] font-bold tracking-widest z-20 ${
                    dir === 'rtl'
                      ? '-right-8 -rotate-90 origin-center'
                      : '-left-10 -rotate-90 origin-center'
                  }`}
                >
                  {t.meaning.cardTag}
                </div>

                <div className="relative overflow-hidden bg-black">
                  <img
                    src={HERO_IMAGE.webp}
                    alt={t.meaning.cardCaption}
                    className="w-full h-[360px] sm:h-[420px] object-cover object-top"
                  />
                  <div className="p-5 bg-black text-white border-t border-white/15 flex items-center justify-between gap-4">
                    <span className="text-xs sm:text-sm font-medium text-neutral-200">
                      {t.meaning.cardCaption}
                    </span>
                    <span className="shrink-0 w-3 h-3 bg-[#FFDD00]" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sample Placeholder "Brands we grow" Monochrome Strip */}
        <div className="mt-10 pt-8 border-t border-black/15 xl:pe-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <span className="font-mono-label text-[10px] text-black/60 tracking-widest shrink-0">
              {t.meaning.brandsLabel}
            </span>
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              {t.meaning.placeholderBrands.map((brand) => (
                <span
                  key={brand}
                  className="font-display-en text-lg sm:text-xl text-black/55 hover:text-black transition-colors tracking-wide select-none"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
