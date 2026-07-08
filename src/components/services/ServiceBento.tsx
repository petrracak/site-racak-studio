"use client";

import type { ReactNode } from "react";
import BentoCard from "@/components/bento/BentoCard";
import { TileCode, TileTools, TileScribble, TilePalette, TileDots } from "@/components/bento/tiles";

export type Service = {
  title: string;
  text: string;
  icon: ReactNode; // elemento já renderizado (serializável server -> client)
};

type Media = "code" | "tools" | "scribble" | "palette" | "dots" | "none";

const mediaMap: Record<Media, ReactNode> = {
  code: <TileCode />,
  tools: <TileTools />,
  scribble: <TileScribble />,
  palette: <TilePalette />,
  dots: <TileDots />,
  none: null,
};

/**
 * Layout de bento por tema. Cada índice ganha um tamanho (col-span) e uma mídia
 * temática. Reflui para 1 coluna no mobile.
 */
const layouts: Record<"design" | "webdesign", { span: string; tall?: boolean; media: Media }[]> = {
  design: [
    { span: "md:col-span-4", tall: true, media: "palette" },
    { span: "md:col-span-2", media: "dots" },
    { span: "md:col-span-2", media: "none" },
    { span: "md:col-span-2", media: "none" },
    { span: "md:col-span-2", media: "dots" },
    { span: "md:col-span-6", media: "scribble" },
  ],
  webdesign: [
    { span: "md:col-span-3", tall: true, media: "code" },
    { span: "md:col-span-3", tall: true, media: "tools" },
    { span: "md:col-span-2", media: "dots" },
    { span: "md:col-span-2", media: "none" },
    { span: "md:col-span-2", media: "dots" },
  ],
};

export default function ServiceBento({
  services,
  theme,
}: {
  services: Service[];
  theme: "design" | "webdesign";
}) {
  const layout = layouts[theme];

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-6">
      {services.map((service, i) => {
        const cfg = layout[i] ?? { span: "md:col-span-2", media: "none" as Media };
        return (
          <BentoCard
            key={i}
            index={i}
            media={mediaMap[cfg.media]}
            className={`${cfg.span} ${cfg.tall ? "min-h-[300px]" : "min-h-[220px]"} p-8 md:p-9`}
          >
            <div className="flex items-start justify-between">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-[#f5f5f6] text-ink transition-colors duration-500 group-hover:bg-brand-gradient group-hover:text-canvas">
                {service.icon}
              </span>
              <span className="text-2xl font-semibold tracking-tightest text-ink-faint">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <div className="mt-auto pt-8">
              <h3 className="text-2xl font-medium text-ink">{service.title}</h3>
              <p className="mt-3 max-w-md text-base leading-body text-ink-soft">{service.text}</p>
            </div>
          </BentoCard>
        );
      })}
    </div>
  );
}
