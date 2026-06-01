import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill} from 'remotion';

const FONT = {
  fontFamily: "'Arial Black', sans-serif",
  fontWeight: 900 as const,
  textTransform: 'uppercase' as const,
};

const STARS = ['🌟', '🌟', '🌟', '🌟', '🌟'];

// Scène 7 — frames 1200→1350 — Fond NOIR — FINALE
// "Ton site web = ton vendeur n°1. Optimise-le maintenant !"
export const Scene7: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // "TON SITE WEB" — spring depuis le haut frame 0
  const tonSpring = spring({
    frame: Math.max(0, frame - 0),
    fps,
    config: {damping: 14, stiffness: 190},
  });
  const tonY = interpolate(tonSpring, [0, 1], [-130, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tonOp = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "= TON VENDEUR" — spring depuis le bas frame 15
  const vendSpring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: {damping: 14, stiffness: 190},
  });
  const vendY = interpolate(vendSpring, [0, 1], [130, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const vendOp = interpolate(frame, [15, 21], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "N°1" — spring scale frame 30
  const numScale = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: {damping: 9, stiffness: 250, mass: 1.3},
  });

  // Stars — staggered fade in frames 55–85
  const starOpacities = STARS.map((_, i) => {
    const delay = 55 + i * 6;
    return interpolate(frame, [delay, delay + 8], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  });

  // "OPTIMISE-LE" — spring frame 90
  const optSpring = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: {damping: 14, stiffness: 210},
  });
  const optY = interpolate(optSpring, [0, 1], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const optOp = interpolate(frame, [90, 96], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "MAINTENANT !" — spring bounce frame 106
  const mainScale = spring({
    frame: Math.max(0, frame - 106),
    fps,
    config: {damping: 7, stiffness: 280, mass: 0.8},
  });

  // 🚀 — spring scale frame 120
  const rocketScale = spring({
    frame: Math.max(0, frame - 120),
    fps,
    config: {damping: 12, stiffness: 220},
  });

  // "LIKE + PARTAGE" — fade in frame 130
  const likeOp = interpolate(frame, [130, 142], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // sous-titre — fade in frame 140
  const sousTitreOp = interpolate(frame, [140, 150], [0, 1], {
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
      {/* TON SITE WEB */}
      <div
        style={{
          ...FONT,
          color: '#FFFFFF',
          fontSize: 68,
          lineHeight: 1,
          transform: `translateY(${tonY}px)`,
          opacity: tonOp,
        }}
      >
        TON SITE WEB
      </div>

      {/* = TON VENDEUR */}
      <div
        style={{
          ...FONT,
          color: '#FFD700',
          fontSize: 76,
          lineHeight: 1,
          transform: `translateY(${vendY}px)`,
          opacity: vendOp,
        }}
      >
        = TON VENDEUR
      </div>

      {/* N°1 */}
      <div
        style={{
          ...FONT,
          color: '#FF3B3B',
          fontSize: 200,
          lineHeight: 0.85,
          transform: `scale(${numScale})`,
        }}
      >
        N°1
      </div>

      {/* Stars */}
      <div style={{display: 'flex', flexDirection: 'row', gap: 8}}>
        {STARS.map((star, i) => (
          <span
            key={i}
            style={{
              fontSize: 52,
              opacity: starOpacities[i],
              lineHeight: 1,
            }}
          >
            {star}
          </span>
        ))}
      </div>

      {/* OPTIMISE-LE */}
      <div
        style={{
          ...FONT,
          color: '#00C853',
          fontSize: 70,
          lineHeight: 1,
          transform: `translateY(${optY}px)`,
          opacity: optOp,
        }}
      >
        OPTIMISE-LE
      </div>

      {/* MAINTENANT ! */}
      <div
        style={{
          ...FONT,
          color: '#FF3B3B',
          fontSize: 78,
          lineHeight: 1,
          transform: `scale(${mainScale})`,
        }}
      >
        MAINTENANT !
      </div>

      {/* 🚀 */}
      <div
        style={{
          fontSize: 96,
          lineHeight: 1,
          transform: `scale(${rocketScale})`,
        }}
      >
        🚀
      </div>

      {/* LIKE + PARTAGE */}
      <div
        style={{
          ...FONT,
          color: '#FFFFFF',
          fontSize: 36,
          lineHeight: 1.2,
          textAlign: 'center',
          opacity: likeOp,
        }}
      >
        LIKE + PARTAGE
      </div>

      {/* Sous-titre */}
      <div
        style={{
          ...FONT,
          color: '#FFD700',
          fontSize: 28,
          lineHeight: 1.2,
          textAlign: 'center',
          opacity: sousTitreOp,
        }}
      >
        SI TU AS APPRIS QUELQUE CHOSE !
      </div>
    </AbsoluteFill>
  );
};
