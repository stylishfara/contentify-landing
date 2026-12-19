// House style for every walkthrough. Change these to change the look of all future videos.
import { Easing } from 'remotion';

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const defaults = {
  background: '#0B0B0F',
  surface: '#16161D',
  text: '#F5F5F7',
  muted: '#9A9AA5',
  accent: '#FFFFFF',
  font: 'Inter, "SF Pro Display", "Segoe UI", system-ui, sans-serif',
};

// Calm, confident motion. Long ease out, no bounce.
export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

// Frames used to bring a scene in and take it out.
export const ENTER = 18;
export const EXIT = 12;

// Desktop browser frame. 1440x900 viewport shown at this scale.
export const BROWSER_SCALE = 0.82;
export const BROWSER_BAR = 40;
export const BROWSER_RADIUS = 16;

// Phone frame. 390x844 viewport shown at this scale.
export const PHONE_SCALE = 0.98;
export const PHONE_BEZEL = 12;
export const PHONE_RADIUS = 56;

export const type = {
  display: 104,
  title: 64,
  caption: 40,
  small: 26,
};
