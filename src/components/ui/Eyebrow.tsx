/** Label de seção (assinatura tipográfica com marcador colorido). */
export default function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`eyebrow ${className ?? ""}`}>
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-gradient" aria-hidden />
      {children}
    </span>
  );
}
