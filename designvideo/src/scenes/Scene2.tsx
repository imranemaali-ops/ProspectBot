import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill} from 'remotion';

const FONT = {
  fontFamily: "'Arial Black', sans-serif",
  fontWeight: 900 as const,
  textTransform: 'uppercase' as const,
};

// Scène 2 — frames 200→380 — Fond BLANC
// "Tu as 3 secondes pour convaincre un visiteur. Après ça... il est parti."
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // "TU AS" — slide depuis gauche frame 0
  const tuasSpring = spring({
    frame: Math.max(0, frame - 0),
    fps,
    config: {damping: 15, stiffness: 200},
  });
  const tuasX = interpolate(tuasSpring, [0, 1], [-300, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const tuasOp = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "SEULEMENT" — slide depuis droite frame 10
  const seulSpring = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: {damping: 15, stiffness: 200},
  });
  const seulX = interpolate(seulSpring, [0, 1], [300, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const seulOp = interpolate(frame, [10, 16], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "3" — spring scale frame 20
  const troisScale = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: {damping: 10, stiffness: 220, mass: 1.2},
  });

  // "SECONDES" — spring depuis le bas frame 40
  const secsSpring = spring({
    frame: Math.max(0, frame - 40),
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const secsY = interpolate(secsSpring, [0, 1], [120, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const secsOp = interpolate(frame, [40, 46], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "POUR CONVAINCRE" — slide depuis gauche frame 55
  const pourSpring = spring({
    frame: Math.max(0, frame - 55),
    fps,
    config: {damping: 16, stiffness: 200},
  });
  const pourX = interpolate(pourSpring, [0, 1], [-300, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pourOp = interpolate(frame, [55, 61], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "UN VISITEUR" — spring depuis le bas frame 70
  const visSpring = spring({
    frame: Math.max(0, frame - 70),
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const visY = interpolate(visSpring, [0, 1], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const visOp = interpolate(frame, [70, 76], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Barre de progression jaune frame 90→125
  const barWidth = interpolate(frame, [90, 125], [0, 900], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "57% PARTENT" — fade in frame 130
  const statOp = interpolate(frame, [130, 145], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "EN CAS DE LENTEUR !" — fade in frame 148
  const lentOp = interpolate(frame, [148, 163], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 60px',
        gap: 10,
        overflow: 'hidden',
      }}
    >
      {/* TU AS */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 68,
          lineHeight: 1,
          transform: `translateX(${tuasX}px)`,
          opacity: tuasOp,
        }}
      >
        TU AS
      </div>

      {/* SEULEMENT */}
      <div
        style={{
          ...FONT,
          color: '#FFD700',
          fontSize: 68,
          lineHeight: 1,
          transform: `translateX(${seulX}px)`,
          opacity: seulOp,
          backgroundColor: '#0A0A0A',
          padding: '6px 24px',
          borderRadius: 6,
        }}
      >
        SEULEMENT
      </div>

      {/* 3 */}
      <div
        style={{
          ...FONT,
          color: '#FF3B3B',
          fontSize: 240,
          lineHeight: 0.9,
          transform: `scale(${troisScale})`,
        }}
      >
        3
      </div>

      {/* SECONDES */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 68,
          lineHeight: 1,
          transform: `translateY(${secsY}px)`,
          opacity: secsOp,
        }}
      >
        SECONDES
      </div>

      {/* POUR CONVAINCRE */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 52,
          lineHeight: 1.2,
          textAlign: 'center',
          transform: `translateX(${pourX}px)`,
          opacity: pourOp,
        }}
      >
        POUR CONVAINCRE
      </div>

      {/* UN VISITEUR */}
      <div
        style={{
          ...FONT,
          color: '#FF3B3B',
          fontSize: 60,
          lineHeight: 1,
          transform: `translateY(${visY}px)`,
          opacity: visOp,
        }}
      >
        UN VISITEUR
      </div>

      {/* Barre progression */}
      <div
        style={{
          height: 8,
          width: barWidth,
          backgroundColor: '#FFD700',
          borderRadius: 4,
          marginTop: 8,
        }}
      />

      {/* 57% PARTENT */}
      <div
        style={{
          ...FONT,
          color: '#0A0A0A',
          fontSize: 44,
          lineHeight: 1.2,
          textAlign: 'center',
          opacity: statOp,
        }}
      >
        57% PARTENT
      </div>

      {/* EN CAS DE LENTEUR ! */}
      <div
        style={{
          ...FONT,
          color: '#FF3B3B',
          fontSize: 40,
          fontStyle: 'italic',
          lineHeight: 1.2,
          textAlign: 'center',
          opacity: lentOp,
        }}
      >
        EN CAS DE LENTEUR !
      </div>
    </AbsoluteFill>
  );
};
