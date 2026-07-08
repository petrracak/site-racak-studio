import Link from "next/link";

/**
 * Logo oficial da Racak Studio (arquivos SVG reais do estúdio).
 *   - variant "dark"  → wordmark de texto escuro (uso sobre fundo claro — padrão)
 *   - variant "light" → wordmark de texto branco (uso sobre fundo escuro)
 * Arquivos em /public/images/logo/ (logo-dark.svg / logo-light.svg).
 */
export default function Logo({
  variant = "dark",
  className,
  height = 26,
}: {
  variant?: "dark" | "light";
  className?: string;
  height?: number;
}) {
  const src = variant === "light" ? "/images/logo/logo-light.svg" : "/images/logo/logo-dark.svg";

  return (
    <Link
      href="/"
      aria-label="Racak Studio — página inicial"
      className={`group inline-flex items-center ${className ?? ""}`}
      data-cursor="link"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt="Racak Studio"
        style={{ height, width: "auto" }}
        className="block transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]"
        draggable={false}
      />
    </Link>
  );
}
