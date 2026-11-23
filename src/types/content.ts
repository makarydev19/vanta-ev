export type NavLink = { id: string; label: string; href: string };

export type Cta = { label: string; href: string };

export type MediaSlot = {
  kind: "svg" | "image" | "video";
  /** Name of an SVG visual component registered in MediaFrame */
  component?: string;
  src?: string;
  alt: string;
  /** CSS aspect-ratio value, e.g. "4 / 3" */
  aspect: string;
};

export type HeroContent = {
  eyebrow: string;
  headline: string;
  headlineSuffix: string;
  sub: string;
  primaryCta: Cta;
  secondaryCta: Cta;
  metaLeft: string;
  metaRight: string;
  coordsLeft: string;
  coordsRight: string;
};

export type ManifestoContent = {
  index: string;
  label: string;
  statement: string;
  columns: [string, string];
  signature: string;
};

export type Stat = {
  value: number;
  decimals?: number;
  unit: string;
  label: string;
};

export type SpecRow = { label: string; value: string };

export type PerformanceContent = {
  index: string;
  label: string;
  title: string;
  lead: string;
  stats: Stat[];
  table: SpecRow[];
  chartTitle: string;
  chartCaption: string;
};

export type FeatureIntro = {
  index: string;
  label: string;
  title: string;
  body: string;
  hint: string;
};

export type Feature = {
  id: string;
  code: string;
  title: string;
  body: string;
  stat: { value: string; unit?: string; label: string };
  media: MediaSlot;
};

export type CalloutLetter = "A" | "B" | "C" | "D";

export type Callout = {
  letter: CalloutLetter;
  title: string;
  body: string;
  /** Anchor in percent of the wireframe viewBox (0–100) */
  anchor: { x: number; y: number };
  side: "left" | "right";
  /** Leader direction from the anchor (default "up": text sits above the anchor) */
  vertical?: "up" | "down";
};

export type TelemetryItem = {
  label: string;
  value: number;
  unit: string;
  decimals?: number;
  /** Custom display string (e.g. ratios) — overrides numeric formatting */
  display?: string;
};

export type InteriorContent = {
  index: string;
  label: string;
  title: string;
  lead: string;
  wireframeTitle: string;
  callouts: Callout[];
  telemetry: TelemetryItem[];
};

export type Option = { id: string; name: string; price: number };

export type Paint = Option & { base: string; hi: string };

export type WheelOption = Option & { variant: "forged" | "carbon" };

export type ConfigOptions = {
  exterior: Paint[];
  wheels: WheelOption[];
  interior: Option[];
};

export type ConfiguratorContent = {
  index: string;
  label: string;
  title: string;
  model: string;
  basePrice: number;
  deposit: number;
  depositNote: string;
  view: string;
  cta: string;
  reset: string;
  options: ConfigOptions;
};

export type ReserveContent = {
  index: string;
  label: string;
  title: string;
  sub: string;
  body: string;
  slots: { remaining: number; total: number; label: string };
  markets: string[];
  fields: { name: string; email: string; market: string; consent: string };
  submit: string;
  sending: string;
  success: { title: string; body: string; edit: string };
  errors: { name: string; email: string; consent: string };
};

export type FooterColumn = {
  title: string;
  links: { label: string; href: string }[];
};

export type FooterContent = {
  wordmark: string;
  columns: FooterColumn[];
  copyright: string;
  credit: string;
  backToTop: string;
  legal: string;
};
