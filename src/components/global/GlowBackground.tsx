/**
 * Fundo com sombra/gradiente animado (estilo dexa) para seções de destaque.
 * Usa só as duas cores do gradiente de destaque (#A900FF e #FF5379), com
 * movimento mais perceptível. `tone="dark"` para seções escuras; "light"
 * para blobs bem sutis em fundo branco.
 */
export default function GlowBackground({
  tone = "dark",
  className,
}: {
  tone?: "dark" | "light";
  className?: string;
}) {
  const opacity = tone === "dark" ? "opacity-70" : "opacity-[0.16]";
  return (
    <div className={`pointer-events-none absolute inset-0 -z-0 overflow-hidden ${className ?? ""}`} aria-hidden>
      <div
        className={`absolute -left-[12%] top-[-25%] h-[58vw] w-[58vw] rounded-full blur-[100px] ${opacity} animate-glow-drift`}
        style={{ background: "radial-gradient(circle, #A900FF 0%, transparent 62%)" }}
      />
      <div
        className={`absolute right-[-15%] top-[5%] h-[54vw] w-[54vw] rounded-full blur-[100px] ${opacity} animate-glow-drift`}
        style={{ background: "radial-gradient(circle, #FF5379 0%, transparent 62%)", animationDelay: "-4.5s" }}
      />
    </div>
  );
}
