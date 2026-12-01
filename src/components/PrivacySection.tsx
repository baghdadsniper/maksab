import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const PrivacySection: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section
      id="privacy"
      data-nav-theme="light"
      className="relative z-10 bg-[#EDEBE5] text-black px-5 sm:px-8 lg:px-12 py-20 sm:py-28 border-t border-black/10"
    >
      <div className="max-w-3xl mx-auto">
        <h2
          className={`text-4xl sm:text-5xl mb-8 ${
            lang === 'ar' ? 'font-display-ar' : 'font-display-en uppercase'
          }`}
        >
          {t.footer.privacyTitle}
        </h2>
        <div className="space-y-4 text-base sm:text-lg leading-relaxed text-black/80">
          {t.footer.privacyBody.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
};
