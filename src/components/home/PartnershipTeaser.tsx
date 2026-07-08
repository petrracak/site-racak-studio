import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import WordsReveal from "@/components/ui/WordsReveal";
import DitheringBackground from "@/components/bento/DitheringBackground";
import { blurFade } from "@/lib/motion";

export default function PartnershipTeaser() {
  return (
    <section className="py-section">
      <div className="shell">
        <div className="group relative overflow-hidden rounded-[2rem] bg-[#0A0A0B] px-6 py-16 text-center text-white md:px-10 md:py-24">
          {/* Fundo com shader de dithering (cores da marca) */}
          <DitheringBackground />

          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center">
            <span className="eyebrow text-white/60">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-gradient" aria-hidden />
              Modelo de parceria
            </span>

            <WordsReveal
              as="h2"
              tokens={[{ text: "Conheça o modelo" }, { text: "Parceria Studio", accent: true }]}
              className="mt-6 text-balance text-display-lg font-semibold text-white"
            />

            <Reveal variants={blurFade} delay={0.1}>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-body text-white/75">
                Esqueça pedir orçamento avulso cada vez que precisar de algo novo. Na Parceria
                Studio você tem acesso contínuo ao estúdio, com fila organizada por prioridade e
                entrega previsível todo mês.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <Link
                href="/parceria-studio"
                data-cursor="link"
                className="mt-10 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 text-[15px] font-medium text-ink transition-transform duration-300 ease-out-expo hover:scale-[1.03]"
              >
                Entenda como funciona
                <ArrowUpRight className="h-[18px] w-[18px]" />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
