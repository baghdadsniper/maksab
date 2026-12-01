import { WHATSAPP_CONFIG } from '../config/whatsapp';

export type AppLang = 'en' | 'ar';

export function buildGeneralWhatsAppMessage(lang: AppLang): string {
  return lang === 'ar' ? WHATSAPP_CONFIG.prefilledAr : WHATSAPP_CONFIG.prefilledEn;
}

export function buildServiceWhatsAppMessage(serviceTitle: string, lang: AppLang): string {
  const clean = serviceTitle.trim();
  if (lang === 'ar') {
    return `مرحباً مكسب، أرغب في الاستفسار عن: ${clean}.`;
  }
  return `Hello MAKSAB, I want to inquire about: ${clean}.`;
}

export function formatWhatsAppDirectUrl(
  message?: string,
  numberRaw: string = WHATSAPP_CONFIG.numberRaw
): string {
  const digits = numberRaw.replace(/\D/g, '');
  if (!message || !message.trim()) {
    return `https://wa.me/${digits}`;
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function getGccCityTime(timeZone: string, date: Date = new Date()): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(date);
  } catch {
    return '--:--';
  }
}

export interface ScrollState {
  progress: number;
  activeIndex: number;
  totalSections: number;
}

export function calculateScrollState(
  scrollY: number,
  docHeight: number,
  viewportHeight: number,
  totalSections: number = 14
): ScrollState {
  const maxScroll = Math.max(1, docHeight - viewportHeight);
  const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
  const rawIndex = Math.floor(progress * totalSections) + 1;
  const activeIndex = Math.min(totalSections, Math.max(1, rawIndex));
  return { progress, activeIndex, totalSections };
}

export function computeEcosystemSnapProgress(
  scrollProgress: number,
  nodeCount: number = 6
): {
  snapProgress: number;
  snappedCount: number;
  headlineVisible: boolean;
} {
  const clamped = Math.min(1, Math.max(0, scrollProgress));
  const snappedCount = Math.min(
    nodeCount,
    Math.max(0, Math.round(clamped * nodeCount * 1.15))
  );
  return {
    snapProgress: clamped,
    snappedCount,
    headlineVisible: clamped >= 0.3,
  };
}

export function computeSignaturePatternProximity(
  pointerX: number,
  pointerY: number,
  cellX: number,
  cellY: number,
  radiusPx: number = 180
): {
  active: boolean;
  intensity: number;
  rotateDeg: number;
} {
  const dx = pointerX - cellX;
  const dy = pointerY - cellY;
  const dist = Math.hypot(dx, dy);
  if (dist >= radiusPx) {
    return { active: false, intensity: 0, rotateDeg: 0 };
  }
  const intensity = Number((1 - dist / radiusPx).toFixed(3));
  const angleRad = Math.atan2(dy, dx);
  const rotateDeg = Number(((Math.sin(angleRad) * 14) * intensity).toFixed(2));
  return {
    active: true,
    intensity,
    rotateDeg,
  };
}

export interface HookScrollTakeoverState {
  progress: number;
  /** 0 -> 1 during 0..40%: horizontal drift of hook headline lines & fade of stickers */
  phase1DriftRatio: number;
  /** 1 -> 0 during 0..40%: stickers & handwritten note opacity */
  stickerOpacity: number;
  /** 0 -> 1 during 40..80%: locked yellow M unlocks & scales toward camera */
  mUnlockRatio: number;
  /** 0 -> 0.58 during 40..80%: portrait darkening backdrop behind scaling M */
  portraitDarken: number;
  /** 0 -> 1 during 80..100%: solid #FFDD00 full-viewport yellow cover before hard cut */
  yellowWashRatio: number;
}

/**
 * Computes deterministic scroll-takeover stage ratios across the pinned hook scroll distance (150vh):
 * - 0.00 -> 0.40: headline lines drift apart horizontally, stickers & notes fade out
 * - 0.40 -> 0.80: M layer unlocks & scales toward camera, portrait darkens behind it
 * - 0.80 -> 1.00: yellow M fills viewport cleanly into solid #FFDD00 before black section cut
 */
export function computeHookScrollTakeover(progress: number): HookScrollTakeoverState {
  const p = Math.min(1, Math.max(0, progress));
  const phase1DriftRatio = Math.min(1, p / 0.4);
  const stickerOpacity = Number((1 - phase1DriftRatio).toFixed(3));
  const mUnlockRatio = p <= 0.4 ? 0 : Math.min(1, (p - 0.4) / 0.4);
  const portraitDarken = Number((mUnlockRatio * 0.58).toFixed(3));
  const yellowWashRatio = p <= 0.8 ? 0 : Math.min(1, (p - 0.8) / 0.2);

  return {
    progress: Number(p.toFixed(4)),
    phase1DriftRatio: Number(phase1DriftRatio.toFixed(3)),
    stickerOpacity,
    mUnlockRatio: Number(mUnlockRatio.toFixed(3)),
    portraitDarken,
    yellowWashRatio: Number(yellowWashRatio.toFixed(3)),
  };
}

export function shouldPlayHookSequence(
  hasSessionPlayed: boolean,
  reducedMotion: boolean,
  autostartParam: boolean
): boolean {
  if (reducedMotion || autostartParam || hasSessionPlayed) {
    return false;
  }
  return true;
}
