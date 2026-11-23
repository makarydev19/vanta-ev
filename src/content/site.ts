import type { Cta, FooterContent, NavLink } from "@/types/content";

export const siteMeta = {
  title: "VANTA UMBRA — All-electric hypercar",
  description:
    "UMBRA, the first car from VANTA. A quad-motor, 1,470 kW all-electric hypercar. Ninety-nine will be built. A fictional design concept.",
};

export const navLinks: NavLink[] = [
  { id: "performance", label: "Performance", href: "#performance" },
  { id: "design", label: "Design", href: "#design" },
  { id: "interior", label: "Interior", href: "#interior" },
  { id: "configure", label: "Configure", href: "#configure" },
];

/** Mobile menu shows the four sections plus Reserve (indices 01–05) */
export const mobileLinks: NavLink[] = [
  ...navLinks,
  { id: "reserve", label: "Reserve", href: "#reserve" },
];

export const headerCta: Cta = { label: "Reserve", href: "#reserve" };

export const headerModelLabel = "UMBRA / 01";

/** Sections tracked by the scroll rail, in page order (01–07) */
export const railSections = [
  { id: "top", label: "Hero" },
  { id: "manifesto", label: "Manifesto" },
  { id: "performance", label: "Performance" },
  { id: "design", label: "Design" },
  { id: "interior", label: "Interior" },
  { id: "configure", label: "Configure" },
  { id: "reserve", label: "Reserve" },
];

export const footer: FooterContent = {
  wordmark: "VANTA",
  columns: [
    {
      title: "Model",
      links: [
        { label: "Performance", href: "#performance" },
        { label: "Design", href: "#design" },
        { label: "Interior", href: "#interior" },
        { label: "Configure", href: "#configure" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "Studio", href: "#" },
        { label: "Press", href: "#" },
        { label: "Careers", href: "#" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "advisors@vanta.example", href: "mailto:advisors@vanta.example" },
        { label: "+41 22 000 00 00", href: "tel:+41220000000" },
      ],
    },
    {
      title: "Follow",
      links: [
        { label: "Instagram", href: "#" },
        { label: "YouTube", href: "#" },
        { label: "LinkedIn", href: "#" },
      ],
    },
  ],
  copyright: "© 2026 VANTA AUTOMOBILI SA — CONCEPT",
  credit: "A fictional concept by Your Name",
  backToTop: "Back to top ↑",
  legal: "UMBRA is a design concept. All specifications, prices and dates are illustrative.",
};
