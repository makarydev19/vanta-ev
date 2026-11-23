import Image from "next/image";
import type { ComponentType, ReactNode } from "react";
import type { MediaSlot } from "@/types/content";
import { HudCorners } from "@/components/fx/HudCorners";
import { AeroWingVisual } from "@/components/visuals/AeroWingVisual";
import { LightLineVisual } from "@/components/visuals/LightLineVisual";
import { ExoskeletonVisual } from "@/components/visuals/ExoskeletonVisual";
import { WheelVisual } from "@/components/visuals/WheelVisual";
import { InteriorWireframe } from "@/components/visuals/InteriorWireframe";

/** Registry of generated SVG visuals addressable from src/content/media.ts */
const VISUALS: Record<string, ComponentType<{ title: string }>> = {
  AeroWingVisual,
  LightLineVisual,
  ExoskeletonVisual,
  WheelVisual,
  InteriorWireframe,
};

type Props = {
  media: MediaSlot;
  className?: string;
  corners?: boolean;
  /** Override the aspect ratio (e.g. responsive classes); defaults to media.aspect */
  aspectClassName?: string;
};

/**
 * Framed media slot (§4). Renders next/image or <video> when the slot has a
 * src, otherwise the named SVG visual. Hook: [data-media-frame].
 */
export function MediaFrame({ media, className = "", corners = true, aspectClassName }: Props) {
  const Visual = media.component ? VISUALS[media.component] : undefined;
  let content: ReactNode = null;

  if (media.kind === "image" && media.src) {
    content = <Image src={media.src} alt={media.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />;
  } else if (media.kind === "video" && media.src) {
    content = (
      <video src={media.src} autoPlay muted loop playsInline aria-label={media.alt} className="h-full w-full object-cover" />
    );
  } else if (Visual) {
    content = <Visual title={media.alt} />;
  }

  return (
    <div
      data-media-frame=""
      className={`relative overflow-hidden border border-line bg-panel ${aspectClassName ?? ""} ${className}`}
      style={aspectClassName ? undefined : { aspectRatio: media.aspect }}
    >
      <div className="absolute inset-0">{content}</div>
      {corners && <HudCorners inset={12} />}
    </div>
  );
}
