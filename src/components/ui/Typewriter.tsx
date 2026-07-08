"use client";

import { motion } from "framer-motion";

/**
 * Efeito de "digitação": revela o texto com uma varredura (clip-path) da
 * esquerda para a direita, como se estivesse sendo digitado, terminando com
 * um cursor piscando. O texto permanece como conteúdo normal (sem quebrar em
 * spans por caractere), então a quebra de linha no mobile continua correta.
 *
 * Anima ao montar (não por scroll-into-view): pensado para elementos já
 * visíveis assim que a página carrega, como o eyebrow do hero.
 */
export default function Typewriter({ text, className }: { text: string; className?: string }) {
  return (
    <span className={`relative inline-flex max-w-full ${className ?? ""}`}>
      <motion.span
        className="min-w-0"
        style={{ display: "inline-block" }}
        initial={{ clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ duration: 1.1, delay: 0.2, ease: "linear" }}
      >
        {text}
      </motion.span>
      <motion.span
        aria-hidden
        className="ml-0.5 inline-block h-[0.9em] w-[2px] shrink-0 translate-y-[0.1em] bg-current align-middle"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0, 0] }}
        transition={{ duration: 1.9, delay: 0.2, times: [0, 0.05, 0.55, 0.6, 1], repeat: 2, ease: "linear" }}
      />
    </span>
  );
}
