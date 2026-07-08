"use client";

import { motion } from "framer-motion";
import { FigmaLogo, ElementorLogo, WordPressLogo, ReactLogo, FramerLogo } from "./ToolLogos";

/**
 * Camadas de mídia temática para os tiles do bento de serviços.
 * Todas puramente decorativas (aria-hidden), em opacidade baixa, atrás do texto.
 */

/* ---------------------------------------------------------------- Webdesign */

const CODE_LINES = [
  "<section class=\"hero\">",
  "  <h1>{title}</h1>",
  "  <Button>Comprar agora</Button>",
  "</section>",
  ".cta { background: var(--brand); }",
  "export default function Page() {",
  "  return <Funnel step={2} />;",
  "}",
  "const cta = trackClick('lead');",
  "@media (max-width: 768px) { … }",
];

/** Código "subindo" em loop — para os tiles de webdesign. */
export function TileCode() {
  const lines = [...CODE_LINES, ...CODE_LINES];
  return (
    <div className="absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_82%,transparent)]">
      <motion.pre
        className="absolute left-6 top-0 font-mono text-[12px] leading-6 text-ink/[0.10]"
        animate={{ y: ["0%", "-50%"] }}
        transition={{ duration: 16, ease: "linear", repeat: Infinity }}
      >
        {lines.map((l, i) => (
          <div key={i} className="whitespace-pre">{l}</div>
        ))}
      </motion.pre>
    </div>
  );
}

/** Ícones de ferramentas de webdev flutuando. */
export function TileTools() {
  const tools = [
    { C: FigmaLogo, x: "12%", y: "22%", d: 0 },
    { C: WordPressLogo, x: "62%", y: "14%", d: 0.6 },
    { C: ElementorLogo, x: "78%", y: "58%", d: 1.2 },
    { C: ReactLogo, x: "24%", y: "66%", d: 0.9 },
    { C: FramerLogo, x: "48%", y: "40%", d: 0.3 },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden">
      {tools.map(({ C, x, y, d }, i) => (
        <motion.div
          key={i}
          className="absolute drop-shadow-sm"
          style={{ left: x, top: y }}
          animate={{ y: [0, -10, 0], rotate: [0, i % 2 ? 6 : -6, 0] }}
          transition={{ duration: 5 + i, ease: "easeInOut", repeat: Infinity, delay: d }}
        >
          <C size={30} className="opacity-90" />
        </motion.div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------- Design */

/** Rabisco/traço em gradiente que se desenha em loop — para tiles de design. */
export function TileScribble() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 400 200" className="absolute inset-0 h-full w-full" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="scribble-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#A900FF" />
            <stop offset="100%" stopColor="#FF5379" />
          </linearGradient>
        </defs>
        <motion.path
          d="M20 150 C 80 60, 140 60, 180 120 S 300 180, 360 90"
          fill="none"
          stroke="url(#scribble-grad)"
          strokeWidth="8"
          strokeLinecap="round"
          opacity="0.55"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, 1, 0] }}
          transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, times: [0, 0.45, 0.55, 1] }}
        />
      </svg>
    </div>
  );
}

/** Amostras de cor / paleta flutuando — para tiles de identidade visual. */
export function TilePalette() {
  const swatches = [
    { c: "#A900FF", x: "16%", y: "28%" },
    { c: "#F84C85", x: "58%", y: "18%" },
    { c: "#FE794F", x: "72%", y: "56%" },
    { c: "#FDAD14", x: "30%", y: "62%" },
  ];
  return (
    <div className="absolute inset-0 overflow-hidden">
      {swatches.map((s, i) => (
        <motion.span
          key={i}
          className="absolute h-10 w-10 rounded-xl shadow-lg"
          style={{ left: s.x, top: s.y, background: s.c }}
          animate={{ y: [0, -8, 0], rotate: [0, i % 2 ? 8 : -8, 0] }}
          transition={{ duration: 5 + i, ease: "easeInOut", repeat: Infinity, delay: i * 0.4 }}
        />
      ))}
    </div>
  );
}

/** Grade de pontos sutil, animando o brilho — base neutra para tiles genéricos. */
export function TileDots() {
  return (
    <div
      className="absolute inset-0 opacity-[0.5] [mask-image:radial-gradient(circle_at_center,#000,transparent_75%)]"
      style={{
        backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
        backgroundSize: "18px 18px",
        color: "rgba(10,10,11,0.08)",
      }}
      aria-hidden
    />
  );
}
