"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Project } from "@/lib/projects";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { easing } from "@/styles/tokens";

/** Modal de detalhe do case. Campos de contexto/resultado são placeholders. */
export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = project ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[130] flex items-end justify-center p-0 md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" onClick={onClose} />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Projeto: ${project.title}`}
            initial={{ y: 40, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: easing.outExpo }}
            className="relative z-10 max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-canvas p-6 no-scrollbar md:rounded-3xl md:p-10"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-ink-soft">
                  {project.category}
                </span>
                <h2 className="mt-4 text-3xl font-semibold tracking-tightest text-ink">{project.client}</h2>
                <p className="mt-1 text-lg text-ink-muted">{project.title}</p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line text-ink transition-colors hover:border-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-8">
              <ImagePlaceholder label={`Imagem: ${project.title}`} aspect="aspect-[16/10]" rounded="rounded-2xl" />
            </div>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="eyebrow mb-3">Contexto</p>
                <p className="text-base leading-body text-ink-soft">{project.context}</p>
              </div>
              <div>
                <p className="eyebrow mb-3">Resultado</p>
                <p className="text-base leading-body text-ink-soft">{project.result}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
