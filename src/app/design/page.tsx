import type { Metadata } from "next";
import { Palette, Megaphone, LayoutGrid, Image as ImageIcon, Rocket, GraduationCap } from "lucide-react";
import PageHero from "@/components/global/PageHero";
import ServiceBento, { type Service } from "@/components/services/ServiceBento";
import HowWeWork from "@/components/services/HowWeWork";
import FinalCta from "@/components/global/FinalCta";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Design",
  description:
    "Identidade visual, brandbook, criativos para tráfego, posts, thumbnails, materiais de lançamento e área de membros. Design gráfico estratégico da Racak Studio.",
};

const ic = "h-6 w-6";
const services: Service[] = [
  { icon: <Palette className={ic} strokeWidth={1.5} />, title: "Identidade Visual e Brandbook", text: "Sua marca com uma identidade visual clara e aplicável em qualquer ponto de contato: logo, paleta de cores, tipografia e um manual de marca que orienta qualquer peça futura, mesmo produzida por outra pessoa da sua equipe." },
  { icon: <Megaphone className={ic} strokeWidth={1.5} />, title: "Criativos para tráfego pago", text: "Anúncios pensados para performance, não apenas para estética, testados e ajustados para reduzir o custo por lead sem perder identidade." },
  { icon: <LayoutGrid className={ic} strokeWidth={1.5} />, title: "Posts e Carrosséis", text: "Conteúdo para redes sociais com consistência visual e propósito estratégico em cada peça, seja para educar, vender ou construir autoridade." },
  { icon: <ImageIcon className={ic} strokeWidth={1.5} />, title: "Thumbnails", text: "Capas pensadas para aumentar o CTR de vídeos, aulas e conteúdos, sem abrir mão da identidade da marca." },
  { icon: <Rocket className={ic} strokeWidth={1.5} />, title: "Materiais de lançamento", text: "Tudo que um lançamento precisa visualmente: contagem regressiva, banners, certificados, materiais de evento e peças de apoio para cada etapa do funil." },
  { icon: <GraduationCap className={ic} strokeWidth={1.5} />, title: "Área de membros", text: "Design da experiência dentro da plataforma de curso ou produto digital, com a identidade visual da marca aplicada a cada tela que o aluno acessa." },
];

export default function DesignPage() {
  return (
    <>
      <PageHero
        eyebrow="Design"
        tokens={[
          { text: "Design que" },
          { text: "comunica", accent: true },
          { text: "antes mesmo do cliente ler uma linha." },
        ]}
        subheadline="Identidade visual, criativos, posts e todo o material que a sua marca precisa para se apresentar com consistência em qualquer ponto de contato."
      />

      <section className="py-section">
        <div className="shell">
          <Reveal>
            <Eyebrow>Serviços de Design</Eyebrow>
          </Reveal>
          <div className="mt-12">
            <ServiceBento services={services} theme="design" />
          </div>
        </div>
      </section>

      <HowWeWork
        tokens={[
          { text: "Cada peça passa pelo mesmo" },
          { text: "cuidado.", accent: true },
        ]}
        body="Cada peça de design passa pelo mesmo cuidado: entender o objetivo antes de abrir o Figma, produzir com atenção total (sem competir com outras demandas na fila) e entregar dentro do prazo combinado, com até duas rodadas de revisão inclusas."
      />

      <FinalCta
        tokens={[{ text: "Quero um estúdio de design" }, { text: "parceiro.", accent: true }]}
        body="Prefere começar com um projeto avulso antes de fechar parceria mensal? Também temos essa opção. Fale com a gente e vamos entender o melhor caminho para o seu momento."
        ctaLabel="Quero um estúdio de design parceiro"
      />
    </>
  );
}
