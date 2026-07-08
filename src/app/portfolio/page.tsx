import type { Metadata } from "next";
import PageHero from "@/components/global/PageHero";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import FinalCta from "@/components/global/FinalCta";

export const metadata: Metadata = {
  title: "Portfólio",
  description:
    "Cada projeto aqui resolveu um problema visual real de um negócio real. Páginas, sites e identidades visuais produzidas pela Racak Studio.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfólio"
        tokens={[{ text: "Cada projeto resolveu um problema visual" }, { text: "real.", accent: true }]}
        subheadline="Cada projeto aqui resolveu um problema visual real de um negócio real."
      />

      <section className="py-section">
        <div className="shell">
          <PortfolioGrid />
        </div>
      </section>

      <FinalCta
        tokens={[{ text: "Seu projeto pode ser o" }, { text: "próximo.", accent: true }]}
        ctaLabel="Quero falar com a Racak Studio"
      />
    </>
  );
}
