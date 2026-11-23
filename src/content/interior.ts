import type { InteriorContent } from "@/types/content";

/** Wireframe viewBox dimensions (InteriorWireframe) */
export const WIRE_VIEWBOX = { w: 1600, h: 900 } as const;

/** Mobile crop (4:3, xMidYMid slice) keeps x 200–1400 of the 1600 viewBox */
export const WIRE_MOBILE_CROP = { x0: 200, x1: 1400 } as const;

const pct = (x: number, y: number) => ({
  x: +((x / WIRE_VIEWBOX.w) * 100).toFixed(3),
  y: +((y / WIRE_VIEWBOX.h) * 100).toFixed(3),
});

/** Callout anchors as percentages of the viewBox (§4.3) */
export const calloutAnchors = {
  A: pct(630, 660), // yoke left grip (clears the binnacle outline and callout C)
  B: pct(1100, 300), // HUD reticle
  C: pct(250, 760), // seat
  D: pct(980, 525), // binnacle (right edge; text drops below so it clears the HUD callout B and the SOC gauge)
} as const;

export const interior: InteriorContent = {
  index: "03",
  label: "INTERIOR",
  title: "THE CABIN IS AN INSTRUMENT.",
  lead: "Two seats, one yoke, zero distraction. Information appears only when it matters — projected, not printed.",
  wireframeTitle: "Wireframe of the UMBRA cockpit with the horizon head-up display",
  callouts: [
    {
      letter: "A",
      title: "YOKE",
      body: "Magnesium yoke with haptic paddles. Regen and torque split at your fingertips.",
      anchor: calloutAnchors.A,
      side: "left",
    },
    {
      letter: "B",
      title: "HORIZON HUD",
      body: "A 54-inch augmented display on the windscreen. Racing line, apex speed, battery temperature.",
      anchor: calloutAnchors.B,
      side: "left",
    },
    {
      letter: "C",
      title: "SEATS",
      body: "Carbon shells moulded to the owner's scan. 7.2 kg each.",
      anchor: calloutAnchors.C,
      side: "left",
    },
    {
      letter: "D",
      title: "VANTA OS",
      body: "Over-the-air updates for chassis, motors and light signature. Your car on day 1,000 is quicker than on day one.",
      anchor: calloutAnchors.D,
      side: "right",
      vertical: "down",
    },
  ],
  telemetry: [
    { label: "SOC", value: 87, unit: "%" },
    { label: "BATT", value: 31.4, decimals: 1, unit: "°C" },
    { label: "TORQUE F/R", value: 38, unit: "", display: "38:62" },
    { label: "G-LAT", value: 1.64, decimals: 2, unit: "" },
  ],
};
