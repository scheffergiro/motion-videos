import {AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ArrowUpRight, MessageCircle} from 'lucide-react';
import {Backdrop, clamp, colors, logoFile, PostLogo, reveal} from './design';

export function EndScene() {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const pulse = interpolate(frame, [18, 25, 34, 41, 51], [1, 1.046, 1, 1.027, 1], clamp);

  return (
    <Backdrop timeOffset={120} arc={false}>
      <div aria-hidden style={{
        position: 'absolute', left: 755, top: 412, width: 402, height: 872, overflow: 'hidden',
        translate: `${interpolate(frame, [0, 57], [48, -12], clamp)}px 0`,
      }}>
        <Img src={staticFile(logoFile)} style={{width: 1176, maxWidth: 'none', display: 'block'}} />
      </div>
      <AbsoluteFill style={{
        translate: `0 ${interpolate(frame, [0, 50], [12, -8], clamp)}px`,
        scale: interpolate(frame, [0, 50], [0.985, 1], clamp),
      }}>
        <div style={{position: 'absolute', left: 96, top: 617, ...reveal(frame, fps, -4, 48)}}>
          <PostLogo width={650} />
        </div>
        <div style={{
          position: 'absolute', left: 98, top: 965, width: 888, fontSize: 79,
          fontWeight: 620, letterSpacing: '-0.05em', ...reveal(frame, fps, 0, 49),
        }}>
          scheffersites.com.br
        </div>
        <div style={{position: 'absolute', left: 100, top: 1104, ...reveal(frame, fps, 5, 41)}}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 20, borderRadius: 80,
            padding: '22px 29px', background: colors.ink, color: colors.mist, scale: pulse,
            boxShadow: '0 11px 26px rgba(15,30,60,.20)', fontSize: 46,
            fontWeight: 570, letterSpacing: '-0.024em',
          }}>
            <MessageCircle size={41} strokeWidth={1.9} aria-hidden />
            Quero o meu site!
            <ArrowUpRight size={37} strokeWidth={1.9} aria-hidden />
          </div>
        </div>
      </AbsoluteFill>
    </Backdrop>
  );
}
