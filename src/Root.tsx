import {Composition, Folder, Series, useVideoConfig} from 'remotion';
import {EndScene} from './scenes/EndScene';
import {HookScene} from './scenes/HookScene';
import {ShowcaseScene} from './scenes/ShowcaseScene';

function SchefferSitesPromo() {
  const {fps} = useVideoConfig();

  return (
    <Series>
      <Series.Sequence name="Gancho" durationInFrames={1.8 * fps} premountFor={fps}>
        <HookScene />
      </Series.Sequence>
      <Series.Sequence name="Landing page e diferenciais" durationInFrames={2.2 * fps} premountFor={fps}>
        <ShowcaseScene />
      </Series.Sequence>
      <Series.Sequence name="Marca e chamada final" durationInFrames={2 * fps} premountFor={fps}>
        <EndScene />
      </Series.Sequence>
    </Series>
  );
}

export function Root() {
  return (
    <>
      <Composition id="SchefferSites6s" component={SchefferSitesPromo} width={1080} height={1920} fps={30} durationInFrames={180} />
      <Folder name="Cenas">
        <Composition id="Gancho" component={HookScene} width={1080} height={1920} fps={30} durationInFrames={54} />
        <Composition id="LandingPage" component={ShowcaseScene} width={1080} height={1920} fps={30} durationInFrames={66} />
        <Composition id="Marca" component={EndScene} width={1080} height={1920} fps={30} durationInFrames={60} />
      </Folder>
    </>
  );
}
