import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useMagnetic } from '../hooks/useAnimationHooks';
import { buildGeneralWhatsAppMessage, formatWhatsAppDirectUrl } from '../utils/maksabLogic';
import { WhatsAppIcon } from './WhatsAppIcon';

interface FloatingWhatsAppProps {
  visible: boolean;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ visible }) => {
  const { lang, t } = useLanguage();
  const anchorRef = useRef<HTMLAnchorElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);

  useMagnetic(anchorRef, 0.25, 80, textRef);

  const waHref = formatWhatsAppDirectUrl(buildGeneralWhatsAppMessage(lang));

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-5 sm:bottom-8 end-5 sm:end-8 z-[65]"
        >
          <div className="relative flex items-center justify-center">
            {/* Soft 4-second border pulse ring */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full border border-[#FFDD00] animate-wa-ring"
            />

            <a
              ref={anchorRef}
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="floating-whatsapp"
              aria-label={t.whatsapp.floatingLabel}
              className="group relative flex items-center justify-center h-14 min-w-[3.5rem] px-3.5 rounded-full bg-[#FFDD00] text-black border border-black font-bold text-xs sm:text-sm transition-all duration-300 hover:bg-white cursor-pointer"
            >
              <WhatsAppIcon className="w-6 h-6 shrink-0" strokeWidth={1.5} />
              <span
                ref={textRef}
                className="max-w-0 overflow-hidden whitespace-nowrap opacity-0 group-hover:max-w-[160px] group-hover:ms-2.5 group-hover:opacity-100 transition-all duration-300"
              >
                {t.whatsapp.floatingLabel}
              </span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
