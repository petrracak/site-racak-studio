"use client";

import { useEffect, useRef } from "react";
import Button from "@/components/ui/Button";
import WordsReveal from "@/components/ui/WordsReveal";
import Typewriter from "@/components/ui/Typewriter";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Hero da logo 3D com scrub SUAVE via sequência de imagens em <canvas>.
 * Em vez de "seekar" um vídeo a cada scroll (o que engasga por causa da
 * decodificação), pré-carregamos os frames como imagens e desenhamos o frame
 * certo no canvas conforme o scroll — zero decodificação, movimento liso.
 * Um lerp suaviza ainda mais a montagem da logo.
 *
 * A seção seguinte (ver app/page.tsx) sobe por cima deste hero com margem
 * negativa, como uma cortina — assim o vídeo fica "fixo" tocando por pouco
 * tempo e a 2ª seção já começa a cobri-lo, em vez de segurar a tela parada
 * até o fim do scroll do hero.
 *
 * Frames: /public/hero-frames/f-001.jpg ... f-120.jpg (extraídos do MP4 do estúdio).
 * Para trocar a animação: substitua os frames na pasta e ajuste FRAME_COUNT.
 */
const FRAME_COUNT = 120;
const framePath = (i: number) => `/hero-frames/f-${String(i).padStart(3, "0")}.jpg`;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!section || !canvas || !ctx) return;

    // Pré-carrega os frames.
    const images: HTMLImageElement[] = [];
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      img.src = framePath(i);
      images[i - 1] = img;
    }
    images[0].onload = () => draw(images[0]);

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let curP = 0;
    let lastIdx = -1;

    const draw = (img?: HTMLImageElement) => {
      if (!img || !img.complete || !img.naturalWidth) return;
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cw, ch);
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      lastIdx = -1; // força redraw
      draw(images[Math.max(0, lastIdx)]);
    };

    const render = () => {
      const rect = section.getBoundingClientRect();
      const range = section.offsetHeight - window.innerHeight;
      const targetP = range > 0 ? Math.min(Math.max(-rect.top / range, 0), 1) : 0;

      // Lerp: a montagem da logo desliza suavemente atrás do scroll.
      curP += (targetP - curP) * (reduced ? 1 : 0.12);
      const useP = reduced ? 1 : curP;

      const vp = Math.min(useP / 0.9, 1); // animação completa próximo do fim do pin
      const idx = Math.min(FRAME_COUNT - 1, Math.max(0, Math.round(vp * (FRAME_COUNT - 1))));
      if (idx !== lastIdx) {
        lastIdx = idx;
        draw(images[idx]);
      }

      const tf = Math.min(useP / 0.2, 1);
      if (textRef.current) {
        textRef.current.style.opacity = String(1 - tf);
        textRef.current.style.transform = reduced ? "none" : `translateY(${-36 * tf}px)`;
      }
      // A sombra de legibilidade some junto com o texto (mesmo ritmo de fade).
      if (shadowRef.current) {
        shadowRef.current.style.opacity = String(1 - tf);
      }
    };

    let raf = 0;
    const loop = () => {
      render();
      raf = requestAnimationFrame(loop);
    };
    resize();
    raf = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [reduced]);

  return (
    <section ref={sectionRef} data-hero-video className="relative h-[125vh] bg-black">
      <div
        className="sticky top-0 h-[100svh] w-full overflow-hidden bg-black bg-cover bg-center"
        style={{ backgroundImage: "url(/hero-frames/f-001.jpg)" }}
      >
        {/* Sequência de frames desenhada no canvas (scrub suave) */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label="Animação 3D da logo da Racak Studio"
        />

        {/* Sombra de legibilidade atrás do texto — some junto com ele no scroll */}
        <div
          ref={shadowRef}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[75%] bg-gradient-to-t from-black/90 from-0% via-black/55 via-45% to-transparent to-100% will-change-[opacity] sm:h-[65%]"
          aria-hidden
        />

        {/* Textos centralizados na base (compactos, para o vídeo ficar em evidência) */}
        <div ref={textRef} className="absolute inset-x-0 bottom-0 pb-[clamp(2rem,5vh,4rem)] will-change-[opacity,transform]">
          <div className="shell text-center">
            <div className="flex justify-center">
              <span className="eyebrow text-white/60">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand-gradient" aria-hidden />
                <Typewriter text="Estúdio de design estratégico & webdesign" />
              </span>
            </div>

            <WordsReveal
              as="h1"
              tokens={[
                { text: "Design e webdesign que fazem o seu negócio" },
                { text: "vender mais.", accent: true },
              ]}
              className="mx-auto mt-4 max-w-[24ch] text-balance text-display-md font-semibold text-white"
            />

            <p className="mx-auto mt-5 max-w-xl text-base leading-body text-white/60">
              O estúdio parceiro de quem precisa de design estratégico, entrega consistente e um
              time que entende o resultado.
            </p>

            <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <Button href="/contato">Quero um estúdio parceiro</Button>
              <Button href="#como-funciona" variant="ghost-light" icon="down">
                Ver como funciona
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
