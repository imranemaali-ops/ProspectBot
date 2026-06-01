import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill} from 'remotion';

const FONT = {
  fontFamily: "'Arial Black', sans-serif",
  fontWeight: 900 as const,
  textTransform: 'uppercase' as const,
};

// Scène 1 — frames 0→180 — Fond BLANC QUADRILLÉ (version premium)
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // ── Badge "⚠️ ALERTE DESIGN" ── slide depuis le haut frame 0
  const badgeSpring = spring({
    frame: Math.max(0, frame - 0),
    fps,
    config: {damping: 14, stiffness: 210},
  });
  const badgeY = interpolate(badgeSpring, [0, 1], [-100, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const badgeOp = interpolate(frame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── Décorations coins ── fade in frame 4
  const cornersOp = interpolate(frame, [4, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── 🤫 emoji ── spring scale frame 10
  const emojiScale = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: {damping: 11, stiffness: 220, mass: 0.8},
  });

  // ── "PERSONNE" ── spring depuis le bas frame 22
  const personneSpring = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: {damping: 13, stiffness: 190},
  });
  const personneY = interpolate(personneSpring, [0, 1], [170, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const personneOp = interpolate(frame, [22, 28], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── "N'EN PARLE !!" ── spring depuis le bas frame 36 — pill jaune
  const nenSpring = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: {damping: 11, stiffness: 210, mass: 0.9},
  });
  const nenY = interpolate(nenSpring, [0, 1], [170, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const nenOp = interpolate(frame, [36, 42], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── 🔥🔥🔥 ── fade in frame 55
  const feuOp = interpolate(frame, [55, 67], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── Strip noir "MAIS TON SITE WEB" ── slide depuis gauche frame 62
  const maisSpring = spring({
    frame: Math.max(0, frame - 62),
    fps,
    config: {damping: 16, stiffness: 220},
  });
  const maisX = interpolate(maisSpring, [0, 1], [-1200, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const maisOp = interpolate(frame, [62, 68], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── "FAIT FUIR" ── slide depuis droite frame 77
  const faitSpring = spring({
    frame: Math.max(0, frame - 77),
    fps,
    config: {damping: 13, stiffness: 210},
  });
  const faitX = interpolate(faitSpring, [0, 1], [500, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const faitOp = interpolate(frame, [77, 83], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── "TES CLIENTS" ── slide depuis droite frame 86
  const clientSpring = spring({
    frame: Math.max(0, frame - 86),
    fps,
    config: {damping: 13, stiffness: 210},
  });
  const clientX = interpolate(clientSpring, [0, 1], [500, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const clientOp = interpolate(frame, [86, 92], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── Badge bas "Sans que tu le saches 😱" ── fade in frame 98
  const sansOp = interpolate(frame, [98, 113], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── Ligne jaune ── width 0→900 frame 122→156
  const lineWidth = interpolate(frame, [122, 156], [0, 900], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const lineOp = interpolate(frame, [122, 128], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // ── Taille des carrés de coin ── spring frame 4
  const cornerSize = 36;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#FFFFFF',
        backgroundImage:
          'linear-gradient(rgba(0,0,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.07) 1px, transparent 1px)',
        backgroundSize: '80px 80px',
        overflow: 'hidden',
      }}
    >
      {/* ── Accents de coins (jaune) ── */}
      {[
        {top: 40, left: 40},
        {top: 40, right: 40},
        {bottom: 40, left: 40},
        {bottom: 40, right: 40},
      ].map((pos, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            ...pos,
            width: cornerSize,
            height: cornerSize,
            backgroundColor: '#FFD700',
            opacity: cornersOp,
          }}
        />
      ))}

      {/* ── Contenu principal (flex column centré) ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 14,
          padding: '0 56px',
        }}
      >
        {/* Badge ⚠️ ALERTE DESIGN */}
        <div
          style={{
            ...FONT,
            backgroundColor: '#FF3B3B',
            color: '#FFFFFF',
            fontSize: 28,
            letterSpacing: 2,
            paddingTop: 10,
            paddingBottom: 10,
            paddingLeft: 30,
            paddingRight: 30,
            borderRadius: 40,
            transform: `translateY(${badgeY}px)`,
            opacity: badgeOp,
          }}
        >
          ⚠️ ALERTE DESIGN
        </div>

        {/* 🤫 */}
        <div
          style={{
            fontSize: 130,
            lineHeight: 1,
            transform: `scale(${emojiScale})`,
          }}
        >
          🤫
        </div>

        {/* PERSONNE */}
        <div
          style={{
            ...FONT,
            color: '#0A0A0A',
            fontSize: 112,
            lineHeight: 0.88,
            textAlign: 'center',
            transform: `translateY(${personneY}px)`,
            opacity: personneOp,
          }}
        >
          PERSONNE
        </div>

        {/* N'EN PARLE !! — pill jaune */}
        <div
          style={{
            ...FONT,
            backgroundColor: '#FFD700',
            color: '#0A0A0A',
            fontSize: 80,
            lineHeight: 1,
            paddingTop: 10,
            paddingBottom: 10,
            paddingLeft: 22,
            paddingRight: 22,
            transform: `translateY(${nenY}px)`,
            opacity: nenOp,
          }}
        >
          N'EN PARLE !!
        </div>

        {/* 🔥🔥🔥 */}
        <div style={{fontSize: 52, lineHeight: 1, opacity: feuOp}}>
          🔥🔥🔥
        </div>

        {/* Strip noir "MAIS TON SITE WEB" (pleine largeur) */}
        <div
          style={{
            ...FONT,
            backgroundColor: '#0A0A0A',
            color: '#FFFFFF',
            fontSize: 50,
            lineHeight: 1.15,
            textAlign: 'center',
            paddingTop: 14,
            paddingBottom: 14,
            paddingLeft: 0,
            paddingRight: 0,
            width: 1080,
            transform: `translateX(${maisX}px)`,
            opacity: maisOp,
          }}
        >
          MAIS TON SITE WEB
        </div>

        {/* FAIT FUIR */}
        <div
          style={{
            ...FONT,
            color: '#FF3B3B',
            fontSize: 92,
            lineHeight: 0.88,
            textAlign: 'center',
            transform: `translateX(${faitX}px)`,
            opacity: faitOp,
          }}
        >
          FAIT FUIR
        </div>

        {/* TES CLIENTS */}
        <div
          style={{
            ...FONT,
            color: '#FF3B3B',
            fontSize: 76,
            fontStyle: 'italic',
            lineHeight: 0.9,
            textAlign: 'center',
            transform: `translateX(${clientX}px)`,
            opacity: clientOp,
          }}
        >
          TES CLIENTS
        </div>

        {/* Badge bas — sans que tu le saches */}
        <div
          style={{
            ...FONT,
            backgroundColor: '#0A0A0A',
            color: '#FFFFFF',
            fontSize: 34,
            lineHeight: 1.2,
            textAlign: 'center',
            paddingTop: 10,
            paddingBottom: 10,
            paddingLeft: 26,
            paddingRight: 26,
            opacity: sansOp,
          }}
        >
          Sans que tu le saches 😱
        </div>

        {/* Ligne jaune */}
        <div
          style={{
            height: 7,
            width: lineWidth,
            backgroundColor: '#FFD700',
            borderRadius: 4,
            opacity: lineOp,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
