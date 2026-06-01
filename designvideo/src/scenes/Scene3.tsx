import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill} from 'remotion';

const FONT = {
  fontFamily: "'Arial Black', sans-serif",
  fontWeight: 900 as const,
  textTransform: 'uppercase' as const,
};

const SWATCHES = [
  {color: '#FF3B3B', label: 'ROUGE'},
  {color: '#FFD700', label: 'JAUNE'},
  {color: '#00C853', label: 'VERT'},
  {color: '#FFFFFF', label: 'BLANC'},
  {color: '#7B2FBE', label: 'VIOLET'},
];

// Scène 3 — frames 400→580 — Fond NOIR
// "Les couleurs de ton site parlent avant toi."
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // "LES COULEURS" — spring depuis le haut frame 0
  const couleursSpring = spring({
    frame: Math.max(0, frame - 0),
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const couleursY = interpolate(couleursSpring, [0, 1], [-130, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const couleursOp = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "DE TON SITE" — spring depuis le bas frame 15
  const siteSpring = spring({
    frame: Math.max(0, frame - 15),
    fps,
    config: {damping: 14, stiffness: 180},
  });
  const siteY = interpolate(siteSpring, [0, 1], [130, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const siteOp = interpolate(frame, [15, 21], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Swatches — entrées décalées frames 30→70
  const swatchScales = SWATCHES.map((_, i) => {
    const delay = 30 + i * 8;
    return spring({
      frame: Math.max(0, frame - delay),
      fps,
      config: {damping: 12, stiffness: 220, mass: 0.9},
    });
  });

  // "PARLENT" — slide depuis gauche frame 80
  const parlentSpring = spring({
    frame: Math.max(0, frame - 80),
    fps,
    config: {damping: 16, stiffness: 200},
  });
  const parlentX = interpolate(parlentSpring, [0, 1], [-300, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const parlentOp = interpolate(frame, [80, 86], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "POUR TOI !" — spring scale frame 95
  const pourScale = spring({
    frame: Math.max(0, frame - 95),
    fps,
    config: {damping: 10, stiffness: 240, mass: 1},
  });

  // stats couleurs — fade in frames 110, 125
  const rougeOp = interpolate(frame, [110, 122], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const vertOp = interpolate(frame, [125, 137], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "CHOISIS BIEN !" — spring depuis le bas frame 148
  const choisisSpring = spring({
    frame: Math.max(0, frame - 148),
    fps,
    config: {damping: 14, stiffness: 200},
  });
  const choisisY = interpolate(choisisSpring, [0, 1], [100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const choisisOp = interpolate(frame, [148, 154], [0, 1], {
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
        gap: 12,
        overflow: 'hidden',
      }}
    >
      {/* LES COULEURS */}
      <div
        style={{
          ...FONT,
          color: '#FFD700',
          fontSize: 78,
          lineHeight: 1,
          transform: `translateY(${couleursY}px)`,
          opacity: couleursOp,
        }}
      >
        LES COULEURS
      </div>

      {/* DE TON SITE */}
      <div
        style={{
          ...FONT,
          color: '#FFFFFF',
          fontSize: 58,
          lineHeight: 1,
          transform: `translateY(${siteY}px)`,
          opacity: siteOp,
        }}
      >
        DE TON SITE
      </div>

      {/* Swatches */}
      <div style={{display: 'flex', flexDirection: 'row', gap: 16, marginTop: 8}}>
        {SWATCHES.map((s, i) => (
          <div
            key={s.color}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              transform: `scale(${swatchScales[i]})`,
            }}
          >
            <div
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                backgroundColor: s.color,
                border: s.color === '#FFFFFF' ? '3px solid #444' : 'none',
              }}
            />
            <span
              style={{
                ...FONT,
                color: '#FFFFFF',
                fontSize: 18,
                lineHeight: 1,
              }}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* PARLENT */}
      <div
        style={{
          ...FONT,
          color: '#FFFFFF',
          fontSize: 72,
          lineHeight: 1,
          transform: `translateX(${parlentX}px)`,
          opacity: parlentOp,
        }}
      >
        PARLENT
      </div>

      {/* POUR TOI ! */}
      <div
        style={{
          ...FONT,
          color: '#00C853',
          fontSize: 78,
          lineHeight: 1,
          transform: `scale(${pourScale})`,
        }}
      >
        POUR TOI !
      </div>

      {/* ROUGE = URGENCE */}
      <div
        style={{
          ...FONT,
          color: '#FF3B3B',
          fontSize: 34,
          lineHeight: 1,
          opacity: rougeOp,
        }}
      >
        🔴 ROUGE = URGENCE
      </div>

      {/* VERT = CONFIANCE */}
      <div
        style={{
          ...FONT,
          color: '#00C853',
          fontSize: 34,
          lineHeight: 1,
          opacity: vertOp,
        }}
      >
        🟢 VERT = CONFIANCE
      </div>

      {/* CHOISIS BIEN ! */}
      <div
        style={{
          ...FONT,
          color: '#FFFFFF',
          fontSize: 50,
          lineHeight: 1,
          transform: `translateY(${choisisY}px)`,
          opacity: choisisOp,
          marginTop: 4,
        }}
      >
        CHOISIS BIEN !
      </div>
    </AbsoluteFill>
  );
};
