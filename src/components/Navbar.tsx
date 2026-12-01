import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useMagnetic } from '../hooks/useAnimationHooks';
import { buildGeneralWhatsAppMessage, formatWhatsAppDirectUrl } from '../utils/maksabLogic';
import { WhatsAppIcon } from './WhatsAppIcon';
import { MaksabColorWordmark, MaksabMonoBlackWordmark, SharpSlashArrow } from './EditorialIcons';
import { publicUrl } from '../utils/publicUrl';

interface NavbarProps {
  visible?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ visible = true }) => {
  const { lang, dir, t, toggleLanguage } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [onLightSurface, setOnLightSurface] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const ctaRef = useRef<HTMLAnchorElement | null>(null);
  const ctaTextRef = useRef<HTMLSpanElement | null>(null);
  const waQuickRef = useRef<HTMLAnchorElement | null>(null);

  useMagnetic(ctaRef, 0.25, 80, ctaTextRef);
  useMagnetic(waQuickRef, 0.24, 80);

  const waHref = formatWhatsAppDirectUrl(buildGeneralWhatsAppMessage(lang));
  const waDirectBase = formatWhatsAppDirectUrl();

  useEffect(() => {
    const checkSurface = () => {
      const y = window.scrollY;
      setScrolled(y > 36);

      // Probe sections tagged with data-nav-theme="light" | "dark" at header mid-point (y = 32px)
      const sections = document.querySelectorAll<HTMLElement>('[data-nav-theme]');
      let light = true; // Hook is first section at y=0 and is light gray (#D9D8D4)
      let matched = false;
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= 42 && rect.bottom > 42) {
          light = sec.dataset.navTheme === 'light';
          matched = true;
        }
      });
      if (matched) {
        setOnLightSurface(light);
      }
    };

    checkSurface();
    window.addEventListener('scroll', checkSurface, { passive: true });
    window.addEventListener('resize', checkSurface, { passive: true });
    return () => {
      window.removeEventListener('scroll', checkSurface);
      window.removeEventListener('resize', checkSurface);
    };
  }, []);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        data-nav-mode={onLightSurface ? 'light' : 'dark'}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-3 pointer-events-none'
        } ${
          onLightSurface
            ? scrolled
              ? 'bg-[#D9D8D4]/85 backdrop-blur-md border-b border-black/15 py-3 text-black'
              : 'bg-transparent py-5 text-black'
            : scrolled
            ? 'bg-black/85 backdrop-blur-md border-b border-white/15 py-3 text-white'
            : 'bg-transparent py-5 text-white'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between gap-4 sm:gap-8">
          {/* Section-aware Brand Logo: monochrome black on light surfaces, default yellow+white on black sections */}
          <a
            href="#hook"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="relative w-36 sm:w-44 h-10 sm:h-11 overflow-hidden flex items-center shrink-0 focus-visible:outline-[#FFDD00]"
            aria-label={t.meta.brandName}
          >
            {onLightSurface ? (
              <MaksabMonoBlackWordmark className="w-36 sm:w-44 h-9" />
            ) : (
              <MaksabColorWordmark className="w-36 sm:w-44 h-9" />
            )}
          </a>

          {/* Desktop Navigation Links with Rolling Yellow/Ink Swap */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-6 lg:gap-8"
          >
            {t.nav.links.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={`maksab-roll-link text-sm font-medium whitespace-nowrap shrink-0 py-1 ${
                  onLightSurface ? 'text-black/85' : 'text-neutral-300'
                }`}
              >
                <span className="roll-inner">
                  <span>{item.label}</span>
                  <span
                    className={`roll-clone ${onLightSurface ? '!text-black font-bold underline decoration-[#FFDD00] decoration-2' : ''}`}
                    aria-hidden="true"
                  >
                    {item.label}
                  </span>
                </span>
              </a>
            ))}
          </nav>

          {/* Right Controls: AR/EN toggle + WhatsApp Icon + Let's Talk */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={t.nav.langToggleLabel}
              data-testid="lang-toggle"
              className={`px-3 py-1.5 rounded-full border text-xs font-mono-label tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                onLightSurface
                  ? 'border-black/30 bg-[#D9D8D4]/70 text-black hover:border-black'
                  : 'border-white/25 bg-black/40 text-white hover:border-[#FFDD00]'
              }`}
            >
              <span
                className={
                  lang === 'ar'
                    ? onLightSurface
                      ? 'text-black font-bold underline decoration-[#FFDD00] decoration-2'
                      : 'text-[#FFDD00] font-bold'
                    : onLightSurface
                    ? 'text-black/50'
                    : 'text-neutral-400'
                }
              >
                AR
              </span>
              <span className={onLightSurface ? 'text-black/30' : 'text-neutral-600'}>/</span>
              <span
                className={
                  lang === 'en'
                    ? onLightSurface
                      ? 'text-black font-bold underline decoration-[#FFDD00] decoration-2'
                      : 'text-[#FFDD00] font-bold'
                    : onLightSurface
                    ? 'text-black/50'
                    : 'text-neutral-400'
                }
              >
                EN
              </span>
            </button>

            <a
              ref={waQuickRef}
              href={waDirectBase}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.whatsapp.floatingLabel}
              data-testid="nav-whatsapp-dot-btn"
              className={`relative inline-flex items-center justify-center w-9 h-9 rounded-full border transition-colors shrink-0 cursor-pointer ${
                onLightSurface
                  ? 'border-black bg-black text-[#FFDD00] hover:bg-[#FFDD00] hover:text-black'
                  : 'border-white/25 bg-black text-white hover:border-[#FFDD00] hover:text-[#FFDD00]'
              }`}
            >
              <WhatsAppIcon className="w-4 h-4" strokeWidth={1.5} />
            </a>

            <a
              ref={ctaRef}
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="nav-whatsapp-cta"
              className={`group maksab-dir-btn hidden sm:inline-flex items-center gap-1.5 font-semibold text-xs sm:text-sm px-4 sm:px-5 py-2 rounded-full border overflow-hidden cursor-pointer whitespace-nowrap shrink-0 ${
                onLightSurface
                  ? 'bg-black text-[#FFDD00] border-black hover:text-black'
                  : 'bg-[#FFDD00] text-black border-[#FFDD00]'
              }`}
            >
              <span ref={ctaTextRef} className="relative z-10 inline-flex items-center gap-1.5">
                <span className="maksab-roll-link">
                  <span className="roll-inner">
                    <span>{t.nav.cta}</span>
                    <span className="roll-clone !text-black" aria-hidden="true">
                      {t.nav.cta}
                    </span>
                  </span>
                </span>
                <span className="maksab-arrow-swap w-4 h-4">
                  <SharpSlashArrow rtl={dir === 'rtl'} className="arrow-primary w-4 h-4" />
                  <SharpSlashArrow rtl={dir === 'rtl'} className="arrow-clone w-4 h-4" />
                </span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={t.nav.menuOpen}
              className={`md:hidden p-2 rounded-full border transition-colors cursor-pointer ${
                onLightSurface
                  ? 'border-black/30 text-black hover:border-black'
                  : 'border-white/20 text-white hover:border-[#FFDD00] hover:text-[#FFDD00]'
              }`}
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Animated Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-8%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-8%' }}
            transition={{ duration: 0.35, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[90] bg-black flex flex-col justify-between p-6 sm:p-10"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex items-center justify-between">
              <div className="relative w-36 h-10 overflow-hidden flex items-center">
                <img
                  src={publicUrl('/assets/aistudio/image_21909c58.png')}
                  alt={t.meta.brandName}
                  className="w-full h-auto max-w-none object-contain mix-blend-screen scale-[1.06] -translate-y-[2%]"
                />
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label={t.nav.menuClose}
                className="p-2.5 rounded-full border border-white/20 text-white hover:border-[#FFDD00] hover:text-[#FFDD00] cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex flex-col gap-3 my-auto" aria-label="Mobile Links">
              {t.nav.links.map((item, idx) => (
                <motion.a
                  key={item.id}
                  href={`#${item.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.3 }}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`text-4xl sm:text-5xl text-white hover:text-[#FFDD00] transition-colors py-1 ${
                    lang === 'ar' ? 'font-display-ar' : 'font-display-en uppercase'
                  }`}
                >
                  <span className="font-mono-label text-xs text-[#FFDD00] me-3 align-middle">
                    0{idx + 1}
                  </span>
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <div className="flex flex-col gap-3 pt-6 border-t border-white/10">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3.5 rounded-full bg-[#FFDD00] text-black font-bold text-base flex items-center justify-center gap-2 cursor-pointer"
              >
                <WhatsAppIcon className="w-4 h-4" strokeWidth={1.5} />
                <span>{t.nav.cta}</span>
                <SharpSlashArrow rtl={dir === 'rtl'} className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
