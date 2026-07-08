"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Elemento gráfico discreto para preencher seções brancas mais vazias:
 * linhas finas com leve gradiente da paleta, que fazem um parallax suave
 * ligado ao scroll (movimento contínuo, não one-shot). Decorativo (aria-hidden).
 */
export default function LineAccent({
  className,
  side = "right",
}: {
  className?: string;
  side?: "left" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [60, -60]);

  const flip = side === "left" ? "-scale-x-100" : "";

  return (
    <div ref={ref} className={`pointer-events-none absolute top-0 h-full w-auto ${className ?? ""}`} aria-hidden>
      <motion.svg
        viewBox="0 0 200 500"
        style={{ y }}
        className={`h-[120%] w-auto opacity-[0.35] ${flip}`}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="line-accent-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A900FF" stopOpacity="0" />
            <stop offset="45%" stopColor="#F84C85" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#FDAD14" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[20, 60, 100, 140].map((x, i) => (
          <line
            key={i}
            x1={x}
            y1="0"
            x2={x - 40}
            y2="500"
            stroke="url(#line-accent-grad)"
            strokeWidth={i === 1 ? 1.5 : 1}
          />
        ))}
      </motion.svg>
    </div>
  );
}
