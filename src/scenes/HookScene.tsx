import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import {Backdrop, clamp, colors, ease, PostLogo, reveal} from './design';

const lines = [
  ['Deixe', 'seu', 'site'],
  ['apresentar'],
  ['seu', 'trabalho.'],
];

export function HookScene() {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const accent = interpolate(frame, [10, 27], [0, 1], {...clamp, easing: ease});
  const exit = interpolate(frame, [durationInFrames - 8, durationInFrames], [0, 1], {...clamp, easing: ease});

  return (
    <Backdrop>
      <AbsoluteFill style={{
        translate: `0 ${interpolate(frame, [0, durationInFrames], [-9, 18], clamp) - 50 * exit}px`,
        scale: interpolate(frame, [0, durationInFrames], [1, 1.025], clamp),
        opacity: 1 - 0.84 * exit,
      }}>
        <div style={{position: 'absolute', left: 96, top: 356}}>
          <PostLogo width={291} />
        </div>
        <div style={{
          position: 'absolute', inset: '622px 84px auto 96px',
          fontSize: 139, lineHeight: 0.98, fontWeight: 600, letterSpacing: '-0.047em',
        }}>
          {lines.map((line, row) => (
            <div key={line.join(' ')} style={{display: 'flex', gap: 26, paddingBottom: 11}}>
              {line.map((word, col) => {
                const featured = word === 'site';
                return (
                  <span key={word} style={{
                    ...reveal(frame, fps, row * 6 + col * 3 - 4, 65),
                    color: featured ? colors.blue : colors.ink,
                    position: 'relative',
                  }}>
                    {word}
                    {featured && <span aria-hidden style={{
                      position: 'absolute', left: 6, right: 0, bottom: -6, height: 7,
                      background: colors.blue, borderRadius: 9,
                      scale: `${accent} 1`, transformOrigin: 'left center',
                    }} />}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <div style={{
          position: 'absolute', left: 100, top: 1131,
          fontSize: 44, color: '#46556f', fontWeight: 400,
          ...reveal(frame, fps, 17, 27),
        }}>
          Sites profissionais e landing pages
        </div>
      </AbsoluteFill>
    </Backdrop>
  );
}
