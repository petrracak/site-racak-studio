import type { Metadata } from "next";
import PageHero from "@/components/global/PageHero";
import Accordion, { type AccordionItem } from "@/components/ui/Accordion";
import Eyebrow from "@/components/ui/Eyebrow";
import FinalCta from "@/components/global/FinalCta";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "As perguntas mais comuns de quem está pensando em contratar a Racak Studio: serviços, projeto avulso, parceria mensal, prazos, revisões e pagamento.",
};

const faq: AccordionItem[] = [
  { question: "A Racak Studio atende só infoprodutores?", answer: "Não. Infoprodutores e lançadores são o público que mais atendemos até hoje, mas também trabalhamos com agências, negócios digitais e empresas de qualquer segmento que precisem de site institucional, identidade visual ou design gráfico contínuo." },
  { question: "Qual a diferença entre projeto avulso e Parceria Studio?", answer: "Projeto avulso é uma entrega única, com prazo e valor fechados para aquele escopo específico. A Parceria Studio é um contrato mensal com acesso contínuo ao estúdio, pensado para quem tem demanda recorrente de design todo mês." },
  { question: "Preciso fechar parceria mensal para trabalhar com vocês?", answer: "Não. Você pode contratar um projeto avulso, como uma landing page, um pack de criativos ou uma identidade visual, sem nenhum compromisso de continuidade." },
  { question: "Quanto custa um projeto avulso?", answer: "O valor varia conforme o tipo de serviço e o escopo do projeto. As faixas de investimento são apresentadas na proposta, depois de entendermos exatamente o que você precisa." },
  { question: "Quanto tempo leva para receber uma entrega?", answer: "O prazo depende do tipo de projeto e do escopo definido no briefing. Esse prazo fica claro já na proposta, antes do início da produção." },
  { question: "Como funcionam as revisões?", answer: "Cada entrega inclui rodadas de revisão combinadas previamente. Ajustes fora do escopo original ou solicitados depois da aprovação final são tratados como uma nova demanda." },
  { question: "Como é feito o pagamento?", answer: "Projetos avulsos costumam ter uma entrada no início e o restante na entrega final. Parcerias mensais têm uma data fixa de cobrança, combinada em contrato. Os detalhes de cada formato são sempre alinhados na proposta." },
  { question: "Como começo a trabalhar com a Racak Studio?", answer: "O primeiro passo é entrar em contato contando sobre o seu negócio e a demanda que você tem hoje. A partir disso, alinhamos o melhor formato para o seu momento, avulso ou parceria, e enviamos a proposta." },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        tokens={[{ text: "Antes de qualquer coisa, vamos esclarecer o" }, { text: "básico.", accent: true }]}
        subheadline="Reunimos aqui as perguntas mais comuns de quem está pensando em contratar a Racak Studio. Se a sua dúvida for sobre o modelo de parceria mensal, ela está detalhada na página da Parceria Studio."
      />

      <section className="py-section">
        <div className="shell grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Eyebrow>Dúvidas gerais</Eyebrow>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={faq} />
          </div>
        </div>
      </section>

      <FinalCta
        tokens={[{ text: "Ainda com" }, { text: "dúvidas?", accent: true }]}
        body="Se a sua pergunta não estiver aqui, fale direto com a gente. Respondemos em até 24 horas."
        ctaLabel="Quero falar com a Racak Studio"
      />
    </>
  );
}
