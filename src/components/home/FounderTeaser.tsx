import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { blurFade } from "@/lib/motion";

export default function FounderTeaser() {
  return (
    <section className="py-section">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <ScrollReveal distance={70}>
            <ImagePlaceholder label="Foto: Petr Racak (fundador)" aspect="aspect-[4/5]" rounded="rounded-3xl" />
          </ScrollReveal>
        </div>

        <div className="lg:col-span-7">
          <Eyebrow>Quem está por trás</Eyebrow>
          <h2 className="mt-5 max-w-2xl text-balance text-display-md font-semibold text-ink">
            Um estúdio que nasceu dentro do próprio mercado que atende.
          </h2>
          <Reveal variants={blurFade} delay={0.1}>
            <div className="mt-6 max-w-xl space-y-5 text-lg leading-body text-ink-soft">
              <p>
                A Racak Studio existe porque, depois de anos trabalhando de perto com lançamentos
                digitais e infoprodutores, ficou claro que a maioria dos negócios cresce mais rápido
                do que a própria estrutura visual consegue acompanhar. O estúdio nasceu para resolver
                exatamente essa distância.
              </p>
              <p>
                Hoje somos um estúdio com um time dedicado a atender clientes de todo o Brasil,
                pensando cada entrega como parte de uma estratégia maior, não como uma peça isolada.
              </p>
            </div>
          </Reveal>

          <div className="mt-10">
            <Button href="/sobre">Conheça a nossa história</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
