import React from 'react';
import {useCurrentFrame, interpolate, AbsoluteFill} from 'remotion';

// Trans 4 : rectangle rouge balaye bas → haut (frames globaux 780→800, locaux 0→19)
export const Trans4: React.FC = () => {
  const frame = useCurrentFrame();

  const enterY = interpolate(frame, [0, 10], [1920, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const exitY = interpolate(frame, [10, 20], [0, -1920], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const y = frame <= 10 ? enterY : exitY;

  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div
        style={{
          position: 'absolute',
          top: y,
          left: 0,
          right: 0,
          height: 1920,
          backgroundColor: '#FF3B3B',
        }}
      />
    </AbsoluteFill>
  );
};
