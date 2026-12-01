import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useLanguage } from '../context/LanguageContext';
import { HERO_IMAGE } from '../config/heroMedia';
import {
  useIsFinePointer,
  useMagnetic,
  usePrefersReducedMotion,
} from '../hooks/useAnimationHooks';
import {
  buildGeneralWhatsAppMessage,
  computeHookScrollTakeover,
  formatWhatsAppDirectUrl,
  shouldPlayHookSequence,
} from '../utils/maksabLogic';
import { mouseEngine } from '../utils/mouseEngine';
import { MAKSAB_M_MAIN_PATH, MAKSAB_M_RIGHT_LEG_PATH, MaksabMarkSvg } from './MaksabMarkSvg';
import { CropMarkCross, SharpDownArrow, SharpRightArrow } from './EditorialIcons';

const SESSION_KEY = 'maksab_hook_played_v1';

interface HeroHookSectionProps {
  onHookReady: () => void;
  onNavReveal: () => void;
}

export const HeroHookSection: React.FC<HeroHookSectionProps> = ({
  onHookReady,
  onNavReveal,
}) => {
  const { lang, dir, t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const fine = useIsFinePointer();

  const outerTrackRef = useRef<HTMLElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);
  const portraitParallaxRef = useRef<HTMLDivElement | null>(null);
  const portraitTiltRef = useRef<HTMLDivElement | null>(null);
  const portraitScaleRef = useRef<HTMLDivElement | null>(null);
  const lockedMRef = useRef<HTMLDivElement | null>(null);
  const headlineParallaxRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const line0DriftRef = useRef<HTMLSpanElement | null>(null);
  const line1DriftRef = useRef<HTMLSpanElement | null>(null);
  const stickersParallaxRef = useRef<HTMLDivElement | null>(null);
  const stickersFadeRef = useRef<HTMLDivElement | null>(null);
  const takeoverDarkenRef = useRef<HTMLDivElement | null>(null);
  const takeoverYellowRef = useRef<HTMLDivElement | null>(null);

  const primaryBtnRef = useRef<HTMLAnchorElement | null>(null);
  const primaryTextRef = useRef<HTMLSpanElement | null>(null);
  const secondaryBtnRef = useRef<HTMLAnchorElement | null>(null);
  const secondaryTextRef = useRef<HTMLSpanElement | null>(null);

  useMagnetic(primaryBtnRef, 0.25, 80, primaryTextRef);
  useMagnetic(secondaryBtnRef, 0.22, 80, secondaryTextRef);

  type HookStage = 'curtain' | 'headline' | 'details' | 'settled';

  const [stage, setStage] = useState<HookStage>(() => {
    if (typeof window === 'undefined') return 'settled';
    const params = new URLSearchParams(window.location.search);
    const hasPlayed = sessionStorage.getItem(SESSION_KEY) === '1';
    const reducedPref = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return shouldPlayHookSequence(hasPlayed, reducedPref, params.get('autostart') === '1')
      ? 'curtain'
      : 'settled';
  });

  const stageRef = useRef<HookStage>(stage);
  stageRef.current = stage;

  const counterElRef = useRef<HTMLDivElement | null>(null);
  const mCurtainWrapRef = useRef<HTMLDivElement | null>(null);
  const stroke1Ref = useRef<SVGPathElement | null>(null);
  const stroke2Ref = useRef<SVGPathElement | null>(null);
  const mFillGroupRef = useRef<SVGGElement | null>(null);
  const portalGroupRef = useRef<SVGGElement | null>(null);
  const grainOverlayRef = useRef<HTMLDivElement | null>(null);

  const [scribbleHover, setScribbleHover] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const readySentRef = useRef(false);
  const navSentRef = useRef(false);
  const portalDoneRef = useRef(stage !== 'curtain');

  const finishSequence = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors in private browsing
    }
    portalDoneRef.current = true;
    stageRef.current = 'settled';
    setStage('settled');
    if (portraitScaleRef.current) {
      portraitScaleRef.current.style.transform = 'scale(1)';
    }
    if (grainOverlayRef.current) {
      grainOverlayRef.current.style.opacity = '1';
    }
    if (!navSentRef.current) {
      navSentRef.current = true;
      onNavReveal();
    }
    if (!readySentRef.current) {
      readySentRef.current = true;
      onHookReady();
    }
  }, [onHookReady, onNavReveal]);

  // Preload full hero portrait image immediately
  useEffect(() => {
    const img = new Image();
    img.src = HERO_IMAGE.webp;
    if (img.complete) {
      setImageLoaded(true);
    } else {
      img.onload = () => setImageLoaded(true);
    }
  }, []);

  // Main 0.0s -> 4.0s ref-driven wall-clock timeline (runs once per session; paused when hidden)
  useEffect(() => {
    if (stageRef.current === 'settled') {
      finishSequence();
      return;
    }

    let rafId = 0;
    let elapsed = 0;
    let lastTs = performance.now();

    const tick = (now: number) => {
      const dt = (now - lastTs) / 1000;
      lastTs = now;

      if (!document.hidden) {
        elapsed += Math.min(0.25, Math.max(0, dt));

        // 0.0 -> 2.15s: Curtain + Counter [000..100] + M stroke/fill + Portal zoom
        if (elapsed < 2.15) {
          const counterVal =
            elapsed < 0.4
              ? 0
              : elapsed < 1.2
              ? Math.round(((elapsed - 0.4) / 0.8) * 100)
              : 100;
          if (counterElRef.current) {
            counterElRef.current.textContent = `[${String(Math.min(100, counterVal)).padStart(3, '0')}]`;
          }

          if (mCurtainWrapRef.current) {
            mCurtainWrapRef.current.style.opacity =
              elapsed >= 0.35 && elapsed < 1.25 ? '1' : '0';
          }

          const drawProg = elapsed < 0.4 ? 0 : Math.min(1, (elapsed - 0.4) / 0.55);
          const strokeLen = 820;
          if (stroke1Ref.current) {
            stroke1Ref.current.style.strokeDashoffset = String(strokeLen * (1 - drawProg));
          }
          if (stroke2Ref.current) {
            stroke2Ref.current.style.strokeDashoffset = String(strokeLen * (1 - drawProg));
          }
          if (mFillGroupRef.current) {
            mFillGroupRef.current.style.opacity = elapsed >= 0.95 ? '1' : '0';
          }

          const portalRaw = elapsed < 1.2 ? 0 : Math.min(1, (elapsed - 1.2) / 0.9);
          const portalEased =
            portalRaw < 0.5
              ? 4 * portalRaw * portalRaw * portalRaw
              : 1 - Math.pow(-2 * portalRaw + 2, 3) / 2;
          const portalScale = portalRaw <= 0 ? 0.001 : 1 + portalEased * 26;
          if (portalGroupRef.current) {
            portalGroupRef.current.setAttribute(
              'transform',
              `translate(500, 500) scale(${portalScale.toFixed(3)}) translate(-100, -68)`
            );
          }
        } else if (!portalDoneRef.current) {
          portalDoneRef.current = true;
          try {
            sessionStorage.setItem(SESSION_KEY, '1');
          } catch {
            // ignore storage errors
          }
          stageRef.current = 'headline';
          setStage('headline');
        }

        // 2.1 -> 3.2s: Portrait settles 1.12 -> 1.0, grain fades in
        if (elapsed >= 2.1 && elapsed < 3.25) {
          const settleRaw = Math.min(1, (elapsed - 2.1) / 1.1);
          const settleScale = 1.12 - 0.12 * (1 - Math.pow(1 - settleRaw, 3));
          if (portraitScaleRef.current) {
            portraitScaleRef.current.style.transform = `scale(${settleScale.toFixed(4)})`;
          }
          if (grainOverlayRef.current) {
            grainOverlayRef.current.style.opacity = '1';
          }
        }

        // 3.2s: Details & Navbar reveal once
        if (elapsed >= 3.2 && stageRef.current !== 'details' && stageRef.current !== 'settled') {
          stageRef.current = 'details';
          setStage('details');
          if (!navSentRef.current) {
            navSentRef.current = true;
            onNavReveal();
          }
        }

        // 4.0s+: Sequence settled
        if (elapsed >= 4.0) {
          finishSequence();
          return;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [finishSequence, onNavReveal]);

  // 60fps GSAP quickTo parallax layers + subtle 2deg perspective tilt + 150px headline lift
  useEffect(() => {
    if (reduced || !fine) return;

    const bgEl = bgParallaxRef.current;
    const portEl = portraitParallaxRef.current;
    const tiltEl = portraitTiltRef.current;
    const headEl = headlineParallaxRef.current;
    const stickerEl = stickersParallaxRef.current;
    if (!bgEl || !portEl || !tiltEl || !headEl || !stickerEl) return;

    const bgX = gsap.quickTo(bgEl, 'x', { duration: 0.55, ease: 'power3.out' });
    const bgY = gsap.quickTo(bgEl, 'y', { duration: 0.55, ease: 'power3.out' });
    const portX = gsap.quickTo(portEl, 'x', { duration: 0.5, ease: 'power3.out' });
    const portY = gsap.quickTo(portEl, 'y', { duration: 0.5, ease: 'power3.out' });
    const tiltRx = gsap.quickTo(tiltEl, 'rotateX', { duration: 0.65, ease: 'power3.out' });
    const tiltRy = gsap.quickTo(tiltEl, 'rotateY', { duration: 0.65, ease: 'power3.out' });
    const headX = gsap.quickTo(headEl, 'x', { duration: 0.5, ease: 'power3.out' });
    const headY = gsap.quickTo(headEl, 'y', { duration: 0.5, ease: 'power3.out' });
    const stX = gsap.quickTo(stickerEl, 'x', { duration: 0.45, ease: 'power3.out' });
    const stY = gsap.quickTo(stickerEl, 'y', { duration: 0.45, ease: 'power3.out' });

    const unsub = mouseEngine.subscribe((ptr) => {
      if (mouseEngine.isHidden()) return;
      const trackRect = outerTrackRef.current?.getBoundingClientRect();
      const inHook =
        ptr.active &&
        trackRect !== undefined &&
        trackRect.bottom > 0 &&
        trackRect.top < window.innerHeight;

      if (!inHook) {
        bgX(0); bgY(0);
        portX(0); portY(0);
        tiltRx(0); tiltRy(0);
        headX(0); headY(0);
        stX(0); stY(0);
        return;
      }

      const nx = (ptr.x / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = (ptr.y / Math.max(1, window.innerHeight) - 0.5) * 2;

      bgX(nx * 8);
      bgY(ny * 8);
      portX(nx * 16);
      portY(ny * 16);
      tiltRx(-ny * 2);
      tiltRy(nx * 2);
      // Headline moves 28px in opposite direction
      headX(-nx * 28);
      headY(-ny * 28);
      // Handwritten note & stickers move 40px
      stX(-nx * 40);
      stY(-ny * 40);

      // Headline 150px magnetic lift (EN per-letter, AR per-word)
      if (headlineRef.current) {
        const radius = 150;
        const selector = lang === 'en' ? '[data-hook-char]' : '[data-hook-word]';
        const items = headlineRef.current.querySelectorAll<HTMLElement>(selector);
        items.forEach((el) => {
          const r = el.getBoundingClientRect();
          const cx = r.left + r.width / 2;
          const cy = r.top + r.height / 2;
          const dx = cx - ptr.x;
          const dy = cy - ptr.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.5) {
            const power = 1 - dist / radius;
            const shiftX = lang === 'en' ? (dx / dist) * power * 7 : 0;
            const liftY = -power * 8;
            el.style.transform = `translate3d(${shiftX.toFixed(1)}px, ${liftY.toFixed(1)}px, 0)`;
          } else if (el.style.transform) {
            el.style.transform = '';
          }
        });
      }
    });

    return () => unsub();
  }, [reduced, fine, lang]);

  // 150vh Pinned Scroll Takeover Choreography (0-40%, 40-80%, 80-100%)
  useEffect(() => {
    const outer = outerTrackRef.current;
    if (!outer) return;

    const updateScroll = () => {
      const rect = outer.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const rawProgress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const state = computeHookScrollTakeover(reduced ? (rawProgress > 0.5 ? 1 : 0) : rawProgress);

      // 0..40%: headline lines drift apart horizontally, stickers fade out
      const driftPx = state.phase1DriftRatio * 135;
      if (line0DriftRef.current) {
        line0DriftRef.current.style.transform = `translate3d(${(dir === 'rtl' ? driftPx : -driftPx).toFixed(1)}px, 0, 0)`;
        line0DriftRef.current.style.opacity = String(Math.max(0, 1 - state.phase1DriftRatio * 1.1));
      }
      if (line1DriftRef.current) {
        line1DriftRef.current.style.transform = `translate3d(${(dir === 'rtl' ? -driftPx : driftPx).toFixed(1)}px, 0, 0)`;
        line1DriftRef.current.style.opacity = String(Math.max(0, 1 - state.phase1DriftRatio * 1.1));
      }
      if (stickersFadeRef.current && (stageRef.current === 'details' || stageRef.current === 'settled')) {
        stickersFadeRef.current.style.opacity = String(state.stickerOpacity);
      }

      // 40..80%: overlay M fades seamlessly over baked M (0 double-edge at rest) & scales toward camera
      if (lockedMRef.current) {
        if (state.mUnlockRatio > 0.005) {
          const mScale = 1 + Math.pow(state.mUnlockRatio, 1.55) * 19;
          lockedMRef.current.style.opacity = String(Math.min(1, state.mUnlockRatio * 12));
          lockedMRef.current.style.zIndex = '42';
          lockedMRef.current.style.transform = `scale(${mScale.toFixed(3)})`;
        } else {
          lockedMRef.current.style.opacity = '0';
          lockedMRef.current.style.zIndex = '18';
          lockedMRef.current.style.transform = 'scale(1)';
        }
      }
      if (takeoverDarkenRef.current) {
        takeoverDarkenRef.current.style.opacity = String(state.portraitDarken);
      }

      // 80..100%: sticky viewport fills solid #FFDD00 right before sticky frame scrolls off above #hero
      if (takeoverYellowRef.current) {
        takeoverYellowRef.current.style.opacity = String(state.yellowWashRatio);
      }
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [reduced, dir]);

  // Idle breathing loop from settled stage onward (paused when tab is hidden)
  useEffect(() => {
    if (reduced || stage !== 'settled') return;

    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      if (!document.hidden && !mouseEngine.isHidden()) {
        const s = (now - start) * 0.001;
        const breatheScale = 1 + (Math.sin(s * 0.9) * 0.5 + 0.5) * 0.012;
        if (portraitScaleRef.current) {
          portraitScaleRef.current.style.transform = `scale(${breatheScale.toFixed(4)})`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reduced, stage]);

  const waHref = formatWhatsAppDirectUrl(buildGeneralWhatsAppMessage(lang));

  const showOpeningOverlay = !reduced && stage === 'curtain';
  const showHeadline = reduced || stage === 'headline' || stage === 'details' || stage === 'settled';
  const showDetails = reduced || stage === 'details' || stage === 'settled';

  return (
    <section
      id="hook"
      ref={outerTrackRef}
      data-nav-theme="light"
      className="relative z-20 h-[195vh] md:h-[250vh] bg-[#D9D8D4] text-black select-none"
    >
      {/* Opening Black Intro + M Portal Mask (once per session, skippable) */}
      {showOpeningOverlay && (
        <div
          data-testid="hook-intro-overlay"
          className="fixed inset-0 z-[100] pointer-events-auto"
          aria-label={t.loader.label}
        >
          {/* SVG Fullscreen Cover with Inverted Growing M Cutout Portal */}
          <svg
            viewBox="0 0 1000 1000"
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full block pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <mask id="maksab-portal-hole">
                <rect x="0" y="0" width="1000" height="1000" fill="white" />
                <g ref={portalGroupRef} transform="translate(500, 500) scale(0.001) translate(-100, -68)">
                  <path d={MAKSAB_M_MAIN_PATH} fill="black" />
                  <path d={MAKSAB_M_RIGHT_LEG_PATH} fill="black" />
                </g>
              </mask>
            </defs>
            <rect
              x="0"
              y="0"
              width="1000"
              height="1000"
              fill="#000000"
              mask="url(#maksab-portal-hole)"
            />
          </svg>

          {/* Center M Drawing -> Solid Fill during t = 0.4..1.2s */}
          <div
            ref={mCurtainWrapRef}
            style={{ opacity: 0 }}
            className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-150"
          >
            <svg viewBox="0 0 200 136" fill="none" className="w-40 h-28" aria-hidden="true">
              <g ref={mFillGroupRef} style={{ opacity: 0 }} className="transition-opacity duration-150">
                <path d={MAKSAB_M_MAIN_PATH} fill="#FFDD00" />
                <path d={MAKSAB_M_RIGHT_LEG_PATH} fill="#FFDD00" />
              </g>
              <path
                ref={stroke1Ref}
                d={MAKSAB_M_MAIN_PATH}
                stroke="#FFDD00"
                strokeWidth="2"
                strokeDasharray="820"
                strokeDashoffset="820"
              />
              <path
                ref={stroke2Ref}
                d={MAKSAB_M_RIGHT_LEG_PATH}
                stroke="#FFDD00"
                strokeWidth="2"
                strokeDasharray="820"
                strokeDashoffset="820"
              />
            </svg>
          </div>

          {/* Bottom-left Tiny Mono Counter [000] -> [100] */}
          <div
            ref={counterElRef}
            className="absolute bottom-8 start-6 sm:start-10 font-mono-label text-xs sm:text-sm text-[#FFDD00] tracking-widest pointer-events-none"
          >
            [000]
          </div>

          {/* Crisp SKIP button top-right/bottom-right */}
          <button
            type="button"
            onClick={finishSequence}
            data-testid="hook-skip-btn"
            className="absolute bottom-8 end-6 sm:end-10 px-4 py-1.5 rounded-full border border-white/25 bg-black/80 text-white font-mono-label text-[11px] tracking-widest hover:border-[#FFDD00] hover:text-[#FFDD00] transition-colors cursor-pointer"
          >
            {t.hook.skipLabel}
          </button>
        </div>
      )}

      {/* Pinned Sticky Full-Viewport Frame */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#D9D8D4]">
        {/* Layer 1: Seamless Warm Stone-Gray Paper Background + Faint Crop Grid (8px parallax) */}
        <div
          ref={bgParallaxRef}
          aria-hidden="true"
          className="absolute -inset-6 bg-[#D9D8D4] will-change-transform"
        >
          <div className="w-full h-full maksab-paper-grid opacity-60" />
        </div>

        {/* Layer 2: Portrait Group Anchored Right 55% Desktop / Full-Bleed Mobile (16px parallax + 2deg tilt) */}
        <div
          ref={portraitParallaxRef}
          className="absolute inset-0 flex items-end justify-end pointer-events-none will-change-transform"
        >
          <div
            ref={portraitTiltRef}
            style={{ transformStyle: 'preserve-3d', perspective: '1200px' }}
            className={`relative w-full h-full flex items-end will-change-transform ${
              dir === 'rtl' ? 'md:justify-start' : 'md:justify-end'
            }`}
          >
            {/* Mobile Full-Bleed Portrait vs Desktop Right-55% Aspect-Locked Portrait */}
            <div
              ref={portraitScaleRef}
              data-cursor="scroll"
              style={{
                transform: !reduced && stage === 'curtain' ? 'scale(1.12)' : undefined,
                backgroundColor: HERO_IMAGE.bgColor,
              }}
              className={`pointer-events-auto relative overflow-hidden md:overflow-visible will-change-transform ${
                dir === 'rtl'
                  ? 'w-full h-full md:w-auto md:h-[96vh] lg:h-screen md:aspect-[966/1235] md:me-0 md:ms-[2vw]'
                  : 'w-full h-full md:w-auto md:h-[96vh] lg:h-screen md:aspect-[966/1235] md:ms-0 md:me-[2vw]'
              }`}
            >
              {/* Instant Preloaded Low-Res LQIP Base (<200ms first paint guarantee) */}
              <img
                src={HERO_IMAGE.lqip}
                alt=""
                aria-hidden="true"
                className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300 ${
                  imageLoaded ? 'opacity-0' : 'opacity-100 blur-sm scale-[1.02]'
                }`}
              />

              {/* Optimized AVIF / WebP Portrait with Grayscale Contrast Integrity */}
              <picture className="block w-full h-full">
                <source srcSet={HERO_IMAGE.avif} type="image/avif" />
                <source srcSet={HERO_IMAGE.webp} type="image/webp" />
                <img
                  src={HERO_IMAGE.fallback}
                  alt={t.meta.brandName === 'مكسب دجتال سرفس' ? HERO_IMAGE.alt.ar : HERO_IMAGE.alt.en}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-top md:object-contain md:object-bottom"
                />
              </picture>

              {/* Soft Edge Feathering Blend into #D9D8D4 on Desktop Side Edge */}
              <div
                aria-hidden="true"
                className={`hidden md:block absolute inset-y-0 w-24 pointer-events-none ${
                  dir === 'rtl' ? 'right-0' : 'left-0'
                }`}
                style={{
                  background:
                    dir === 'rtl'
                      ? 'linear-gradient(to left, #D9D8D4 10%, transparent)'
                      : 'linear-gradient(to right, #D9D8D4 10%, transparent)',
                }}
              />

              {/* Portrait Darken Backdrop scoped to sticky viewport at 40..80% Scroll Takeover */}
              <div
                ref={takeoverDarkenRef}
                aria-hidden="true"
                style={{ opacity: 0 }}
                className="absolute inset-0 bg-black pointer-events-none z-20"
              />

              {/* Separate Real MAKSAB M Overlay Layer Locked 1:1 to Baked M Position (unlocks & scales at 40..100%) */}
              <div
                ref={lockedMRef}
                aria-hidden="true"
                style={{
                  left: `${HERO_IMAGE.markBox.leftPct}%`,
                  top: `${HERO_IMAGE.markBox.topPct}%`,
                  width: `${HERO_IMAGE.markBox.widthPct}%`,
                  height: `${HERO_IMAGE.markBox.heightPct}%`,
                  opacity: 0,
                }}
                className="hidden md:flex items-center justify-center absolute z-[18] pointer-events-none origin-center will-change-transform"
              >
                <MaksabMarkSvg tight className="w-full h-full" fill="#FFDD00" />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Dark Gradient Scrim at bottom so white/yellow headline stays crisp over full-bleed portrait */}
        <div
          aria-hidden="true"
          className="md:hidden absolute inset-x-0 bottom-0 h-[55%] pointer-events-none z-10"
          style={{ background: 'linear-gradient(to top, rgba(217,216,212,0.96) 35%, rgba(217,216,212,0.5) 75%, transparent)' }}
        />

        {/* Layer 3: Film Grain 3% Overlay Fading in at 2.1s */}
        <div
          ref={grainOverlayRef}
          aria-hidden="true"
          style={{ opacity: showHeadline ? 1 : 0 }}
          className="pointer-events-none absolute -inset-4 z-[15] maksab-film-grain transition-opacity duration-500"
        />

        {/* Layer 4: Giant Editorial Display Headline with mix-blend-mode: multiply (28px opposite parallax) */}
        <div
          ref={headlineParallaxRef}
          className="relative z-20 max-w-[1440px] w-full h-full mx-auto px-5 sm:px-8 lg:px-12 pt-24 pb-10 flex flex-col justify-between pointer-events-none will-change-transform"
        >
          {/* Top Metadata Strip & Crop Marks (Fades in 3.2 -> 4.0s) */}
          <div
            className={`flex items-center justify-between gap-4 font-mono-label text-[11px] text-black/75 transition-all duration-500 ${
              showDetails ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
            }`}
          >
            <div className="flex items-center gap-3">
              <CropMarkCross className="w-3 h-3 text-black/70" />
              <span>{t.hook.citiesLabel}</span>
              <span className="hidden sm:inline font-bold text-black">{t.hook.issueLabel}</span>
            </div>
            <div className="flex items-center gap-3">
              <span>{t.hook.yearLabel}</span>
              <CropMarkCross className="w-3 h-3 text-black/70" />
            </div>
          </div>

          {/* Center / Bottom-Left Giant Headline Mask Reveal */}
          <div
            className={`my-auto pt-36 md:pt-0 max-w-[680px] lg:max-w-[760px] ${
              dir === 'rtl' ? 'md:ms-auto' : ''
            }`}
          >
            {/* Rotated Sticker Badge */}
            <div
              ref={stickersFadeRef}
              className={`transition-all duration-500 ${
                showDetails ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
              }`}
            >
              <div ref={stickersParallaxRef} className="inline-flex items-center gap-4 mb-5 will-change-transform">
                <span className="inline-block px-3 py-1 bg-black text-[#FFDD00] font-mono-label text-[10px] font-bold tracking-widest -rotate-2 border border-black">
                  {t.hook.stickerLabel}
                </span>

                {/* Handwritten-style self-drawing editorial note */}
                <div className="hidden sm:flex items-center gap-2 text-black/80">
                  <svg viewBox="0 0 38 20" fill="none" className="w-8 h-4" aria-hidden="true">
                    <motion.path
                      d="M2 14 C 10 4, 24 4, 34 10 M 28 5 L 35 10 L 29 15"
                      stroke="#000000"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: showDetails ? 1 : 0 }}
                      transition={{ duration: 0.7, delay: 0.15 }}
                    />
                  </svg>
                  <span className="font-editorial-en italic text-sm sm:text-base font-bold text-black -rotate-1">
                    {t.hook.handwrittenNote}
                  </span>
                </div>
              </div>
            </div>

            <h1
              ref={headlineRef}
              data-cursor="headline"
              className={`pointer-events-auto leading-[0.88] tracking-tight ${
                lang === 'ar'
                  ? 'font-display-ar text-[clamp(3.1rem,8.5vw,6.8rem)] leading-[1.06]'
                  : 'font-display-en text-[clamp(3.6rem,9.5vw,8.2rem)] uppercase'
              }`}
            >
              {t.hook.headlineLines.map((line, lIdx) => {
                const words = line.split(' ');
                const driftRef = lIdx === 0 ? line0DriftRef : line1DriftRef;
                return (
                  <span
                    key={line}
                    ref={driftRef}
                    className="block overflow-hidden pt-1 pb-4 will-change-transform"
                  >
                    <motion.span
                      initial={reduced ? { y: '0%' } : { y: '108%' }}
                      animate={{ y: showHeadline ? '0%' : '108%' }}
                      transition={{
                        duration: 0.68,
                        delay: lIdx * 0.14,
                        ease: [0.76, 0, 0.24, 1],
                      }}
                      className="inline-block"
                    >
                      {words.map((word, wIdx) => {
                        const isHighlight = word === t.hook.highlightWord;
                        return (
                          <React.Fragment key={`${lIdx}-${wIdx}`}>
                            {isHighlight ? (
                              <span
                                onMouseEnter={() => setScribbleHover((k) => k + 1)}
                                className="relative inline-block bg-black text-[#FFDD00] px-3 sm:px-4 pt-0.5 pb-1"
                              >
                                {lang === 'en'
                                  ? word.split('').map((ch, cIdx) => (
                                      <span
                                        key={cIdx}
                                        data-hook-char
                                        className="inline-block transition-transform duration-150 ease-out"
                                      >
                                        {ch}
                                      </span>
                                    ))
                                  : (
                                    <span data-hook-word className="inline-block transition-transform duration-200 ease-out">
                                      {word}
                                    </span>
                                  )}

                                {/* Hand-drawn Yellow Scribble Underline that draws at t=3.2s & wobbles on hover */}
                                <motion.svg
                                  key={`hook-scribble-${scribbleHover}`}
                                  viewBox="0 0 220 26"
                                  fill="none"
                                  animate={
                                    scribbleHover > 0
                                      ? { rotate: [0, -2.5, 2, -1, 0], scaleY: [1, 1.15, 0.94, 1] }
                                      : { rotate: 0, scaleY: 1 }
                                  }
                                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                  className="absolute -bottom-3 inset-x-0 w-full h-4 pointer-events-none"
                                  aria-hidden="true"
                                >
                                  <motion.path
                                    d="M4 16 Q 68 4, 134 15 T 214 9"
                                    stroke="#FFDD00"
                                    strokeWidth="4.2"
                                    strokeLinecap="round"
                                    initial={scribbleHover === 0 ? { pathLength: 0 } : { pathLength: 1 }}
                                    animate={{ pathLength: showDetails ? 1 : 0 }}
                                    transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                                  />
                                </motion.svg>
                              </span>
                            ) : lang === 'en' ? (
                              <span className="inline-block text-black mix-blend-multiply whitespace-nowrap">
                                {word.split('').map((ch, cIdx) => (
                                  <span
                                    key={cIdx}
                                    data-hook-char
                                    className="inline-block transition-transform duration-150 ease-out"
                                  >
                                    {ch}
                                  </span>
                                ))}
                              </span>
                            ) : (
                              <span
                                data-hook-word
                                className="inline-block text-black mix-blend-multiply transition-transform duration-200 ease-out"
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

            {/* CTAs appearing cleanly at 3.2 -> 4.0s */}
            <div
              className={`pointer-events-auto mt-8 flex flex-wrap items-center gap-3.5 transition-all duration-500 ${
                showDetails ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
              }`}
            >
              <a
                ref={primaryBtnRef}
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="hook-whatsapp-cta"
                className="group maksab-dir-btn inline-flex items-center gap-2.5 bg-[#FFDD00] text-black font-bold text-sm sm:text-base px-6 sm:px-7 py-3.5 rounded-full border-2 border-black overflow-hidden cursor-pointer whitespace-nowrap"
              >
                <span
                  ref={primaryTextRef}
                  className="relative z-10 inline-flex items-center gap-2.5 pointer-events-none"
                >
                  <span className="maksab-roll-link">
                    <span className="roll-inner">
                      <span>{t.hook.primaryCta}</span>
                      <span className="roll-clone !text-black" aria-hidden="true">
                        {t.hook.primaryCta}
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
                className="group inline-flex items-center gap-2 border-2 border-black bg-[#D9D8D4]/90 text-black font-semibold text-sm sm:text-base px-6 sm:px-7 py-3.5 rounded-full hover:bg-black hover:text-[#FFDD00] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span ref={secondaryTextRef} className="pointer-events-none">
                  {t.hook.secondaryCta}
                </span>
              </a>
            </div>
          </div>

          {/* Bottom Strip: Booking Status + SCROLL Cue with Looping Vertical Line */}
          <div
            className={`pointer-events-auto pe-16 sm:pe-20 flex items-center justify-between gap-3 font-mono-label text-[11px] text-black/80 transition-opacity duration-500 ${
              showDetails ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <span className="px-2.5 py-0.5 border border-black/25 bg-[#EDEBE5]">
              {t.editorialStickers.booking}
            </span>

            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-[#EDEBE5]/95 border border-black/30 font-bold text-black hover:bg-[#FFDD00] transition-colors shrink-0 whitespace-nowrap"
            >
              <span>{t.hook.scrollLabel.replace('↓', '').trim()}</span>
              <span className="relative w-[1.5px] h-5 bg-black/25 overflow-hidden block" aria-hidden="true">
                <span className="block w-full h-3 bg-black animate-[maksab-scroll-cue_1.6s_ease-in-out_infinite]" />
              </span>
              <SharpDownArrow className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Sticky-Scoped Solid Yellow Wash Layer (80..100% of scroll takeover before hard cut to black Hero section) */}
        <div
          ref={takeoverYellowRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="absolute inset-0 bg-[#FFDD00] pointer-events-none z-[44]"
        />
      </div>
    </section>
  );
};
