import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import WordsReveal from "@/components/ui/WordsReveal";
import GlowBackground from "@/components/global/GlowBackground";
import { blurFade, fadeIn, scaleIn } from "@/lib/motion";
import type { Token } from "@/components/ui/WordsReveal";

/** Bloco de encerramento — seção escura com sombra gradiente animada. */
export default function FinalCta({
  tokens,
  body,
  ctaLabel,
  ctaHref = "/contato",
  note,
}: {
  tokens: Token[];
  body?: string;
  ctaLabel: string;
  ctaHref?: string;
  note?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-[#0A0A0B] py-section text-white">
      <GlowBackground tone="dark" />
      <div className="shell relative z-10 text-center">
        <WordsReveal
          as="h2"
          tokens={tokens}
          className="mx-auto max-w-4xl text-balance text-display-lg font-semibold text-white"
        />
        {body && (
          <Reveal variants={blurFade} delay={0.1}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-body text-white/70">{body}</p>
          </Reveal>
        )}
        <Reveal variants={scaleIn} delay={0.2}>
          <div className="mt-10 flex justify-center">
            <Button href={ctaHref}>{ctaLabel}</Button>
          </div>
        </Reveal>
        {note && (
          <Reveal variants={fadeIn} delay={0.35}>
            <p className="mx-auto mt-6 max-w-md text-sm text-white/50">{note}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
