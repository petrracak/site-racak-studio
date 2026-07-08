"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";

export type Service = {
  title: string;
  text: string;
  // Elemento de ícone já renderizado (ReactNode é serializável server -> client).
  icon: ReactNode;
};

/** Grid de serviços numerados (01, 02...) no espírito da Dexa. */
export default function ServiceGrid({ services }: { services: Service[] }) {
  return (
    <motion.div
      variants={staggerContainer(0.08)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-2"
    >
      {services.map((service, i) => {
        return (
          <motion.article
            key={i}
            variants={fadeUp}
            className="group relative bg-canvas p-8 transition-colors duration-300 hover:bg-[#fafafa] md:p-10"
          >
            <div className="flex items-start justify-between">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#f5f5f6] text-ink transition-colors duration-500 group-hover:bg-brand-gradient group-hover:text-canvas">
                {service.icon}
              </span>
              <span className="text-2xl font-semibold tracking-tightest text-ink-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-8 text-2xl font-medium text-ink">{service.title}</h3>
            <p className="mt-3 max-w-md text-base leading-body text-ink-soft">{service.text}</p>
          </motion.article>
        );
      })}
    </motion.div>
  );
}
