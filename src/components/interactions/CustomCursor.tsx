"use client";

import { useEffect, useRef, useState } from "react";
import { useIsTouch, usePrefersReducedMotion } from "@/hooks/useReducedMotion";

type CursorMode = "default" | "link" | "project";

/**
 * Cursor customizado. Segue o ponteiro com lerp e reage a elementos
 * interativos via atributo data-cursor ("link" | "project").
 * Desativado em touch e com prefers-reduced-motion.
 */
export default function CustomCursor() {
  const isTouch = useIsTouch();
  const reduced = usePrefersReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  const enabled = !isTouch && !reduced;

  useEffect(() => {
    if (!enabled) return;
    document.body.classList.add("has-custom-cursor");

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ring = { x: pos.x, y: pos.y };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!visible) setVisible(true);

      const target = (e.target as HTMLElement)?.closest<HTMLElement>("[data-cursor]");
      if (target) {
        const m = (target.dataset.cursor as CursorMode) || "link";
        setMode(m);
        setLabel(target.dataset.cursorLabel || "");
      } else {
        setMode("default");
        setLabel("");
      }
    };

    const render = () => {
      ring.x += (pos.x - ring.x) * 0.18;
      ring.y += (pos.y - ring.y) * 0.18;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    const onLeave = () => setVisible(false);
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.body.classList.remove("has-custom-cursor");
    };
  }, [enabled, visible]);

  if (!enabled) return null;

  const isProject = mode === "project";
  const isLink = mode === "link";

  return (
    <div className="pointer-events-none fixed inset-0 z-[120]" aria-hidden>
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full bg-ink transition-opacity duration-200"
        style={{ opacity: visible && !isProject ? 1 : 0 }}
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full transition-[width,height,background-color,opacity] duration-300 ease-out-expo"
        style={{
          opacity: visible ? 1 : 0,
          width: isProject ? 92 : isLink ? 52 : 34,
          height: isProject ? 92 : isLink ? 52 : 34,
          backgroundColor: isProject ? "#0A0A0B" : "transparent",
          border: isProject ? "none" : "1px solid rgba(10,10,11,0.35)",
        }}
      >
        {isProject && (
          <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-canvas">
            {label || "Ver"}
          </span>
        )}
      </div>
    </div>
  );
}
