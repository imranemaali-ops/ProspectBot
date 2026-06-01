import React from 'react';
import {useCurrentFrame, interpolate, AbsoluteFill} from 'remotion';

// Trans 1 : flash blanc (frames globaux 180→200, locaux 0→19)
export const Trans1: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 5, 14, 20], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return <AbsoluteFill style={{backgroundColor: '#FFFFFF', opacity}} />;
};
