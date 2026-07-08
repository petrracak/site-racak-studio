import Marquee from "@/components/ui/Marquee";

const words = [
  "Páginas de Vendas",
  "Identidade Visual",
  "Sites",
  "Criativos",
  "Lançamentos",
  "Landing Pages",
  "Brandbook",
  "Funis",
];

/** Faixa de marquee com o posicionamento da marca. */
export default function MarqueeBand() {
  return (
    <section className="border-y border-line py-6 md:py-8" aria-label="Posicionamento da Racak Studio">
      <Marquee
        items={words}
        className="text-2xl font-medium tracking-tightest text-ink md:text-4xl"
      />
    </section>
  );
}
