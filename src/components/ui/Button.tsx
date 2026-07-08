import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import BrandMark from "@/components/brand/BrandMark";

type Variant = "primary" | "ghost" | "ghost-light";
type Icon = "arrow" | "down" | "none";

function Inner({
  children,
  icon = "arrow",
  variant,
}: {
  children: React.ReactNode;
  icon?: Icon;
  variant: Variant;
}) {
  return (
    <>
      {/* Camada de gradiente animado do botão primário */}
      {variant === "primary" && (
        <span
          aria-hidden
          className="absolute inset-0 -z-10 animate-gradient-shift bg-[linear-gradient(110deg,#AC04F9,#F84C85,#FE794F,#FDAD14,#F84C85,#AC04F9)] bg-[length:200%_200%]"
        />
      )}
      {/* Ícone da logo animado (gira no hover) — só no CTA principal */}
      {variant === "primary" && (
        <BrandMark
          size={18}
          title=""
          tone="white"
          className="transition-transform duration-700 ease-out-expo group-hover:rotate-[144deg]"
        />
      )}
      <span className="relative">{children}</span>
      {icon === "arrow" && (
        <ArrowRight className="h-[18px] w-[18px] transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
      )}
      {icon === "down" && (
        <ArrowDown className="h-[18px] w-[18px] transition-transform duration-300 ease-out-expo group-hover:translate-y-1" />
      )}
    </>
  );
}

/**
 * CTA maior e mais trabalhado.
 * - primary: pílula com gradiente animado da marca + ícone da logo girando + glow no hover.
 * - ghost / ghost-light: pílula com borda, sem ícone da logo (reservado ao CTA principal).
 */
export default function Button({
  children,
  href,
  variant = "primary",
  icon = "arrow",
  className,
  onClick,
  type,
}: {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  icon?: Icon;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const base =
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-4 text-[15px] font-medium tracking-tightest transition-[transform,box-shadow] duration-300 ease-out-expo";
  const styles: Record<Variant, string> = {
    primary:
      "text-white shadow-[0_10px_40px_-12px_rgba(172,4,249,0.55)] hover:shadow-[0_18px_60px_-12px_rgba(248,76,133,0.6)]",
    ghost: "border border-line text-ink hover:border-ink hover:bg-[#fafafa]",
    "ghost-light": "border border-white/30 text-white hover:border-white/70 hover:bg-white/10",
  };
  const cls = `${base} ${styles[variant]} ${className ?? ""}`;
  const external = href?.startsWith("http") || href?.startsWith("mailto") || href?.startsWith("#");

  const el = href ? (
    external ? (
      <a href={href} className={cls} data-cursor="link">
        <Inner icon={icon} variant={variant}>{children}</Inner>
      </a>
    ) : (
      <Link href={href} className={cls} data-cursor="link">
        <Inner icon={icon} variant={variant}>{children}</Inner>
      </Link>
    )
  ) : (
    <button type={type ?? "button"} onClick={onClick} className={cls} data-cursor="link">
      <Inner icon={icon} variant={variant}>{children}</Inner>
    </button>
  );

  return el;
}
