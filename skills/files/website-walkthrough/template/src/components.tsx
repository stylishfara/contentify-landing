import React from 'react';
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BROWSER_BAR, BROWSER_RADIUS, BROWSER_SCALE, ENTER, EXIT, PHONE_BEZEL, PHONE_RADIUS, PHONE_SCALE,
  ease, easeInOut, type as typeScale,
} from './theme';
import type { Shot, Theme } from './types';

export const ThemeContext = React.createContext<Theme | null>(null);
export const useTheme = () => {
  const t = React.useContext(ThemeContext);
  if (!t) throw new Error('Theme missing');
  return t;
};

const src = (p: string) => (/^https?:/.test(p) ? p : staticFile(p));

// Soft background with a slow drifting accent glow.
export const Background: React.FC = () => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const x = 30 + Math.sin(frame / 90) * 8;
  const y = 20 + Math.cos(frame / 110) * 6;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(1100px 700px at ${x}% ${y}%, ${t.accent}22, transparent 70%), radial-gradient(900px 600px at 85% 90%, ${t.accent}14, transparent 70%), ${t.background}`,
      }}
    />
  );
};

// Fades and lifts a scene in, fades it out at the end.
export const SceneShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const inP = interpolate(frame, [0, ENTER], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  const outP = interpolate(frame, [durationInFrames - EXIT, durationInFrames], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut,
  });
  return (
    <AbsoluteFill
      style={{
        opacity: inP * (1 - outP),
        transform: `translateY(${(1 - inP) * 40 - outP * 20}px) scale(${0.97 + inP * 0.03})`,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Caption: React.FC<{ text?: string; position?: 'top' | 'bottom'; align?: 'center' | 'left' }> = ({
  text, position = 'top', align = 'center',
}) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  if (!text) return null;
  const p = interpolate(frame, [6, 6 + ENTER], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  return (
    <div
      style={{
        position: 'absolute',
        left: align === 'center' ? 0 : 140,
        right: align === 'center' ? 0 : undefined,
        [position]: 44,
        textAlign: align,
        fontFamily: t.font,
        fontSize: typeScale.caption,
        fontWeight: 600,
        letterSpacing: -0.6,
        color: t.text,
        opacity: p,
        transform: `translateY(${(1 - p) * 16}px)`,
      }}
    >
      {text}
    </div>
  );
};

// Interpolated scroll position for a shot, clamped to the page.
export const useScroll = (shot: Shot, viewportHeight: number) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const max = Math.max(0, shot.imageHeight - viewportHeight);
  const from = Math.min(Math.max(0, shot.scrollFrom), max);
  const to = Math.min(Math.max(0, shot.scrollTo), max);
  // Hold briefly at the start, then glide.
  return interpolate(frame, [ENTER, durationInFrames - EXIT - 6], [from, to], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut,
  });
};

const ScrollingImage: React.FC<{ shot: Shot; viewportWidth: number; viewportHeight: number; scale: number }> = ({
  shot, viewportWidth, viewportHeight, scale,
}) => {
  const y = useScroll(shot, viewportHeight);
  return (
    <div style={{ width: viewportWidth * scale, height: viewportHeight * scale, overflow: 'hidden', position: 'relative', background: '#fff' }}>
      <Img
        src={src(shot.image)}
        style={{ position: 'absolute', left: 0, top: 0, width: shot.imageWidth * scale, transform: `translateY(${-y * scale}px)` }}
      />
    </div>
  );
};

export const BrowserFrame: React.FC<{ shot: Shot; url?: string; scale?: number }> = ({ shot, url, scale = BROWSER_SCALE }) => {
  const t = useTheme();
  const vw = 1440;
  const vh = 900;
  return (
    <div
      style={{
        borderRadius: BROWSER_RADIUS,
        overflow: 'hidden',
        background: t.surface,
        boxShadow: '0 40px 120px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.08)',
      }}
    >
      <div style={{ height: BROWSER_BAR, display: 'flex', alignItems: 'center', padding: '0 18px', gap: 8, position: 'relative' }}>
        {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => (
          <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />
        ))}
        {url ? (
          <div
            style={{
              position: 'absolute', left: '50%', transform: 'translateX(-50%)',
              background: 'rgba(255,255,255,0.07)', borderRadius: 8, padding: '5px 22px',
              fontFamily: t.font, fontSize: 15, color: t.muted, minWidth: 340, textAlign: 'center',
            }}
          >
            {url}
          </div>
        ) : null}
      </div>
      <ScrollingImage shot={shot} viewportWidth={vw} viewportHeight={vh} scale={scale} />
    </div>
  );
};

export const PhoneFrame: React.FC<{ shot: Shot; scale?: number }> = ({ shot, scale = PHONE_SCALE }) => {
  const vw = 390;
  const vh = 844;
  return (
    <div
      style={{
        padding: PHONE_BEZEL,
        borderRadius: PHONE_RADIUS,
        background: '#050507',
        boxShadow: '0 40px 120px rgba(0,0,0,0.6), 0 0 0 2px rgba(255,255,255,0.10)',
        position: 'relative',
      }}
    >
      <div style={{ borderRadius: PHONE_RADIUS - PHONE_BEZEL, overflow: 'hidden', position: 'relative' }}>
        <ScrollingImage shot={shot} viewportWidth={vw} viewportHeight={vh} scale={scale} />
        <div
          style={{
            position: 'absolute', top: 12 * scale, left: '50%', transform: 'translateX(-50%)',
            width: 120 * scale, height: 34 * scale, borderRadius: 20, background: '#050507',
          }}
        />
      </div>
    </div>
  );
};

export const SiteIcon: React.FC<{ icon?: string; size: number }> = ({ icon, size }) =>
  icon ? <Img src={src(icon)} style={{ width: size, height: size, borderRadius: size * 0.22, objectFit: 'cover' }} /> : null;

export { src };
