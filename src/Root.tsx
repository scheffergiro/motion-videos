import {Audio} from '@remotion/media';
import {Composition, Folder, Series, staticFile, useVideoConfig} from 'remotion';
import {EndScene} from './scenes/EndScene';
import {HookScene} from './scenes/HookScene';
import {ShowcaseScene} from './scenes/ShowcaseScene';

function SchefferSitesPromo() {
  const {fps} = useVideoConfig();

  return (
    <>
      <Audio name="Trilha ambiente original" src={staticFile('trilha-ambiente.wav')} premountFor={fps} />
      <Audio name="Narração" src={staticFile('narracao.mp3')} premountFor={fps} />
      <Series>
        <Series.Sequence name="Gancho" durationInFrames={3.9 * fps} premountFor={fps}>
          <HookScene />
        </Series.Sequence>
        <Series.Sequence name="Landing page e diferenciais" durationInFrames={4 * fps} premountFor={fps}>
          <ShowcaseScene />
        </Series.Sequence>
        <Series.Sequence name="Marca e chamada final" durationInFrames={2.7 * fps} premountFor={fps}>
          <EndScene />
        </Series.Sequence>
      </Series>
    </>
  );
}

export function Root() {
  return (
    <>
      <Composition id="SchefferSitesNarrado" component={SchefferSitesPromo} width={1080} height={1920} fps={30} durationInFrames={318} />
      <Folder name="Cenas">
        <Composition id="Gancho" component={HookScene} width={1080} height={1920} fps={30} durationInFrames={117} />
        <Composition id="LandingPage" component={ShowcaseScene} width={1080} height={1920} fps={30} durationInFrames={120} />
        <Composition id="Marca" component={EndScene} width={1080} height={1920} fps={30} durationInFrames={81} />
      </Folder>
    </>
  );
}
