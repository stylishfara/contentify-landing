import React from 'react';
import { AbsoluteFill, Img, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrowserFrame, Caption, PhoneFrame, SceneShell, SiteIcon, src, useTheme } from './components';
import { ENTER, EXIT, ease, easeInOut, type as typeScale } from './theme';
import type {
  DesktopScrollScene, FocusScene, IntroScene, MobileScrollScene, OutroScene, Scene, SplitScene,
} from './types';

const Center: React.FC<{ children: React.ReactNode; offsetY?: number }> = ({ children, offsetY = 0 }) => (
  <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', transform: `translateY(${offsetY}px)` }}>
    {children}
  </AbsoluteFill>
);

// Words rise in one after another.
const RevealText: React.FC<{ text: string; size: number; weight: number; delay?: number; color?: string; align?: 'left' | 'center' | 'right' }> = ({
  text, size, weight, delay = 0, color, align = 'center',
}) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  return (
    <div style={{ fontFamily: t.font, fontSize: size, fontWeight: weight, letterSpacing: -size * 0.03, lineHeight: 1.05, color: color ?? t.text, textAlign: align, maxWidth: 1500 }}>
      {text.split(' ').map((w, i) => {
        const p = interpolate(frame, [delay + i * 3, delay + i * 3 + ENTER], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
        return (
          <span key={i} style={{ display: 'inline-block', opacity: p, transform: `translateY(${(1 - p) * 0.4 * size}px)`, marginRight: size * 0.25 }}>
            {w}
          </span>
        );
      })}
    </div>
  );
};

const AccentBar: React.FC<{ delay?: number }> = ({ delay = 0 }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const p = interpolate(frame, [delay, delay + ENTER + 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  return <div style={{ width: 120 * p, height: 6, borderRadius: 3, background: t.accent, margin: '36px auto 0' }} />;
};

const Intro: React.FC<{ s: IntroScene }> = ({ s }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const iconP = interpolate(frame, [0, ENTER], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  return (
    <SceneShell>
      <Center>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {s.icon ? (
            <div style={{ opacity: iconP, transform: `scale(${0.8 + iconP * 0.2})`, marginBottom: 40 }}>
              <SiteIcon icon={s.icon} size={112} />
            </div>
          ) : null}
          <RevealText text={s.title} size={typeScale.display} weight={700} delay={4} />
          {s.subtitle ? (
            <div style={{ marginTop: 28 }}>
              <RevealText text={s.subtitle} size={typeScale.caption} weight={400} delay={14} color={t.muted} />
            </div>
          ) : null}
          <AccentBar delay={18} />
        </div>
      </Center>
    </SceneShell>
  );
};

const DesktopScroll: React.FC<{ s: DesktopScrollScene }> = ({ s }) => (
  <SceneShell>
    <Caption text={s.caption} />
    <Center offsetY={36}>
      <BrowserFrame shot={s} url={s.url} />
    </Center>
  </SceneShell>
);

const MobileScroll: React.FC<{ s: MobileScrollScene }> = ({ s }) => {
  const t = useTheme();
  const right = s.side !== 'left';
  return (
    <SceneShell>
      <AbsoluteFill style={{ flexDirection: right ? 'row' : 'row-reverse', alignItems: 'center', justifyContent: 'center', gap: 140 }}>
        <div style={{ width: 640, fontFamily: t.font, color: t.text, fontSize: typeScale.title, fontWeight: 700, letterSpacing: -1.6, lineHeight: 1.1, textAlign: right ? 'left' : 'right' }}>
          {s.caption ? <RevealText text={s.caption} size={typeScale.title} weight={700} delay={6} align={right ? 'left' : 'right'} /> : null}
        </div>
        <PhoneFrame shot={s} />
      </AbsoluteFill>
    </SceneShell>
  );
};

const Split: React.FC<{ s: SplitScene }> = ({ s }) => {
  const frame = useCurrentFrame();
  const phoneP = interpolate(frame, [8, 8 + ENTER + 6], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  return (
    <SceneShell>
      <Caption text={s.caption} />
      <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', transform: 'translateY(40px)' }}>
        <div style={{ position: 'relative', transform: 'translateX(-110px)' }}>
          <BrowserFrame shot={s.desktop} url={s.url} scale={0.7} />
          <div style={{ position: 'absolute', right: -230, bottom: -40, opacity: phoneP, transform: `translateY(${(1 - phoneP) * 60}px)` }}>
            <PhoneFrame shot={s.mobile} scale={0.82} />
          </div>
        </div>
      </AbsoluteFill>
    </SceneShell>
  );
};

// Starts on a wider view of the page and pushes in to the region.
const Focus: React.FC<{ s: FocusScene }> = ({ s }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const cw = 1600;
  const ch = 860;
  const r = s.region;
  // Never zoom out so far that the page is narrower than the frame.
  const minScale = Math.max(cw / s.imageWidth, ch / s.imageHeight);
  const target = Math.max(minScale, Math.min(cw / r.width, ch / r.height) * 0.92);
  const start = Math.max(minScale, target * 0.62);
  const p = interpolate(frame, [ENTER - 6, durationInFrames - EXIT - 4], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeInOut });
  // A small extra push keeps it moving even when the region is already full width.
  const scale = (start + (target - start) * p) * (1 + 0.05 * p);
  const cx = r.x + r.width / 2;
  const cy = r.y + r.height / 2;
  let left = cw / 2 - cx * scale;
  let top = ch / 2 - cy * scale;
  // Keep the page edges inside the frame.
  left = Math.min(0, Math.max(cw - s.imageWidth * scale, left));
  top = Math.min(0, Math.max(ch - s.imageHeight * scale, top));
  return (
    <SceneShell>
      <Caption text={s.caption} />
      <Center offsetY={40}>
        <div style={{ width: cw, height: ch, overflow: 'hidden', borderRadius: 20, position: 'relative', background: '#fff', boxShadow: '0 40px 120px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.08)' }}>
          <Img
            src={src(s.image)}
            style={{ position: 'absolute', left: 0, top: 0, width: s.imageWidth, transformOrigin: '0 0', transform: `translate(${left}px, ${top}px) scale(${scale})` }}
          />
        </div>
      </Center>
    </SceneShell>
  );
};

const Outro: React.FC<{ s: OutroScene }> = ({ s }) => {
  const t = useTheme();
  const frame = useCurrentFrame();
  const urlP = interpolate(frame, [16, 16 + ENTER], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  return (
    <SceneShell>
      <Center>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          {s.icon ? <div style={{ marginBottom: 36 }}><SiteIcon icon={s.icon} size={96} /></div> : null}
          <RevealText text={s.title} size={typeScale.title + 8} weight={700} delay={2} />
          <div
            style={{
              marginTop: 40, padding: '18px 40px', borderRadius: 999, border: `2px solid ${t.accent}`,
              fontFamily: t.font, fontSize: typeScale.caption, fontWeight: 600, color: t.text,
              opacity: urlP, transform: `translateY(${(1 - urlP) * 20}px)`,
            }}
          >
            {s.url}
          </div>
        </div>
      </Center>
    </SceneShell>
  );
};

export const SceneView: React.FC<{ scene: Scene }> = ({ scene }) => {
  switch (scene.type) {
    case 'intro': return <Intro s={scene} />;
    case 'desktopScroll': return <DesktopScroll s={scene} />;
    case 'mobileScroll': return <MobileScroll s={scene} />;
    case 'split': return <Split s={scene} />;
    case 'focus': return <Focus s={scene} />;
    case 'outro': return <Outro s={scene} />;
    default: return null;
  }
};
