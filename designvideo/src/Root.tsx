import React from 'react';
import {Composition, Sequence, AbsoluteFill} from 'remotion';
import {Scene1} from './scenes/Scene1';
import {Scene2} from './scenes/Scene2';
import {Scene3} from './scenes/Scene3';
import {Scene4} from './scenes/Scene4';
import {Scene5} from './scenes/Scene5';
import {Scene6} from './scenes/Scene6';
import {Scene7} from './scenes/Scene7';
import {Trans1} from './scenes/Trans1';
import {Trans2} from './scenes/Trans2';
import {Trans3} from './scenes/Trans3';
import {Trans4} from './scenes/Trans4';
import {Trans5} from './scenes/Trans5';
import {Trans6} from './scenes/Trans6';

const DesignWebVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* ── SCÈNES ── */}
      <Sequence from={0} durationInFrames={180}>
        <Scene1 />
      </Sequence>
      <Sequence from={200} durationInFrames={180}>
        <Scene2 />
      </Sequence>
      <Sequence from={400} durationInFrames={180}>
        <Scene3 />
      </Sequence>
      <Sequence from={600} durationInFrames={180}>
        <Scene4 />
      </Sequence>
      <Sequence from={800} durationInFrames={180}>
        <Scene5 />
      </Sequence>
      <Sequence from={1000} durationInFrames={180}>
        <Scene6 />
      </Sequence>
      <Sequence from={1200} durationInFrames={150}>
        <Scene7 />
      </Sequence>

      {/* ── TRANSITIONS (par-dessus les scènes) ── */}
      <Sequence from={180} durationInFrames={20}>
        <Trans1 />
      </Sequence>
      <Sequence from={380} durationInFrames={20}>
        <Trans2 />
      </Sequence>
      <Sequence from={580} durationInFrames={20}>
        <Trans3 />
      </Sequence>
      <Sequence from={780} durationInFrames={20}>
        <Trans4 />
      </Sequence>
      <Sequence from={980} durationInFrames={20}>
        <Trans5 />
      </Sequence>
      <Sequence from={1180} durationInFrames={20}>
        <Trans6 />
      </Sequence>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DesignWeb"
      component={DesignWebVideo}
      durationInFrames={1350}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
