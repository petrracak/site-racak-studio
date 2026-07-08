"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import ImagePlaceholder from "./ImagePlaceholder";
import { easing } from "@/styles/tokens";

/**
 * Card de projeto (Home teaser + página de Portfólio).
 * - `onOpen`: abre o modal de detalhe do case (usado na página de Portfólio).
 * - `href`: navega para outra página (usado no teaser da Home).
 * Sem imagem real, usa ImagePlaceholder.
 */
export default function ProjectCard({
  project,
  onOpen,
  href,
  index,
}: {
  project: Project;
  onOpen?: (p: Project) => void;
  href?: string;
  index?: number;
}) {
  const inner = (
    <>
      <div className="overflow-hidden rounded-2xl">
        <div className="transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]">
          <ImagePlaceholder label={`Imagem: ${project.title}`} aspect="aspect-[4/3]" rounded="rounded-2xl" />
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-medium text-ink">{project.client}</h3>
          <p className="mt-0.5 text-sm text-ink-muted">{project.title}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-soft">
            {project.category}
          </span>
          <ArrowUpRight className="h-5 w-5 text-ink-faint transition-all duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
        </div>
      </div>
    </>
  );

  const motionProps = {
    layout: true,
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 0.6, ease: easing.outExpo, delay: ((index ?? 0) % 3) * 0.08 },
    className: "group block w-full text-left",
    "data-cursor": "project",
    "data-cursor-label": "Ver projeto",
  } as const;

  if (href) {
    return (
      <motion.div {...motionProps}>
        <Link href={href} className="block">
          {inner}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button type="button" onClick={() => onOpen?.(project)} {...motionProps}>
      {inner}
    </motion.button>
  );
}
