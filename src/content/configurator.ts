import type { ConfiguratorContent } from "@/types/content";

export const configurator: ConfiguratorContent = {
  index: "04",
  label: "CONFIGURE",
  title: "MAKE IT YOURS.",
  model: "UMBRA",
  basePrice: 2_400_000,
  deposit: 100_000,
  depositNote: "DEPOSIT €100,000 — FULLY REFUNDABLE UNTIL BUILD START",
  view: "VIEW 01 / SIDE",
  cta: "Reserve this build",
  reset: "Reset",
  options: {
    exterior: [
      { id: "umbra", name: "Umbra Black", price: 0, base: "#0E0F12", hi: "#2A2E35" },
      { id: "lunar", name: "Lunar Silver", price: 18_000, base: "#7E8590", hi: "#D5DAE1" },
      { id: "glacier", name: "Glacier White", price: 18_000, base: "#C9CFD6", hi: "#F4F6F9" },
      { id: "abyss", name: "Abyss Blue", price: 24_000, base: "#0F2A3F", hi: "#2F6C8F" },
      { id: "ember", name: "Ember Bronze", price: 24_000, base: "#4A2E1F", hi: "#A0704E" },
    ],
    wheels: [
      { id: "forged", name: "Turbine Forged", price: 0, variant: "forged" },
      { id: "carbon", name: "Turbine Gloss Carbon", price: 42_000, variant: "carbon" },
    ],
    interior: [
      { id: "obsidian", name: "Obsidian Alcantara", price: 0 },
      { id: "stone", name: "Stone Aniline", price: 12_000 },
      { id: "cyan-stitch", name: "Cyan Stitch Carbon", price: 16_000 },
    ],
  },
};
