import type { Metadata, Viewport } from "next";
import { Inter_Tight, JetBrains_Mono, Michroma } from "next/font/google";
import "./globals.css";
import { siteMeta } from "@/content/site";
import { NoiseOverlay } from "@/components/fx/NoiseOverlay";
import { CursorGlow } from "@/components/fx/CursorGlow";
import { SkipLink } from "@/components/layout/SkipLink";
import { LenisProvider } from "@/animations/LenisProvider";
import { MotionProvider } from "@/animations/MotionProvider";

/**
 * Pre-paint veil: when motion is allowed, hide the hero layers until GSAP has
 * set their start states (prevents a flash of the end state before the intro).
 * A CSS failsafe animation reveals them after 3s if JS never takes over, and
 * reduced-motion / no-JS visitors never get the class at all.
 */
const veilScript = `try{if(window.matchMedia("(prefers-reduced-motion: no-preference)").matches){document.documentElement.classList.add("anim-pending")}}catch(e){}`;

const michroma = Michroma({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-michroma",
  display: "swap",
});

const interTight = Inter_Tight({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: siteMeta.title,
  description: siteMeta.description,
};

export const viewport: Viewport = {
  themeColor: "#08090B",
  colorScheme: "dark",
};

/**
 * Root layout: LenisProvider (smooth scroll on the GSAP ticker) and
 * MotionConfig reducedMotion="user" wrap the page.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${michroma.variable} ${interTight.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script id="anim-veil" dangerouslySetInnerHTML={{ __html: veilScript }} />
      </head>
      <body>
        <SkipLink targetId="main" />
        <MotionProvider>
          <LenisProvider>
            <CursorGlow />
            {children}
          </LenisProvider>
        </MotionProvider>
        <NoiseOverlay />
      </body>
    </html>
  );
}
