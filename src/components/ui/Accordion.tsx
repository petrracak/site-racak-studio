"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { easing } from "@/styles/tokens";

export type AccordionItem = { question: string; answer: string };

/** Acordeão reutilizável (FAQ da página e dúvidas da Parceria Studio). */
export default function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
              data-cursor="link"
              aria-expanded={isOpen}
            >
              <span className="text-lg font-medium text-ink md:text-xl">{item.question}</span>
              <span
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-ink"
                aria-hidden
              >
                <Plus
                  className={`h-4 w-4 transition-transform duration-500 ease-out-expo ${
                    isOpen ? "rotate-[135deg]" : ""
                  }`}
                />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.5, ease: easing.outExpo }}
                  className="overflow-hidden"
                >
                  <p className="max-w-prose pb-7 text-base leading-body text-ink-soft">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
