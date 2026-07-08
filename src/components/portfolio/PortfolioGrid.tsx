"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects, categories, type Project } from "@/lib/projects";

/** Grid do portfólio com filtro por categoria (transição animada) + modal. */
export default function PortfolioGrid() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("Todos");
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(
    () => (filter === "Todos" ? projects : projects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <>
      {/* Filtros */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => {
          const isActive = filter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              data-cursor="link"
              className={`relative rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 ${
                isActive ? "text-canvas" : "text-ink-soft hover:text-ink"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 -z-10 rounded-full bg-ink"
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
              <span className={`absolute inset-0 -z-20 rounded-full border ${isActive ? "border-transparent" : "border-line"}`} />
              {cat}
            </button>
          );
        })}
      </div>

      <LayoutGroup>
        <motion.div layout className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.slug} project={project} onOpen={setActive} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </LayoutGroup>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </>
  );
}
