import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { usePrefersReducedMotion } from '../hooks/useAnimationHooks';
import { InteractiveDisplayTitle } from './InteractiveDisplayTitle';

// Placeholder agency benchmark KPIs — replace with verified client reporting figures before launch.
export const ResultsSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (reduced) {
      setInView(true);
      return;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reduced]);

  return (
    <section
      id="results"
      data-nav-theme="dark"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-b border-white/15 bg-black overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-6 border-b border-white/15">
          <div>
            <span className="font-mono-label text-xs text-[#FFDD00] tracking-widest block mb-2">
              {t.results.label}
            </span>
            <InteractiveDisplayTitle
              text={t.results.title}
              lang={lang}
              className={`text-4xl sm:text-6xl text-white ${
                lang === 'ar' ? 'font-display-ar' : 'font-display-en uppercase'
              }`}
            />
          </div>
          <span className="font-mono-label text-[11px] text-neutral-500">
            {t.results.note}
          </span>
        </div>

        {/* 4 Giant Yellow Condensed Stat Blocks with Slot-Machine Roll */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {t.results.items.map((stat, idx) => (
            <SlotRollStatItem
              key={stat.label}
              valueStr={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              tag={stat.tag}
              inView={inView}
              delay={idx * 95}
              isArabic={lang === 'ar'}
              reduced={reduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

interface SlotRollStatItemProps {
  valueStr: string;
  suffix: string;
  label: string;
  tag: string;
  inView: boolean;
  delay: number;
  isArabic: boolean;
  reduced: boolean;
}

const SlotRollStatItem: React.FC<SlotRollStatItemProps> = ({
  valueStr,
  suffix,
  label,
  tag,
  inView,
  delay,
  isArabic,
  reduced,
}) => {
  const fullToken = `${valueStr}${suffix}`;
  const digits = fullToken.split('');

  return (
    <div className="relative border-t border-white/15 pt-6 flex items-start justify-between gap-2">
      <div>
        <div className="font-display-en text-6xl sm:text-7xl lg:text-8xl text-[#FFDD00] leading-none tabular-nums flex items-baseline overflow-hidden">
          {digits.map((ch, i) => (
            <span key={`${ch}-${i}`} className="inline-block overflow-hidden h-[1.02em]">
              <motion.span
                initial={reduced ? { y: '0%' } : { y: '115%' }}
                animate={inView ? { y: '0%' } : { y: '115%' }}
                transition={{
                  duration: 0.65,
                  delay: reduced ? 0 : delay / 1000 + i * 0.055,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="inline-block"
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </div>

        <div
          className={`mt-3 text-sm sm:text-base font-bold text-white tracking-wide ${
            isArabic ? '' : 'uppercase'
          }`}
        >
          {label}
        </div>
      </div>

      {/* Tiny rotated mono label beside each stat */}
      <span
        aria-hidden="true"
        className="hidden sm:inline-block font-mono-label text-[9px] text-neutral-500 tracking-widest uppercase origin-top-left rotate-90 translate-y-2 whitespace-nowrap select-none"
      >
        {tag}
      </span>
    </div>
  );
};
