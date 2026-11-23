import type { Feature, FeatureIntro } from "@/types/content";
import { media } from "./media";

export const featureIntro: FeatureIntro = {
  index: "02",
  label: "DESIGN",
  title: "FORM, FOLLOWING AIR.",
  body: "Four systems define the UMBRA silhouette. Scroll to walk its length.",
  hint: "→ 04 SYSTEMS",
};

export const features: Feature[] = [
  {
    id: "aero",
    code: "SYS.01 / AERO — ACTIVE",
    title: "BLADE WING",
    body: "A single carbon blade rises from the tail in 140 milliseconds, adding 1,100 kg of downforce at 250 km/h, then folds flush to cut drag on the straight.",
    stat: { value: "1,100", unit: "kg", label: "DOWNFORCE @ 250 KM/H" },
    media: media.aero,
  },
  {
    id: "light",
    code: "SYS.02 / LIGHT — SIGNATURE",
    title: "MONOLINE",
    body: "Front and rear lamps are one uninterrupted 2 mm light filament. Its pulse changes with charge state, so the car tells you how ready it is before you touch it.",
    stat: { value: "2", unit: "mm", label: "FILAMENT HEIGHT" },
    media: media.light,
  },
  {
    id: "structure",
    code: "SYS.03 / STRUCTURE — CARBON",
    title: "EXOSKELETON",
    body: "A one-piece carbon tub with the battery as a stressed member. Torsional stiffness: 62,000 Nm per degree. Weight of the shell: 84 kg.",
    stat: { value: "84", unit: "kg", label: "MONOCOQUE MASS" },
    media: media.structure,
  },
  {
    id: "wheels",
    code: "SYS.04 / WHEELS — AERO",
    title: "TURBINE WHEELS",
    body: "Forged 21-inch wheels with ducted spokes pull hot air from carbon-ceramic brakes and throw it into the body's wake.",
    stat: { value: "21″ / 22″", label: "FRONT / REAR" },
    media: media.wheels,
  },
];
