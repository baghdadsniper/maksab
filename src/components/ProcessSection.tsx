import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { InteractiveDisplayTitle } from './InteractiveDisplayTitle';
import { CropMarkCross } from './EditorialIcons';

export const ProcessSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStep, setActiveStep] = useState(1); // Defaults to 02 STRATEGIZE
  const [linesDrawn, setLinesDrawn] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLinesDrawn(true);
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);

    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top < vh * 0.7 && rect.bottom > vh * 0.25) {
        const ratio = Math.min(1, Math.max(0, (vh * 0.65 - rect.top) / (rect.height * 0.65)));
        const idx = Math.min(3, Math.floor(ratio * 4));
        setActiveStep(idx);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const currentStep = t.process.steps[activeStep] || t.process.steps[0];

  return (
    <section
      id="process"
      data-nav-theme="light"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#EDEBE5] text-black overflow-hidden"
    >
      {/* Off-white paper fiber grid + 3% film grain */}
      <div className="pointer-events-none absolute inset-0 maksab-paper-grid" aria-hidden="true" />
      <div className="pointer-events-none absolute -inset-4 maksab-film-grain" aria-hidden="true" />

      <div className="relative z-10 max-w-[1440px] mx-auto">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-black/20">
          <div>
            <span className="font-mono-label text-xs text-black/60 tracking-widest inline-flex items-center gap-2 mb-2">
              <CropMarkCross className="w-3 h-3 text-black/75" />
              <span>{t.process.label}</span>
            </span>
            <InteractiveDisplayTitle
              text={t.process.title}
              lang={lang}
              className={`text-4xl sm:text-6xl text-black ${
                lang === 'ar' ? 'font-display-ar' : 'font-display-en uppercase'
              }`}
            />
          </div>

          <motion.p
            key={currentStep.num}
            initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0.4 }}
            animate={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-black/80 max-w-md font-medium"
          >
            {currentStep.detail}
          </motion.p>
        </div>

        {/* 4 Process Columns with spring yellow highlight, numeral scale, and description mask wipe */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-10">
          {t.process.steps.map((step, idx) => {
            const isActive = idx === activeStep;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActiveStep(idx)}
                onMouseEnter={() => setActiveStep(idx)}
                className="relative text-start p-6 sm:p-8 transition-colors cursor-pointer group overflow-hidden border border-black/15"
              >
                {isActive && (
                  <motion.div
                    layoutId="process-yellow-block"
                    transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                    className="absolute inset-0 bg-[#FFDD00] z-0"
                    aria-hidden="true"
                  />
                )}

                <div className="relative z-10">
                  {/* Hand-drawn top ink divider stroke */}
                  <svg viewBox="0 0 180 12" fill="none" className="w-full h-3 mb-6 overflow-visible" aria-hidden="true">
                    <motion.path
                      d="M 1 6 Q 55 2, 115 7 T 179 5"
                      stroke="#000000"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: linesDrawn ? 1 : 0 }}
                      transition={{ duration: 0.75, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </svg>

                  <div
                    className={`font-display-en text-7xl sm:text-8xl leading-none text-black tabular-nums origin-bottom-left transition-transform duration-300 ${
                      isActive ? 'scale-[1.06]' : 'group-hover:scale-[1.04]'
                    }`}
                  >
                    {step.num}
                  </div>
                  <h3
                    className={`mt-4 text-2xl sm:text-3xl text-black ${
                      lang === 'ar' ? 'font-display-ar' : 'font-display-en uppercase'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <motion.p
                    animate={
                      isActive
                        ? { clipPath: 'inset(0 0 0% 0)', opacity: 1 }
                        : { clipPath: 'inset(0 0 6% 0)', opacity: 0.72 }
                    }
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-3 text-sm text-black leading-relaxed font-medium"
                  >
                    {step.summary}
                  </motion.p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
