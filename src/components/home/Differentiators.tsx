import { Target, ListChecks, Infinity as InfinityIcon, Clock, MessageSquare, BarChart3 } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import WordsReveal from "@/components/ui/WordsReveal";
import BentoCard from "@/components/bento/BentoCard";
import { TileDots } from "@/components/bento/tiles";

const items = [
  { icon: Target, title: "Design estratégico", text: "Pensamos o negócio antes de abrir o Figma. Cada entrega tem função, não só forma.", span: "md:col-span-2", media: true },
  { icon: ListChecks, title: "Processo com fila", text: "Nada some no meio do caminho. Você sabe o status de cada demanda e o prazo é prazo.", span: "md:col-span-4", media: true },
  { icon: InfinityIcon, title: "Parceria contínua", text: "Não é um projeto pontual. É um estúdio disponível todo mês, enquanto você precisar.", span: "md:col-span-3", media: false },
  { icon: Clock, title: "Prazo cumprido", text: "Prazo combinado é prazo entregue, sem surpresa e sem desculpa.", span: "md:col-span-3", media: false },
  { icon: MessageSquare, title: "Comunicação direta", text: "Sem intermediário, sem sumiço, sem enrolação.", span: "md:col-span-4", media: true },
  { icon: BarChart3, title: "Foco em resultado", text: "Entregamos para vender, não só para aprovar.", span: "md:col-span-2", media: false },
];

export default function Differentiators() {
  return (
    <section className="py-section">
      <div className="shell">
        <Eyebrow>Diferenciais</Eyebrow>
        <WordsReveal
          as="h2"
          tokens={[{ text: "Por que a Racak Studio é" }, { text: "diferente", accent: true }]}
          className="mt-5 max-w-2xl text-balance text-display-lg font-semibold text-ink"
        />

        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-6">
          {items.map((item, i) => {
            const Icon = item.icon;
            return (
              <BentoCard
                key={i}
                index={i}
                media={item.media ? <TileDots /> : null}
                className={`${item.span} min-h-[210px] p-8`}
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-canvas transition-colors duration-500 ease-out-expo group-hover:bg-brand-gradient">
                  <Icon className="h-[22px] w-[22px]" strokeWidth={2} fill="currentColor" fillOpacity={0.12} />
                </span>
                <div className="mt-auto pt-6">
                  <h3 className="text-xl font-medium text-ink">{item.title}</h3>
                  <p className="mt-2.5 max-w-md text-base leading-body text-ink-soft">{item.text}</p>
                </div>
              </BentoCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
