import type { Metadata } from "next";
import { Globe, ShoppingCart, MousePointer2, PlayCircle, Filter } from "lucide-react";
import PageHero from "@/components/global/PageHero";
import ServiceBento, { type Service } from "@/components/services/ServiceBento";
import HowWeWork from "@/components/services/HowWeWork";
import FinalCta from "@/components/global/FinalCta";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Webdesign",
  description:
    "Sites institucionais, páginas de vendas, páginas de captura, VSL e funis de lançamento construídos para converter. Webdesign estratégico da Racak Studio.",
};

const ic = "h-6 w-6";
const services: Service[] = [
  { icon: <Globe className={ic} strokeWidth={1.5} />, title: "Sites institucionais", text: "Para empresas de qualquer segmento que precisam de presença digital profissional, com estrutura pensada para gerar contato, credibilidade e a primeira boa impressão sobre o negócio." },
  { icon: <ShoppingCart className={ic} strokeWidth={1.5} />, title: "Páginas de vendas", text: "Página de vendas longa, construída com hierarquia visual, fluxo de leitura e um CTA estratégico em cada bloco. Não é template, é solução pensada para a sua oferta." },
  { icon: <MousePointer2 className={ic} strokeWidth={1.5} />, title: "Páginas de captura", text: "Captura de leads com foco em conversão, feitas para campanhas, iscas digitais e o início de qualquer funil." },
  { icon: <PlayCircle className={ic} strokeWidth={1.5} />, title: "Páginas de obrigado e VSL", text: "Páginas complementares que fecham a experiência do funil com a mesma atenção estratégica das demais, incluindo páginas com vídeo de vendas (VSL) construídas para não competir com o próprio vídeo." },
  { icon: <Filter className={ic} strokeWidth={1.5} />, title: "Funis de lançamento", text: "Captura, vendas e obrigado com consistência visual em cada etapa, pensados para acompanhar o ritmo e a pressão de prazo de um lançamento real." },
];

export default function WebdesignPage() {
  return (
    <>
      <PageHero
        eyebrow="Webdesign"
        tokens={[
          { text: "Páginas e sites pensados para" },
          { text: "converter,", accent: true },
          { text: "não só para ficar bonitos." },
        ]}
        subheadline="De sites institucionais a funis completos de lançamento, cada página é construída com hierarquia visual, fluxo de leitura e um único objetivo claro."
      />

      <section className="py-section">
        <div className="shell">
          <Reveal>
            <Eyebrow>Serviços de Webdesign</Eyebrow>
          </Reveal>
          <div className="mt-12">
            <ServiceBento services={services} theme="webdesign" />
          </div>
        </div>
      </section>

      <HowWeWork
        tokens={[
          { text: "Toda página começa pelo" },
          { text: "objetivo.", accent: true },
        ]}
        body="Toda página começa pelo objetivo: capturar, vender ou informar. A partir disso, definimos estrutura, hierarquia e CTA antes de qualquer decisão visual. O resultado é uma página que comunica com intenção, não só com estética."
      />

      <FinalCta
        tokens={[{ text: "Quero uma página ou site que" }, { text: "converte.", accent: true }]}
        ctaLabel="Quero uma página ou site que converte"
      />
    </>
  );
}
