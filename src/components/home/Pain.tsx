"use client";

import { motion } from "framer-motion";
import { TrendingDown, MousePointerClick, Shuffle, UserX, Layers, RefreshCw } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import WordsReveal from "@/components/ui/WordsReveal";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { staggerContainer, fadeUp } from "@/lib/motion";

const items = [
  { icon: TrendingDown, text: "A página está no ar, o tráfego está rodando, mas a conversão não é a que o produto merece." },
  { icon: MousePointerClick, text: "Os criativos não param o scroll, o custo por lead sobe e o time de tráfego já não sabe mais o que testar." },
  { icon: Shuffle, text: "A identidade visual da marca já mudou algumas vezes e ainda não existe consistência em nenhum ponto de contato." },
  { icon: UserX, text: "O freelancer sumiu no meio do projeto, sem aviso, sem previsibilidade e sem responsabilidade." },
  { icon: Layers, text: "Existe demanda de design acumulada há semanas porque não há um parceiro confiável e disponível." },
  { icon: RefreshCw, text: "O design chegou bonito, só que não era o que o negócio precisava, e a revisão parece que nunca termina." },
];

export default function Pain() {
  return (
    <section id="como-funciona" className="py-section">
      <div className="shell">
        <Eyebrow>A dor</Eyebrow>
        <WordsReveal
          as="h2"
          tokens={[{ text: "Alguma dessas situações já" }, { text: "aconteceu", accent: true }, { text: "com você?" }]}
          className="mt-5 max-w-3xl text-balance text-display-lg font-semibold text-ink"
        />

        <motion.ul
          variants={staggerContainer(0.09)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.li key={i} variants={fadeUp}>
                <SpotlightCard
                  as="div"
                  className="h-full rounded-2xl border border-line bg-canvas p-7 transition-colors duration-300 hover:border-ink/20"
                >
                  <div className="flex items-start justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-canvas transition-colors duration-500 ease-out-expo group-hover:bg-brand-gradient">
                      <Icon className="h-[22px] w-[22px]" strokeWidth={2} fill="currentColor" fillOpacity={0.12} />
                    </span>
                    <span className="text-xs font-medium text-ink-faint">0{i + 1}</span>
                  </div>
                  <p className="mt-6 text-base leading-body text-ink-soft">{item.text}</p>
                </SpotlightCard>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
