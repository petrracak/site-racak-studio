import Reveal from "@/components/ui/Reveal";
import WordsReveal from "@/components/ui/WordsReveal";
import GlowBackground from "@/components/global/GlowBackground";
import { blurFade, slideInLeft } from "@/lib/motion";

/** Bloco de agitação — seção escura com sombra gradiente animada (custo real). */
export default function Agitation() {
  return (
    <section className="relative overflow-hidden bg-[#0A0A0B] py-section text-white">
      <GlowBackground tone="dark" />
      <div className="shell relative z-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="eyebrow text-white/55">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-gradient" aria-hidden />
              O custo real
            </span>
            <Reveal variants={slideInLeft} delay={0.1}>
              <p className="mt-8 text-lg leading-body text-white/60">
                Esses problemas quase sempre têm a mesma raiz: o negócio está crescendo,
                mas a estrutura visual não acompanha esse ritmo.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <WordsReveal
              as="p"
              tokens={[
                { text: "Design mal executado não é só estética. É" },
                { text: "conversão perdida,", accent: true },
                { text: "percepção de valor mais fraca, dinheiro deixado na mesa em cada campanha, lançamento ou anúncio." },
              ]}
              className="text-balance text-display-md font-medium text-white"
            />
            <Reveal variants={blurFade} delay={0.15}>
              <p className="mt-10 max-w-2xl border-l-2 border-brand-pink pl-6 text-lg leading-body text-white/70">
                E o problema tende a aumentar, não a diminuir: quanto maior o negócio, maior o
                impacto de cada detalhe visual que sai errado.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
