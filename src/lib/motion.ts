import type { Variants } from "framer-motion";
import { easing } from "@/styles/tokens";

/**
 * Variants reutilizáveis de Framer Motion.
 * Cada seção deve ter uma entrada própria — estas são os blocos de base,
 * combinados de formas diferentes por seção (fade+slide, clip, stagger, etc).
 */

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: easing.outExpo },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8, ease: easing.outExpo } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94, rotate: -1.5 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.85, ease: easing.outExpo },
  },
};

export const clipReveal: Variants = {
  hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0.6 },
  show: {
    clipPath: "inset(0 0 0% 0)",
    opacity: 1,
    transition: { duration: 1, ease: easing.outExpo },
  },
};

/** Fade + leve desfoque — para variar em relação ao fade-up padrão. */
export const blurFade: Variants = {
  hidden: { opacity: 0, filter: "blur(10px)" },
  show: {
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.9, ease: easing.outExpo },
  },
};

/** Entra deslizando da esquerda. */
export const slideInLeft: Variants = {
  hidden: { opacity: 0, x: -32 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: easing.outExpo } },
};

/** Entra deslizando da direita. */
export const slideInRight: Variants = {
  hidden: { opacity: 0, x: 32 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: easing.outExpo } },
};

/** Container que orquestra entrada em cascata (stagger). */
export const staggerContainer = (stagger = 0.1, delay = 0): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren: delay },
  },
});

/** Word-by-word reveal — divide um texto e anima palavra a palavra. */
export const wordChild: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: { duration: 0.7, ease: easing.outExpo } },
};

/**
 * Entradas one-shot estáveis. O efeito de "aparecer e sumir conforme o scroll"
 * é feito de forma controlada pelo componente ScrollReveal (ligado ao progresso
 * do scroll), evitando reversões no meio da animação de entrada.
 */
export const viewportOnce = { once: true, amount: 0.25 } as const;
