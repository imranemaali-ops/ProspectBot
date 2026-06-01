import React from 'react';
import {useCurrentFrame, useVideoConfig, spring, interpolate, AbsoluteFill} from 'remotion';
import {ANTON} from '../fonts';

const FONT = {
  fontFamily: ANTON,
  fontWeight: 400 as const,
  textTransform: 'uppercase' as const,
};

// ── Éléments flottants ───────────────────────────────────────────────────────
// Chaque entrée : position CSS absolue + emoji + taille + délai d'animation
const FLOATS: Array<{
  style: React.CSSProperties;
  content: string;
  size: number;
  delay: number;
  rotate?: number;
}> = [
  // Haut gauche
  {style: {top: 110, left: 38},  content: '💸', size: 76,  delay: 6,   rotate: -15},
  {style: {top: 230, left: 22},  content: '📉', size: 60,  delay: 14,  rotate: 8},
  // Haut droite
  {style: {top: 130, right: 36}, content: '🚨', size: 76,  delay: 9,   rotate: 12},
  {style: {top: 250, right: 20}, content: '⚠️', size: 58,  delay: 18,  rotate: -6},
  // Milieu gauche
  {style: {top: 620, left: 16},  content: '👀', size: 70,  delay: 44,  rotate: -10},
  {style: {top: 760, left: 28},  content: '❌', size: 52,  delay: 54,  rotate: 0},
  // Milieu droite
  {style: {top: 600, right: 14}, content: '💀', size: 70,  delay: 48,  rotate: 10},
  {style: {top: 750, right: 22}, content: '⚡', size: 54,  delay: 58,  rotate: -5},
  // Zone bas gauche
  {style: {top: 1180, left: 24}, content: '💥', size: 66,  delay: 80,  rotate: -12},
  {style: {top: 1320, left: 40}, content: '😤', size: 56,  delay: 92,  rotate: 6},
  // Zone bas droite
  {style: {top: 1200, right: 20},content: '🔥', size: 66,  delay: 84,  rotate: 8},
  {style: {top: 1340, right: 35},content: '😱', size: 58,  delay: 96,  rotate: -8},
  // Très bas (après tout le contenu principal)
  {style: {top: 1650, left: 60}, content: '📵', size: 52,  delay: 104, rotate: -18},
  {style: {top: 1660, right: 55},content: '🛑', size: 52,  delay: 108, rotate: 14},
];

// ── Petites formes géométriques décoratives ──────────────────────────────────
const SHAPES: Array<{
  style: React.CSSProperties;
  color: string;
  size: number;
  delay: number;
  circle?: boolean;
}> = [
  // Étoiles / losanges (carrés tournés 45°)
  {style: {top: 185, left: 118},  color: '#FFD700', size: 18, delay: 5},
  {style: {top: 195, right: 115}, color: '#FFD700', size: 18, delay: 8},
  {style: {top: 510, left: 55},   color: '#FF3B3B', size: 14, delay: 35, circle: true},
  {style: {top: 520, right: 52},  color: '#FF3B3B', size: 14, delay: 38, circle: true},
  {style: {top: 910, left: 45},   color: '#FFD700', size: 16, delay: 70},
  {style: {top: 920, right: 42},  color: '#FFD700', size: 16, delay: 73},
  {style: {top: 1490, left: 70},  color: '#FF3B3B', size: 12, delay: 100, circle: true},
  {style: {top: 1500, right: 65}, color: '#FF3B3B', size: 12, delay: 103, circle: true},
  // Lignes de tirets (simulées avec un thin rectangle)
  {style: {top: 355, left: 30, width: 40, height: 4, borderRadius: 2},  color: '#0A0A0A', size: 0, delay: 28},
  {style: {top: 355, right: 28, width: 40, height: 4, borderRadius: 2}, color: '#0A0A0A', size: 0, delay: 28},
];

// ── Scène 1 — frames 0→180 — Fond BLANC QUADRILLÉ — Police ANTON ────────────
export const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  // ── Bandeaux horizontaux haut/bas ──
  const stripOp = interpolate(frame, [0, 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // ── Badge "⚠️ ALERTE" ──
  const badgeSpring = spring({frame: Math.max(0, frame - 0), fps, config: {damping: 14, stiffness: 210}});
  const badgeY = interpolate(badgeSpring, [0, 1], [-90, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const badgeOp = interpolate(frame, [0, 7], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // ── Accents de coins ──
  const cornerOp = interpolate(frame, [3, 13], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // ── Emoji central 🤫 ──
  const emojiScale = spring({frame: Math.max(0, frame - 10), fps, config: {damping: 10, stiffness: 230, mass: 0.8}});

  // ── "PERSONNE" ──
  const personneSpring = spring({frame: Math.max(0, frame - 22), fps, config: {damping: 13, stiffness: 190}});
  const personneY = interpolate(personneSpring, [0, 1], [180, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const personneOp = interpolate(frame, [22, 28], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // ── "N'EN PARLE !!" — pill jaune ──
  const nenSpring = spring({frame: Math.max(0, frame - 36), fps, config: {damping: 11, stiffness: 210, mass: 0.9}});
  const nenY = interpolate(nenSpring, [0, 1], [180, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const nenOp = interpolate(frame, [36, 42], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // ── 🔥🔥🔥 ──
  const feuOp = interpolate(frame, [55, 67], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // ── Strip noir "MAIS TON SITE WEB" ──
  const maisSpring = spring({frame: Math.max(0, frame - 62), fps, config: {damping: 16, stiffness: 220}});
  const maisX = interpolate(maisSpring, [0, 1], [-1200, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const maisOp = interpolate(frame, [62, 68], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // ── "FAIT FUIR" ──
  const faitSpring = spring({frame: Math.max(0, frame - 77), fps, config: {damping: 12, stiffness: 210}});
  const faitX = interpolate(faitSpring, [0, 1], [520, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const faitOp = interpolate(frame, [77, 83], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // ── "TES CLIENTS" ──
  const clientSpring = spring({frame: Math.max(0, frame - 87), fps, config: {damping: 12, stiffness: 210}});
  const clientX = interpolate(clientSpring, [0, 1], [520, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const clientOp = interpolate(frame, [87, 93], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // ── Badge bas ──
  const sansOp = interpolate(frame, [98, 113], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

  // ── Ligne jaune finale ──
  const lineWidth = interpolate(frame, [122, 156], [0, 920], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const lineOp = interpolate(frame, [122, 128], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});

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
      {/* ── Bandeaux horizontaux rouge haut/bas ── */}
      <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 14, backgroundColor: '#FF3B3B', opacity: stripOp}} />
      <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 14, backgroundColor: '#FF3B3B', opacity: stripOp}} />

      {/* ── Accents de coins (jaune + noir) ── */}
      {([
        {top: 14, left: 0},
        {top: 14, right: 0},
        {bottom: 14, left: 0},
        {bottom: 14, right: 0},
      ] as React.CSSProperties[]).map((pos, i) => (
        <div key={i} style={{position: 'absolute', ...pos, width: 44, height: 44, backgroundColor: '#FFD700', opacity: cornerOp}} />
      ))}
      {([
        {top: 58, left: 44},
        {top: 58, right: 44},
        {bottom: 58, left: 44},
        {bottom: 58, right: 44},
      ] as React.CSSProperties[]).map((pos, i) => (
        <div key={i} style={{position: 'absolute', ...pos, width: 10, height: 10, backgroundColor: '#0A0A0A', opacity: cornerOp}} />
      ))}

      {/* ── Éléments flottants (emojis + formes) ── */}
      {FLOATS.map((f, i) => {
        const s = spring({frame: Math.max(0, frame - f.delay), fps, config: {damping: 11, stiffness: 220, mass: 0.85}});
        const sc = interpolate(s, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              ...f.style,
              fontSize: f.size,
              lineHeight: 1,
              transform: `scale(${sc}) rotate(${f.rotate ?? 0}deg)`,
              transformOrigin: 'center center',
            }}
          >
            {f.content}
          </div>
        );
      })}

      {/* ── Formes géométriques décoratives ── */}
      {SHAPES.map((sh, i) => {
        const s = spring({frame: Math.max(0, frame - sh.delay), fps, config: {damping: 14, stiffness: 230}});
        const sc = interpolate(s, [0, 1], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const isLine = sh.size === 0;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              ...sh.style,
              width: isLine ? (sh.style.width as number) : sh.size,
              height: isLine ? (sh.style.height as number) : sh.size,
              backgroundColor: sh.color,
              borderRadius: sh.circle ? '50%' : (sh.style.borderRadius ?? 0),
              transform: isLine ? `scaleX(${sc})` : `scale(${sc}) rotate(45deg)`,
              transformOrigin: 'left center',
            }}
          />
        );
      })}

      {/* ── Contenu central ── */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          padding: '0 58px',
        }}
      >
        {/* Badge ALERTE DESIGN */}
        <div
          style={{
            ...FONT,
            backgroundColor: '#FF3B3B',
            color: '#FFFFFF',
            fontSize: 30,
            letterSpacing: 3,
            paddingTop: 10,
            paddingBottom: 10,
            paddingLeft: 32,
            paddingRight: 32,
            borderRadius: 40,
            transform: `translateY(${badgeY}px)`,
            opacity: badgeOp,
          }}
        >
          ⚠️ ALERTE DESIGN
        </div>

        {/* Emoji 🤫 */}
        <div style={{fontSize: 128, lineHeight: 1, transform: `scale(${emojiScale})`}}>
          🤫
        </div>

        {/* PERSONNE */}
        <div
          style={{
            ...FONT,
            color: '#0A0A0A',
            fontSize: 116,
            lineHeight: 0.88,
            textAlign: 'center',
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
            backgroundColor: '#FFD700',
            color: '#0A0A0A',
            fontSize: 82,
            lineHeight: 1,
            paddingTop: 10,
            paddingBottom: 10,
            paddingLeft: 24,
            paddingRight: 24,
            transform: `translateY(${nenY}px)`,
            opacity: nenOp,
          }}
        >
          N'EN PARLE !!
        </div>

        {/* 🔥🔥🔥 */}
        <div style={{fontSize: 54, lineHeight: 1, opacity: feuOp}}>🔥🔥🔥</div>

        {/* Strip noir pleine largeur */}
        <div
          style={{
            ...FONT,
            backgroundColor: '#0A0A0A',
            color: '#FFFFFF',
            fontSize: 52,
            lineHeight: 1.15,
            textAlign: 'center',
            paddingTop: 16,
            paddingBottom: 16,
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
            fontSize: 94,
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
            fontSize: 78,
            fontStyle: 'italic',
            lineHeight: 0.9,
            textAlign: 'center',
            transform: `translateX(${clientX}px)`,
            opacity: clientOp,
          }}
        >
          TES CLIENTS
        </div>

        {/* Badge bas */}
        <div
          style={{
            ...FONT,
            backgroundColor: '#0A0A0A',
            color: '#FFFFFF',
            fontSize: 36,
            lineHeight: 1.2,
            textAlign: 'center',
            paddingTop: 12,
            paddingBottom: 12,
            paddingLeft: 28,
            paddingRight: 28,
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
