import React from 'react';
import {useCurrentFrame, interpolate, AbsoluteFill} from 'remotion';

// Trans 6 : rectangle jaune balaye gauche → droite (frames globaux 1180→1200, locaux 0→19)
export const Trans6: React.FC = () => {
  const frame = useCurrentFrame();

  const enterX = interpolate(frame, [0, 10], [-1080, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitX = interpolate(frame, [10, 20], [0, 1080], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const x = frame <= 10 ? enterX : exitX;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          left: x,
          top: 0,
          bottom: 0,
          width: 1080,
          backgroundColor: '#FFD700',
        }}
      />
    </AbsoluteFill>
  );
};
