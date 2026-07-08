/**
 * Tokens de design compartilhados em JS/TS (animações GSAP/Framer, cores para
 * canvas/SVG, easings). Espelham os tokens do tailwind.config.ts — fonte única
 * de verdade para valores usados fora do CSS.
 */

export const palette = {
  purple: "#AC04F9",
  pink: "#F84C85",
  coral: "#FE794F",
  amber: "#FDAD14",
} as const;

export const accent = {
  purple: "#A900FF",
  pink: "#FF5379",
  amber: "#FEB012",
} as const;

export const ink = {
  DEFAULT: "#0A0A0B",
  soft: "#3A3A40",
  muted: "#6B6B73",
  faint: "#9A9AA2",
} as const;

/** Curvas de animação (coerentes com o tailwind.config). */
export const easing = {
  outExpo: [0.16, 1, 0.3, 1] as [number, number, number, number],
  inOutSoft: [0.65, 0.05, 0.36, 1] as [number, number, number, number],
  gsapExpo: "expo.out",
  gsapSoft: "power3.out",
} as const;

/** Durações padrão (segundos). */
export const duration = {
  fast: 0.4,
  base: 0.7,
  slow: 1.1,
} as const;

export const brandPalette = [palette.purple, palette.pink, palette.coral, palette.amber];
