import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource-variable/outfit';
import '@fontsource-variable/inter';

export const colors = {
  mist: '#f4f7fb',
  ink: '#0f1e3c',
  blue: '#5f87b5',
  powder: '#b7d0e8',
  screen: '#081b30',
  screenPanel: '#192f43',
  pale: '#d4e6f3',
  paper: '#fcfdfe',
};

export const logoFile = 'Component 10.png';
const postFile = 'Post 01 — Apresentação (mockup editável) (2).png';

export const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
export const ease = Easing.bezier(0.22, 1, 0.36, 1);

export function reveal(frame: number, fps: number, delay: number, distance: number): CSSProperties {
  const progress = spring({
    frame: frame - delay,
    fps,
    config: {damping: 24, stiffness: 185, mass: 0.9, overshootClamping: true},
  });
  return {
    opacity: interpolate(progress, [0, 0.55], [0, 1], clamp),
    translate: `0 ${distance * (1 - progress)}px`,
  };
}

export function Backdrop({children, timeOffset = 0, arc = true}: {children: ReactNode; timeOffset?: number; arc?: boolean}) {
  const frame = useCurrentFrame() + timeOffset;
  const {fps} = useVideoConfig();
  const drift = interpolate(frame, [0, 10.6 * fps - 1], [0, 59], clamp);
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: colors.mist, color: colors.ink, fontFamily: 'Outfit Variable, sans-serif'}}>
      {arc && <div aria-hidden style={{
        position: 'absolute', width: 1060, height: 1060, right: -582, top: -176,
        border: '170px solid rgba(252,253,254,.72)', borderRadius: '50%',
        translate: `${-drift}px ${drift * 0.43}px`,
      }} />}
      {children}
    </AbsoluteFill>
  );
}

export function PostLogo({width}: {width: number}) {
  const scale = width / 585;
  return (
    <div style={{width, height: 240 * scale, position: 'relative', overflow: 'hidden', flex: 'none'}}>
      <Img alt="Scheffer Sites" src={staticFile(postFile)} style={{
        position: 'absolute', width: 2160 * scale, height: 2700 * scale,
        left: -168 * scale, top: -2318 * scale, display: 'block',
      }} />
    </div>
  );
}
