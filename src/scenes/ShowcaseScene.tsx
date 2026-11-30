import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {ArrowUpRight, Globe2, Menu, MessageCircle, MousePointer2, Search, Smartphone, WalletCards} from 'lucide-react';
import {Backdrop, clamp, colors, ease, PostLogo, reveal} from './design';

const benefits = [
  {label: 'Domínio incluso', Icon: Globe2},
  {label: 'Sem mensalidade', Icon: WalletCards},
  {label: 'Pronto para Google e Ads', Icon: Search},
];

function LandingPage({frame}: {frame: number}) {
  const click = 27;
  const cursor = interpolate(frame, [15, click], [1, 0], {...clamp, easing: ease});
  const ripple = interpolate(frame, [click, click + 12], [0, 1], clamp);
  const pressed = interpolate(frame, [click - 2, click + 1, click + 9], [1, 0.935, 1], clamp);

  return (
    <div style={{
      height: 814, width: 696, position: 'relative', boxSizing: 'border-box',
      padding: 13, borderRadius: 65, border: '3px solid #304563', background: '#0a1424',
      boxShadow: '0 32px 65px rgba(10,20,36,.23), 0 5px 13px rgba(10,20,36,.16)',
    }}>
      <div style={{
        position: 'relative', overflow: 'hidden', height: '100%', borderRadius: 49,
        background: colors.screen, color: colors.mist, fontFamily: 'Inter Variable, sans-serif',
        border: '1px solid #344b60', boxSizing: 'border-box',
      }}>
        <div style={{
          margin: '24px 24px 0', border: '1px solid #506d85', borderRadius: 25,
          height: 94, padding: '0 24px', display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', background: colors.screenPanel,
        }}>
          <div style={{background: colors.mist, borderRadius: 12, padding: '6px 12px'}}>
            <PostLogo width={142} />
          </div>
          <Menu size={32} strokeWidth={1.8} aria-hidden />
        </div>

        <div style={{position: 'absolute', top: 165, left: 48, right: 48}}>
          <div style={{fontSize: 63, lineHeight: 1.01, fontWeight: 560, letterSpacing: '-0.066em'}}>
            Seu negócio com
            <br />
            um <span style={{color: colors.powder}}>site próprio.</span>
          </div>
          <div style={{fontSize: 29, fontWeight: 380, lineHeight: 1.3, marginTop: 24, color: colors.pale}}>
            Apresente seus serviços e facilite o contato pelo WhatsApp.
          </div>
        </div>

        <div style={{
          position: 'absolute', top: 447, left: 48, right: 48, height: 2, background: '#385169',
        }} />
        <div style={{
          position: 'absolute', top: 483, left: 48, right: 48, height: 88, scale: pressed,
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16,
          borderRadius: 22, background: frame >= click && frame < click + 10 ? colors.paper : colors.pale,
          color: colors.ink, fontWeight: 680, fontSize: 33, letterSpacing: '-0.045em',
        }}>
          <MessageCircle size={34} strokeWidth={2} aria-hidden />
          Orçamento no WhatsApp
          <ArrowUpRight size={29} strokeWidth={2} aria-hidden />
        </div>

        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 143,
          padding: '0 46px', background: colors.powder, color: colors.ink,
          display: 'flex', alignItems: 'center', gap: 21, fontWeight: 580, fontSize: 29,
          letterSpacing: '-0.025em',
        }}>
          <Smartphone size={36} strokeWidth={1.8} aria-hidden />
          Para celular, tablet e desktop
        </div>

        <div aria-hidden style={{
          position: 'absolute', left: 466, top: 525, width: 46, height: 46,
          border: '3px solid #5f87b5', boxSizing: 'border-box', borderRadius: '50%',
          translate: '-50% -50%', scale: 0.42 + ripple * 1.95,
          opacity: frame < click ? 0 : 0.92 * (1 - ripple),
        }} />
        <div aria-hidden style={{
          position: 'absolute', left: 464, top: 524,
          translate: `${127 * cursor}px ${92 * cursor}px`,
          scale: pressed,
          opacity: interpolate(frame, [14, 19, 42, 49], [0, 1, 1, 0], clamp),
        }}>
          <MousePointer2 size={44} fill={colors.ink} color="white" strokeWidth={1.55} />
        </div>
      </div>
    </div>
  );
}

export function ShowcaseScene() {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 25, stiffness: 165, mass: 1, overshootClamping: true}});
  const focus = interpolate(frame, [12, 25, 36, 55], [0, 1, 1, 0.35], {...clamp, easing: ease});
  const exit = interpolate(frame, [durationInFrames - 7, durationInFrames], [0, 1], {...clamp, easing: ease});

  return (
    <Backdrop timeOffset={3.9 * fps}>
      <AbsoluteFill style={{opacity: 1 - 0.85 * exit, translate: `0 ${-44 * exit}px`}}>
        <div style={{
          position: 'absolute', top: 308, left: 192, rotate: `${9 - 6.7 * enter - 0.7 * focus}deg`,
          translate: `${9 * focus}px ${(1 - enter) * 286 - 10 * focus}px`,
          scale: 0.956 + 0.044 * enter + 0.058 * focus, transformOrigin: '62% 64%',
          opacity: interpolate(frame, [0, 6], [0.12, 1], clamp),
        }}>
          <LandingPage frame={frame} />
        </div>
        <div style={{
          position: 'absolute', left: 115, top: 1210, width: 850,
          display: 'flex', flexWrap: 'wrap', columnGap: 14, rowGap: 16, justifyContent: 'center',
        }}>
          {benefits.map(({label, Icon}, index) => (
            <div key={label} style={{
              ...reveal(frame, fps, 28 + index * 5, 41), background: colors.paper,
              border: '1px solid #d0deeb', borderRadius: 99, padding: '17px 26px',
              boxShadow: '0 8px 20px rgba(15,30,60,.096)', display: 'flex',
              alignItems: 'center', gap: 12, fontSize: 40, fontWeight: 580, whiteSpace: 'nowrap',
              letterSpacing: '-0.027em',
            }}>
              <Icon size={34} strokeWidth={1.9} color={colors.blue} aria-hidden />
              {label}
            </div>
          ))}
        </div>
      </AbsoluteFill>
    </Backdrop>
  );
}
