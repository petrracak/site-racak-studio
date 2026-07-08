"use client";

import { motion, type Variants } from "framer-motion";
import { fadeUp, viewportOnce } from "@/lib/motion";
import type { ReactNode } from "react";

/** Wrapper genérico de entrada por scroll. Aceita variant customizado. */
export default function Reveal({
  children,
  variants = fadeUp,
  delay = 0,
  className,
  as = "div",
  amount,
}: {
  children: ReactNode;
  variants?: Variants;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "span";
  amount?: number;
}) {
  const MotionTag = motion[as];
  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ ...viewportOnce, amount: amount ?? viewportOnce.amount }}
      transition={{ delay }}
    >
      {children}
    </MotionTag>
  );
}
