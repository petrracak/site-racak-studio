"use client";

import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";

/** Blocos "para quem é" (positivo) e "quem não é" (sóbrio) com tratamento distinto. */
export default function ForWhom({
  eyebrow = "Fit",
  title,
  forList,
  notForTitle = "Quem não é para esse modelo",
  notForList,
}: {
  eyebrow?: string;
  title: string;
  forList: string[];
  notForTitle?: string;
  notForList: string[];
}) {
  return (
    <section className="py-section">
      <div className="shell">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="mt-5 max-w-3xl text-balance text-display-lg font-semibold text-ink">{title}</h2>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Para quem é — tom positivo */}
          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="rounded-3xl border border-line p-8 md:p-10"
          >
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-ink-muted">Para quem é</p>
            <ul className="mt-7 space-y-5">
              {forList.map((item, i) => (
                <motion.li key={i} variants={fadeUp} className="flex items-start gap-4">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-gradient text-canvas">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-base leading-body text-ink-soft">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Quem não é — tom sóbrio */}
          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="rounded-3xl border border-line bg-[#fafafa] p-8 md:p-10"
          >
            <p className="text-sm font-medium uppercase tracking-[0.14em] text-ink-muted">{notForTitle}</p>
            <ul className="mt-7 space-y-5">
              {notForList.map((item, i) => (
                <motion.li key={i} variants={fadeUp} className="flex items-start gap-4">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-ink-faint">
                    <Minus className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-base leading-body text-ink-muted">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
