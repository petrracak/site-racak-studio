import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import WordsReveal, { type Token } from "@/components/ui/WordsReveal";
import LineAccent from "@/components/global/LineAccent";
import { blurFade } from "@/lib/motion";

/** Seção "Como trabalhamos" reutilizada em Design e Webdesign. */
export default function HowWeWork({ tokens, body }: { tokens: Token[]; body: string }) {
  return (
    <section className="relative overflow-hidden border-t border-line py-section">
      <LineAccent side="left" className="left-0" />
      <div className="shell relative grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>Como trabalhamos</Eyebrow>
        </div>
        <div className="lg:col-span-8">
          <WordsReveal
            as="h2"
            tokens={tokens}
            className="text-balance text-display-md font-semibold text-ink"
          />
          <Reveal variants={blurFade} delay={0.15}>
            <p className="mt-8 max-w-2xl text-lg leading-body text-ink-soft">{body}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
