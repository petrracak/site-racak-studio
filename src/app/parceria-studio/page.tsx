import type { Metadata } from "next";
import { Check, Layers, PenTool } from "lucide-react";
import PageHero from "@/components/global/PageHero";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import WordsReveal from "@/components/ui/WordsReveal";
import Stepper, { type Step } from "@/components/ui/Stepper";
import Accordion, { type AccordionItem } from "@/components/ui/Accordion";
import ForWhom from "@/components/global/ForWhom";
import FinalCta from "@/components/global/FinalCta";
import { staggerContainer, fadeUp } from "@/lib/motion";
import MotionList, { MotionListItem } from "@/components/ui/MotionList";

export const metadata: Metadata = {
  title: "Parceria Studio",
  description:
    "O modelo de contrato mensal da Racak Studio: acesso contínuo ao estúdio, fila de produção organizada por prioridade e entrega previsível todo mês. A partir de R$ 3.000/mês.",
};

const steps: Step[] = [
  { title: "Você envia a demanda", text: "Com o briefing completo, pelo canal acordado." },
  { title: "Iniciamos a produção", text: "Com atenção total. Nada concorre com a sua demanda enquanto ela está em produção." },
  { title: "Entregamos para revisão", text: "Até duas rodadas de ajuste inclusas por entrega." },
  { title: "Você aprova", text: "A próxima demanda da fila entra automaticamente." },
  { title: "O ciclo se repete todo mês", text: "Com previsibilidade, consistência e parceria real." },
];

const included = [
  "Acesso à fila de produção contínua, sem limite artificial de peças por mês.",
  "Até duas rodadas de revisão por entrega.",
  "Suporte direto via canal oficial.",
  "Atualizações de status em cada etapa da produção.",
];

const faq: AccordionItem[] = [
  { question: "Como sei que o prazo vai ser cumprido?", answer: "Porque o prazo só começa a contar quando o briefing está completo, e a partir daí ele é sagrado. O modelo de fila existe exatamente para isso: cada demanda recebe atenção total, sem concorrer com outra. Você acompanha o status em tempo real pelo canal acordado." },
  { question: "Posso testar antes de fechar mensal?", answer: "Sim. Você pode começar com um projeto avulso, como uma landing page ou um pack de criativos. Se a entrega fizer sentido para você, seguimos para a conversa sobre parceria mensal. Não existe pressão nessa decisão." },
  { question: "E se eu não tiver copy pronta?", answer: "A demanda só entra na fila quando o briefing está completo, e copy faz parte desse briefing em projetos de webdesign. Sem copy, o prazo não começa. Isso protege os dois lados: você não paga por espera e o estúdio não entrega algo incompleto." },
  { question: "Quanto tempo leva para começar?", answer: "Do primeiro contato até a primeira entrega, geralmente menos de uma semana: call de alinhamento, proposta em até 24 horas, contrato, pagamento, onboarding e primeira demanda." },
  { question: "E se eu não gostar do resultado?", answer: "Cada entrega tem até duas rodadas de revisão inclusas. Se o ajuste estiver dentro do escopo combinado no briefing, resolvemos sem custo adicional. Se for uma mudança de direção, tratamos como uma nova demanda, e avisamos antes de executar." },
];

export default function ParceriaPage() {
  return (
    <>
      <PageHero
        eyebrow="Parceria Studio"
        tokens={[
          { text: "Um estúdio de design disponível o" },
          { text: "tempo todo,", accent: true },
          { text: "não só quando você lembra de pedir." },
        ]}
        subheadline="A Parceria Studio é o modelo de contrato mensal da Racak Studio: acesso contínuo ao estúdio, fila de produção organizada por prioridade e entrega previsível todo mês."
      />

      {/* O que é */}
      <section className="py-section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>O que é a Parceria Studio</Eyebrow>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <WordsReveal
              as="p"
              tokens={[
                { text: "Você paga pelo" },
                { text: "acesso", accent: true },
                { text: "ao estúdio, não por peça avulsa." },
              ]}
              className="text-balance text-display-md font-semibold text-ink"
            />
            <Reveal delay={0.1}>
              <p className="max-w-2xl text-lg leading-body text-ink-soft">
                Esqueça o modelo de mandar o que precisa e esperar um orçamento a cada vez. Isso muda
                a relação: você deixa de ser cliente pontual e passa a ser parceiro de verdade.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="max-w-2xl text-lg leading-body text-ink-soft">
                Você envia as demandas em ordem de prioridade. O estúdio executa uma de cada vez, com
                atenção total. Quando você aprova uma entrega, a próxima já entra automaticamente na fila.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Como funciona — stepper âncora */}
      <section className="border-t border-line py-section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Como funciona, passo a passo</Eyebrow>
            <h2 className="mt-5 text-balance text-display-md font-semibold text-ink">
              Do briefing à entrega, sem mistério.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Stepper steps={steps} />
          </div>
        </div>
      </section>

      {/* Duas filas, um só estúdio */}
      <section className="border-t border-line py-section">
        <div className="shell">
          <Eyebrow>Duas filas, um só estúdio</Eyebrow>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {[
              { icon: PenTool, title: "Design Gráfico", text: "Identidade visual, criativos, posts e materiais." },
              { icon: Layers, title: "Webdesign", text: "Páginas, sites e funis." },
            ].map((q, i) => {
              const Icon = q.icon;
              return (
                <Reveal key={i} delay={i * 0.1}>
                  <div className="flex h-full items-start gap-5 rounded-3xl border border-line p-8">
                    <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-canvas">
                      <Icon className="h-6 w-6" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="text-2xl font-medium text-ink">{q.title}</h3>
                      <p className="mt-2 text-base leading-body text-ink-soft">{q.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.2}>
            <p className="mt-8 max-w-3xl text-lg leading-body text-ink-soft">
              As demandas são organizadas em duas categorias independentes. Isso significa que você
              pode ter uma página em produção e um pack de criativos em produção ao mesmo tempo, desde
              que sejam categorias diferentes.
            </p>
          </Reveal>
        </div>
      </section>

      {/* O que está incluído */}
      <section className="border-t border-line py-section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>O que está incluído</Eyebrow>
          </div>
          <div className="lg:col-span-8">
            <MotionList
              variants={staggerContainer(0.08)}
              className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2"
            >
              {included.map((item, i) => (
                <MotionListItem key={i} variants={fadeUp} className="flex items-start gap-4 bg-canvas p-7">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-gradient text-canvas">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-base leading-body text-ink-soft">{item}</span>
                </MotionListItem>
              ))}
            </MotionList>
          </div>
        </div>
      </section>

      {/* Investimento */}
      <section className="border-t border-line py-section">
        <div className="shell">
          <div className="relative overflow-hidden rounded-[2rem] border border-line p-10 md:p-16">
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-brand-gradient" aria-hidden />
            <Eyebrow>Investimento</Eyebrow>
            <div className="mt-8 flex flex-wrap items-end gap-x-4 gap-y-2">
              <span className="text-lg text-ink-muted">A partir de</span>
              <span className="text-display-lg font-semibold tracking-tightest text-ink">
                R$ 3.000<span className="text-2xl font-medium text-ink-muted">/mês</span>
              </span>
            </div>
            <p className="mt-6 max-w-2xl text-lg leading-body text-ink-soft">
              O valor final varia conforme o perfil do negócio, o volume de demanda e o escopo
              combinado, e é definido em uma call de alinhamento.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-body text-ink-muted">
              Para quem prefere testar antes de fechar parceria mensal, também existem projetos
              avulsos (páginas de captura, landing pages, páginas de vendas, packs de criativos e
              identidade visual). Consulte valores diretamente com o estúdio.
            </p>
          </div>
        </div>
      </section>

      <div className="border-t border-line">
        <ForWhom
          eyebrow="Fit"
          title="Para quem é esse modelo"
          forList={[
            "Você tem produto lançado, tráfego rodando e demanda recorrente de páginas e criativos todo mês.",
            "Você faz lançamentos periódicos e precisa de um estúdio que entenda o ritmo e entregue dentro do prazo crítico.",
            "Você tem uma agência ou gerencia clientes e precisa de um parceiro white label confiável para a produção visual.",
            "Você tem um negócio, digital ou não, e quer consistência visual em todos os pontos de contato da marca.",
          ]}
          notForList={[
            "Você ainda não sabe o que quer e precisa que o estúdio pense o posicionamento do zero, junto com você.",
            "Você não tem copy pronta e depende do estúdio para criar todo o conteúdo.",
            "Você muda de direção com frequência e revisa sem parar.",
            "Sua demanda é pontual e sem continuidade. Para esses casos, o caminho certo é um projeto avulso, não a parceria.",
          ]}
        />
      </div>

      {/* Dúvidas frequentes */}
      <section className="border-t border-line py-section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Dúvidas frequentes</Eyebrow>
            <h2 className="mt-5 text-balance text-display-md font-semibold text-ink">
              As perguntas que travam a decisão.
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={faq} />
          </div>
        </div>
      </section>

      <FinalCta
        tokens={[{ text: "Conheça a" }, { text: "Parceria Studio.", accent: true }]}
        body="O próximo passo é simples: uma call de 30 minutos para entender o seu negócio e mostrar como a Parceria Studio funcionaria na prática para você."
        ctaLabel="Quero conhecer a Parceria Studio"
        note="As vagas de parceria são limitadas. Novos clientes são aceitos de forma controlada para manter o padrão de entrega."
      />
    </>
  );
}
