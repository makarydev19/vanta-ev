# VANTA — UMBRA

**Drawn in darkness, defined by light.** A launch site for UMBRA, the first all-electric hypercar from the fictional marque VANTA. The page works like a dark studio. You never see the car fully lit. Light sweeps across a black body, rim light picks out its edges, and cyan HUD lines trace its engineering. Scrolling switches the studio lights on one surface at a time.

> A concept piece for a front-end portfolio. All names, numbers and copy are fictional.

![UMBRA hero, desktop](screenshots/desktop.png)

<p align="center">
  <img src="screenshots/mobile.png" alt="UMBRA hero on mobile" width="320" />
</p>

The full page, rendered with reduced motion, is in [`screenshots/full-desktop.png`](screenshots/full-desktop.png).

---

## Motion highlights

- **Ignition intro.** The `UMBRA` outline rises char by char (SplitText). A light sweep (an `@property` CSS variable) passes across the filled copy, a mask bar reveals the car, the rim line draws in and the lamps flicker on.
- **Pinned hero scrub.** The car parallaxes and the wheels spin through a CSS `--spin` property, so the spokes stay centred on the hub. The blade wing lifts as you scroll out.
- **Scrubbed manifesto.** Words go from 14% to full opacity as you read.
- **Instrumented specs.** Counters count up over a ghost copy of the final value, so the layout never shifts. Units flash cyan when they settle, and the power curve is wiped in with `clip-path`.
- **Horizontal design track.** The section pins and scrolls sideways through four systems. Each panel reveals through `containerAnimation`, with a progress bar, a `01 / 04` counter, wing lift, a light pulse, an exoskeleton draw and airflow loops.
- **Cockpit HUD.** The wireframe draws in stages: structure first, then the cyan HUD, then callouts A–D. Speed and SOC count up while the stage pushes in, and the telemetry keeps jittering live.
- **Configurator (Framer Motion).** Shared `layoutId` selection rings, a char-staggered paint name, a spoke swap with AnimatePresence, a spring-animated total and a GSAP paint sweep on every change.
- **Reserve.** A parallax outline `99`, a slot counter (099 → 063), a clip-path card wipe and staggered fields. The success check draws in.
- **Footer.** The `VANTA` wordmark fills from the bottom as you scroll, with a `CHARGING n%` readout.
- **Micro-interactions.** Magnetic buttons, a spring cursor glow, pointer-tracked card glows, and a header that hides on scroll down and comes back on scroll up.

Everything animates `transform`, `opacity` or `clip-path` only. Lenis smooth scroll runs on the GSAP ticker.

## Tech stack

| | |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript (strict) |
| Styling | Tailwind CSS 4 with design tokens in `globals.css` (`@theme`) |
| Motion | GSAP 3 (ScrollTrigger, SplitText, `@gsap/react`), Framer Motion (`motion`), Lenis |
| Type | Michroma (display), Inter Tight (body), JetBrains Mono (telemetry) via `next/font` |
| Visuals | 100% generated SVG / CSS, with no remote images |

## Structure

```
src/
  app/                 layout (fonts, providers, pre-paint veil), page, OG image, icon
  animations/          all motion: gsap.ts (plugin registration), LenisProvider,
                       MotionProvider, SiteAnimations (one matchMedia per section),
                       reveal helpers, pointer effects, cursor glow
    sections/          hero, manifesto, performance, design, interior,
                       configurator, reserve, footer, chrome
  components/
    layout/            SiteHeader, MobileMenu, ScrollRail, SiteFooter, SkipLink
    sections/          Hero, Manifesto, Performance, DesignFeatures, Interior,
                       Configurator/, Reserve, ReserveForm
    shared/ ui/        SpecCounter, FeaturePanel, HudCallout, Button, fields…
    visuals/           CarSilhouette, InteriorWireframe, PowerCurve, feature SVGs
    media/             MediaFrame (SVG | image | video slot)
    fx/                BlueprintGrid, NoiseOverlay, HudCorners, CursorGlow
  content/             typed copy for every section + media.ts
  lib/                 configurator state, formatting, active-section hook
  types/               content types
```

The static markup is the finished, reduced-motion state of the page. GSAP sets start states only inside `gsap.matchMedia` when motion is allowed, so reverting a context restores the authored page.

## Getting started

Requires Node 22 and npm.

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build && npm start
```

Set `NEXT_PUBLIC_SITE_URL` in production so the Open Graph URLs resolve.

## Swapping media

Every framed visual is registered in [`src/content/media.ts`](src/content/media.ts). By default each slot is a generated SVG component:

```ts
aero: { kind: "svg", component: "AeroWingVisual", alt: "…", aspect: "4 / 3" },
```

To use real photography or video, put the file in `/public` (create the folder if it doesn't exist) and change the slot:

```ts
aero: { kind: "image", src: "/media/umbra-wing.jpg", alt: "Tail of the UMBRA with its blade wing raised", aspect: "4 / 3" },
// or
aero: { kind: "video", src: "/media/umbra-wing.mp4", alt: "…", aspect: "4 / 3" },
```

`MediaFrame` then renders `next/image` or a muted, looping `<video>` in the same frame, with the same corner brackets and hover glow. The design-feature panels are fed through it. The hero car and the cockpit wireframe are animated SVGs with their own motion hooks, so swap those in `Hero.tsx` / `Interior.tsx` directly. Copy for every section lives in `src/content/*.ts`.

## Accessibility & reduced motion

- **`prefers-reduced-motion: reduce`.** Lenis is not created, nothing pins, and no start states are applied, so the page renders in its final lit state. The design track stays a native, keyboard-scrollable horizontal scroller. Framer Motion runs with `reducedMotion="user"` and the price total jumps straight to its value. The setting is tracked live.
- **No JavaScript.** All content is visible. A 3 s CSS failsafe reveals the hero if scripts never arrive.
- Semantic landmarks, a skip link, one `h1`, labelled sections, and a visible cyan `:focus-visible` ring on every control.
- The configurator uses native radio groups (one tab stop per group) and a debounced `aria-live` summary of each change. SplitText headings keep an `aria-label` with the full sentence.
- The form uses visible labels, blur-first validation, errors linked through `aria-describedby`, and focus moves to the first invalid field.
- Text contrast meets WCAG AA on the dark palette. Decorative SVGs are `aria-hidden`, and informative ones have titles and alt text.
- Verified with Playwright at 1440, 1024 and 390 px: no console errors, no horizontal overflow, no layout shift on load (CLS 0).

## Credits

Design & development: Your Name

Fonts: Michroma, Inter Tight and JetBrains Mono (Google Fonts, SIL OFL). VANTA, UMBRA and all people, specs and prices are fictional.
