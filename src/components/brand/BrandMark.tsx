/**
 * Marca gráfica oficial da Racak Studio (o "asterisco"), a partir do SVG real
 * enviado pelo estúdio (ÍCONE COLORIDO). Temável via `tone`:
 *   - "gradient" (padrão): gradiente oficial #A900FF → #FF5379 → #FEB012
 *   - "white" / "black": versões sólidas para fundos escuros/claros
 *   - "current": herda currentColor (para chips/ícones)
 *
 * O gradiente é definido UMA vez globalmente (BrandGradientDef, no layout) e
 * referenciado por id fixo — evita ids não-determinísticos (hydration mismatch).
 */

// Path oficial do ícone (viewBox 0 0 675 675).
const ICON_PATH =
  "M320.861 264.046L251.717 219.51L209.294 23.35L317.388 0L361.019 201.746L320.861 264.096V264.046ZM416.274 457.136L353.873 416.928L309.337 486.072L350.149 674.733L458.243 651.383L416.274 457.136ZM218.604 422.765L110.409 590.643L203.356 650.578L309.337 486.122L292.176 406.863L218.554 422.765H218.604ZM471.428 30.4455L361.019 201.695L376.921 275.318L456.18 258.208L564.375 90.3301L471.428 30.4455ZM87.2604 113.529L27.3255 206.476L195.153 314.671L268.827 298.718L251.717 219.51L87.2604 113.529ZM479.53 366.353L400.271 383.463L416.223 457.186L587.473 567.545L647.408 474.598L479.53 366.403V366.353ZM0 356.842L23.35 464.936L218.554 422.715L260.926 356.993L195.153 314.621L0 356.842ZM651.383 216.037L456.18 258.259L413.808 323.981L479.53 366.353L674.733 324.132L651.383 216.037Z";

export const BRAND_GRADIENT_ID = "rk-brand-mark-gradient";

/** Definição global do gradiente da marca. Renderizada uma vez no layout. */
export function BrandGradientDef() {
  return (
    <svg width="0" height="0" aria-hidden focusable="false" style={{ position: "absolute" }}>
      <defs>
        <linearGradient id={BRAND_GRADIENT_ID} x1="0" y1="337.367" x2="674.784" y2="337.367" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A900FF" />
          <stop offset="0.5" stopColor="#FF5379" />
          <stop offset="1" stopColor="#FEB012" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function BrandMark({
  size = 40,
  className,
  title = "Racak Studio",
  tone = "gradient",
}: {
  size?: number;
  className?: string;
  title?: string;
  tone?: "gradient" | "white" | "black" | "current";
}) {
  const fill =
    tone === "gradient"
      ? `url(#${BRAND_GRADIENT_ID})`
      : tone === "white"
        ? "#FFFFFF"
        : tone === "black"
          ? "#0A0A0B"
          : "currentColor";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 675 675"
      role="img"
      aria-label={title || undefined}
      aria-hidden={title ? undefined : true}
      className={className}
    >
      {title && <title>{title}</title>}
      <path d={ICON_PATH} fill={fill} />
    </svg>
  );
}
