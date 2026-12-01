import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { LanguageWipe } from './components/LanguageWipe';
import { NeuralGridBackground } from './components/NeuralGridBackground';
import { CustomCursor } from './components/CustomCursor';
import { ScrollHUD } from './components/ScrollHUD';
import { Navbar } from './components/Navbar';
import { HeroHookSection } from './components/HeroHookSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { WorkProject } from './i18n/dictionary';
import { shouldPlayHookSequence } from './utils/maksabLogic';

gsap.registerPlugin(ScrollTrigger);

// Lazy-load everything below the Hero Hook so the Hook achieves <200ms first paint
const HeroSection = lazy(() =>
  import('./components/HeroSection').then((m) => ({ default: m.HeroSection }))
);
const MarqueeSection = lazy(() =>
  import('./components/MarqueeSection').then((m) => ({ default: m.MarqueeSection }))
);
const MeaningSection = lazy(() =>
  import('./components/MeaningSection').then((m) => ({ default: m.MeaningSection }))
);
const ManifestoSection = lazy(() =>
  import('./components/ManifestoSection').then((m) => ({ default: m.ManifestoSection }))
);
const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const EcosystemSection = lazy(() =>
  import('./components/EcosystemSection').then((m) => ({ default: m.EcosystemSection }))
);
const LogoStorySection = lazy(() =>
  import('./components/LogoStorySection').then((m) => ({ default: m.LogoStorySection }))
);
const ResultsSection = lazy(() =>
  import('./components/ResultsSection').then((m) => ({ default: m.ResultsSection }))
);
const WorkSection = lazy(() =>
  import('./components/WorkSection').then((m) => ({ default: m.WorkSection }))
);
const ProcessSection = lazy(() =>
  import('./components/ProcessSection').then((m) => ({ default: m.ProcessSection }))
);
const StatementSection = lazy(() =>
  import('./components/StatementSection').then((m) => ({ default: m.StatementSection }))
);
const CtaSection = lazy(() =>
  import('./components/CtaSection').then((m) => ({ default: m.CtaSection }))
);
const FooterSection = lazy(() =>
  import('./components/FooterSection').then((m) => ({ default: m.FooterSection }))
);
const WorkModal = lazy(() =>
  import('./components/Modals').then((m) => ({ default: m.WorkModal }))
);

function LazyRefreshTrigger() {
  useEffect(() => {
    ScrollTrigger.refresh();
    window.dispatchEvent(new Event('resize'));
  }, []);
  return null;
}

const HOOK_SESSION_KEY = 'maksab_hook_played_v1';

function getInitialImmediateState(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  const hasPlayed = sessionStorage.getItem(HOOK_SESSION_KEY) === '1';
  const reducedPref = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return !shouldPlayHookSequence(hasPlayed, reducedPref, params.get('autostart') === '1');
}

function MaksabExperience() {
  const { lang } = useLanguage();
  const [hookReady, setHookReady] = useState(getInitialImmediateState);
  const [navVisible, setNavVisible] = useState(getInitialImmediateState);
  const [selectedProject, setSelectedProject] = useState<WorkProject | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const handleNavReveal = useCallback(() => {
    setNavVisible(true);
  }, []);

  const handleHookReady = useCallback(() => {
    setNavVisible(true);
    setHookReady(true);
  }, []);

  return (
    <div
      data-app-ready={hookReady ? 'true' : 'false'}
      data-lang={lang}
      className="relative min-h-screen bg-[#D9D8D4] text-white"
    >
      <NeuralGridBackground />
      <LanguageWipe />
      <CustomCursor />
      <ScrollHUD />

      <Navbar visible={navVisible} />

      <main className="relative z-10">
        <HeroHookSection
          onHookReady={handleHookReady}
          onNavReveal={handleNavReveal}
        />

        <Suspense fallback={null}>
          <HeroSection />
          <MarqueeSection />
          <MeaningSection />
          <ManifestoSection />
          <ServicesSection />
          <EcosystemSection />
          <LogoStorySection />
          <ResultsSection />
          <WorkSection onSelectProject={(p) => setSelectedProject(p)} />
          <ProcessSection />
          <StatementSection />
          <CtaSection />
          <FooterSection />
          <LazyRefreshTrigger />
        </Suspense>
      </main>

      <FloatingWhatsApp visible={hookReady} />

      <Suspense fallback={null}>
        <WorkModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </Suspense>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <MaksabExperience />
    </LanguageProvider>
  );
}
