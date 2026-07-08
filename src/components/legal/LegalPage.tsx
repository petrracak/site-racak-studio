import Eyebrow from "@/components/ui/Eyebrow";
import { company } from "@/lib/nav";

export type LegalSection = { heading: string; paragraphs: string[] };

/** Layout editorial simples para Termos de Uso e Política de Privacidade. */
export default function LegalPage({
  eyebrow,
  title,
  sections,
}: {
  eyebrow: string;
  title: string;
  sections: LegalSection[];
}) {
  return (
    <article className="pb-section pt-40 md:pt-52">
      <div className="shell max-w-3xl">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-5 text-display-md font-semibold tracking-tightest text-ink">{title}</h1>

        <div className="mt-8 rounded-2xl border border-line bg-[#fafafa] p-5 text-sm leading-body text-ink-muted">
          <strong className="font-medium text-ink-soft">Modelo inicial.</strong> Este texto é um
          modelo base e deve ser revisado por um profissional jurídico antes da publicação final.
          Identidade: {company.legalName}, CNPJ {company.cnpj}.
        </div>

        <div className="mt-12 space-y-12">
          {sections.map((section, i) => (
            <section key={i}>
              <h2 className="text-xl font-medium text-ink">
                <span className="mr-3 text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-body text-ink-soft">
                {section.paragraphs.map((p, j) => (
                  <p key={j}>{p}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
