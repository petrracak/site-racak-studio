/**
 * Logos simplificados de ferramentas (SVG inline) para os tiles temáticos do
 * bento de serviços. Reconhecíveis, mas leves — usados em tamanho pequeno,
 * flutuando ao fundo dos quadros.
 */

export function FigmaLogo({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 38 57" className={className} aria-hidden>
      <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0Z" fill="#1ABCFE" />
      <path d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0Z" fill="#0ACF83" />
      <path d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19Z" fill="#FF7262" />
      <path d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5Z" fill="#A259FF" />
    </svg>
  );
}

export function ElementorLogo({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden>
      <rect width="48" height="48" rx="24" fill="#92003B" />
      <rect x="16" y="14" width="4" height="20" fill="#fff" />
      <rect x="24" y="14" width="10" height="4" fill="#fff" />
      <rect x="24" y="22" width="10" height="4" fill="#fff" />
      <rect x="24" y="30" width="10" height="4" fill="#fff" />
    </svg>
  );
}

export function WordPressLogo({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden>
      <circle cx="24" cy="24" r="23" fill="none" stroke="#21759B" strokeWidth="2.5" />
      <path
        d="M6 24c0 7.1 4.1 13.3 10.1 16.2L7.6 16.8C6.6 19 6 21.4 6 24Zm30.2-.9c0-2.2-.8-3.7-1.5-4.9-.9-1.5-1.7-2.7-1.7-4.2 0-1.6 1.2-3.2 3-3.2h.2A17.9 17.9 0 0 0 24 6c-6.1 0-11.4 3.1-14.6 7.8h1.1c1.9 0 4.8-.2 4.8-.2 1-.1 1.1 1.4.1 1.5 0 0-1 .1-2 .2l6.5 19.4 3.9-11.8-2.8-7.6c-1-.1-1.9-.2-1.9-.2-1-.1-.9-1.6.1-1.5 0 0 3 .2 4.8.2 1.9 0 4.8-.2 4.8-.2 1-.1 1.1 1.4.1 1.5 0 0-1 .1-2 .2l6.5 19.2 1.8-6c.8-2.5 1.4-4.3 1.4-5.8Zm-11.9 2.5-5.4 15.6a18 18 0 0 0 11-.3l-.1-.3-5.5-15Zm15.8-10.4c.1.6.1 1.3.1 2 0 2-.4 4.2-1.5 7l-6 17.3A18 18 0 0 0 42 24c0-3.2-.8-6.2-2.3-8.8Z"
        fill="#21759B"
      />
    </svg>
  );
}

export function ReactLogo({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="-11.5 -10.23 23 20.46" className={className} aria-hidden>
      <circle r="2" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

export function FramerLogo({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" className={className} aria-hidden>
      <path d="M12 6h24v12H24L12 6Zm0 12h12l12 12H24v12L12 30V18Z" fill="#0055FF" />
    </svg>
  );
}
