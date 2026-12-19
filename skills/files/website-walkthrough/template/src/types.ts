export type Shot = {
  image: string; // path inside public/, e.g. "captures/home-desktop.png"
  imageWidth: number; // CSS px (from manifest)
  imageHeight: number; // CSS px (from manifest)
  scrollFrom: number; // CSS px from top of page
  scrollTo: number; // CSS px from top of page
};

type Base = { duration: number; caption?: string };

export type IntroScene = Base & { type: 'intro'; title: string; subtitle?: string; icon?: string };
export type DesktopScrollScene = Base & Shot & { type: 'desktopScroll'; url?: string };
export type MobileScrollScene = Base & Shot & { type: 'mobileScroll'; side?: 'left' | 'right' };
export type SplitScene = Base & { type: 'split'; url?: string; desktop: Shot; mobile: Shot };
export type FocusScene = Base & {
  type: 'focus';
  image: string;
  imageWidth: number;
  imageHeight: number;
  region: { x: number; y: number; width: number; height: number };
};
export type OutroScene = Base & { type: 'outro'; title: string; url: string; icon?: string };

export type Scene = IntroScene | DesktopScrollScene | MobileScrollScene | SplitScene | FocusScene | OutroScene;

export type Storyboard = {
  theme?: { background?: string; accent?: string; text?: string; font?: string };
  audio?: { music?: string; musicVolume?: number; sfx?: boolean; sfxVolume?: number; mood?: 'bright' | 'calm' | 'bold' };
  soundtrack?: string; // set by scripts/soundtrack.mjs
  scenes: Scene[];
};

export type Theme = { background: string; surface: string; text: string; muted: string; accent: string; font: string };
