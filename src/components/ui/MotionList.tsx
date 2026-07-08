"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { viewportOnce } from "@/lib/motion";

/** Lista com entrada em cascata. Uso: <MotionList><MotionList.Item/>...</MotionList>. */
function MotionList({
  children,
  variants,
  className,
}: {
  children: ReactNode;
  variants: Variants;
  className?: string;
}) {
  return (
    <motion.ul
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={className}
    >
      {children}
    </motion.ul>
  );
}

export function MotionListItem({
  children,
  variants,
  className,
}: {
  children: ReactNode;
  variants: Variants;
  className?: string;
}) {
  return (
    <motion.li variants={variants} className={className}>
      {children}
    </motion.li>
  );
}

export default MotionList;
