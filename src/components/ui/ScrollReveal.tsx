"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Reveal ligado ao scroll: o elemento aparece ao entrar e some ao sair da tela,
 * com leve deslocamento vertical (parallax). Diferente das entradas one-shot,
 * o estado é contínuo em relação ao progresso do scroll.
 */
export default function ScrollReveal({
  children,
  className,
  distance = 60,
  fade = true,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
  fade?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [distance, 0, 0, -distance]);
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.82, 1], [0, 1, 1, 0]);

  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div ref={ref} style={{ y, opacity: fade ? opacity : 1 }} className={className}>
      {children}
    </motion.div>
  );
}
