import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill} from 'remotion';

const FONT = {
  fontFamily: "'Arial Black', sans-serif",
  fontWeight: 900 as const,
  textTransform: 'uppercase' as const,
};

// Scène 6 — frames 1000→1180 — Fond BLANC
// "Sans bouton d'action = 0 client !"
export const Scene6: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // "SANS" — spring depuis le haut frame 0
  const sansSpring = spring({
    frame: Math.max(0, frame - 0),
    fps,
    config: {damping: 14, stiffness: 200},
  });
  const sansY = interpolate(sansSpring, [0, 1], [-120, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const sansOp = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "BOUTON D'ACTION" — spring depuis le bas frame 14
  const boutonSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const boutonY = interpolate(boutonSpring, [0, 1], [120, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const boutonOp = interpolate(frame, [14, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "=" — spring scale frame 28
  const egaleScale = spring({
    frame: Math.max(0, frame - 28),
    fps,
    config: {damping: 12, stiffness: 220},
  });

  // "0 CLIENT !" — slide depuis droite frame 42
  const clientSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: {damping: 12, stiffness: 220},
  });
  const clientX = interpolate(clientSpring, [0, 1], [400, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const clientOp = interpolate(frame, [42, 48], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Ligne jaune frame 60→88
  const lineWidth = interpolate(frame, [60, 88], [0, 900], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "TON CTA DOIT" — slide depuis gauche frame 94
  const ctaSpring = spring({
    frame: Math.max(0, frame - 94),
    fps,
    config: {damping: 16, stiffness: 200},
  });
  const ctaX = interpolate(ctaSpring, [0, 1], [-340, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const ctaOp = interpolate(frame, [94, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "VISIBLE" — spring scale frame 108
  const visScale = spring({
    frame: Math.max(0, frame - 108),
    fps,
    config: {damping: 10, stiffness: 240, mass: 0.9},
  });

  // "ET PERCUTANT" — fade in frame 122
  const percOp = interpolate(frame, [122, 135], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "🎯 PASSE À L'ACTION !" — spring frame 148
  const passSpring = spring({
    frame: Math.max(0, frame - 148),
    fps,
    config: {damping: 12, stiffness: 220},
  });
  const passScale = passSpring;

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
      {/* SANS */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 78,
          lineHeight: 1,
          transform: `translateY(${sansY}px)`,
          opacity: sansOp,
        }}
      >
        SANS
      </div>

      {/* BOUTON D'ACTION */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 56,
          lineHeight: 1.1,
          textAlign: 'center',
          transform: `translateY(${boutonY}px)`,
          opacity: boutonOp,
        }}
      >
        BOUTON D'ACTION
      </div>

      {/* = */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 100,
          lineHeight: 1,
          transform: `scale(${egaleScale})`,
        }}
      >
        =
      </div>

      {/* 0 CLIENT ! */}
      <div
        style={{
          ...FONT,
          color: '#FF3B3B',
          fontSize: 90,
          lineHeight: 1,
          transform: `translateX(${clientX}px)`,
          opacity: clientOp,
        }}
      >
        0 CLIENT !
      </div>

      {/* Ligne jaune */}
      <div
        style={{
          height: 6,
          width: lineWidth,
          backgroundColor: '#FFD700',
          borderRadius: 3,
          marginTop: 4,
        }}
      />

      {/* TON CTA DOIT */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 50,
          lineHeight: 1.2,
          textAlign: 'center',
          transform: `translateX(${ctaX}px)`,
          opacity: ctaOp,
        }}
      >
        TON CTA DOIT
      </div>

      {/* VISIBLE */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 66,
          lineHeight: 1,
          backgroundColor: '#FFD700',
          padding: '8px 32px',
          borderRadius: 10,
          transform: `scale(${visScale})`,
        }}
      >
        VISIBLE
      </div>

      {/* ET PERCUTANT */}
      <div
        style={{
          ...FONT,
          color: '#FF3B3B',
          fontSize: 52,
          lineHeight: 1.2,
          textAlign: 'center',
          opacity: percOp,
        }}
      >
        ET PERCUTANT
      </div>

      {/* 🎯 PASSE À L'ACTION ! */}
      <div
        style={{
          ...FONT,
          color: '#00C853',
          fontSize: 44,
          lineHeight: 1.2,
          textAlign: 'center',
          transform: `scale(${passScale})`,
        }}
      >
        🎯 PASSE À L'ACTION !
      </div>
    </AbsoluteFill>
  );
};
