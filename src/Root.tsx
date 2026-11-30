import {Composition, Folder, Series, useVideoConfig} from 'remotion';
import {EndScene} from './scenes/EndScene';
import {HookScene} from './scenes/HookScene';
import {ShowcaseScene} from './scenes/ShowcaseScene';

function SchefferSitesPromo() {
  const {fps} = useVideoConfig();

  return (
    <Series>
      <Series.Sequence name="Gancho" durationInFrames={2.7 * fps} premountFor={fps}>
        <HookScene />
      </Series.Sequence>
      <Series.Sequence name="Landing page e diferenciais" durationInFrames={3.6 * fps} premountFor={fps}>
        <ShowcaseScene />
      </Series.Sequence>
      <Series.Sequence name="Marca e chamada final" durationInFrames={2.7 * fps} premountFor={fps}>
        <EndScene />
      </Series.Sequence>
    </Series>
  );
}

export function Root() {
  return (
    <>
      <Composition id="SchefferSites9s" component={SchefferSitesPromo} width={1080} height={1920} fps={30} durationInFrames={270} />
      <Folder name="Cenas">
        <Composition id="Gancho" component={HookScene} width={1080} height={1920} fps={30} durationInFrames={81} />
        <Composition id="LandingPage" component={ShowcaseScene} width={1080} height={1920} fps={30} durationInFrames={108} />
        <Composition id="Marca" component={EndScene} width={1080} height={1920} fps={30} durationInFrames={81} />
      </Folder>
    </>
  );
}
