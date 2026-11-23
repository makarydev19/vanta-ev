import type { PerformanceContent } from "@/types/content";

export const performance: PerformanceContent = {
  index: "01",
  label: "PERFORMANCE",
  title: "FOUR MOTORS. ONE INTENTION.",
  lead: "A quad-motor drivetrain with torque vectoring at every wheel, managed two thousand times a second.",
  stats: [
    { value: 1.8, decimals: 1, unit: "s", label: "0–100 KM/H" },
    { value: 412, unit: "km/h", label: "TOP SPEED, LIMITED" },
    { value: 1470, unit: "kW", label: "PEAK OUTPUT · 1,999 PS" },
    { value: 640, unit: "km", label: "RANGE, WLTP EST." },
  ],
  table: [
    { label: "BATTERY", value: "118 kWh" },
    { label: "ARCHITECTURE", value: "1,000 V" },
    { label: "10–80% CHARGE", value: "9 MIN" },
    { label: "KERB WEIGHT", value: "1,690 kg" },
  ],
  chartTitle: "Power versus speed curve",
  chartCaption: "FIG. 01 — POWER (kW) VS. SPEED (km/h)",
};
