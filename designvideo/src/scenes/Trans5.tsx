import React from 'react';
import {useCurrentFrame, interpolate, AbsoluteFill} from 'remotion';

// Trans 5 : fondu noir (frames globaux 980→1000, locaux 0→19)
export const Trans5: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 7, 13, 20], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{backgroundColor: '#0A0A0A', opacity}} />;
};
