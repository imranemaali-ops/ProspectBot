import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill} from 'remotion';

const FONT = {
  fontFamily: "'Arial Black', sans-serif",
  fontWeight: 900 as const,
  textTransform: 'uppercase' as const,
};

// Scène 4 — frames 600→780 — Fond BLANC
// "Une mauvaise police = zéro lecteur !"
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // "UNE MAUVAISE" — slide depuis gauche frame 0
  const uneSpring = spring({
    frame: Math.max(0, frame - 0),
    fps,
    config: {damping: 15, stiffness: 200},
  });
  const uneX = interpolate(uneSpring, [0, 1], [-350, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const uneOp = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "POLICE" — spring scale frame 15
  const policeScale = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: {damping: 10, stiffness: 230, mass: 1.1},
  });

  // "=" frame 30
  const egaleSpring = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: {damping: 14, stiffness: 200},
  });
  const egaleScale = egaleSpring;

  // "ZÉRO" — slide depuis droite frame 42
  const zeroSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: {damping: 14, stiffness: 200},
  });
  const zeroX = interpolate(zeroSpring, [0, 1], [380, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const zeroOp = interpolate(frame, [42, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "LECTEUR !" — spring depuis le bas frame 56
  const lectSpring = spring({
    frame: Math.max(0, frame - 56),
    fps,
    config: {damping: 12, stiffness: 200},
  });
  const lectY = interpolate(lectSpring, [0, 1], [120, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lectOp = interpolate(frame, [56, 62], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Ligne jaune frame 72→100
  const lineWidth = interpolate(frame, [72, 100], [0, 900], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "LISIBILITÉ" — spring depuis le bas frame 105
  const lisSpring = spring({
    frame: Math.max(0, frame - 105),
    fps,
    config: {damping: 14, stiffness: 190},
  });
  const lisY = interpolate(lisSpring, [0, 1], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lisOp = interpolate(frame, [105, 111], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "= CONFIANCE" — spring frame 118
  const confSpring = spring({
    frame: Math.max(0, frame - 118),
    fps,
    config: {damping: 14, stiffness: 190},
  });
  const confScale = confSpring;

  // "= CLIENTS" — spring frame 132
  const clientsSpring = spring({
    frame: Math.max(0, frame - 132),
    fps,
    config: {damping: 14, stiffness: 190},
  });
  const clientsScale = clientsSpring;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.05) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 60px',
        gap: 8,
        overflow: 'hidden',
      }}
    >
      {/* UNE MAUVAISE */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 62,
          lineHeight: 1,
          transform: `translateX(${uneX}px)`,
          opacity: uneOp,
        }}
      >
        UNE MAUVAISE
      </div>

      {/* POLICE */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 110,
          lineHeight: 0.9,
          transform: `scale(${policeScale})`,
        }}
      >
        POLICE
      </div>

      {/* = */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 90,
          lineHeight: 1,
          transform: `scale(${egaleScale})`,
        }}
      >
        =
      </div>

      {/* ZÉRO */}
      <div
        style={{
          ...FONT,
          color: '#FF3B3B',
          fontSize: 90,
          lineHeight: 1,
          transform: `translateX(${zeroX}px)`,
          opacity: zeroOp,
        }}
      >
        ZÉRO
      </div>

      {/* LECTEUR ! */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 72,
          lineHeight: 1,
          backgroundColor: '#FFD700',
          padding: '8px 28px',
          borderRadius: 8,
          transform: `translateY(${lectY}px)`,
          opacity: lectOp,
        }}
      >
        LECTEUR !
      </div>

      {/* Ligne jaune */}
      <div
        style={{
          height: 6,
          width: lineWidth,
          backgroundColor: '#FFD700',
          borderRadius: 3,
          marginTop: 6,
        }}
      />

      {/* LISIBILITÉ */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 68,
          lineHeight: 1,
          transform: `translateY(${lisY}px)`,
          opacity: lisOp,
        }}
      >
        LISIBILITÉ
      </div>

      {/* = CONFIANCE */}
      <div
        style={{
          ...FONT,
          color: '#00C853',
          fontSize: 56,
          lineHeight: 1,
          transform: `scale(${confScale})`,
        }}
      >
        = CONFIANCE
      </div>

      {/* = CLIENTS */}
      <div
        style={{
          ...FONT,
          color: '#FF3B3B',
          fontSize: 56,
          lineHeight: 1,
          transform: `scale(${clientsScale})`,
        }}
      >
        = CLIENTS 💰
      </div>
    </AbsoluteFill>
  );
};
