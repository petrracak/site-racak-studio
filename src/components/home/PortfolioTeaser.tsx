import Eyebrow from "@/components/ui/Eyebrow";
import WordsReveal from "@/components/ui/WordsReveal";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import ProjectCard from "@/components/ui/ProjectCard";
import { projects } from "@/lib/projects";
import { slideInLeft } from "@/lib/motion";

export default function PortfolioTeaser() {
  const featured = projects.slice(0, 4);

  return (
    <section className="py-section">
      <div className="shell">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Portfólio</Eyebrow>
            <WordsReveal
              as="h2"
              tokens={[{ text: "Projetos que já colocamos" }, { text: "no ar", accent: true }]}
              className="mt-5 max-w-2xl text-balance text-display-lg font-semibold text-ink"
            />
            <Reveal variants={slideInLeft} delay={0.1}>
              <p className="mt-5 max-w-xl text-lg leading-body text-ink-soft">
                Uma seleção de páginas, sites e identidades visuais que já ajudaram negócios a
                vender mais.
              </p>
            </Reveal>
          </div>
          <div className="hidden md:block">
            <Button href="/portfolio" variant="ghost">Ver todos os projetos</Button>
          </div>
        </div>

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((project, i) => (
            <ProjectCard key={project.slug} project={project} href="/portfolio" index={i} />
          ))}
        </div>

        <div className="mt-12 md:hidden">
          <Button href="/portfolio" variant="ghost">Ver todos os projetos</Button>
        </div>
      </div>
    </section>
  );
}
