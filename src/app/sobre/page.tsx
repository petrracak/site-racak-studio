import type { Metadata } from "next";
import { Target, Clock, Handshake, Eye } from "lucide-react";
import PageHero from "@/components/global/PageHero";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import WordsReveal from "@/components/ui/WordsReveal";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import ScrollReveal from "@/components/ui/ScrollReveal";
import FinalCta from "@/components/global/FinalCta";
import MotionList, { MotionListItem } from "@/components/ui/MotionList";
import { staggerContainer, fadeUp, blurFade, slideInLeft } from "@/lib/motion";

export const metadata: Metadata = {
  title: "Sobre Nós",
  description:
    "A Racak Studio nasceu dentro do próprio mercado que atende. Conheça a história do estúdio, o fundador Petr Racak e os valores por trás de cada entrega.",
};

const values = [
  { icon: Target, title: "Estratégia antes de estética", text: "Todo projeto começa por entender o negócio, não pela escolha de cores." },
  { icon: Clock, title: "Compromisso com prazo", text: "Prazo combinado é prazo cumprido." },
  { icon: Handshake, title: "Parceria de verdade", text: "O cliente é tratado como parceiro de longo prazo, não como um projeto avulso." },
  { icon: Eye, title: "Transparência", text: "Comunicação direta, sem intermediário e sem enrolação." },
];

export default function SobrePage() {
  return (
    <>
      <PageHero
        eyebrow="Sobre Nós"
        tokens={[
          { text: "Um estúdio que nasceu dentro do próprio mercado que" },
          { text: "atende.", accent: true },
        ]}
        subheadline="A Racak Studio não começou como uma agência buscando clientes. Começou como um designer resolvendo problemas visuais reais de quem estava lançando produtos digitais, todos os dias."
      />

      {/* A história */}
      <section className="py-section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>A história do estúdio</Eyebrow>
          </div>
          <div className="lg:col-span-8 space-y-6 text-lg leading-body text-ink-soft">
            <Reveal variants={blurFade}>
              <p>
                A Racak Studio nasceu do trabalho do designer Petr Racak com lançamentos digitais e
                infoprodutores, e cresceu a partir de uma constatação simples: negócios digitais
                crescem rápido, mas a estrutura visual quase nunca acompanha esse ritmo. Páginas mal
                estruturadas, identidade inconsistente e criativos que não seguravam a atenção estavam
                custando conversão para quem já tinha oferta validada e tráfego rodando.
              </p>
            </Reveal>
            <Reveal variants={slideInLeft} delay={0.1}>
              <p>
                Foi para resolver essa distância entre o crescimento do negócio e o crescimento da
                estrutura visual que o estúdio foi criado. Hoje, a Racak Studio é um estúdio de design
                estratégico que atende clientes de todo o Brasil.
              </p>
            </Reveal>
            <Reveal variants={blurFade} delay={0.15}>
              <p>
                Unimos design gráfico e webdesign em um só lugar, para que marca, página e criativo
                contem sempre a mesma história visual, sem depender de fornecedores diferentes que não
                conversam entre si.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Missão — frase destaque grande */}
      <section className="border-y border-line py-section">
        <div className="shell">
          <Eyebrow>Nossa missão</Eyebrow>
          <WordsReveal
            as="p"
            tokens={[
              { text: "Transformar design em" },
              { text: "resultado.", accent: true },
              { text: "Design bonito que não cumpre função é design incompleto." },
            ]}
            className="mt-6 max-w-5xl text-balance text-display-lg font-semibold text-ink"
          />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-2xl text-lg leading-body text-ink-soft">
              Cada entrega da Racak Studio é pensada antes de tudo para vender, comunicar ou converter,
              e só depois para agradar visualmente.
            </p>
          </Reveal>
        </div>
      </section>

      {/* O fundador */}
      <section className="py-section">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <ScrollReveal distance={70}>
              <ImagePlaceholder label="Foto: Petr Racak" aspect="aspect-[4/5]" rounded="rounded-3xl" />
            </ScrollReveal>
          </div>
          <div className="lg:col-span-7">
            <Eyebrow>O fundador</Eyebrow>
            <h2 className="mt-5 text-display-md font-semibold text-ink">Petr Racak</h2>
            <p className="mt-1 text-lg text-ink-muted">Especialista em Design</p>

            <div className="mt-8 space-y-5 border-t border-line pt-8 text-lg leading-body text-ink-soft">
              <Reveal variants={slideInLeft}>
                <p>
                  Sou designer há 5 anos, e nos últimos 3 tenho me dedicado quase inteiramente a
                  lançamentos digitais e infoprodutores.
                </p>
              </Reveal>
              <Reveal variants={blurFade} delay={0.1}>
                <p>
                  Nesse caminho, tive a oportunidade de trabalhar ao lado de nomes como Caio Calderaro,
                  Tayná Gauche, Paulo Santiago e Ana Luiza, contribuindo diretamente para lançamentos
                  que somaram múltiplos sete dígitos em faturamento.
                </p>
              </Reveal>
              <Reveal variants={slideInLeft} delay={0.15}>
                <p>
                  Acredito que a imagem é o primeiro contato real que o seu público tem com a venda.
                  Antes de qualquer palavra ser lida, ela já decidiu se a pessoa continua olhando ou
                  passa para o próximo post. É por isso que cada projeto que assino carrega o mesmo
                  compromisso: não ser apenas lembrado, mas se tornar uma referência dentro do mercado
                  em que você atua.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="border-t border-line py-section">
        <div className="shell">
          <Eyebrow>Nossos valores</Eyebrow>
          <MotionList
            variants={staggerContainer(0.08)}
            className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          >
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <MotionListItem key={i} variants={fadeUp} className="rounded-2xl border border-line p-7">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-[#f5f5f6] text-ink">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-6 text-lg font-medium text-ink">{v.title}</h3>
                  <p className="mt-2 text-base leading-body text-ink-soft">{v.text}</p>
                </MotionListItem>
              );
            })}
          </MotionList>
        </div>
      </section>

      <FinalCta
        tokens={[{ text: "Quer conhecer o estúdio de" }, { text: "perto?", accent: true }]}
        body="Entenda como podemos trabalhar juntos e o que a Racak Studio pode resolver no seu negócio."
        ctaLabel="Quero falar com o estúdio"
      />
    </>
  );
}
