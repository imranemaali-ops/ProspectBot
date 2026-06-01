import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill} from 'remotion';

const FONT = {
  fontFamily: "'Arial Black', sans-serif",
  fontWeight: 900 as const,
  textTransform: 'uppercase' as const,
};

// Scène 1 — frames 0→180 — Fond NOIR
// "Personne n'en parle… mais ton site web fait fuir tes clients sans que tu le saches."
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // 🤫 emoji — spring scale frame 0
  const emojiScale = spring({
    frame: Math.max(0, frame - 0),
    fps,
    config: {damping: 12, stiffness: 200, mass: 0.8},
  });

  // "PERSONNE" — spring depuis le bas frame 10
  const personneSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const personneY = interpolate(personneSpring, [0, 1], [150, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const personneOp = interpolate(frame, [10, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "N'EN PARLE !!" — spring depuis le bas frame 25
  const nenparleSpring = spring({
    frame: Math.max(0, frame - 25),
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const nenparleY = interpolate(nenparleSpring, [0, 1], [150, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const nenparleOp = interpolate(frame, [25, 31], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 🔥🔥🔥 — fade in frame 55
  const feuOp = interpolate(frame, [55, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "MAIS TON SITE WEB" — slide depuis gauche frame 60
  const maisSpring = spring({
    frame: Math.max(0, frame - 60),
    fps,
    config: {damping: 16, stiffness: 200},
  });
  const maisX = interpolate(maisSpring, [0, 1], [-380, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const maisOp = interpolate(frame, [60, 66], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "FAIT FUIR TES CLIENTS" — slide depuis droite frame 75
  const faitSpring = spring({
    frame: Math.max(0, frame - 75),
    fps,
    config: {damping: 16, stiffness: 200},
  });
  const faitX = interpolate(faitSpring, [0, 1], [380, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const faitOp = interpolate(frame, [75, 81], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "Sans que tu le saches 😱" — fade in frame 95
  const sansOp = interpolate(frame, [95, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Ligne jaune — width 0→700px frame 120→155
  const lineWidth = interpolate(frame, [120, 155], [0, 700], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0A0A0A',
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
        backgroundSize: '54px 54px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 60px',
        gap: 10,
        overflow: 'hidden',
      }}
    >
      {/* 🤫 */}
      <div
        style={{
          fontSize: 100,
          transform: `scale(${emojiScale})`,
          lineHeight: 1,
        }}
      >
        🤫
      </div>

      {/* PERSONNE */}
      <div
        style={{
          ...FONT,
          color: '#FFFFFF',
          fontSize: 90,
          lineHeight: 1,
          transform: `translateY(${personneY}px)`,
          opacity: personneOp,
        }}
      >
        PERSONNE
      </div>

      {/* N'EN PARLE !! */}
      <div
        style={{
          ...FONT,
          color: '#FFD700',
          fontSize: 90,
          lineHeight: 1,
          transform: `translateY(${nenparleY}px)`,
          opacity: nenparleOp,
        }}
      >
        N'EN PARLE !!
      </div>

      {/* 🔥🔥🔥 */}
      <div style={{fontSize: 60, opacity: feuOp, lineHeight: 1}}>🔥🔥🔥</div>

      {/* MAIS TON SITE WEB */}
      <div
        style={{
          ...FONT,
          color: '#FFFFFF',
          fontSize: 48,
          lineHeight: 1.2,
          textAlign: 'center',
          transform: `translateX(${maisX}px)`,
          opacity: maisOp,
        }}
      >
        MAIS TON SITE WEB
      </div>

      {/* FAIT FUIR TES CLIENTS */}
      <div
        style={{
          ...FONT,
          color: '#FF3B3B',
          fontSize: 48,
          fontStyle: 'italic',
          lineHeight: 1.2,
          textAlign: 'center',
          transform: `translateX(${faitX}px)`,
          opacity: faitOp,
        }}
      >
        FAIT FUIR TES CLIENTS
      </div>

      {/* Sans que tu le saches 😱 */}
      <div
        style={{
          ...FONT,
          color: '#FFFFFF',
          fontSize: 36,
          lineHeight: 1.3,
          textAlign: 'center',
          opacity: sansOp,
        }}
      >
        Sans que tu le saches 😱
      </div>

      {/* Ligne jaune */}
      <div
        style={{
          height: 4,
          width: lineWidth,
          backgroundColor: '#FFD700',
          borderRadius: 2,
          marginTop: 10,
        }}
      />
    </AbsoluteFill>
  );
};
