import BrandMark from "@/components/brand/BrandMark";

/**
 * Placeholder de imagem com superfície de gradiente sutil da paleta + label
 * discreto indicando o que deve entrar ali. Quando a imagem real chegar, basta
 * trocar por <Image src="/images/<pasta>/<arquivo>" /> na seção correspondente.
 *
 * `label` deve dizer exatamente qual asset vai ali (ex: "Imagem: Hero Home").
 */
export default function ImagePlaceholder({
  label,
  aspect = "aspect-[4/3]",
  className,
  rounded = "rounded-2xl",
}: {
  label: string;
  aspect?: string;
  className?: string;
  rounded?: string;
}) {
  return (
    <div
      className={`placeholder-surface relative isolate flex ${aspect} w-full items-center justify-center overflow-hidden border border-line ${rounded} ${className ?? ""}`}
      role="img"
      aria-label={label}
    >
      <BrandMark size={64} className="opacity-30 animate-spin-slow" title="" />
      <span className="absolute left-4 top-4 rounded-full border border-line/80 bg-canvas/70 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted backdrop-blur">
        {label}
      </span>
    </div>
  );
}
