"use client";

import { useRef, type ReactNode } from "react";

/**
 * Card com efeito de "spotlight" exclusivo: um brilho gradiente da paleta segue
 * o ponteiro dentro do card e a borda acende no ponto do cursor. Puro CSS vars
 * atualizadas no mousemove (sem re-render). Desativa naturalmente em touch.
 */
export default function SpotlightCard({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const Tag = as as "div";

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      onMouseMove={onMove}
      className={`spotlight group relative overflow-hidden ${className ?? ""}`}
    >
      {/* Brilho que segue o cursor */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(340px circle at var(--mx) var(--my), rgba(248,76,133,0.16), rgba(172,4,249,0.10) 35%, transparent 70%)",
        }}
      />
      {/* Borda que acende no ponto do cursor */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(240px circle at var(--mx) var(--my), rgba(172,4,249,0.5), transparent 60%)",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px",
        }}
      />
      <span className="relative z-10 block h-full">{children}</span>
    </Tag>
  );
}
