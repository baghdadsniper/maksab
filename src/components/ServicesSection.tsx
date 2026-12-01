import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useIsFinePointer, usePrefersReducedMotion } from '../hooks/useAnimationHooks';
import { buildServiceWhatsAppMessage, formatWhatsAppDirectUrl } from '../utils/maksabLogic';
import { mouseEngine } from '../utils/mouseEngine';
import { ServiceItem } from '../i18n/dictionary';
import { ServicePreviewVisual } from './ServicePreviews';
import { WhatsAppIcon } from './WhatsAppIcon';
import { InteractiveDisplayTitle } from './InteractiveDisplayTitle';
import { CropMarkCross, SharpSlashArrow } from './EditorialIcons';

interface TrailCard {
  id: number;
  x: number;
  y: number;
  rot: number;
  serviceKey: ServiceItem['key'];
}

export const ServicesSection: React.FC = () => {
  const { lang, dir, t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const fine = useIsFinePointer();

  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [trailCards, setTrailCards] = useState<TrailCard[]>([]);

  const floatCardRef = useRef<HTMLDivElement | null>(null);
  const listWrapRef = useRef<HTMLDivElement | null>(null);
  const pointerTarget = useRef({ x: 0, y: 0, vx: 0, lastSpawn: 0 });
  const floatPos = useRef({ x: 0, y: 0, rot: 0 });

  const activeService = t.services.items[activeIdx] || t.services.items[0];
  const previewService =
    hoveredIdx !== null ? t.services.items[hoveredIdx] || activeService : activeService;

  // Floating cursor preview card with inertia, velocity rotation, and shared mouseEngine tracking
  useEffect(() => {
    if (reduced || !fine) return;

    const unsub = mouseEngine.subscribe((ptr) => {
      if (!ptr.active || hoveredIdx === null) return;
      const offsetX = dir === 'rtl' ? -350 : 28;
      const nextX = ptr.x + offsetX;
      const nextY = ptr.y - 115;
      pointerTarget.current.vx = ptr.vx;
      pointerTarget.current.x = nextX;
      pointerTarget.current.y = nextY;

      const now = performance.now();
      if (ptr.speed > 20 && now - pointerTarget.current.lastSpawn > 75) {
        pointerTarget.current.lastSpawn = now;
        const itemKey = (t.services.items[hoveredIdx] || activeService).key;
        const newCard: TrailCard = {
          id: now + Math.random(),
          x: nextX,
          y: nextY,
          rot: Math.max(-8, Math.min(8, ptr.vx * 0.35)),
          serviceKey: itemKey,
        };
        setTrailCards((prev) => [...prev.slice(-4), newCard]);
        window.setTimeout(() => {
          setTrailCards((prev) => prev.filter((c) => c.id !== newCard.id));
        }, 320);
      }
    });

    let rafId = 0;
    const tick = () => {
      if (!mouseEngine.isHidden() && floatCardRef.current && hoveredIdx !== null) {
        floatPos.current.x += (pointerTarget.current.x - floatPos.current.x) * 0.18;
        floatPos.current.y += (pointerTarget.current.y - floatPos.current.y) * 0.18;
        const desiredRot = Math.max(-10, Math.min(10, pointerTarget.current.vx * 0.45));
        floatPos.current.rot += (desiredRot - floatPos.current.rot) * 0.16;
        pointerTarget.current.vx *= 0.85;

        floatCardRef.current.style.transform = `translate3d(${floatPos.current.x.toFixed(1)}px, ${floatPos.current.y.toFixed(1)}px, 0) rotate(${floatPos.current.rot.toFixed(2)}deg)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      unsub();
      cancelAnimationFrame(rafId);
    };
  }, [reduced, fine, hoveredIdx, dir, t.services.items, activeService]);

  return (
    <section
      id="services"
      data-nav-theme="dark"
      className="relative z-10 py-20 sm:py-28 border-b border-white/15 overflow-hidden"
    >
      {/* Giant Cropped Title Bleeding Edges — Spring Physics Cursor Letter Push */}
      <div className="w-full overflow-hidden mb-10 sm:mb-16 px-2">
        <InteractiveDisplayTitle
          text={t.services.title}
          lang={lang}
          className={`leading-[0.84] select-none whitespace-nowrap text-center ${
            lang === 'ar'
              ? 'font-display-ar text-[clamp(4.5rem,20vw,18rem)] text-white'
              : 'font-display-en text-[clamp(5.2rem,24vw,24rem)] uppercase text-white tracking-tight'
          }`}
        />
      </div>

      {/* Fast-move trailing snapshot frames (desktop hover only) */}
      {!reduced &&
        fine &&
        trailCards.map((card) => (
          <div
            key={card.id}
            aria-hidden="true"
            style={{
              transform: `translate3d(${card.x}px, ${card.y}px, 0) rotate(${card.rot}deg)`,
            }}
            className="hidden lg:block fixed top-0 left-0 z-[38] pointer-events-none w-[290px] h-[210px] border border-white/25 bg-black p-2 opacity-35 transition-opacity duration-300"
          >
            <ServicePreviewVisual serviceKey={card.serviceKey} />
          </div>
        ))}

      {/* Cursor-following floating preview card with clip-path wipe & velocity rotation */}
      {!reduced && fine && (
        <AnimatePresence>
          {hoveredIdx !== null && (
            <motion.div
              ref={floatCardRef}
              key="service-float-card"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="hidden lg:block fixed top-0 left-0 z-[39] pointer-events-none w-[310px] h-[220px] border-2 border-[#FFDD00] bg-black p-2 will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={previewService.key}
                  initial={{ clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ clipPath: 'inset(0 0% 0 0)' }}
                  exit={{ clipPath: 'inset(0 0 0 100%)' }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  <ServicePreviewVisual serviceKey={previewService.key} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-white/15">
          <span className="font-mono-label text-xs text-[#FFDD00] tracking-widest inline-flex items-center gap-2">
            <CropMarkCross className="w-3 h-3" />
            <span>[003] · {t.services.title}</span>
          </span>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md">
            {t.services.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Interactive 6 Service Rows */}
          <div
            ref={listWrapRef}
            onMouseLeave={() => setHoveredIdx(null)}
            className="lg:col-span-7 divide-y divide-white/15 border-y border-white/15"
          >
            {t.services.items.map((item, idx) => {
              const isActive = idx === activeIdx;
              const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
              const serviceWaHref = formatWhatsAppDirectUrl(
                buildServiceWhatsAppMessage(item.title, lang)
              );

              return (
                <div
                  key={item.id}
                  data-cursor="service"
                  onMouseEnter={() => {
                    setHoveredIdx(idx);
                    setActiveIdx(idx);
                  }}
                  className={`group transition-opacity duration-200 ${
                    isDimmed ? 'opacity-25' : 'opacity-100'
                  }`}
                >
                  <button
                    type="button"
                    onFocus={() => setActiveIdx(idx)}
                    onClick={() => setActiveIdx(idx)}
                    aria-expanded={isActive}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-start cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                      <span
                        className={`font-mono-label text-xs shrink-0 transition-colors ${
                          isActive ? 'text-[#FFDD00]' : 'text-neutral-500'
                        }`}
                      >
                        {item.id}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3
                            className={`text-xl sm:text-2xl lg:text-3xl font-bold transition-colors ${
                              isActive ? 'text-[#FFDD00]' : 'text-white group-hover:text-[#FFDD00]'
                            } ${lang === 'ar' ? 'font-display-ar font-normal' : ''}`}
                          >
                            {item.title}
                          </h3>
                          {/* Small yellow round count badge */}
                          <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-[#FFDD00] text-black font-mono-label text-[10px] font-bold">
                            {item.badgeNumber}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-neutral-400">
                          {item.tagline}
                        </p>

                        {/* Sequential lighting Tri-Chip (SEO / AEO / GEO) */}
                        {item.triChip && (
                          <div className="mt-2.5 flex flex-wrap items-center gap-2">
                            {item.triChip.map((chip, cIdx) => (
                              <motion.span
                                key={chip}
                                animate={
                                  isActive
                                    ? {
                                        backgroundColor: '#FFDD00',
                                        color: '#000000',
                                        borderColor: '#FFDD00',
                                      }
                                    : {
                                        backgroundColor: '#000000',
                                        color: '#FFFFFF',
                                        borderColor: 'rgba(255,255,255,0.28)',
                                      }
                                }
                                transition={{
                                  duration: 0.25,
                                  delay: isActive ? cIdx * 0.14 : 0,
                                }}
                                className="px-2.5 py-0.5 rounded-full border font-mono-label text-[10px] font-bold tracking-wider"
                              >
                                {chip}
                              </motion.span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>

                    <span
                      className={`w-10 h-10 border flex items-center justify-center shrink-0 transition-all duration-300 ${
                        isActive
                          ? 'bg-[#FFDD00] border-[#FFDD00] text-black rotate-45'
                          : 'border-white/25 text-white group-hover:border-[#FFDD00] group-hover:text-[#FFDD00]'
                      }`}
                    >
                      <SharpSlashArrow rtl={dir === 'rtl'} className="w-4 h-4" />
                    </span>
                  </button>

                  {/* Expanded Deliverables + Direct WhatsApp Link */}
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 ps-9 sm:ps-14 pe-4 space-y-4">
                          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-neutral-300">
                            {item.deliverables.map((del) => (
                              <span key={del} className="inline-flex items-center gap-2">
                                <span className="text-[#FFDD00]">·</span>
                                <span>{del}</span>
                              </span>
                            ))}
                          </div>

                          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                            <span className="text-xs text-neutral-400">{item.outcome}</span>
                            <a
                              href={serviceWaHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-mono-label font-semibold text-[#FFDD00] border-b border-[#FFDD00]/60 hover:border-[#FFDD00] pb-0.5 cursor-pointer"
                            >
                              <WhatsAppIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
                              <span>{t.services.askAbout}</span>
                              <span>{dir === 'rtl' ? '←' : '→'}</span>
                            </a>
                          </div>

                          <div className="lg:hidden h-56 pt-2">
                            <ServicePreviewVisual serviceKey={item.key} />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Desktop Editorial Active Preview Panel */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="border border-white/20 bg-black p-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/15">
                <span className="font-mono-label text-xs text-[#FFDD00]">
                  {activeService.id}
                </span>
                <span className="text-xs text-neutral-300 font-medium">
                  {activeService.title}
                </span>
              </div>
              <div className="h-[300px]">
                <ServicePreviewVisual key={activeService.key} serviceKey={activeService.key} />
              </div>
              <div className="mt-5 flex items-center justify-between gap-4 pt-4 border-t border-white/15">
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {activeService.outcome}
                </p>
                <a
                  href={formatWhatsAppDirectUrl(
                    buildServiceWhatsAppMessage(activeService.title, lang)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FFDD00] text-black text-xs font-bold hover:bg-white transition-colors cursor-pointer"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{t.services.askAbout}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
