import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ServiceItem } from '../i18n/dictionary';
import { MAKSAB_M_MAIN_PATH, MAKSAB_M_RIGHT_LEG_PATH } from './MaksabMarkSvg';

interface ServicePreviewProps {
  serviceKey: ServiceItem['key'];
}

export const ServicePreviewVisual: React.FC<ServicePreviewProps> = ({ serviceKey }) => {
  const [swatchIndex, setSwatchIndex] = useState(0);
  const [socialReach, setSocialReach] = useState(12400);
  const [seoStage, setSeoStage] = useState(0);
  const [nodeFixed, setNodeFixed] = useState(false);

  useEffect(() => {
    if (serviceKey === 'branding') {
      const id = window.setInterval(() => {
        setSwatchIndex((i) => (i + 1) % 3);
      }, 1100);
      return () => window.clearInterval(id);
    }
    if (serviceKey === 'social') {
      setSocialReach(8200);
      const id = window.setInterval(() => {
        setSocialReach((prev) => (prev >= 24800 ? 24800 : prev + 950));
      }, 65);
      return () => window.clearInterval(id);
    }
    if (serviceKey === 'seo') {
      setSeoStage(0);
      const t1 = window.setTimeout(() => setSeoStage(1), 450);
      const t2 = window.setTimeout(() => setSeoStage(2), 1050);
      return () => {
        window.clearTimeout(t1);
        window.clearTimeout(t2);
      };
    }
    if (serviceKey === 'analysis') {
      setNodeFixed(false);
      const t = window.setTimeout(() => setNodeFixed(true), 650);
      return () => window.clearTimeout(t);
    }
  }, [serviceKey]);

  // [001] Web Development: browser window builds block by block + mobile version slides in
  if (serviceKey === 'web') {
    return (
      <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#0A0A0A] border border-white/15">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5 font-mono-label text-[10px] text-neutral-400">
          <span>RESPONSIVE BUILD</span>
          <span className="text-[#FFDD00]">0.4s LCP · RTL/LTR</span>
        </div>

        <div className="my-auto flex items-end gap-3 py-3">
          {/* Desktop Browser Frame Building Block by Block */}
          <div className="flex-1 border border-white/25 bg-black p-2.5 space-y-2">
            <div className="flex items-center gap-1 border-b border-white/10 pb-1.5">
              <span className="w-2 h-2 bg-neutral-700" />
              <span className="w-2 h-2 bg-neutral-700" />
              <span className="w-2 h-2 bg-[#FFDD00]" />
              <span className="ms-2 font-mono-label text-[8px] text-neutral-500">
                your-brand.com
              </span>
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.35 }}
              className="h-3 w-2/3 bg-white/85 origin-left"
            />
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="h-12 w-full bg-[#161616] border border-white/15 p-1.5 flex items-center justify-between origin-top"
            >
              <span className="w-10 h-4 bg-[#FFDD00]" />
              <span className="w-8 h-8 border border-white/20" />
            </motion.div>
            <div className="grid grid-cols-3 gap-1.5">
              {[0, 1, 2].map((b) => (
                <motion.div
                  key={b}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.24 + b * 0.08 }}
                  className="h-5 bg-[#121212] border border-white/15"
                />
              ))}
            </div>
          </div>

          {/* Mobile Viewport Sliding In Beside Desktop */}
          <motion.div
            initial={{ x: 18, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="w-16 sm:w-20 h-32 border-2 border-[#FFDD00] bg-black p-1.5 flex flex-col justify-between shrink-0"
          >
            <div className="h-1 w-6 mx-auto bg-neutral-600" />
            <div className="h-10 bg-[#FFDD00]" />
            <div className="space-y-1">
              <div className="h-2 bg-white/80" />
              <div className="h-2 bg-white/30 w-2/3" />
            </div>
          </motion.div>
        </div>

        <div className="flex items-center justify-between pt-2.5 border-t border-white/10 font-mono-label text-[10px]">
          <span className="text-neutral-400">CONVERSION ARCHITECTURE</span>
          <span className="text-[#FFDD00] font-bold">100 / 100</span>
        </div>
      </div>
    );
  }

  // [002] Branding & Visual Identity: logo construction grid + Black/White/Yellow swatches + M pattern fill
  if (serviceKey === 'branding') {
    const swatches = [
      { bg: '#000000', mark: '#FFDD00', label: '#000000' },
      { bg: '#EDEBE5', mark: '#000000', label: '#EDEBE5' },
      { bg: '#FFDD00', mark: '#000000', label: '#FFDD00' },
    ];
    return (
      <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#0A0A0A] border border-white/15">
        <div className="flex items-center justify-between font-mono-label text-[10px] text-neutral-400">
          <span>CONSTRUCTION GRID</span>
          <span className="text-[#FFDD00]">BLACK · WHITE · YELLOW</span>
        </div>

        <div className="my-auto flex items-center justify-center py-3">
          <div
            className="relative w-36 h-24 border border-white/25 flex items-center justify-center overflow-hidden transition-colors duration-300"
            style={{ backgroundColor: swatches[swatchIndex].bg }}
          >
            {/* Self-drawing architectural grid */}
            <svg viewBox="0 0 160 110" className="absolute inset-0 w-full h-full opacity-35" aria-hidden="true">
              <motion.line
                x1="0"
                y1="55"
                x2="160"
                y2="55"
                stroke={swatchIndex === 0 ? '#FFFFFF' : '#000000'}
                strokeWidth="0.7"
                strokeDasharray="3 3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6 }}
              />
              <motion.line
                x1="80"
                y1="0"
                x2="80"
                y2="110"
                stroke={swatchIndex === 0 ? '#FFFFFF' : '#000000'}
                strokeWidth="0.7"
                strokeDasharray="3 3"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              />
            </svg>
            <svg viewBox="0 0 200 136" className="w-20 h-14 relative z-10">
              <path d={MAKSAB_M_MAIN_PATH} fill={swatches[swatchIndex].mark} />
              <path d={MAKSAB_M_RIGHT_LEG_PATH} fill={swatches[swatchIndex].mark} />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {swatches.map((sw, idx) => (
            <div
              key={sw.label}
              className={`p-1.5 border transition-colors ${
                idx === swatchIndex ? 'border-[#FFDD00]' : 'border-white/15 opacity-55'
              }`}
            >
              <div
                className="w-full h-3.5 mb-1 border border-white/20"
                style={{ backgroundColor: sw.bg }}
              />
              <span className="font-mono-label text-[9px] text-neutral-300 block truncate">
                {sw.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // [003] Graphic Design & Video Editing: editing timeline with scrubbing playhead + slightly rotated poster deck
  if (serviceKey === 'design') {
    return (
      <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#0A0A0A] border border-white/15">
        <div className="flex items-center justify-between font-mono-label text-[10px] text-neutral-400">
          <span>TIMELINE & POSTERS</span>
          <span className="text-[#FFDD00]">00:14:22</span>
        </div>

        <div className="my-auto grid grid-cols-12 gap-3 items-center py-2">
          {/* Editing Timeline Scrubbing */}
          <div className="col-span-8 relative h-24 bg-black border border-white/15 p-2 flex flex-col justify-center gap-1.5 overflow-hidden">
            <motion.div
              animate={{ x: ['4%', '82%', '4%'] }}
              transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-0 bottom-0 w-[2px] bg-[#FFDD00] z-10"
            />
            <div className="h-4 w-4/5 bg-neutral-900 border border-white/15 px-1.5 flex items-center font-mono-label text-[8px] text-neutral-300">
              V1 · CAMPAIGN CUT
            </div>
            <div className="h-4 w-3/4 ms-4 bg-[#FFDD00] text-black px-1.5 flex items-center font-mono-label text-[8px] font-bold">
              FX · TITLE LOCK
            </div>
            <div className="h-3.5 w-11/12 bg-neutral-950 border border-white/15 px-1.5 flex items-center font-mono-label text-[8px] text-neutral-400">
              A1 · MASTER AUDIO
            </div>
          </div>

          {/* Stacked Posters with Slight Rotation */}
          <div className="col-span-4 relative h-24 flex items-center justify-center">
            <div className="w-12 h-16 bg-neutral-900 border border-white/25 -rotate-6 absolute" />
            <div className="w-12 h-16 bg-[#EDEBE5] text-black border border-black rotate-3 relative flex items-center justify-center font-display-en text-xs font-bold">
              WIN.
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between font-mono-label text-[10px] text-neutral-400 border-t border-white/10 pt-2.5">
          <span>STOP-SCROLL HOOK</span>
          <span className="text-white">REELS & POSTERS</span>
        </div>
      </div>
    );
  }

  // [004] Social Media Marketing: fanned post cards + ticking counter + growth bars
  if (serviceKey === 'social') {
    const bars = [34, 46, 62, 78, 96];
    return (
      <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#0A0A0A] border border-white/15">
        <div className="flex items-center justify-between font-mono-label text-[10px] text-neutral-400">
          <span>SOCIAL ENGINE</span>
          <span className="text-[#FFDD00] tabular-nums">{socialReach.toLocaleString()} LEADS</span>
        </div>

        <div className="my-auto grid grid-cols-12 gap-3 items-end h-28 pt-2">
          {/* Fanned Deck of Post Cards */}
          <div className="col-span-5 relative h-24 flex items-center justify-center">
            <motion.div
              initial={{ rotate: 0, x: 0 }}
              animate={{ rotate: -10, x: -8 }}
              transition={{ duration: 0.45 }}
              className="w-12 h-16 bg-[#141414] border border-white/25 absolute"
            />
            <motion.div
              initial={{ rotate: 0, x: 0 }}
              animate={{ rotate: 8, x: 8 }}
              transition={{ duration: 0.45 }}
              className="w-12 h-16 bg-[#141414] border border-white/25 absolute"
            />
            <div className="w-12 h-16 bg-[#FFDD00] text-black border border-black relative z-10 flex items-center justify-center font-display-en text-sm">
              +ROAS
            </div>
          </div>

          {/* Rising Growth Bars */}
          <div className="col-span-7 flex items-end gap-2 h-24">
            {bars.map((val, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 h-full justify-end">
                <motion.div
                  initial={{ height: '12%' }}
                  animate={{ height: `${val}%` }}
                  transition={{ duration: 0.65, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                  className={`w-full ${i >= 3 ? 'bg-[#FFDD00]' : 'bg-white/25'}`}
                />
                <span className="font-mono-label text-[8px] text-neutral-500">W{i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between font-mono-label text-[10px] text-neutral-400 border-t border-white/10 pt-2.5">
          <span>FOLLOWERS → CUSTOMERS</span>
          <span className="text-white">GCC CAMPAIGNS</span>
        </div>
      </div>
    );
  }

  // [005] SEO, AEO & GEO: plain editorial search bar + result rows climbing MAKSAB to #1 in yellow (zero AI feel)
  if (serviceKey === 'seo') {
    const rows = [
      { rank: seoStage >= 2 ? '#1' : '#3', brand: 'YOUR BRAND (MAKSAB)', highlight: true },
      { rank: seoStage >= 2 ? '#2' : '#1', brand: 'Competitor A', highlight: false },
      { rank: seoStage >= 2 ? '#3' : '#2', brand: 'Competitor B', highlight: false },
    ];
    return (
      <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#0A0A0A] border border-white/15">
        <div className="flex items-center justify-between font-mono-label text-[10px] text-neutral-400">
          <span>SEO · AEO · GEO</span>
          <span className="text-[#FFDD00]">RANK #1 ANSWER</span>
        </div>

        {/* Plain Editorial Search Bar */}
        <div className="my-auto space-y-2.5 py-2">
          <div className="border border-white/30 bg-black px-3 py-2 font-mono-label text-[11px] flex items-center justify-between">
            <span className="text-white truncate">
              {seoStage >= 1 ? 'best digital agency in GCC' : 'best digital...'}
            </span>
            <span className="text-[#FFDD00] text-[9px] font-bold">SEARCH</span>
          </div>

          <div className="space-y-1.5">
            {rows.map((r) => (
              <motion.div
                layout
                key={r.brand}
                transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                className={`px-3 py-1.5 border flex items-center justify-between font-mono-label text-[10px] ${
                  r.highlight && seoStage >= 2
                    ? 'bg-[#FFDD00] text-black border-[#FFDD00] font-bold'
                    : 'bg-[#121212] text-neutral-300 border-white/15'
                }`}
              >
                <span>{r.brand}</span>
                <span>{r.rank}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between font-mono-label text-[10px] text-neutral-400 border-t border-white/10 pt-2.5">
          <span>CITED DIRECT ANSWER</span>
          <span className="text-[#FFDD00]">TOP PLACEMENT</span>
        </div>
      </div>
    );
  }

  // [006] Business Analysis & Technical Solutions: thick-line flowchart + chart + problem node turning gray -> yellow
  return (
    <div className="w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#0A0A0A] border border-white/15">
      <div className="flex items-center justify-between font-mono-label text-[10px] text-neutral-400">
        <span>WORKFLOW & TECH AUDIT</span>
        <span className="text-[#FFDD00]">{nodeFixed ? 'PROBLEM SOLVED' : 'DIAGNOSING'}</span>
      </div>

      <div className="my-auto py-3">
        {/* Thick-line flowchart diagram */}
        <div className="flex items-center justify-between gap-2">
          <div className="px-2.5 py-2 border border-white/30 bg-black font-mono-label text-[9px] text-white">
            AUDIT
          </div>
          <div className="h-[3px] flex-1 bg-white/35" />
          <motion.div
            animate={{
              backgroundColor: nodeFixed ? '#FFDD00' : '#262626',
              color: nodeFixed ? '#000000' : '#A3A3A3',
              borderColor: nodeFixed ? '#FFDD00' : '#525252',
            }}
            transition={{ duration: 0.45 }}
            className="px-2.5 py-2 border font-mono-label text-[9px] font-bold"
          >
            BOTTLENECK
          </motion.div>
          <div className="h-[3px] flex-1 bg-[#FFDD00]" />
          <div className="px-2.5 py-2 border border-[#FFDD00] bg-black font-mono-label text-[9px] text-[#FFDD00] font-bold">
            FIX
          </div>
        </div>

        {/* Clean SVG dashboard line */}
        <svg viewBox="0 0 260 66" className="w-full h-14 mt-4">
          <motion.path
            d="M 10 54 L 78 46 L 138 28 L 248 10"
            fill="none"
            stroke="#FFDD00"
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
      </div>

      <div className="flex items-center justify-between font-mono-label text-[10px] text-neutral-400 border-t border-white/10 pt-2.5">
        <span>TECH & REVENUE ARCHITECTURE</span>
        <span className="text-[#FFDD00]">ENGINEERED FIX</span>
      </div>
    </div>
  );
};
