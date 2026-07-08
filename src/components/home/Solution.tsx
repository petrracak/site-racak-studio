import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import WordsReveal from "@/components/ui/WordsReveal";
import LineAccent from "@/components/global/LineAccent";

export default function Solution() {
  return (
    <section className="relative overflow-hidden py-section">
      <LineAccent side="right" className="right-0" />
      <div className="shell relative z-10">
        <div className="max-w-4xl">
          <Eyebrow>A solução</Eyebrow>
          <WordsReveal
            as="h2"
            tokens={[
              { text: "A Racak Studio é o estúdio de design" },
              { text: "estratégico", accent: true },
              { text: "que o seu negócio precisa." },
            ]}
            className="mt-5 text-balance text-display-lg font-semibold text-ink"
          />
        </div>

        <div className="mt-14 grid gap-8 border-t border-line pt-14 md:grid-cols-3">
          {[
            "Não somos uma agência que entrega arte bonita e não somos um freelancer que desaparece no meio do caminho.",
            "Somos um estúdio parceiro que pensa junto com você: entende a oferta, o público e o que precisa acontecer visualmente para o negócio vender mais.",
            "Trabalhamos com processo estruturado, prazo previsível e entrega consistente, toda semana, todo mês, enquanto o seu negócio cresce.",
          ].map((text, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <p className="text-lg leading-body text-ink-soft">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
