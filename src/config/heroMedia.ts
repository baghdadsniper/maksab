import { publicUrl } from '../utils/publicUrl';

/**
 * Single source-of-truth config for the Hero Hook portrait.
 * Swap `avif`, `webp`, `fallback`, or `hasBakedMark` cleanly if a licensed/unmarked shot replaces the silhouette.
 */
export interface HeroImageConfig {
  avif: string;
  webp: string;
  fallback: string;
  lqip: string;
  bgColor: string;
  hasBakedMark: boolean;
  naturalWidth: number;
  naturalHeight: number;
  markBox: {
    leftPct: number;
    topPct: number;
    widthPct: number;
    heightPct: number;
  };
  alt: {
    en: string;
    ar: string;
  };
}

export const HERO_IMAGE: HeroImageConfig = {
  avif: publicUrl('/assets/hero/portrait-hook.avif'),
  webp: publicUrl('/assets/hero/portrait-hook.webp'),
  fallback: publicUrl('/assets/hero/portrait-hook.webp'),
  lqip:
    'data:image/webp;base64,UklGRmQFAABXRUJQVlA4IFgFAACQHQCdASpgAHsAPqlInkmmJCKhLVTcSMAVCUAZPapvdOUzW560ttP5gPOH/ADsAOkO9ADy1P2M+FX9tP2S9nS8UqTHG0aZ8SA6RXCNK8k73xKyji3/W7B+s8y0F//Bfky9EkptmbIOCiJdTnjZHfxZ/TWkfZianFOOz9X77qisMDpQ3lcngi0cMU4CxRdD4K7hrm/N5rl8nIoLgwCyZD0DPfiZ/Swm/EC0WF2tsAqgmSMPf0ViHZtmfnZKdoyrvIwqZ1K56T12Q3lsy/8x+Bp1+S6eO+7/ovQ5f3o6ND/VSUgJ6rC9f16QUSEJDZMlnkC+GjvZAAD+9fzmaH7IjknKze3VsL6/jRcX/Zosw6uh4oOYdubtAM3akWh+mb3FbCLDwYIYqHV8ozVqB1gs0DdFdE+85YlDj0Can+59/cVX9w0psFLkSN1dMRF4SiXuUUf0RUf7p5GTlVRHiupOpN00Xi/LSv3SgGw0BNH76l8VokDMDAsyymMC89QMFpnsKMGDG0b8emw3Xs3NSi2mq493rtuf4GPEwARgBosWmpbMjimI62JkRXBB/aNgwL/nPGGtM9wZJ/pxTxin0Wp4EzJRmcX7KsbJ/immQ4lPfeTo1Vf7cxJcHcdFpc2WmV70pLaKxFMHMbIRcYDJXBtupD4crdF3uWv8aNApYtL8w2mFP67mXDb03jjdpTQ0bSTHHax46OzCHccujTTI2Xul83SqvDzsjdJ+zwEehX9byrYO2rlo2mA1/hxE7lbSRNEQdXutK35Y2jfIHJ3fvTxMKILl0tl+RetwmJwOVsyk/v/v3Sm9hfDj70+IplJ5igkdfF+DCxhozQIb/11x9rtqHKCqGzF35xirLbB0oYkI3Mv5Zf3JMyOWbzvLo+1tz8yXULE/2m7X3RSFrCV22PUIy/tGSl/Ofef8BArf7teKz+/+zWAHdNeigvkN15kllOBoPo028WXzDOZZ0hwlmKiXjgfuRxWerRvmI/HkMymACOjptgLMdfkFMtqU9irASUPMGXjGCvrbCR4WyQ4bQn0q+coHAe+yffEp+iX/1N60CUMSCxN50n9sOpV0cE4HvcnKcKRB6YYY1L5egr7huf6teNOO9Jm1eldiKBWwfOfBx34dSUeGjnnWuMeR9FS1h3CJw7FIezlBJBiDlgpAR3+Ef0vz5Wj9snGOe2WjH79IMSkK55erf+JH8NX4wSw1GPhxdr9SElJs1ljjJwUNxjJiK5RJHohjKWFSbJ8STvXHu23l8UATPUSuEtgsiscLPXMLimZKeqeH/Fo56wWp90wPfZMtbct007mQieeWf3sP24r8ho9v+oeCKJbmLYGY8UrtSFY/0rjtnDrP87AxnoHWNv2f/6MBOCKQEQLVMJa2zHUNW7MAmNuWrOvXqx2zdMDq6GQsTcNir03T0N0+xaXdvEec0RK0LqDkARj/2ozUZd80VkHXY9tO1VUSJilM14aAYTYH8VPRH3p/TrSDCihiagDaFyBVISAzBaPIvVqwovjDyGfiVKNLVKoLRSMbRwp723fjHRKzGgZn++UmoSCm6/0FVPBaa9P+eA8e+hZG4jTIgKHsDJkCYa8AmJ+wANCqvltF0vnltRbDNQyZSPqLwxbiOhJDrOH5TOdtvi1X+Gp0x4ecyKN6k6MsWnIFW8S5I5jMMfHqePUpCastwnkPzd4vVkKPu6kfY10CdjSf+7YCVtG3n5xrxhp+eOoNiXjJxXgZ3GrTaBHseCBOm0tVyRvPIp1cBy3emb+nPRpbh4waECT540VR5Fsd0IGLqQGoycycZ7dgSPfSkv5k90ulNR9F/gvw+MDgAAA=',
  bgColor: '#D9D8D4',
  hasBakedMark: true,
  naturalWidth: 966,
  naturalHeight: 1235,
  // Pixel-aligned overlay bounds matching the yellow M in portrait-hook.webp (610x307+150+536 over 966x1235)
  markBox: {
    leftPct: 15.53,
    topPct: 43.4,
    widthPct: 63.15,
    heightPct: 24.86,
  },
  alt: {
    en: 'Side-profile silhouette of a Saudi man wearing traditional ghutra and agal with the yellow MAKSAB M emblem',
    ar: 'ظل جانبي لرجل خليجي يرتدي الغترة والعقال مع شعار مكسب الأصفر',
  },
};
