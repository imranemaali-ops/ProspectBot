import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill} from 'remotion';

const FONT = {
  fontFamily: "'Arial Black', sans-serif",
  fontWeight: 900 as const,
  textTransform: 'uppercase' as const,
};

// Scène 5 — frames 800→980 — Fond NOIR
// "87% des visiteurs naviguent sur mobile. Ton site est-il responsive ?"
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // "87%" — spring scale frame 0
  const pctScale = spring({
    frame: Math.max(0, frame - 0),
    fps,
    config: {damping: 10, stiffness: 220, mass: 1.3},
  });

  // "DES VISITEURS" — spring depuis le bas frame 22
  const visSpring = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const visY = interpolate(visSpring, [0, 1], [120, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const visOp = interpolate(frame, [22, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "NAVIGUENT SUR" — slide depuis gauche frame 38
  const navSpring = spring({
    frame: Math.max(0, frame - 38),
    fps,
    config: {damping: 16, stiffness: 200},
  });
  const navX = interpolate(navSpring, [0, 1], [-320, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const navOp = interpolate(frame, [38, 44], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "📱 MOBILE" — spring depuis le bas frame 52
  const mobSpring = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: {damping: 10, stiffness: 240, mass: 1},
  });
  const mobY = interpolate(mobSpring, [0, 1], [160, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const mobOp = interpolate(frame, [52, 58], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Ligne séparation frame 74→102
  const lineWidth = interpolate(frame, [74, 102], [0, 800], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "TON SITE EST-IL" — fade in frame 110
  const tonOp = interpolate(frame, [110, 122], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "RESPONSIVE ?" — spring bounce frame 126
  const respSpring = spring({
    frame: Math.max(0, frame - 126),
    fps,
    config: {damping: 8, stiffness: 260, mass: 0.9},
  });
  const respScale = respSpring;

  // "OPTIMISE-LE !" — spring depuis le bas frame 148
  const optSpring = spring({
    frame: Math.max(0, frame - 148),
    fps,
    config: {damping: 14, stiffness: 200},
  });
  const optY = interpolate(optSpring, [0, 1], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const optOp = interpolate(frame, [148, 154], [0, 1], {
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
      {/* 87% */}
      <div
        style={{
          ...FONT,
          color: '#FFD700',
          fontSize: 200,
          lineHeight: 0.85,
          transform: `scale(${pctScale})`,
        }}
      >
        87%
      </div>

      {/* DES VISITEURS */}
      <div
        style={{
          ...FONT,
          color: '#FFFFFF',
          fontSize: 50,
          lineHeight: 1,
          transform: `translateY(${visY}px)`,
          opacity: visOp,
        }}
      >
        DES VISITEURS
      </div>

      {/* NAVIGUENT SUR */}
      <div
        style={{
          ...FONT,
          color: '#FFFFFF',
          fontSize: 50,
          lineHeight: 1,
          transform: `translateX(${navX}px)`,
          opacity: navOp,
        }}
      >
        NAVIGUENT SUR
      </div>

      {/* 📱 MOBILE */}
      <div
        style={{
          ...FONT,
          color: '#FF3B3B',
          fontSize: 80,
          lineHeight: 1,
          transform: `translateY(${mobY}px)`,
          opacity: mobOp,
        }}
      >
        📱 MOBILE
      </div>

      {/* Ligne */}
      <div
        style={{
          height: 4,
          width: lineWidth,
          backgroundColor: '#FFFFFF',
          borderRadius: 2,
          marginTop: 6,
        }}
      />

      {/* TON SITE EST-IL */}
      <div
        style={{
          ...FONT,
          color: '#FFFFFF',
          fontSize: 46,
          lineHeight: 1.2,
          textAlign: 'center',
          opacity: tonOp,
        }}
      >
        TON SITE EST-IL
      </div>

      {/* RESPONSIVE ? */}
      <div
        style={{
          ...FONT,
          color: '#FFD700',
          fontSize: 80,
          lineHeight: 1,
          transform: `scale(${respScale})`,
        }}
      >
        RESPONSIVE ?
      </div>

      {/* OPTIMISE-LE ! */}
      <div
        style={{
          ...FONT,
          color: '#00C853',
          fontSize: 50,
          lineHeight: 1,
          transform: `translateY(${optY}px)`,
          opacity: optOp,
        }}
      >
        OPTIMISE-LE !
      </div>
    </AbsoluteFill>
  );
};
