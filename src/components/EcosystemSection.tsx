import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { computeEcosystemSnapProgress } from '../utils/maksabLogic';
import { usePrefersReducedMotion } from '../hooks/useAnimationHooks';
import { MaksabMarkSvg } from './MaksabMarkSvg';
import { InteractiveDisplayTitle } from './InteractiveDisplayTitle';

// Deterministic scattered offsets & angles before snapping cleanly into the grid on scroll
const SCATTER_PRESETS = [
  { tx: -36, ty: -38, rot: -9 },
  { tx: 8, ty: -48, rot: 7 },
  { tx: 42, ty: -30, rot: -6 },
  { tx: -40, ty: 32, rot: 8 },
  { tx: -10, ty: 46, rot: -7 },
  { tx: 38, ty: 36, rot: 9 },
];

export const EcosystemSection: React.FC = () => {
  const { lang, t } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [scrollProg, setScrollProg] = useState(1);
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    if (reduced) {
      setScrollProg(1);
      return;
    }
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const prog = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (vh * 0.62)));
      setScrollProg(prog);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reduced]);

  const { snapProgress, snappedCount, headlineVisible } =
    computeEcosystemSnapProgress(scrollProg, 6);

  // Smooth ease-out curve for the physical block snap
  const easedSnap = 1 - Math.pow(1 - snapProgress, 3);
  const topNodes = t.ecosystem.nodes.slice(0, 3);
  const bottomNodes = t.ecosystem.nodes.slice(3, 6);
  const activeNode = t.ecosystem.nodes[selectedIdx] || t.ecosystem.nodes[0];

  const renderTile = (
    node: (typeof t.ecosystem.nodes)[number],
    globalIdx: number
  ) => {
    const preset = SCATTER_PRESETS[globalIdx] || { tx: 0, ty: 0, rot: 0 };
    const scatterFactor = reduced ? 0 : 1 - easedSnap;
    const tx = preset.tx * scatterFactor;
    const ty = preset.ty * scatterFactor;
    const rot = preset.rot * scatterFactor;
    const isSelected = selectedIdx === globalIdx;
    const isSnapped = globalIdx < snappedCount;

    return (
      <button
        key={node.id}
        type="button"
        onClick={() => setSelectedIdx(globalIdx)}
        onMouseEnter={() => setSelectedIdx(globalIdx)}
        style={{
          transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`,
        }}
        className={`relative text-start p-5 sm:p-6 border-2 transition-colors duration-200 cursor-pointer will-change-transform ${
          globalIdx === 1 ? 'md:-translate-y-2' : globalIdx === 4 ? 'md:translate-y-2' : ''
        } ${
          isSelected
            ? 'bg-[#FFDD00] text-black border-[#FFDD00]'
            : isSnapped
            ? 'bg-[#0D0D0D] text-white border-white/25 hover:border-[#FFDD00]'
            : 'bg-black text-white border-white/15'
        }`}
      >
        {/* Masking-tape editorial corner label */}
        <span
          aria-hidden="true"
          className={`absolute -top-2.5 end-4 px-2 py-0.5 font-mono-label text-[9px] font-bold tracking-widest border select-none ${
            globalIdx % 2 === 0 ? '-rotate-2' : 'rotate-2'
          } ${
            isSelected
              ? 'bg-black text-[#FFDD00] border-black'
              : 'bg-[#EDEBE5] text-black border-black'
          }`}
        >
          {node.short}
        </span>

        <div className="flex items-center justify-between gap-2 mb-4 pt-1">
          <span
            className={`font-mono-label text-xs font-bold ${
              isSelected ? 'text-black' : 'text-[#FFDD00]'
            }`}
          >
            [{node.id}]
          </span>
          <span
            className={`w-2.5 h-2.5 ${
              isSelected ? 'bg-black' : 'bg-[#FFDD00]'
            }`}
            aria-hidden="true"
          />
        </div>

        <h3
          className={`text-lg sm:text-xl leading-tight ${
            lang === 'ar'
              ? 'font-display-ar'
              : 'font-display-en uppercase tracking-tight'
          }`}
        >
          {node.title}
        </h3>
        <p
          className={`mt-2 text-xs sm:text-sm leading-snug ${
            isSelected ? 'text-black/80 font-medium' : 'text-neutral-400'
          }`}
        >
          {node.role}
        </p>
      </button>
    );
  };

  return (
    <section
      ref={sectionRef}
      data-nav-theme="dark"
      className="relative z-10 py-24 sm:py-32 px-5 sm:px-8 lg:px-12 bg-[#060606] border-b border-white/15 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Top Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14 sm:mb-18 pb-8 border-b border-white/15">
          <div className="lg:col-span-7">
            <div className="font-mono-label text-xs text-[#FFDD00] tracking-widest mb-4">
              {t.ecosystem.label}
            </div>
            <motion.div
              animate={{ opacity: headlineVisible ? 1 : 0.6 }}
              transition={{ duration: 0.35 }}
            >
              <InteractiveDisplayTitle
                text={`${t.ecosystem.headlineLines[0]} ${t.ecosystem.headlineLines[1]}`}
                lang={lang}
                className={`leading-[0.9] tracking-tight text-white ${
                  lang === 'ar'
                    ? 'font-display-ar text-4xl sm:text-6xl lg:text-7xl leading-[1.12]'
                    : 'font-display-en text-5xl sm:text-7xl lg:text-8xl uppercase'
                }`}
              />
            </motion.div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-xl lg:text-end">
              {t.ecosystem.subtext}
            </p>
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/20 bg-black font-mono-label text-xs">
              <span className="text-[#FFDD00]">{activeNode.id}</span>
              <span className="text-white font-semibold">{activeNode.title}</span>
              <span className="text-neutral-500">·</span>
              <span className="text-neutral-300">{activeNode.role}</span>
            </div>
          </div>
        </div>

        {/* Bold Editorial Composition: 6 Large Rounded Service Tiles Snapping Around Central Yellow M Block */}
        <div className="relative py-4">
          {/* Top 3 Rounded Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 relative z-10">
            {topNodes.map((node, i) => renderTile(node, i))}
          </div>

          {/* Thick Solid Yellow Building-Block Vertical Connector Bars (Top Tiles -> Central M Block) */}
          <div
            aria-hidden="true"
            className="grid grid-cols-3 gap-4 sm:gap-6 h-10 sm:h-14 relative z-0"
          >
            <div className="flex justify-center">
              <div
                className="w-2.5 bg-[#FFDD00] transition-transform duration-300 origin-top"
                style={{ transform: `scaleY(${Math.max(0.25, easedSnap)})` }}
              />
            </div>
            <div className="flex justify-center">
              <div
                className="w-2.5 bg-[#FFDD00] transition-transform duration-300 origin-top"
                style={{ transform: `scaleY(${Math.max(0.25, easedSnap)})` }}
              />
            </div>
            <div className="flex justify-center">
              <div
                className="w-2.5 bg-[#FFDD00] transition-transform duration-300 origin-top"
                style={{ transform: `scaleY(${Math.max(0.25, easedSnap)})` }}
              />
            </div>
          </div>

          {/* Horizontal Yellow Structural Bar + Solid Central Yellow M Block */}
          <div className="relative flex items-center justify-center my-0 z-10">
            {/* Horizontal connecting thick yellow bar spanning all columns behind central block */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute inset-x-[16%] h-2.5 bg-[#FFDD00] top-1/2 -translate-y-1/2 transition-transform duration-300"
              style={{ transform: `scaleX(${Math.max(0.2, easedSnap)})` }}
            />

            <div className="relative z-10 w-full sm:w-auto min-w-[260px] sm:min-w-[320px] px-8 py-6 bg-[#FFDD00] text-black border-2 border-[#FFDD00] flex items-center justify-between gap-6">
              <div className="w-16 h-12 shrink-0">
                <MaksabMarkSvg className="w-full h-full" fill="#000000" />
              </div>
              <div className="text-start">
                <div className="font-mono-label text-[10px] font-bold tracking-widest uppercase">
                  01 / 06 INTEGRATED
                </div>
                <div
                  className={`text-2xl sm:text-3xl leading-none mt-1 ${
                    lang === 'ar' ? 'font-display-ar' : 'font-display-en uppercase'
                  }`}
                >
                  {t.meta.brandName}
                </div>
              </div>
            </div>
          </div>

          {/* Thick Solid Yellow Building-Block Vertical Connector Bars (Central M Block -> Bottom Tiles) */}
          <div
            aria-hidden="true"
            className="grid grid-cols-3 gap-4 sm:gap-6 h-10 sm:h-14 relative z-0"
          >
            <div className="flex justify-center">
              <div
                className="w-2.5 bg-[#FFDD00] transition-transform duration-300 origin-bottom"
                style={{ transform: `scaleY(${Math.max(0.25, easedSnap)})` }}
              />
            </div>
            <div className="flex justify-center">
              <div
                className="w-2.5 bg-[#FFDD00] transition-transform duration-300 origin-bottom"
                style={{ transform: `scaleY(${Math.max(0.25, easedSnap)})` }}
              />
            </div>
            <div className="flex justify-center">
              <div
                className="w-2.5 bg-[#FFDD00] transition-transform duration-300 origin-bottom"
                style={{ transform: `scaleY(${Math.max(0.25, easedSnap)})` }}
              />
            </div>
          </div>

          {/* Bottom 3 Rounded Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 relative z-10">
            {bottomNodes.map((node, i) => renderTile(node, i + 3))}
          </div>
        </div>
      </div>
    </section>
  );
};
