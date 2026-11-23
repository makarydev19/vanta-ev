import type { MediaSlot } from "@/types/content";

/**
 * Media registry — the single place to swap generated SVG visuals for real
 * photography or video. Set `kind: "image" | "video"` and a `src` (local file in
 * /public) and MediaFrame renders next/image or <video> instead of the SVG.
 */
export const media = {
  hero: {
    kind: "svg",
    component: "CarSilhouette",
    alt: "Side profile of the VANTA UMBRA",
    aspect: "1600 / 560",
  },
  aero: {
    kind: "svg",
    component: "AeroWingVisual",
    alt: "Tail of the UMBRA with its carbon blade wing raised in an airflow field",
    aspect: "4 / 3",
  },
  light: {
    kind: "svg",
    component: "LightLineVisual",
    alt: "A single 2 mm cyan light filament above a millimetre scale",
    aspect: "4 / 3",
  },
  structure: {
    kind: "svg",
    component: "ExoskeletonVisual",
    alt: "Isometric wireframe of the carbon monocoque with the battery grid in its floor",
    aspect: "4 / 3",
  },
  wheels: {
    kind: "svg",
    component: "WheelVisual",
    alt: "Turbine wheel with airflow arrows exiting through its ducted spokes",
    aspect: "4 / 3",
  },
  interior: {
    kind: "svg",
    component: "InteriorWireframe",
    alt: "Wireframe of the UMBRA cockpit with the horizon head-up display",
    aspect: "16 / 9",
  },
} satisfies Record<string, MediaSlot>;
