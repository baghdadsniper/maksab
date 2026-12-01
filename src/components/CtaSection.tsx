import React, { useEffect, useRef } from 'react';
import { Mail } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WHATSAPP_CONFIG } from '../config/whatsapp';
import {
  useIsFinePointer,
  useMagnetic,
  usePrefersReducedMotion,
} from '../hooks/useAnimationHooks';
import { buildGeneralWhatsAppMessage, formatWhatsAppDirectUrl } from '../utils/maksabLogic';
import { mouseEngine } from '../utils/mouseEngine';
import { MaksabMarkSvg } from './MaksabMarkSvg';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SharpRightArrow } from './EditorialIcons';

export const CtaSection: React.FC = () => {
  const { lang, dir, t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const fine = useIsFinePointer();

  const sectionRef = useRef<HTMLElement | null>(null);
  const circleBtnRef = useRef<HTMLAnchorElement | null>(null);
  const arrowIconRef = useRef<HTMLDivElement | null>(null);
  const waPillRef = useRef<HTMLAnchorElement | null>(null);
  const waPillTextRef = useRef<HTMLSpanElement | null>(null);
  const emailPillRef = useRef<HTMLAnchorElement | null>(null);
  const emailPillTextRef = useRef<HTMLSpanElement | null>(null);
  const needleRefs = useRef<(HTMLDivElement | null)[]>([]);

  useMagnetic(circleBtnRef, 0.35, 160, arrowIconRef);
  useMagnetic(waPillRef, 0.22, 80, waPillTextRef);
  useMagnetic(emailPillRef, 0.22, 80, emailPillTextRef);

  const waHref = formatWhatsAppDirectUrl(buildGeneralWhatsAppMessage(lang));

  // Field of M icons within 200px rotate to face cursor & scale up with smooth spring physics (via shared mouseEngine)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reduced || !fine) return;

    const states = Array.from({ length: 24 }, () => ({
      deg: 0,
      scale: 1,
      vDeg: 0,
      vScale: 0,
    }));
    let waveOrigin: { x: number; y: number; start: number } | null = null;
    let rafId = 0;

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button')) return;
      waveOrigin = { x: e.clientX, y: e.clientY, start: performance.now() };
    };

    const tick = (now: number) => {
      if (!mouseEngine.isHidden()) {
        const ptr = mouseEngine.getSnapshot();

        // Point magnetic big black circle's inner arrow smoothly toward cursor
        if (circleBtnRef.current && arrowIconRef.current && ptr.active) {
          const rect = circleBtnRef.current.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const distToBtn = Math.hypot(ptr.x - cx, ptr.y - cy);
          if (distToBtn < 360) {
            const deg = (Math.atan2(ptr.y - cy, ptr.x - cx) * 180) / Math.PI;
            arrowIconRef.current.dataset.pointing = 'true';
            arrowIconRef.current.style.rotate = `${deg.toFixed(1)}deg`;
          } else if (arrowIconRef.current.dataset.pointing) {
            delete arrowIconRef.current.dataset.pointing;
            arrowIconRef.current.style.rotate = '0deg';
          }
        }

        const waveAge = waveOrigin ? now - waveOrigin.start : 9999;
        const waveRadius = waveAge * 0.85;
        const waveActive = waveOrigin !== null && waveAge < 750;

        for (let i = 0; i < 24; i++) {
          const node = needleRefs.current[i];
          if (!node) continue;

          const rect = node.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;

          let targetDeg = 0;
          let targetScale = 1;
          let pushX = 0;
          let pushY = 0;

          if (ptr.active) {
            const dx = ptr.x - cx;
            const dy = ptr.y - cy;
            const dist = Math.hypot(dx, dy);
            // Rotate & scale icons within 200px radius
            if (dist < 200) {
              targetDeg = (Math.atan2(dy, dx) * 180) / Math.PI;
              targetScale = 1 + (1 - dist / 200) * 0.42;
            }
          }

          if (waveActive && waveOrigin) {
            const wdx = cx - waveOrigin.x;
            const wdy = cy - waveOrigin.y;
            const wDist = Math.hypot(wdx, wdy);
            if (Math.abs(wDist - waveRadius) < 120 && wDist > 1) {
              const strength =
                (1 - Math.abs(wDist - waveRadius) / 120) * (1 - waveAge / 750) * 16;
              pushX = (wdx / wDist) * strength;
              pushY = (wdy / wDist) * strength;
              targetScale += 0.2 * (1 - waveAge / 750);
            }
          }

          // Smooth shortest-angle spring damping
          const st = states[i];
          let diffDeg = targetDeg - st.deg;
          while (diffDeg > 180) diffDeg -= 360;
          while (diffDeg < -180) diffDeg += 360;

          st.vDeg = (st.vDeg + diffDeg * 0.14) * 0.72;
          st.deg += st.vDeg;

          st.vScale = (st.vScale + (targetScale - st.scale) * 0.16) * 0.74;
          st.scale += st.vScale;

          node.style.transform = `translate3d(${pushX.toFixed(1)}px, ${pushY.toFixed(1)}px, 0) rotate(${st.deg.toFixed(1)}deg) scale(${st.scale.toFixed(3)})`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    section.addEventListener('click', onClick);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      section.removeEventListener('click', onClick);
    };
  }, [reduced, fine]);

  return (
    <section
      id="contact"
      data-nav-theme="light"
      ref={sectionRef}
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#FFDD00] text-black overflow-hidden"
    >
      {/* Compass-Needle Field of Black M Icons Behind (200px radius cursor response) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.1] grid grid-cols-4 sm:grid-cols-6 gap-8 p-6 sm:p-10"
      >
        {Array.from({ length: 24 }).map((_, i) => (
          <div key={i} className="flex items-center justify-center">
            <div
              ref={(el) => {
                needleRefs.current[i] = el;
              }}
              className="will-change-transform"
            >
              <MaksabMarkSvg className="w-14 h-10" fill="#000000" />
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-[1440px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 xl:pe-12">
          <div>
            {/* Editorial Printed-Poster Sticker + Booking Window */}
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-block px-3 py-1 bg-black text-[#FFDD00] font-mono-label text-[11px] font-bold tracking-widest -rotate-2 select-none">
                {t.editorialStickers.craft}
              </span>
              <span className="inline-block px-2.5 py-1 border border-black/40 font-mono-label text-[11px] font-semibold text-black select-none">
                {t.editorialStickers.booking}
              </span>
            </div>

            <h2
              data-cursor="headline"
              className={`leading-[0.86] text-black ${
                lang === 'ar'
                  ? 'font-display-ar text-[clamp(3.8rem,12vw,9rem)] leading-[1.04]'
                  : 'font-display-en text-[clamp(4.2rem,13vw,11rem)] uppercase tracking-tight'
              }`}
            >
              <span className="block">{t.cta.titleLines[0]}</span>
              <span className="block">{t.cta.titleLines[1]}</span>
            </h2>
            <p className="mt-5 text-base sm:text-lg text-black/85 max-w-xl font-medium">
              {t.cta.subtitle}
            </p>
          </div>

          {/* Giant Round Magnetic Black Arrow Button linking directly to WhatsApp */}
          <a
            ref={circleBtnRef}
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.cta.arrowLabel}
            className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-black text-[#FFDD00] flex items-center justify-center hover:scale-105 transition-transform duration-200 shrink-0 cursor-pointer"
          >
            <div
              ref={arrowIconRef}
              className="flex items-center justify-center transition-[rotate] duration-150 pointer-events-none"
            >
              <SharpRightArrow rtl={dir === 'rtl'} className="w-9 h-9 sm:w-11 sm:h-11" />
            </div>
          </a>
        </div>

        {/* Normal Clean Contact Block: Large WhatsApp Pill (+20 109 071 1831) + Email Pill */}
        <div className="mt-12 sm:mt-16 max-w-4xl border-t border-black/20 pt-8">
          <div className="flex flex-wrap items-center gap-4">
            <a
              ref={waPillRef}
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="cta-whatsapp-pill"
              className="group maksab-dir-btn inline-flex items-center gap-3 px-7 py-4 rounded-full bg-black text-[#FFDD00] border-2 border-black font-bold text-sm sm:text-base overflow-hidden cursor-pointer"
            >
              <span
                ref={waPillTextRef}
                className="relative z-10 inline-flex items-center gap-3 pointer-events-none"
              >
                <WhatsAppIcon className="w-5 h-5 shrink-0" strokeWidth={1.5} />
                <span className="maksab-roll-link">
                  <span className="roll-inner">
                    <span>{t.cta.whatsappPillLabel}</span>
                    <span className="roll-clone !text-black" aria-hidden="true">
                      {t.cta.whatsappPillLabel}
                    </span>
                  </span>
                </span>
                <span
                  dir="ltr"
                  className="font-mono-label text-xs sm:text-sm px-2.5 py-0.5 rounded-full bg-[#FFDD00] text-black font-bold"
                >
                  {WHATSAPP_CONFIG.numberDisplay}
                </span>
              </span>
            </a>

            <a
              ref={emailPillRef}
              href={`mailto:${WHATSAPP_CONFIG.emailPlaceholder}`}
              data-testid="cta-email-pill"
              className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-transparent text-black border-2 border-black font-bold text-sm sm:text-base hover:bg-black hover:text-[#FFDD00] transition-colors cursor-pointer"
            >
              <span
                ref={emailPillTextRef}
                className="inline-flex items-center gap-3 pointer-events-none"
              >
                <Mail className="w-5 h-5 shrink-0" strokeWidth={1.5} />
                <span className="maksab-roll-link">
                  <span className="roll-inner">
                    <span>{t.cta.emailPillLabel}</span>
                    <span className="roll-clone !text-[#FFDD00]" aria-hidden="true">
                      {t.cta.emailPillLabel}
                    </span>
                  </span>
                </span>
                <span dir="ltr" className="font-mono-label text-xs sm:text-sm opacity-80">
                  {WHATSAPP_CONFIG.emailPlaceholder}
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
