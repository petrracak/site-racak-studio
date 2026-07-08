"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { viewportOnce } from "@/lib/motion";
import { easing } from "@/styles/tokens";

export type Step = { title: string; text: string };

/**
 * Stepper / linha do tempo animada. A linha de progresso preenche conforme o
 * scroll avança e cada etapa é revelada com stagger.
 * `variant="full"` (Parceria) mostra a linha de progresso; "simple" (Contato)
 * é mais enxuto.
 */
export default function Stepper({
  steps,
  variant = "full",
}: {
  steps: Step[];
  variant?: "full" | "simple";
}) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <ol ref={ref} className="relative">
      {/* Trilho */}
      <div className="absolute bottom-0 left-[19px] top-2 w-px bg-line md:left-[27px]" aria-hidden />
      {variant === "full" && (
        <motion.div
          className="absolute left-[19px] top-2 w-px origin-top bg-brand-gradient md:left-[27px]"
          style={{ height: lineHeight }}
          aria-hidden
        />
      )}

      {steps.map((step, i) => (
        <motion.li
          key={i}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{ duration: 0.6, ease: easing.outExpo, delay: i * 0.05 }}
          className="relative flex gap-6 pb-12 last:pb-0 md:gap-8"
        >
          <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line bg-canvas text-sm font-semibold text-ink md:h-14 md:w-14 md:text-base">
            {String(i + 1).padStart(2, "0")}
          </span>
          <div className="pt-1 md:pt-2.5">
            <h3 className="text-xl font-medium text-ink md:text-2xl">{step.title}</h3>
            <p className="mt-2 max-w-xl text-base leading-body text-ink-soft">{step.text}</p>
          </div>
        </motion.li>
      ))}
    </ol>
  );
}
