import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export const LanguageWipe: React.FC = () => {
  const { isWiping, lang } = useLanguage();

  return (
    <AnimatePresence>
      {isWiping && (
        <motion.div
          key="lang-wipe"
          initial={{ scaleX: 0, originX: lang === 'en' ? 0 : 1 }}
          animate={{ scaleX: 1 }}
          exit={{ scaleX: 0, originX: lang === 'en' ? 1 : 0 }}
          transition={{ duration: 0.34, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[120] bg-[#FFDD00] flex items-center justify-center pointer-events-none"
          aria-hidden="true"
        >
          <span className="font-display-en text-5xl sm:text-7xl text-black tracking-tight">
            {lang === 'en' ? 'العربية' : 'ENGLISH'}
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
