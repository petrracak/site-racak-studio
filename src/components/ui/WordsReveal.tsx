"use client";

import { motion } from "framer-motion";
import { easing } from "@/styles/tokens";
import { viewportOnce } from "@/lib/motion";

export type Token = { text: string; accent?: boolean };

/**
 * Reveal de headline palavra por palavra (máscara + slide-up com stagger).
 * Tokens marcados como `accent` recebem Instrument Serif itálico + gradiente.
 *
 * Tokens de destaque (accent) NÃO são quebrados em palavras separadas: a frase
 * inteira sobe como um único bloco, para que o gradiente (background-clip:text)
 * seja contínuo por toda a frase, em vez de reiniciar a cada palavra.
 *
 * Uso: <WordsReveal tokens={[{text:"Design que faz seu negócio"},{text:"vender mais",accent:true}]} />
 */
export default function WordsReveal({
  tokens,
  className,
  as = "h1",
  stagger = 0.055,
}: {
  tokens: Token[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
  stagger?: number;
}) {
  const Tag = motion[as];
  // Tokens normais quebram em palavras (stagger por palavra). Tokens de
  // destaque (accent) permanecem inteiros, como uma única unidade animada,
  // para o gradiente não se repetir por palavra.
  const units: Token[] = tokens.flatMap((t) =>
    t.accent ? [t] : t.text.split(" ").filter(Boolean).map((w) => ({ text: w, accent: false })),
  );

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
      aria-label={tokens.map((t) => t.text).join(" ")}
    >
      {units.map((u, i) => (
        // pb/-mb estende a área visível da máscara para não cortar descendentes (g, p, y)
        // nem o itálico do Instrument Serif, sem alterar o espaçamento de linha.
        <span
          key={i}
          className="inline-flex overflow-hidden pb-[0.3em] -mb-[0.3em] pt-[0.08em] -mt-[0.08em] align-baseline"
          aria-hidden
        >
          <motion.span
            className={`inline-block leading-[1.05] ${u.accent ? "accent-serif pr-[0.18em]" : ""}`}
            variants={{
              hidden: { y: "120%" },
              show: { y: "0%", transition: { duration: 0.72, ease: easing.outExpo } },
            }}
          >
            {u.text}
          </motion.span>
          <span className="inline-block">&nbsp;</span>
        </span>
      ))}
    </Tag>
  );
}
