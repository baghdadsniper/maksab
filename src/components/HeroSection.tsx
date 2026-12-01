import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import {
  useIsFinePointer,
  useMagnetic,
  usePrefersReducedMotion,
} from '../hooks/useAnimationHooks';
import { buildGeneralWhatsAppMessage, formatWhatsAppDirectUrl } from '../utils/maksabLogic';
import { mouseEngine } from '../utils/mouseEngine';
import { Hero3DMark } from './Hero3DMark';
import { MaksabMarkSvg } from './MaksabMarkSvg';
import { CropMarkCross, SharpDownArrow, SharpRightArrow } from './EditorialIcons';

const TRAIL_COUNT = 6;
const TRAIL_OPACITIES = [0.55, 0.44, 0.34, 0.25, 0.17, 0.1];

export const HeroSection: React.FC = () => {
  const { lang, dir, t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const fine = useIsFinePointer();

  const sectionRef = useRef<HTMLElement | null>(null);
  const trailIconRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bgSpotlightRef = useRef<HTMLDivElement | null>(null);
  const gridRevealRef = useRef<HTMLDivElement | null>(null);
  const yellowSpotlightMaskRef = useRef<HTMLDivElement | null>(null);
  const yellowMParallaxRef = useRef<HTMLDivElement | null>(null);
  const threeDParallaxRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);

  const primaryBtnRef = useRef<HTMLAnchorElement | null>(null);
  const primaryTextRef = useRef<HTMLSpanElement | null>(null);
  const secondaryBtnRef = useRef<HTMLAnchorElement | null>(null);
  const secondaryTextRef = useRef<HTMLSpanElement | null>(null);

  const [scribbleWobble, setScribbleWobble] = useState(0);
  const [rotWordIdx, setRotWordIdx] = useState(0);

  useMagnetic(primaryBtnRef, 0.25, 80, primaryTextRef);
  useMagnetic(secondaryBtnRef, 0.22, 80, secondaryTextRef);

  const waHref = formatWhatsAppDirectUrl(buildGeneralWhatsAppMessage(lang));

  // Rolling vertical word swap every 2000ms (zero typing/caret effect)
  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      if (!document.hidden) {
        setRotWordIdx((prev) => (prev + 1) % t.hero.rotatingWords.length);
      }
    }, 2000);
    return () => window.clearInterval(id);
  }, [reduced, t.hero.rotatingWords.length]);

  // Reset rolling index cleanly when language toggles
  useEffect(() => {
    setRotWordIdx(0);
  }, [lang]);

  // Combined Hero Mouse System using Single Shared MouseEngine (60fps, transform/opacity only)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reduced || !fine) {
      if (yellowSpotlightMaskRef.current) {
        yellowSpotlightMaskRef.current.style.webkitMaskImage = 'none';
        yellowSpotlightMaskRef.current.style.maskImage = 'none';
      }
      return;
    }

    let scrollYOffset = Math.min(180, window.scrollY * 0.22);
    let spotX = 62;
    let spotY = 50;
    let targetSpotX = 62;
    let targetSpotY = 50;
    let spotRadius = 260;
    let targetRadius = 260;
    let stillTimer = 0;

    // 6-item hero cursor trail coordinates (strictly confined inside Hero section)
    const trailNodes = Array.from({ length: TRAIL_COUNT }, () => ({
      x: -200,
      y: -200,
      opacity: 0,
    }));
    let insideHero = false;
    let localMouseX = -200;
    let localMouseY = -200;
    let rafId = 0;

    const armRevealTimer = () => {
      window.clearTimeout(stillTimer);
      targetRadius = 260;
      stillTimer = window.setTimeout(() => {
        targetRadius = 1150;
      }, 1200);
    };
    armRevealTimer();

    const onScroll = () => {
      scrollYOffset = Math.min(180, window.scrollY * 0.22);
    };

    const unsub = mouseEngine.subscribe((ptr) => {
      const secRect = section.getBoundingClientRect();
      insideHero =
        ptr.active &&
        ptr.x >= secRect.left &&
        ptr.x <= secRect.right &&
        ptr.y >= secRect.top &&
        ptr.y <= secRect.bottom;

      if (insideHero) {
        localMouseX = ptr.x - secRect.left;
        localMouseY = ptr.y - secRect.top;
      }

      if (yellowSpotlightMaskRef.current && ptr.active) {
        const sRect = yellowSpotlightMaskRef.current.getBoundingClientRect();
        targetSpotX = ((ptr.x - sRect.left) / Math.max(1, sRect.width)) * 100;
        targetSpotY = ((ptr.y - sRect.top) / Math.max(1, sRect.height)) * 100;
      }

      if (ptr.active) {
        armRevealTimer();
      }
    });

    const tick = () => {
      if (!mouseEngine.isHidden()) {
        const ptr = mouseEngine.getSnapshot();
        const clientX = ptr.active ? ptr.x : window.innerWidth * 0.62;
        const clientY = ptr.active ? ptr.y : window.innerHeight * 0.5;

        // 1) Soft yellow 25% opacity spotlight over Hero background & brighter hairline grid mask
        if (bgSpotlightRef.current && gridRevealRef.current) {
          if (insideHero) {
            bgSpotlightRef.current.style.opacity = '1';
            bgSpotlightRef.current.style.background = `radial-gradient(circle 280px at ${localMouseX.toFixed(0)}px ${localMouseY.toFixed(0)}px, rgba(255, 221, 0, 0.25), rgba(255, 221, 0, 0) 72%)`;

            gridRevealRef.current.style.opacity = '1';
            const gMask = `radial-gradient(circle 240px at ${localMouseX.toFixed(0)}px ${localMouseY.toFixed(0)}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 78%)`;
            gridRevealRef.current.style.webkitMaskImage = gMask;
            gridRevealRef.current.style.maskImage = gMask;
          } else {
            bgSpotlightRef.current.style.opacity = '0';
            gridRevealRef.current.style.opacity = '0';
          }
        }

        // 2) Giant yellow background M spotlight + 30px opposite cursor parallax
        spotX += (targetSpotX - spotX) * 0.11;
        spotY += (targetSpotY - spotY) * 0.11;
        spotRadius += (targetRadius - spotRadius) * 0.06;

        if (yellowSpotlightMaskRef.current) {
          const maskGrad = `radial-gradient(circle ${spotRadius.toFixed(0)}px at ${spotX.toFixed(1)}% ${spotY.toFixed(1)}%, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)`;
          yellowSpotlightMaskRef.current.style.webkitMaskImage = maskGrad;
          yellowSpotlightMaskRef.current.style.maskImage = maskGrad;
        }

        const nx = (clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
        const ny = (clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        const flip = dir === 'rtl' ? ' scaleX(-1)' : '';

        if (yellowMParallaxRef.current) {
          yellowMParallaxRef.current.style.transform = `translate3d(${(-nx * 30).toFixed(1)}px, ${(scrollYOffset * 0.42 - ny * 22).toFixed(1)}px, 0)${flip}`;
        }
        if (threeDParallaxRef.current) {
          threeDParallaxRef.current.style.transform = `translate3d(${(nx * 24).toFixed(1)}px, ${(-scrollYOffset * 0.22 + ny * 16).toFixed(1)}px, 0)`;
        }

        // 3) Headline 150px magnetic lift + slight scale + shift (EN per-letter, AR per-word)
        if (headlineRef.current && ptr.active) {
          const radius = 150;
          if (lang === 'en') {
            const chars = headlineRef.current.querySelectorAll<HTMLElement>('[data-mag-char]');
            chars.forEach((ch) => {
              const r = ch.getBoundingClientRect();
              const cx = r.left + r.width / 2;
              const cy = r.top + r.height / 2;
              const dx = cx - ptr.x;
              const dy = cy - ptr.y;
              const dist = Math.hypot(dx, dy);
              if (dist < radius && dist > 0.5) {
                const power = 1 - dist / radius;
                const shiftX = (dx / dist) * power * 9;
                const shiftY = -power * 8 + (dy / dist) * power * 5;
                const sc = 1 + power * 0.08;
                ch.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
              } else if (ch.style.transform) {
                ch.style.transform = '';
              }
            });
          } else {
            const words = headlineRef.current.querySelectorAll<HTMLElement>('[data-mag-word]');
            words.forEach((wd) => {
              const r = wd.getBoundingClientRect();
              const cx = r.left + r.width / 2;
              const cy = r.top + r.height / 2;
              const dist = Math.hypot(cx - ptr.x, cy - ptr.y);
              if (dist < radius) {
                const power = 1 - dist / radius;
                const lift = -power * 7;
                const sc = 1 + power * 0.05;
                wd.style.transform = `translate3d(0, ${lift.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
              } else if (wd.style.transform) {
                wd.style.transform = '';
              }
            });
          }
        }

        // 4) Subtle 6-icon yellow M silhouette trail (strictly in Hero section)
        for (let i = 0; i < TRAIL_COUNT; i++) {
          const node = trailNodes[i];
          const tx = i === 0 ? localMouseX : trailNodes[i - 1].x;
          const ty = i === 0 ? localMouseY : trailNodes[i - 1].y;
          const lerpSpeed = 0.28 - i * 0.028;

          if (insideHero && node.opacity < 0.02 && i === 0 && node.x < -100) {
            node.x = tx;
            node.y = ty;
          } else {
            node.x += (tx - node.x) * lerpSpeed;
            node.y += (ty - node.y) * lerpSpeed;
          }

          const targetOp = insideHero ? TRAIL_OPACITIES[i] : 0;
          node.opacity += (targetOp - node.opacity) * 0.14;

          const el = trailIconRefs.current[i];
          if (el) {
            const scale = 1 - i * 0.09;
            const tilt = ((i % 2 === 0 ? 1 : -1) * (i * 3)).toFixed(1);
            el.style.opacity = node.opacity.toFixed(3);
            el.style.transform = `translate3d(${(node.x - 9).toFixed(1)}px, ${(node.y - 7).toFixed(1)}px, 0) scale(${scale.toFixed(2)}) rotate(${tilt}deg)`;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      unsub();
      cancelAnimationFrame(rafId);
      window.clearTimeout(stillTimer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [reduced, fine, dir, lang]);

  return (
    <section
      id="hero"
      data-nav-theme="dark"
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-24 pb-8 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Hero Cursor Spotlight revealing 25% soft yellow gradient & brighter 12-col hairline grid */}
      {!reduced && fine && (
        <>
          <div
            ref={bgSpotlightRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300 opacity-0"
          />
          <div
            ref={gridRevealRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] opacity-0 transition-opacity duration-300"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(255, 221, 0, 0.24) 1px, transparent 1px)',
              backgroundSize: 'calc(100% / 12) 100%',
            }}
          />
        </>
      )}

      {/* Hero-Only 6 Small Fading Yellow M-Icon Silhouettes Cursor Trail */}
      {!reduced && fine && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[15] overflow-hidden"
        >
          {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
            <div
              key={i}
              ref={(el) => {
                trailIconRefs.current[i] = el;
              }}
              style={{ opacity: 0 }}
              className="absolute top-0 left-0 w-[18px] h-[14px] will-change-transform"
            >
              <MaksabMarkSvg className="w-full h-full" fill="#FFDD00" />
            </div>
          ))}
        </div>
      )}

      {/* Background M-peaks: faint 1px outline always present + solid yellow M revealed by spotlight mask (30px parallax) */}
      <div
        ref={yellowMParallaxRef}
        aria-hidden="true"
        className={`hidden md:block pointer-events-none absolute bottom-12 w-[66vw] lg:w-[56vw] max-w-[820px] z-[3] ${
          dir === 'rtl' ? '-left-[5vw]' : '-right-[5vw]'
        }`}
        style={{
          transform: dir === 'rtl' ? 'scaleX(-1)' : undefined,
        }}
      >
        <div className="relative w-full">
          <MaksabMarkSvg
            className="w-full h-auto"
            fill="transparent"
            stroke="rgba(255, 221, 0, 0.22)"
            strokeWidth={1.4}
          />
          <div ref={yellowSpotlightMaskRef} className="absolute inset-0">
            <MaksabMarkSvg className="w-full h-auto" fill="#FFDD00" />
          </div>
        </div>
      </div>

      {/* Floating 3D Glossy Black M with hard yellow rim light */}
      <div
        ref={threeDParallaxRef}
        className={`hidden md:block pointer-events-none absolute bottom-16 lg:bottom-20 w-[400px] h-[330px] lg:w-[540px] lg:h-[420px] z-10 ${
          dir === 'rtl' ? 'left-[3vw] lg:left-[5vw]' : 'right-[3vw] lg:right-[5vw]'
        }`}
      >
        <Hero3DMark />
      </div>

      {/* Top Corner Metadata Row + Printed-Poster Deck Stamps */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto flex items-center justify-between gap-4 text-xs font-mono-label text-neutral-400">
        <div className="flex items-center gap-3">
          <CropMarkCross className="w-3 h-3 text-neutral-500" />
          <span>{t.hero.topLeftLabel}</span>
          <span className="hidden sm:inline-block px-2 py-0.5 bg-[#FFDD00] text-black font-bold text-[10px] tracking-widest -rotate-2 border border-black select-none">
            {t.editorialStickers.est}
          </span>
          <span className="hidden md:inline-block text-neutral-400">
            {t.editorialStickers.booking}
          </span>
        </div>
        <span className="text-[#FFDD00]">{t.hero.topRightLabel}</span>
      </div>

      {/* Main Hero Editorial Content */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto my-auto py-8 sm:py-12">
        <div className="max-w-4xl">
          <h1
            ref={headlineRef}
            data-cursor="headline"
            className={`leading-[0.9] tracking-tight ${
              lang === 'ar'
                ? 'font-display-ar text-[clamp(3.2rem,9vw,7.4rem)] leading-[1.08]'
                : 'font-display-en text-[clamp(3.6rem,9.5vw,8.4rem)] uppercase'
            }`}
          >
            {t.hero.headlineLines.map((line, lineIdx) => {
              const words = line.split(' ');
              return (
                <span key={line} className="block overflow-hidden py-0.5">
                  <motion.span
                    initial={reduced ? { y: 0 } : { y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: 0.72,
                      delay: 0.08 * lineIdx,
                      ease: [0.76, 0, 0.24, 1],
                    }}
                    className="inline-block"
                  >
                    {words.map((word, wIdx) => {
                      const isHighlight = word === t.hero.highlightWord;
                      if (isHighlight) {
                        return (
                          <React.Fragment key={`${lineIdx}-${wIdx}`}>
                            <span
                              onMouseEnter={() => setScribbleWobble((k) => k + 1)}
                              className="relative inline-block text-[#FFDD00] px-1 cursor-default"
                            >
                              {lang === 'en'
                                ? word.split('').map((ch, cIdx) => (
                                    <span
                                      key={cIdx}
                                      data-mag-char
                                      className="inline-block transition-transform duration-150 ease-out"
                                    >
                                      {ch}
                                    </span>
                                  ))
                                : word}
                              {/* Hand-drawn SVG scribble circle around PAY. / مكسب. — wobbles smoothly on cursor enter */}
                              <motion.svg
                                key={`scribble-${scribbleWobble}`}
                                viewBox="0 0 240 120"
                                fill="none"
                                initial={
                                  scribbleWobble > 0
                                    ? { rotate: -4, scale: 0.96 }
                                    : false
                                }
                                animate={
                                  scribbleWobble > 0
                                    ? { rotate: [0, -3.5, 2.5, -1, 0], scale: [1, 1.05, 0.98, 1] }
                                    : { rotate: 0, scale: 1 }
                                }
                                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                                className="absolute -inset-x-4 -inset-y-3 w-[calc(100%+2rem)] h-[calc(100%+1.5rem)] pointer-events-none"
                                aria-hidden="true"
                              >
                                <motion.path
                                  d="M18 66 C 14 22, 108 8, 198 20 C 234 26, 232 88, 178 102 C 110 118, 22 106, 16 62 C 12 34, 88 18, 172 28"
                                  stroke="#FFDD00"
                                  strokeWidth="3.2"
                                  strokeLinecap="round"
                                  initial={scribbleWobble === 0 ? { pathLength: 0 } : { pathLength: 1 }}
                                  animate={{ pathLength: 1 }}
                                  transition={{
                                    duration: 0.9,
                                    delay: scribbleWobble === 0 ? 0.4 : 0,
                                    ease: [0.16, 1, 0.3, 1],
                                  }}
                                />
                              </motion.svg>
                            </span>
                            {wIdx < words.length - 1 ? ' ' : ''}
                          </React.Fragment>
                        );
                      }

                      return (
                        <React.Fragment key={`${lineIdx}-${wIdx}`}>
                          {lang === 'en' ? (
                            <span className="inline-block text-white whitespace-nowrap">
                              {word.split('').map((ch, cIdx) => (
                                <span
                                  key={cIdx}
                                  data-mag-char
                                  className="inline-block transition-transform duration-150 ease-out"
                                >
                                  {ch}
                                </span>
                              ))}
                            </span>
                          ) : (
                            <span
                              data-mag-word
                              className="inline-block text-white transition-transform duration-200 ease-out"
                            >
                              {word}
                            </span>
                          )}
                          {wIdx < words.length - 1 ? ' ' : ''}
                        </React.Fragment>
                      );
                    })}
                  </motion.span>
                </span>
              );
            })}
          </h1>

          {/* Vertical Rolling Word Swap every 2 seconds (replaces typing/caret effect) */}
          <div className="mt-5 sm:mt-6 flex items-center gap-3 flex-wrap">
            <div
              className="h-9 sm:h-10 overflow-hidden flex items-center"
              aria-live="polite"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${lang}-${rotWordIdx}`}
                  initial={reduced ? { y: 0, opacity: 1 } : { y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={reduced ? { y: 0, opacity: 1 } : { y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                  className={`inline-block text-[#FFDD00] leading-none ${
                    lang === 'ar'
                      ? 'font-display-ar text-2xl sm:text-3xl'
                      : 'font-display-en text-2xl sm:text-3xl tracking-wide uppercase'
                  }`}
                >
                  {t.hero.rotatingWords[rotWordIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            <span className="inline-block px-2.5 py-0.5 border border-white/25 bg-black text-neutral-300 font-mono-label text-[10px] tracking-widest rotate-2 select-none">
              {t.editorialStickers.origin}
            </span>
          </div>

          {/* Editorial Subtext */}
          <div className="mt-3 max-w-lg bg-black/80 sm:bg-transparent p-3 sm:p-0 border-s-2 border-[#FFDD00] sm:border-s-0 ps-3.5 sm:ps-0">
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed">
              {t.hero.subtext}
            </p>
          </div>

          {/* Primary WhatsApp CTA & Secondary Work Link (Magnetic 80px + 1.5x text lead + directional entry fill + text roll) */}
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              ref={primaryBtnRef}
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-whatsapp-cta"
              className="group maksab-dir-btn inline-flex items-center gap-2.5 bg-[#FFDD00] text-black font-bold text-sm sm:text-base px-6 sm:px-7 py-3.5 rounded-full border border-[#FFDD00] overflow-hidden cursor-pointer whitespace-nowrap"
            >
              <span
                ref={primaryTextRef}
                className="relative z-10 inline-flex items-center gap-2.5 pointer-events-none"
              >
                <span className="maksab-roll-link">
                  <span className="roll-inner">
                    <span>{t.hero.primaryCta}</span>
                    <span className="roll-clone !text-black" aria-hidden="true">
                      {t.hero.primaryCta}
                    </span>
                  </span>
                </span>
                <span className="maksab-arrow-swap w-4 h-4">
                  <SharpRightArrow rtl={dir === 'rtl'} className="arrow-primary w-4 h-4" />
                  <SharpRightArrow rtl={dir === 'rtl'} className="arrow-clone w-4 h-4" />
                </span>
              </span>
            </a>

            <a
              ref={secondaryBtnRef}
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group maksab-dir-btn-yellow inline-flex items-center gap-2 border border-white/30 bg-black text-white font-semibold text-sm sm:text-base px-6 sm:px-7 py-3.5 rounded-full overflow-hidden transition-colors duration-200 whitespace-nowrap cursor-pointer"
            >
              <span ref={secondaryTextRef} className="relative z-10 pointer-events-none">
                <span className="maksab-roll-link">
                  <span className="roll-inner">
                    <span>{t.hero.secondaryCta}</span>
                    <span className="roll-clone !text-black" aria-hidden="true">
                      {t.hero.secondaryCta}
                    </span>
                  </span>
                </span>
              </span>
            </a>
          </div>

          {/* Mobile-only flat printed-poster emblem block */}
          <div className="md:hidden mt-8 relative h-32 border border-white/20 bg-black overflow-hidden flex items-center justify-between px-5">
            <div className="relative z-10 flex flex-col gap-1">
              <span className="font-mono-label text-[10px] text-[#FFDD00]">
                {t.hero.topRightLabel}
              </span>
              <span className="font-mono-label text-xs text-neutral-300">
                {t.hero.topLeftLabel}
              </span>
            </div>
            <div className="w-32 h-22 overflow-hidden flex items-center justify-center">
              <MaksabMarkSvg className="w-28 h-20" fill="#FFDD00" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Corner Labels */}
      <div className="relative z-20 max-w-[1440px] w-full mx-auto pe-16 sm:pe-20 flex items-center justify-between text-xs font-mono-label text-neutral-400">
        <span>{t.hero.topLeftLabel}</span>
        <span className="hidden sm:inline text-[#FFDD00]">{t.hero.topRightLabel}</span>
        <a
          href="#marquee"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('marquee')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-[#FFDD00] transition-colors"
        >
          <span>{t.hero.bottomScroll.replace('↓', '').trim()}</span>
          <SharpDownArrow className="w-3.5 h-3.5 text-[#FFDD00]" />
        </a>
      </div>
    </section>
  );
};
