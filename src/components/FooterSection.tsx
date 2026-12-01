import React, { useRef, useState } from 'react';
import { Mail, Check, Copy } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { WHATSAPP_CONFIG } from '../config/whatsapp';
import {
  useIsFinePointer,
  useLiveGccClocks,
  usePrefersReducedMotion,
} from '../hooks/useAnimationHooks';
import { buildGeneralWhatsAppMessage, formatWhatsAppDirectUrl } from '../utils/maksabLogic';
import { WhatsAppIcon } from './WhatsAppIcon';
import { SignatureMPattern } from './SignatureMPattern';
import { SharpDownArrow } from './EditorialIcons';
import { publicUrl } from '../utils/publicUrl';

// Horizontal percentage boundaries for the 6 letters in the MAKSAB bottom wordmark slice
const WORDMARK_LETTERS = [
  { char: 'M', leftPct: 0, widthPct: 16.8 },
  { char: 'A', leftPct: 16.8, widthPct: 17.2 },
  { char: 'K', leftPct: 34.0, widthPct: 17.5 },
  { char: 'S', leftPct: 51.5, widthPct: 17.0 },
  { char: 'A', leftPct: 68.5, widthPct: 17.0 },
  { char: 'B', leftPct: 85.5, widthPct: 14.5 },
];

export const FooterSection: React.FC = () => {
  const { lang, t, toggleLanguage } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const fine = useIsFinePointer();
  const times = useLiveGccClocks(t.footer.cities);

  const [copiedNumber, setCopiedNumber] = useState(false);
  const [letterHoverX, setLetterHoverX] = useState<number | null>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement | null>(null);

  const waHref = formatWhatsAppDirectUrl(buildGeneralWhatsAppMessage(lang));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(WHATSAPP_CONFIG.numberDisplay);
    } catch {
      // Fallback for restricted clipboard environments: feedback badge still confirms
    }
    setCopiedNumber(true);
    window.setTimeout(() => setCopiedNumber(false), 2000);
  };

  const socialLinks = [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'X', href: 'https://x.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'TikTok', href: 'https://tiktok.com' },
    { label: 'Snapchat', href: 'https://snapchat.com' },
  ];

  const handleWordmarkMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !fine || !wordmarkWrapRef.current) return;
    const rect = wordmarkWrapRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    setLetterHoverX(Math.max(0, Math.min(100, nx)));
  };

  return (
    <footer
      data-nav-theme="dark"
      className="relative z-10 bg-black text-white pt-16 sm:pt-20 pb-0 px-5 sm:px-8 lg:px-12 overflow-hidden border-t border-white/15"
    >
      {/* Subtle dark signature M pattern wallpaper */}
      <SignatureMPattern
        cols={12}
        rows={4}
        baseColor="#0F0F0F"
        className="absolute inset-0 opacity-75 p-4"
      />

      <div className="relative z-10 max-w-[1440px] mx-auto xl:pe-14">
        {/* Top Row: Stacked Brand Logos + Links + WhatsApp Pill & Copy + Email Pill + GCC Clocks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-14 border-b border-white/15">
          {/* Left: Uploaded Stacked Logo + Arabic مكسب Lockup (strictly unstretched & calm) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex items-center gap-6 flex-wrap">
              <div className="p-2 flex items-center justify-center">
                <img
                  src={publicUrl('/assets/aistudio/image_81f9dd7c.png')}
                  alt={t.meta.brandName}
                  className="h-20 sm:h-24 w-auto object-contain mix-blend-screen"
                />
              </div>
              <div className="p-2 flex items-center justify-center">
                <img
                  src={publicUrl('/assets/aistudio/image_f1312ab3.png')}
                  alt={t.meta.brandArabic}
                  className="h-12 sm:h-14 w-auto object-contain mix-blend-screen"
                />
              </div>
            </div>
            <p className="text-sm text-neutral-400 max-w-md">
              {t.footer.positioningLine}
            </p>
            <div className="font-mono-label text-xs text-[#FFDD00] tracking-widest">
              {t.footer.closingLine}
            </div>
          </div>

          {/* Center: Rolling Nav Links + Socials */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6">
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
              {t.nav.links.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="maksab-roll-link text-sm text-neutral-300 py-0.5"
                >
                  <span className="roll-inner">
                    <span>{link.label}</span>
                    <span className="roll-clone" aria-hidden="true">
                      {link.label}
                    </span>
                  </span>
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono-label text-neutral-400">
              {socialLinks.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#FFDD00] transition-colors"
                >
                  {soc.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right: WhatsApp Pill (+20 109 071 1831) + Separate Copy Button + Email Pill + GCC Clocks */}
          <div className="lg:col-span-3 flex flex-col gap-4 items-start lg:items-end">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-whatsapp-pill"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFDD00] text-black text-xs font-bold hover:bg-white transition-colors cursor-pointer"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.5} />
                <span dir="ltr" className="font-mono-label">
                  {WHATSAPP_CONFIG.numberDisplay}
                </span>
              </a>

              {/* Separate Copy-Number Button showing "Copied" / "تم النسخ" tooltip */}
              <div className="relative">
                <button
                  type="button"
                  onClick={handleCopyNumber}
                  data-testid="footer-copy-whatsapp"
                  aria-label={`${t.whatsapp.copyButton} ${WHATSAPP_CONFIG.numberDisplay}`}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full border border-white/25 bg-black text-white text-xs font-mono-label hover:border-[#FFDD00] hover:text-[#FFDD00] transition-colors cursor-pointer"
                >
                  {copiedNumber ? (
                    <Check className="w-3.5 h-3.5 text-[#FFDD00]" strokeWidth={2} />
                  ) : (
                    <Copy className="w-3.5 h-3.5" strokeWidth={1.5} />
                  )}
                  <span>{copiedNumber ? t.whatsapp.copied : t.whatsapp.copyButton}</span>
                </button>

                {copiedNumber && (
                  <div
                    role="status"
                    className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 bg-[#FFDD00] text-black font-mono-label text-[10px] font-bold whitespace-nowrap border border-black"
                  >
                    {t.whatsapp.copied}
                  </div>
                )}
              </div>
            </div>

            <a
              href={`mailto:${WHATSAPP_CONFIG.emailPlaceholder}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/25 text-white text-xs font-semibold hover:border-[#FFDD00] hover:text-[#FFDD00] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" strokeWidth={1.5} />
              <span>{WHATSAPP_CONFIG.emailPlaceholder}</span>
            </a>

            {/* Live GCC Clocks */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono-label text-neutral-400">
              {t.footer.cities.map((city) => (
                <div key={city.tz} className="flex items-center gap-1.5">
                  <span className="text-neutral-500">{city.name}</span>
                  <span className="text-white tabular-nums">{times[city.tz] || '--:--'}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-1">
              <button
                type="button"
                onClick={toggleLanguage}
                className="px-3 py-1 rounded-full border border-white/25 text-xs font-mono-label text-neutral-300 hover:border-[#FFDD00] hover:text-[#FFDD00] transition-colors cursor-pointer"
              >
                {lang === 'en' ? 'AR / EN' : 'EN / AR'}
              </button>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1 text-xs font-mono-label text-neutral-300 hover:text-[#FFDD00] transition-colors cursor-pointer"
              >
                <span>{t.footer.backToTop.replace('↑', '').trim()}</span>
                <SharpDownArrow className="w-3.5 h-3.5 rotate-180" />
              </button>
            </div>
          </div>
        </div>

        {/* Rights Row */}
        <div className="py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-500">
          <span>{t.footer.rights}</span>
          <span dir="ltr" className="font-mono-label text-neutral-500">
            {WHATSAPP_CONFIG.numberDisplay}
          </span>
        </div>

        {/* Giant Bottom MAKSAB Wordmark with Smooth Vertical Cursor-Stagger Wave (unrotated, unstretched) */}
        <div
          ref={wordmarkWrapRef}
          onMouseMove={handleWordmarkMove}
          onMouseLeave={() => setLetterHoverX(null)}
          className="relative w-full h-24 sm:h-36 lg:h-48 overflow-hidden select-none"
          aria-hidden="true"
        >
          {letterHoverX !== null && !reduced && fine && (
            <div
              className="pointer-events-none absolute top-0 bottom-0 w-44 sm:w-64 bg-[#FFDD00] mix-blend-difference z-20 transition-transform duration-150 ease-out"
              style={{
                left: `${letterHoverX.toFixed(1)}%`,
                transform: 'translateX(-50%)',
              }}
            />
          )}

          <div className="relative w-full h-full">
            {WORDMARK_LETTERS.map((slice, idx) => {
              const centerPct = slice.leftPct + slice.widthPct / 2;
              let liftY = 0;
              if (letterHoverX !== null && !reduced && fine) {
                const dist = Math.abs(letterHoverX - centerPct);
                if (dist < 32) {
                  const factor = 1 - dist / 32;
                  liftY = -factor * 14;
                }
              }

              return (
                <div
                  key={`${slice.char}-${idx}`}
                  className="absolute inset-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none"
                  style={{
                    clipPath: `inset(0 ${(100 - slice.leftPct - slice.widthPct).toFixed(2)}% 0 ${slice.leftPct.toFixed(2)}%)`,
                    transform: `translate3d(0, ${liftY.toFixed(1)}px, 0)`,
                    transitionDelay: `${idx * 24}ms`,
                  }}
                >
                  <img
                    src={publicUrl('/assets/aistudio/image_81f9dd7c.png')}
                    alt=""
                    className="w-full h-auto max-w-none mix-blend-screen -translate-y-[53.5%]"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
