"use client";

import { motion } from "framer-motion";
import Eyebrow from "@/components/ui/Eyebrow";
import WordsReveal from "@/components/ui/WordsReveal";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import { staggerContainer, fadeUp, viewportOnce } from "@/lib/motion";

/**
 * Prova social. Depoimentos são PLACEHOLDERS estruturados (marcados no texto).
 * Substituir por 3 a 5 depoimentos reais: nome, segmento, contexto e resultado.
 * Clientes sugeridos p/ solicitar: Caio Calderaro, Tayná Gauche, Ana Luiza,
 * Fernanda Garnizet, Paulo Santiago.
 */
const testimonials = [
  { name: "Nome do Cliente", role: "Segmento / nicho", text: "Depoimento de exemplo — substituir pelo depoimento real do cliente, com contexto do que foi entregue e resultado percebido." },
  { name: "Nome do Cliente", role: "Segmento / nicho", text: "Depoimento de exemplo — substituir pelo depoimento real do cliente, com contexto do que foi entregue e resultado percebido." },
  { name: "Nome do Cliente", role: "Segmento / nicho", text: "Depoimento de exemplo — substituir pelo depoimento real do cliente, com contexto do que foi entregue e resultado percebido." },
];

// Cases já documentados (screenshots das páginas produzidas entram aqui).
const cases = [
  "Case: atrincadoads.com",
  "Case: fernandagarnizet.com.br",
  "Case: protocolo72h.metodo5estrelas.com.br",
];

export default function SocialProof() {
  return (
    <section className="py-section">
      <div className="shell">
        <Eyebrow>Prova social</Eyebrow>
        <WordsReveal
          as="h2"
          tokens={[{ text: "Funciona na" }, { text: "prática,", accent: true }, { text: "não só no discurso." }]}
          className="mt-5 max-w-2xl text-balance text-display-lg font-semibold text-ink"
        />

        {/* Depoimentos */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="mt-14 grid gap-6 md:grid-cols-3"
        >
          {testimonials.map((t, i) => (
            <motion.figure
              key={i}
              variants={fadeUp}
              className="flex flex-col rounded-2xl border border-line p-7"
            >
              <div className="mb-6 text-4xl leading-none brand-text" aria-hidden>”</div>
              <blockquote className="flex-1 text-base leading-body text-ink-soft">{t.text}</blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-line pt-5">
                <span className="h-10 w-10 rounded-full placeholder-surface" aria-label="Foto do cliente (placeholder)" />
                <span>
                  <span className="block text-sm font-medium text-ink">{t.name}</span>
                  <span className="block text-xs text-ink-muted">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>

        {/* Cases visuais */}
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {cases.map((label, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              transition={{ delay: i * 0.08 }}
            >
              <ImagePlaceholder label={label} aspect="aspect-[16/10]" rounded="rounded-2xl" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
