"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, PenTool, MonitorSmartphone } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import WordsReveal from "@/components/ui/WordsReveal";
import BrandMark from "@/components/brand/BrandMark";
import { viewportOnce } from "@/lib/motion";
import { easing } from "@/styles/tokens";

const fronts = [
  {
    n: "01",
    title: "Design",
    icon: PenTool,
    href: "/design",
    body: "Identidade visual, brandbook, criativos para tráfego, posts, carrosséis, thumbnails, materiais de lançamento e área de membros. Tudo que a sua marca precisa para comunicar com consistência.",
    cta: "Ver serviços de Design",
  },
  {
    n: "02",
    title: "Webdesign",
    icon: MonitorSmartphone,
    href: "/webdesign",
    body: "Sites institucionais, páginas de vendas, páginas de captura e funis completos. Pensados para converter, não só para ficar bonitos.",
    cta: "Ver serviços de Webdesign",
  },
];

export default function TwoFronts() {
  return (
    <section className="py-section">
      <div className="shell">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Duas frentes, um único estúdio</Eyebrow>
            <WordsReveal
              as="h2"
              tokens={[{ text: "Onde a sua marca" }, { text: "precisa", accent: true }, { text: "de nós?" }]}
              className="mt-5 max-w-2xl text-balance text-display-lg font-semibold text-ink"
            />
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {fronts.map((front, i) => {
            const Icon = front.icon;
            return (
              <motion.div
                key={front.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.7, delay: i * 0.12, ease: easing.outExpo }}
              >
                <Link
                  href={front.href}
                  data-cursor="link"
                  className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-canvas p-8 transition-colors duration-500 hover:border-ink md:p-10"
                >
                  {/* Marca girando revelada no hover */}
                  <div className="pointer-events-none absolute -right-16 -top-16 opacity-0 transition-all duration-700 ease-out-expo group-hover:opacity-[0.08] group-hover:rotate-45">
                    <BrandMark size={260} title="" />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#f5f5f6] text-ink transition-colors duration-500 group-hover:bg-brand-gradient group-hover:text-canvas">
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </span>
                    <span className="text-sm font-medium text-ink-faint">{front.n}</span>
                  </div>

                  <h3 className="mt-8 text-4xl font-semibold tracking-tightest text-ink">
                    {front.title}
                  </h3>
                  <p className="mt-4 max-w-md text-base leading-body text-ink-soft">{front.body}</p>

                  <span className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-ink">
                    {front.cta}
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
