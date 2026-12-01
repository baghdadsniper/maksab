import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useIsFinePointer, usePrefersReducedMotion } from '../hooks/useAnimationHooks';
import { WorkProject } from '../i18n/dictionary';
import { InteractiveDisplayTitle } from './InteractiveDisplayTitle';
import { CropMarkCross, SharpSlashArrow } from './EditorialIcons';
import { publicUrl } from '../utils/publicUrl';

interface WorkSectionProps {
  onSelectProject: (project: WorkProject) => void;
}

const ProjectArtwork: React.FC<{
  project: WorkProject;
  index: number;
  parallax: { x: number; y: number };
}> = ({ project, index, parallax }) => {
  if (project.featuredPhoto) {
    return (
      <div className="relative w-full h-full bg-[#090909] overflow-hidden">
        <img
          src={publicUrl(project.featuredPhoto)}
          alt={project.title}
          style={{
            transform: `translate3d(${parallax.x.toFixed(1)}px, ${parallax.y.toFixed(1)}px, 0) scale(1.06)`,
          }}
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-150 ease-out group-hover:scale-[1.1]"
        />
        {/* Halftone print grain overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none opacity-20"
          style={{
            backgroundImage: 'radial-gradient(rgba(0,0,0,0.85) 0.75px, transparent 0.75px)',
            backgroundSize: '4px 4px',
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-3/5 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.92) 15%, transparent)' }}
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-[#090909] overflow-hidden">
      {/* Flat, crisp printed-poster geometric plates */}
      <svg
        viewBox="0 0 480 340"
        style={{
          transform: `translate3d(${parallax.x.toFixed(1)}px, ${parallax.y.toFixed(1)}px, 0) scale(1.06)`,
        }}
        className="absolute inset-0 w-full h-full transition-transform duration-150 ease-out group-hover:scale-[1.11]"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <line x1="120" y1="0" x2="120" y2="340" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <line x1="240" y1="0" x2="240" y2="340" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <line x1="360" y1="0" x2="360" y2="340" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <line x1="0" y1="170" x2="480" y2="170" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

        {index === 1 && (
          <>
            <circle cx="315" cy="150" r="95" stroke="#FFDD00" strokeWidth="1.5" fill="none" />
            <circle cx="315" cy="150" r="52" fill="#141414" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
            <rect x="58" y="85" width="142" height="255" fill="#111111" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
          </>
        )}
        {index === 2 && (
          <>
            <path
              d="M 130 340 Q 240 36 350 340"
              stroke="#FFDD00"
              strokeWidth="1.5"
              fill="#141414"
            />
            <line x1="240" y1="18" x2="240" y2="340" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
          </>
        )}
        {index >= 3 && (
          <>
            <rect x="65" y="68" width="165" height="205" stroke="#FFDD00" strokeWidth="1.5" fill="#121212" />
            <rect x="260" y="106" width="155" height="196" stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="#161616" />
          </>
        )}
      </svg>

      <div
        className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.92), transparent)' }}
      />
    </div>
  );
};

export const WorkSection: React.FC<WorkSectionProps> = ({ onSelectProject }) => {
  const { lang, dir, t } = useLanguage();
  const reduced = usePrefersReducedMotion();
  const fine = useIsFinePointer();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const trackInView = useInView(trackRef, { once: true, amount: 0.08 });
  const [dragging, setDragging] = useState(false);

  const dragState = useRef({
    down: false,
    startX: 0,
    scrollLeft: 0,
    movedDist: 0,
    velocity: 0,
    lastX: 0,
    inertiaRaf: 0,
  });

  useEffect(() => {
    const state = dragState.current;
    return () => cancelAnimationFrame(state.inertiaRaf);
  }, []);

  // Mouse-wheel horizontal scroll inside Work gallery track
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !fine) return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;

    const maxScroll = track.scrollWidth - track.clientWidth;
    if (maxScroll <= 0) return;

    const atStart = track.scrollLeft <= 1 && e.deltaY < 0;
    const atEnd = track.scrollLeft >= maxScroll - 1 && e.deltaY > 0;
    if (!atStart && !atEnd) {
      e.preventDefault();
      track.scrollLeft += e.deltaY * 1.1;
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !fine) return;
    cancelAnimationFrame(dragState.current.inertiaRaf);
    dragState.current.down = true;
    setDragging(true);
    dragState.current.startX = e.pageX - track.offsetLeft;
    dragState.current.lastX = e.pageX;
    dragState.current.scrollLeft = track.scrollLeft;
    dragState.current.movedDist = 0;
    dragState.current.velocity = 0;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track || !dragState.current.down) return;
    e.preventDefault();
    const x = e.pageX - track.offsetLeft;
    const walk = x - dragState.current.startX;
    dragState.current.movedDist = Math.max(dragState.current.movedDist, Math.abs(walk));
    dragState.current.velocity = e.pageX - dragState.current.lastX;
    dragState.current.lastX = e.pageX;
    track.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const finishDrag = () => {
    const track = trackRef.current;
    if (!dragState.current.down || !track) return;
    dragState.current.down = false;
    setDragging(false);

    if (reduced) return;
    let vel = dragState.current.velocity * 1.45;
    const step = () => {
      if (Math.abs(vel) < 0.4) return;
      track.scrollLeft -= vel;
      vel *= 0.92;
      dragState.current.inertiaRaf = requestAnimationFrame(step);
    };
    dragState.current.inertiaRaf = requestAnimationFrame(step);
  };

  return (
    <section
      id="work"
      data-nav-theme="dark"
      className="relative z-10 py-24 sm:py-32 border-b border-white/15 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mb-10 sm:mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="font-mono-label text-xs text-[#FFDD00] tracking-widest inline-flex items-center gap-2 mb-3">
            <CropMarkCross className="w-3 h-3" />
            <span>{t.work.label}</span>
          </span>
          <InteractiveDisplayTitle
            text={t.work.title}
            lang={lang}
            className={`text-4xl sm:text-6xl text-white ${
              lang === 'ar' ? 'font-display-ar' : 'font-display-en uppercase'
            }`}
          />
        </div>

        <div className="flex items-center gap-4 font-mono-label text-xs text-neutral-400">
          <span className="hidden sm:inline text-neutral-500">{t.work.dragHint}</span>
          <span>01 / 0{t.work.projects.length}</span>
        </div>
      </div>

      {/* Asymmetric Horizontal Drag + Wheel Gallery with Varied Card Sizes & Overlap */}
      <div
        ref={trackRef}
        data-cursor="drag"
        data-dragging={dragging ? 'true' : 'false'}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={finishDrag}
        onMouseLeave={finishDrag}
        className={`flex items-start overflow-x-auto pb-8 pt-2 px-5 sm:px-8 lg:px-12 select-none ${
          dragging ? '' : 'snap-x snap-proximity'
        }`}
      >
        {t.work.projects.map((project, idx) => (
          <WorkCard
            key={project.id}
            project={project}
            index={idx}
            onClick={() => {
              if (dragState.current.movedDist > 8) return;
              onSelectProject(project);
            }}
            viewLabel={t.work.viewLabel}
            dir={dir}
            reduced={reduced}
            fine={fine}
            revealed={reduced || trackInView}
          />
        ))}
      </div>
    </section>
  );
};

interface WorkCardProps {
  project: WorkProject;
  index: number;
  onClick: () => void;
  viewLabel: string;
  dir: 'ltr' | 'rtl';
  reduced: boolean;
  fine: boolean;
  revealed: boolean;
}

const WorkCard: React.FC<WorkCardProps> = ({
  project,
  index,
  onClick,
  viewLabel,
  dir,
  reduced,
  fine,
  revealed,
}) => {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0.5, py: 0.5, active: false });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduced || !fine) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width);
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height);
    // Max 10deg 3D tilt following cursor
    setTilt({
      rx: -(ny - 0.5) * 18,
      ry: (nx - 0.5) * 20,
      px: nx,
      py: ny,
      active: true,
    });
  };

  const innerParallax = {
    x: (tilt.px - 0.5) * 18,
    y: (tilt.py - 0.5) * 14,
  };

  const oppositeTitleShift = {
    x: -(tilt.px - 0.5) * 14,
    y: -(tilt.py - 0.5) * 8,
  };

  // Distinct editorial widths, heights & overlap staggering (replaces uniform grid)
  const layoutVariants = [
    'w-[85vw] sm:w-[490px] lg:w-[580px] h-[380px] sm:h-[440px] me-5 sm:me-7',
    'w-[82vw] sm:w-[390px] lg:w-[430px] h-[340px] sm:h-[370px] sm:mt-10 me-4 sm:me-6 z-10',
    'w-[84vw] sm:w-[450px] lg:w-[515px] h-[370px] sm:h-[420px] sm:-ms-4 me-5 sm:me-7',
    'w-[82vw] sm:w-[400px] lg:w-[450px] h-[350px] sm:h-[390px] sm:mt-6',
  ];
  const cardLayoutClass = layoutVariants[index % layoutVariants.length];

  return (
    <motion.button
      ref={cardRef}
      type="button"
      data-cursor="view"
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0, px: 0.5, py: 0.5, active: false })}
      initial={reduced ? { clipPath: 'inset(0 0% 0 0)' } : { clipPath: 'inset(0 100% 0 0)' }}
      animate={{ clipPath: revealed ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
      transition={{ duration: 0.72, delay: revealed ? index * 0.08 : 0, ease: [0.16, 1, 0.3, 1] }}
      style={{
        transform:
          !reduced && fine
            ? `perspective(920px) rotateX(${Math.max(-10, Math.min(10, tilt.rx)).toFixed(2)}deg) rotateY(${Math.max(-10, Math.min(10, tilt.ry)).toFixed(2)}deg)`
            : undefined,
      }}
      className={`group relative snap-start shrink-0 ${cardLayoutClass} overflow-hidden border border-white/30 bg-black text-start cursor-pointer ${
        tilt.active
          ? 'transition-transform duration-100 ease-out'
          : 'transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]'
      }`}
    >
      {/* Yellow wipe curtain sliding away on enter */}
      {!reduced && (
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 1 }}
          animate={{ scaleX: revealed ? 0 : 1 }}
          transition={{ duration: 0.58, delay: revealed ? index * 0.08 + 0.14 : 0, ease: [0.76, 0, 0.24, 1] }}
          className="pointer-events-none absolute inset-0 bg-[#FFDD00] origin-right z-30"
        />
      )}

      <ProjectArtwork project={project} index={index} parallax={innerParallax} />

      {/* Moving glare highlight aligned with pointer */}
      {!reduced && fine && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{
            background: `linear-gradient(${(tilt.px * 90 + 110).toFixed(0)}deg, transparent 34%, rgba(255, 255, 255, 0.11) 50%, transparent 66%)`,
          }}
        />
      )}

      {/* Top Metadata & Flat Yellow Tag */}
      <div className="absolute top-6 inset-x-6 flex items-center justify-between gap-4 z-10">
        <div className="text-xs text-neutral-300 font-mono-label flex items-center gap-2">
          <span>{project.market}</span>
          <span aria-hidden="true">·</span>
          <span>{project.year}</span>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-black border border-white/25 text-xs font-mono-label text-[#FFDD00] group-hover:bg-[#FFDD00] group-hover:text-black group-hover:border-[#FFDD00] transition-colors">
          <span>{viewLabel}</span>
          <SharpSlashArrow rtl={dir === 'rtl'} className="w-3.5 h-3.5" />
        </div>
      </div>

      {/* Bottom Project Title shifting slightly opposite card tilt */}
      <div
        className="absolute bottom-6 inset-x-6 z-10 transition-transform duration-150 ease-out"
        style={{
          transform: `translate3d(${oppositeTitleShift.x.toFixed(1)}px, ${oppositeTitleShift.y.toFixed(1)}px, 0)`,
        }}
      >
        <div className="text-xs text-neutral-300 mb-2">{project.category}</div>
        <h3 className="font-display-en text-3xl sm:text-5xl text-white group-hover:text-[#FFDD00] transition-colors leading-none tracking-tight">
          {project.title}
        </h3>
        <div className="mt-3 text-xs font-mono-label text-[#FFDD00]">
          {project.metric}
        </div>
      </div>
    </motion.button>
  );
};
