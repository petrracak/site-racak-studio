"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePrefersReducedMotion } from "@/hooks/useReducedMotion";
import BrandMark from "@/components/brand/BrandMark";

/**
 * Marquee horizontal contínuo. A velocidade reage sutilmente à velocidade do
 * scroll (acelera e inverte direção) via GSAP ScrollTrigger.
 */
export default function Marquee({
  items,
  className,
  baseSpeed = 0.6,
  separator,
}: {
  items: string[];
  className?: string;
  baseSpeed?: number;
  separator?: ReactNode;
}) {
  const sep = separator ?? <BrandMark size={22} title="" className="animate-spin-slow" />;
  const trackRef = useRef<HTMLDivElement>(null);
  const speedRef = useRef(1);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const track = trackRef.current;
    if (!track) return;

    let x = 0;
    let dir = -1;
    const half = track.scrollWidth / 2;

    const tick = () => {
      x += baseSpeed * dir * speedRef.current;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      track.style.transform = `translate3d(${x}px,0,0)`;
    };
    gsap.ticker.add(tick);

    const st = ScrollTrigger.create({
      onUpdate: (self) => {
        dir = self.direction === 1 ? -1 : 1;
        const v = Math.min(Math.abs(self.getVelocity() / 220), 6);
        gsap.to(speedRef, { current: 1 + v, duration: 0.3, overwrite: true });
        gsap.to(speedRef, { current: 1, duration: 0.9, delay: 0.15, overwrite: "auto" });
      },
    });

    return () => {
      gsap.ticker.remove(tick);
      st.kill();
    };
  }, [reduced, baseSpeed]);

  const content = (
    <div className="flex items-center gap-8">
      {items.map((item, i) => (
        <span key={i} className="inline-flex items-center gap-8 whitespace-nowrap">
          <span>{item}</span>
          <span className="inline-flex shrink-0 items-center" aria-hidden>
            {sep}
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`overflow-hidden ${className ?? ""}`} aria-hidden>
      <div ref={trackRef} className="flex w-max items-center gap-8 will-change-transform">
        {content}
        {content}
      </div>
    </div>
  );
}
