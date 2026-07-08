import Hero from "@/components/home/Hero";
import Pain from "@/components/home/Pain";
import Agitation from "@/components/home/Agitation";
import Solution from "@/components/home/Solution";
import MarqueeBand from "@/components/global/MarqueeBand";
import TwoFronts from "@/components/home/TwoFronts";
import Differentiators from "@/components/home/Differentiators";
import FounderTeaser from "@/components/home/FounderTeaser";
import PartnershipTeaser from "@/components/home/PartnershipTeaser";
import PortfolioTeaser from "@/components/home/PortfolioTeaser";
import ForWhom from "@/components/global/ForWhom";
import SocialProof from "@/components/home/SocialProof";
import FinalCta from "@/components/global/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      {/*
        "Cortina": a seção seguinte sobe por cima do hero (margem negativa +
        z-index) em vez de esperar o scroll do hero terminar por completo.
        O vídeo fica fixo tocando enquanto essa seção já começa a cobri-lo.
      */}
      <div
        data-hero-cover
        className="relative z-10 -mt-[20vh] rounded-t-[2rem] bg-canvas sm:-mt-[24vh] md:rounded-t-[3rem]"
      >
        <Pain />
      </div>
      <Agitation />
      <Solution />
      <MarqueeBand />
      <TwoFronts />
      <Differentiators />
      <FounderTeaser />
      <PartnershipTeaser />
      <PortfolioTeaser />
      <ForWhom
        eyebrow="Para quem é"
        title="Para quem é a Racak Studio"
        forList={[
          "Infoprodutores, lançadores e criadores de conteúdo com produto no ar e tráfego rodando.",
          "Agências e gestores de tráfego que precisam de um parceiro de design para atender os próprios clientes.",
          "Empresas e marcas, digitais ou não, que precisam de site institucional, identidade visual ou presença visual consistente.",
          "Negócios de qualquer segmento que valorizam um parceiro de design de confiança, e não apenas um fornecedor pontual.",
        ]}
        notForList={[
          "Você ainda não sabe o que quer e precisa que o estúdio pense o posicionamento do zero.",
          "Você não tem copy pronta e depende do estúdio para criar todo o conteúdo do zero.",
          "Você muda de direção com frequência e revisa sem parar.",
          "Sua demanda é pontual e não tem continuidade. Nesse caso, o estúdio também atende por projeto avulso.",
        ]}
      />
      <SocialProof />
      <FinalCta
        tokens={[{ text: "Você chegou até aqui." }, { text: "Isso já diz muito.", accent: true }]}
        body="O próximo passo é simples: uma call de 30 minutos. Você conta sobre o seu negócio e as demandas que tem, a gente entende o contexto e envia a proposta em até 24 horas. Sem compromisso e sem pressão. Só uma conversa."
        ctaLabel="Quero agendar minha call gratuita"
        note="As vagas de parceria são limitadas. Novos clientes são aceitos de forma controlada para manter o padrão de entrega."
      />
    </>
  );
}
