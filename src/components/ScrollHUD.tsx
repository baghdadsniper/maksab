import React, { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { calculateScrollState } from '../utils/maksabLogic';

export const ScrollHUD: React.FC = () => {
  const { dir } = useLanguage();
  const [scrollState, setScrollState] = useState({
    progress: 0,
    activeIndex: 1,
    totalSections: 13,
  });

  useEffect(() => {
    const update = () => {
      const next = calculateScrollState(
        window.scrollY,
        document.documentElement.scrollHeight,
        window.innerHeight,
        13
      );
      setScrollState(next);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const paddedIndex = String(scrollState.activeIndex).padStart(2, '0');
  const paddedTotal = String(scrollState.totalSections).padStart(2, '0');

  return (
    <>
      {/* Top thin yellow progress bar */}
      <div
        className="fixed top-0 inset-x-0 h-[3px] z-[70] bg-white/5 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="h-full bg-[#FFDD00] origin-left transition-transform duration-75"
          style={{
            transform: `scaleX(${scrollState.progress})`,
            transformOrigin: dir === 'rtl' ? 'right' : 'left',
          }}
        />
      </div>

      {/* Side section index indicator with crisp dark backing for all section colors */}
      <div
        aria-hidden="true"
        className={`hidden xl:flex fixed top-1/2 -translate-y-1/2 z-40 pointer-events-none flex-col items-center gap-3 ${
          dir === 'rtl' ? 'left-4' : 'right-4'
        }`}
      >
        <span className="font-mono-label text-[11px] text-[#FFDD00] tracking-widest bg-black/90 border border-white/15 px-2 py-0.5 rounded-full">
          [{paddedIndex} / {paddedTotal}]
        </span>
        <div className="w-[3px] h-20 bg-black/75 border border-white/15 relative overflow-hidden">
          <div
            className="w-full bg-[#FFDD00] origin-top"
            style={{
              height: '100%',
              transform: `scaleY(${Math.max(0.08, scrollState.progress)})`,
            }}
          />
        </div>
      </div>
    </>
  );
};
