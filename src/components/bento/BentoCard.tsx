"use client";

import { useRef, type ReactNode } from "react";
import { motion } from "framer-motion";
import { viewportOnce } from "@/lib/motion";
import { easing } from "@/styles/tokens";

/**
 * Tile de bento grid com efeito de "spotlight": um brilho da paleta segue o
 * cursor dentro do card e a borda acende no ponto do ponteiro. Aceita uma
 * camada de mídia temática (`media`) atrás do conteúdo, para os quadros que
 * ilustram o serviço (código subindo, ícones de ferramentas, rabisco, etc).
 *
 * `tone`:
 *  - "light" (padrão): card branco com borda clara (seções brancas).
 *  - "dark": card escuro (para grids sobre fundo escuro).
 */
export default function BentoCard({
  children,
  media,
  className,
  tone = "light",
  index = 0,
}: {
  children?: ReactNode;
  media?: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  index?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const surface =
    tone === "dark"
      ? "border-white/10 bg-white/[0.03]"
      : "border-line bg-canvas";

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      initial={{ opacity: 0, y: 26, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={viewportOnce}
      transition={{ duration: 0.7, ease: easing.outExpo, delay: (index % 3) * 0.08 }}
      className={`group relative overflow-hidden rounded-3xl border ${surface} transition-colors duration-300 ${className ?? ""}`}
    >
      {/* Camada de mídia temática + scrim para manter o texto legível */}
      {media && (
        <>
          <div className="pointer-events-none absolute inset-0 z-0">{media}</div>
          <div
            className={`pointer-events-none absolute inset-0 z-0 bg-gradient-to-t ${
              tone === "dark" ? "from-[#0A0A0B] via-[#0A0A0B]/70" : "from-canvas via-canvas/70"
            } to-transparent`}
          />
        </>
      )}

      {/* Brilho que segue o cursor */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(380px circle at var(--mx) var(--my), rgba(248,83,121,0.18), rgba(169,0,255,0.12) 40%, transparent 72%)",
        }}
      />
      {/* Borda que acende no ponto do cursor */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(260px circle at var(--mx) var(--my), rgba(169,0,255,0.65), transparent 60%)",
          WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px",
        }}
      />

      <div className="relative z-[2] flex h-full flex-col">{children}</div>
    </motion.div>
  );
}
