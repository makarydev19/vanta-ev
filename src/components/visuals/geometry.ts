/** Shared SVG geometry for the UMBRA (DESIGN.md §4.1). viewBox 0 0 1600 560. */

export const CAR_VIEWBOX = { w: 1600, h: 560 } as const;
export const GROUND_Y = 512;
export const WHEEL_CENTRES = [
  { cx: 380, cy: 420 },
  { cx: 1220, cy: 420 },
] as const;

export const BODY_PATH =
  "M 140 392 L 150 330 C 158 302 196 286 256 280 L 520 262 C 640 200 760 152 900 142 C 1010 134 1092 160 1180 220 C 1290 262 1420 298 1500 336 C 1530 350 1542 372 1530 392 L 1326 400 A 108 108 0 0 0 1114 400 L 486 400 A 108 108 0 0 0 274 400 Z";

export const GLASS_PATH =
  "M 640 252 C 740 192 840 166 930 162 C 1010 160 1072 186 1128 228 L 640 252 Z";

export const CHARACTER_LINE = "M 300 304 C 700 292 1100 300 1496 344";

export const INTAKE_PATH =
  "M 560 332 C 620 320 700 322 770 342 L 712 364 C 660 356 610 352 566 356 Z";

export const LIGHT_FRONT = "M 1446 318 L 1522 346";
export const LIGHT_REAR = "M 152 326 L 160 300";

export const WING_PATH = "M 170 282 L 330 268 L 332 274 L 172 290 Z";

/** Polar → cartesian, degrees, SVG orientation (0° = 3 o'clock, clockwise). */
export function polar(r: number, deg: number): [number, number] {
  const a = (deg * Math.PI) / 180;
  return [+(r * Math.cos(a)).toFixed(2), +(r * Math.sin(a)).toFixed(2)];
}

export function pt(r: number, deg: number): string {
  const [x, y] = polar(r, deg);
  return `${x} ${y}`;
}

/** SVG arc path from a0 to a1 (degrees) at radius r around (cx, cy). */
export function arcPath(cx: number, cy: number, r: number, a0: number, a1: number): string {
  const [x0, y0] = polar(r, a0);
  const [x1, y1] = polar(r, a1);
  const large = Math.abs(a1 - a0) > 180 ? 1 : 0;
  const sweep = a1 > a0 ? 1 : 0;
  return `M ${+(cx + x0).toFixed(2)} ${+(cy + y0).toFixed(2)} A ${r} ${r} 0 ${large} ${sweep} ${+(cx + x1).toFixed(2)} ${+(cy + y1).toFixed(2)}`;
}
