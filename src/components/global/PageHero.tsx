import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import WordsReveal, { type Token } from "@/components/ui/WordsReveal";
import { blurFade, fadeIn } from "@/lib/motion";

/** Hero padrão das páginas internas (Design, Webdesign, Parceria, etc). */
export default function PageHero({
  eyebrow,
  tokens,
  subheadline,
  children,
}: {
  eyebrow: string;
  tokens: Token[];
  subheadline?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative border-b border-line pb-section-sm pt-40 md:pt-52">
      <div className="shell">
        <Reveal variants={fadeIn}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <WordsReveal
          as="h1"
          tokens={tokens}
          className="mt-6 max-w-5xl text-balance text-display-xl font-semibold text-ink"
        />
        {subheadline && (
          <Reveal variants={blurFade} delay={0.15}>
            <p className="mt-8 max-w-2xl text-xl leading-body text-ink-soft">{subheadline}</p>
          </Reveal>
        )}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
