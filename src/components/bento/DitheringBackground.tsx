"use client";

import { useEffect, useState } from "react";
import { Dithering } from "@paper-design/shaders-react";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";

/**
 * Fundo com shader de "dithering" (Paper Shaders / WebGL), adaptado às duas
 * cores da marca Racak Studio. Fluxo animado de ruído dithered entre um roxo
 * escuro (base) e o rosa da marca. Só monta no cliente (WebGL).
 * Respeita prefers-reduced-motion: reduz a velocidade a ~0 (quase estático).
 */
export default function DitheringBackground({ className }: { className?: string }) {
  const [mounted, setMounted] = useState(false);
  const reduced = usePrefersReducedMotion();
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className={`absolute inset-0 ${className ?? ""}`} aria-hidden>
      <Dithering
        style={{ width: "100%", height: "100%" }}
        colorBack="#170526"
        colorFront="#FF5379"
        shape="warp"
        type="4x4"
        size={2}
        scale={0.9}
        speed={reduced ? 0 : 0.6}
      />
      {/* Toque da segunda cor da marca (roxo) + leve escurecimento para leitura */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 120% at 15% 30%, rgba(169,0,255,0.45), transparent 55%), linear-gradient(90deg, rgba(10,3,18,0.55), rgba(10,3,18,0.15))",
        }}
      />
    </div>
  );
}
