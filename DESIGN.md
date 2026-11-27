# 04 — VANTA · Design Spec

> Electric hypercar concept launch for the fictional marque **VANTA** and its first car, the **UMBRA**.
> This file is the single source of truth for the CODE and ANIMATION agents. Every value here is final.
> All names, numbers and copy are fictional. No real car brand, model or site is referenced.

---

## 1. Concept, audience, voice

**Concept — "Drawn in darkness, defined by light."**
The page is a darkened studio. The car is never shown "lit" all at once: it is revealed by moving light — a sweep across a black body, rim-light on its edges, cyan HUD lines that trace its engineering. Scrolling is the act of switching the studio lights on, one surface at a time. Everything feels measured and instrumented: mono labels, coordinates, tick marks, numbers that count into place.

**Audience.** (1) Collectors and early-adopter buyers of ultra-low-volume performance cars (45–65, design-literate, impatient with marketing fluff). (2) Portfolio reviewers — creative directors and front-end leads judging motion craft.

**Tone of voice.** Engineered, quiet, certain. Short declarative sentences. Numbers over adjectives. No exclamation marks, no "revolutionary", no "game-changing". Headlines in uppercase wide type; body in sentence case. Mono labels read like telemetry (`SYS.04 / AERO — ACTIVE`).

---

## 2. Design tokens

### 2.1 Colour (60 / 30 / 10)

| Token | Hex | Role | Share |
|---|---|---|---|
| `--c-void` | `#08090B` | Page background, deepest layer | 60 |
| `--c-graphite` | `#101216` | Alternate section background (Specs, Configurator) | 60 |
| `--c-panel` | `#171A1F` | Cards, feature panels, form fields | 60 |
| `--c-line` | `#2A3038` | Hairlines, grid rules, dividers (decorative only) | 30 |
| `--c-line-strong` | `#3A414C` | Hover hairlines, inactive HUD strokes (decorative) | 30 |
| `--c-steel` | `#6B7380` | Input borders, disabled text, large-only labels (≥ 24px) | 30 |
| `--c-mute` | `#8B93A0` | Secondary body text, mono labels | 30 |
| `--c-silver` | `#C3C9D2` | Primary body text, car rim-light | 30 |
| `--c-white` | `#EEF1F5` | Headlines, key numbers | 30 |
| `--c-cyan` | `#5CE1FF` | THE accent: HUD lines, active states, CTAs, glow, focus | 10 |
| `--c-cyan-deep` | `#00A6CF` | Cyan gradient tail, pressed CTA | 10 |
| `--c-cyan-glow` | `rgba(92,225,255,0.14)` | Mouse glow, underglow, button halo | 10 |

Rules: cyan is never used for large fills except the primary CTA button and the 2px active swatch ring. Only one cyan "hero" element per viewport. No other hues anywhere in the UI (configurator paint swatches are product content, not UI colour).

Car-paint swatches (content only, used in Configurator and by the car SVG via CSS var `--paint`):

| id | Name | Base | Highlight (top gradient stop) |
|---|---|---|---|
| `umbra` | Umbra Black | `#0E0F12` | `#2A2E35` |
| `lunar` | Lunar Silver | `#7E8590` | `#D5DAE1` |
| `glacier` | Glacier White | `#C9CFD6` | `#F4F6F9` |
| `abyss` | Abyss Blue | `#0F2A3F` | `#2F6C8F` |
| `ember` | Ember Bronze | `#4A2E1F` | `#A0704E` |

### 2.2 Typography (next/font/google)

| Role | Font (next/font import) | Weights | Usage |
|---|---|---|---|
| Display | `Michroma` | 400 (only weight) | Headlines, wordmark, big numbers, nav logo. Always UPPERCASE, tracking `0.02em` (display) / `0.08em` (small caps) |
| Body/UI | `Inter_Tight` | 300, 400, 500 | Body, buttons, nav links, form text |
| Mono | `JetBrains_Mono` | 400, 500 | Telemetry labels, units, indices, coordinates, counters' units |

CSS variables: `--font-display`, `--font-body`, `--font-mono` (set via `variable` option, `display: 'swap'`). Michroma is wide — never set it above 6 words per line.

Fluid scale (min @ 390px → max @ 1440px; formula `clamp(min, calc(intercept + slope·vw), max)`):

| Token | clamp() | Line-height | Font | Use |
|---|---|---|---|---|
| `--fs-mega` | `clamp(4.5rem, 1.18rem + 13.65vw, 13.5rem)` | 0.86 | Display | Hero "UMBRA", footer wordmark |
| `--fs-h1` | `clamp(2.25rem, 1.19rem + 4.37vw, 5.125rem)` | 0.98 | Display | Section titles |
| `--fs-h2` | `clamp(1.625rem, 1.07rem + 2.29vw, 3.125rem)` | 1.05 | Display | Statement, panel titles |
| `--fs-h3` | `clamp(1.125rem, 0.91rem + 0.86vw, 1.6875rem)` | 1.2 | Display | Card titles, swatch name |
| `--fs-stat` | `clamp(3rem, 1.83rem + 4.76vw, 6.25rem)` | 0.9 | Display (tabular via `font-variant-numeric: tabular-nums`) | Spec counters |
| `--fs-lead` | `clamp(1.125rem, 1.03rem + 0.38vw, 1.375rem)` | 1.5 | Body 300 | Intro paragraphs |
| `--fs-body` | `clamp(1rem, 0.95rem + 0.19vw, 1.125rem)` | 1.6 | Body 400 | Paragraphs |
| `--fs-small` | `0.875rem` | 1.5 | Body 400 | Captions, legal |
| `--fs-mono` | `clamp(0.6875rem, 0.64rem + 0.19vw, 0.8125rem)` | 1.4 | Mono 500, uppercase, tracking `0.14em` | Labels, eyebrows |

Max body measure: `62ch`.

### 2.3 Spacing (4/8 base)

`--s-1: 4px · --s-2: 8px · --s-3: 12px · --s-4: 16px · --s-5: 24px · --s-6: 32px · --s-7: 48px · --s-8: 64px · --s-9: 96px · --s-10: 128px · --s-11: 192px`

Section vertical padding: `--section-y: clamp(96px, 5.7rem + 6vw, 192px)`.

### 2.4 Grid

| Breakpoint | Width | Columns | Gutter | Side margin | Max content |
|---|---|---|---|---|---|
| `sm` (base) | 390 | 4 | 16px | 20px | 100% |
| `md` | ≥ 768 | 8 | 24px | 40px | 100% |
| `lg` | ≥ 1024 | 12 | 24px | 56px | 100% |
| `xl` | ≥ 1440 | 12 | 32px | 80px | 1600px (centered) |

Container class `.container-v`: `width: 100%; max-width: 1600px; margin-inline: auto; padding-inline: var(--margin);`. A 12-column background "blueprint grid" of `--c-line` at 0.35 opacity is shown only in Hero and Interior sections (CSS `repeating-linear-gradient`).

### 2.5 Radii, borders, elevation

`--r-0: 0` (default — the language is sharp) · `--r-xs: 2px` (inputs, chips) · `--r-pill: 999px` (CTA buttons, swatches).
Borders: `1px solid var(--c-line)`. Elevation = border first, then glow; no drop shadows on dark. Hover elevation: border → `--c-line-strong` + `box-shadow: 0 0 0 1px rgba(92,225,255,.0), 0 20px 60px -30px var(--c-cyan-glow)`.
Noise overlay: fixed full-page SVG `feTurbulence` (baseFrequency 0.9, 2 octaves) at `opacity: 0.035`, `mix-blend-mode: overlay`, `pointer-events: none`.

### 2.6 Motion tokens

| Token | CSS | GSAP | Use |
|---|---|---|---|
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | `expo.out` | Reveals, text, counters |
| `--ease-in-out` | `cubic-bezier(0.76, 0, 0.24, 1)` | `power4.inOut` | Panels, wipes, light sweep |
| `--ease-soft` | `cubic-bezier(0.25, 1, 0.5, 1)` | `power3.out` | Hover, UI |
| scrub | — | `ease: "none"`, `scrub: 1` | All scroll-scrubbed timelines |

Framer Motion spring (configurator, buttons): `{ type: "spring", stiffness: 420, damping: 38, mass: 0.9 }` named `springSnap`; `{ type: "spring", stiffness: 160, damping: 24 }` named `springSoft`.

Durations: `--d-xs 120ms` (press) · `--d-s 200ms` (hover colour) · `--d-m 400ms` (UI transitions) · `--d-l 700ms` (element reveal) · `--d-xl 1200ms` (headline reveal) · `--d-xxl 1800ms` (counters, intro). Stagger tokens: `0.04s` (chars), `0.08s` (words/lines), `0.12s` (cards).

Animate only `transform`, `opacity`, `clip-path`, `stroke-dashoffset`, CSS custom properties driving those, and SVG mask `x`.

---

## 3. Sitemap & sections

Single page `/` with anchors. Order and IDs:

1. `#top` Hero
2. `#manifesto` Intro statement
3. `#performance` Performance specs
4. `#design` Design features (horizontal pin)
5. `#interior` Interior / tech HUD
6. `#configure` Configurator
7. `#reserve` Reserve CTA
8. Footer

### 3.0 Global chrome

**Header (`SiteHeader`)** — fixed, height 72px (56px mobile), transparent over hero; after 80px scroll gains `background: rgba(8,9,11,.72)` + `backdrop-filter: blur(12px)` + bottom border `--c-line`.
- Left: wordmark `VANTA` (Michroma, 18px, tracking 0.32em), links to `#top`.
- Center (≥1024): nav labels `Performance` · `Design` · `Interior` · `Configure` — Inter Tight 500, 14px, `--c-mute`, hover/active `--c-white` with a 1px cyan underline that scales from left.
- Right: mono label `UMBRA / 01` (≥1024 only) + pill button `Reserve` (outline cyan, 40px tall).
- Mobile (<1024): wordmark left, `Menu` text button right (44×44 hit area). Opens `MobileMenu`: full-screen `--c-void` overlay, links stacked in Michroma `--fs-h2` with mono indices `01–05`, `Reserve` pill at bottom, `Close` button top right. Focus trapped, `Esc` closes.

**Scroll progress rail (`ScrollRail`)** — ≥1024 only: right edge, fixed, 1px × 40vh vertical line `--c-line`, cyan fill scaled by page progress, with mono section index `03 / 07` beneath.

**Mouse glow (`CursorGlow`)** — fixed layer under content: 640px radial gradient `var(--c-cyan-glow) → transparent 70%`, follows pointer. Hidden on touch devices (`(hover: none)`).

**Skip link** — `Skip to content` → `#main`, visible on focus.

---

### 3.1 Hero — `#top`

**Purpose:** cinematic first impression; reveal the car with light; establish the name.

**Copy**
- Eyebrow (mono): `VANTA — PROJECT 01 / ALL-ELECTRIC HYPERCAR`
- Headline (mega): `UMBRA`
- Sub (lead): `Drawn in darkness. Defined by light.`
- CTA primary: `Reserve a build slot` → `#reserve`
- CTA secondary (text link w/ arrow): `Explore the car` → `#manifesto`
- HUD meta, bottom-left (mono): `WORLD UNVEIL — 14.03.2027 · GENEVA`
- HUD meta, bottom-right (mono): `SCROLL TO IGNITE` with a 32px vertical line that pulses
- Corner coordinates (mono, `--c-steel`, decorative, `aria-hidden`): top-left `N 46°12′ / E 06°09′`, top-right `REV 0.99`

**Desktop (1440)** — section is `100svh`, pinned for an extra `150%` scroll. Layers back→front:
1. Blueprint grid + radial floor glow (ellipse 70% × 30% at 50% 78%, `--c-cyan-glow`).
2. `UMBRA` mega text centred horizontally, top at 18vh, sitting behind the car as two stacked copies: an outline copy (`-webkit-text-stroke: 1px var(--c-line-strong)`, transparent fill) and a filled copy that the light sweep "fills" (see motion).
3. `CarSilhouette` SVG: width 78vw (max 1240px), centred, bottom at 14vh.
4. Text block bottom-left in grid cols 1–5: eyebrow, sub, CTAs side by side (gap 16px). HUD meta bottom row across cols 1–12, 32px from bottom.

**Mobile (390)** — `100svh`, pinned for extra `100%`. `UMBRA` at top 16vh, full width. Car 112vw wide, centred (overflow clipped by section `overflow: hidden`), bottom at 30vh. Text block below car: eyebrow, sub, CTAs stacked full-width (primary first). Corner coordinates hidden; `SCROLL TO IGNITE` hidden.

**Components:** `Hero`, `CarSilhouette`, `LightSweep`, `HudCorners`, `Button`, `MonoLabel`, `BlueprintGrid`.
**Visual:** Car silhouette SVG + light sweep mask + floor glow (§4.1, §4.2).

---

### 3.2 Intro statement — `#manifesto`

**Purpose:** philosophy; slow the user down between hero and numbers.

**Copy**
- Mono label: `00 — MANIFESTO`
- Statement (h2, Michroma, uppercase): `We did not design a car. We sculpted the space the air leaves behind.`
- Body (2 columns on desktop):
  - Col A: `UMBRA began as a single line of light drawn across a black studio wall. Every surface since has had to earn its place against that line — no vents for show, no creases without purpose.`
  - Col B: `The result is a body with a drag coefficient of 0.21, sixty-two percent fewer exterior parts than our benchmark, and a silhouette you recognise in the dark.`
- Signature (mono): `— ILSE VARENNE, DIRECTOR OF DESIGN`

**Desktop:** statement spans cols 2–11, centred vertically in a `100vh` min-height block; body columns at cols 5–8 and 9–12, 96px below. Mono label above statement at col 2.
**Mobile:** statement full width, left aligned; body stacked, 24px gap; signature below.
**Components:** `Manifesto`, `ScrubText` (word spans), `MonoLabel`.
**Visual:** none besides one thin horizontal cyan rule (1px × 64px) next to the label.

---

### 3.3 Performance specs — `#performance`

**Purpose:** hard numbers, counted into place; a power curve.

**Copy**
- Mono label: `01 — PERFORMANCE`
- Title (h1): `FOUR MOTORS. ONE INTENTION.`
- Lead: `A quad-motor drivetrain with torque vectoring at every wheel, managed two thousand times a second.`
- Primary stats (`SpecCounter` ×4; value, unit, label):
  1. `1.8` `s` — `0–100 KM/H`
  2. `412` `km/h` — `TOP SPEED, LIMITED`
  3. `1,470` `kW` — `PEAK OUTPUT · 1,999 PS`
  4. `640` `km` — `RANGE, WLTP EST.`
- Secondary row (mono table, 4 cells): `BATTERY 118 kWh` · `ARCHITECTURE 1,000 V` · `10–80% CHARGE 9 MIN` · `KERB WEIGHT 1,690 kg`
- Chart caption (mono): `FIG. 01 — POWER (kW) VS. SPEED (km/h)`

**Desktop:** background `--c-graphite`. Header: label + title cols 1–7, lead cols 9–12 bottom-aligned. Stats: 4 equal cells across 12 cols (3 cols each), separated by 1px vertical `--c-line`, each 240px tall; number at top, label at bottom with a 1px top rule. Below (96px gap): `PowerCurve` SVG cols 1–8 (aspect 16:7), secondary spec table cols 9–12 as 4 stacked rows (label left, value right, hairline between).
**Mobile:** title, lead stacked. Stats grid 2×2 with 1px dividers, each cell 160px tall. Power curve full width (aspect 4:3). Secondary table as 4 rows.
**Components:** `Performance`, `SpecCounter`, `PowerCurve`, `SpecTable`, `SectionHeader`.
**Visual:** `PowerCurve` SVG (§4.5).

---

### 3.4 Design features — `#design` (horizontal pin)

**Purpose:** four engineering/design features, travelled sideways like walking the length of the car.

**Copy**
- Intro panel (panel 0): mono `02 — DESIGN`, title (h1) `FORM, FOLLOWING AIR.`, body `Four systems define the UMBRA silhouette. Scroll to walk its length.`, mono hint `→ 04 SYSTEMS`.
- Panel 1 — mono `SYS.01 / AERO — ACTIVE`, title `BLADE WING`, body `A single carbon blade rises from the tail in 140 milliseconds, adding 1,100 kg of downforce at 250 km/h, then folds flush to cut drag on the straight.`, stat `1,100 kg` / `DOWNFORCE @ 250 KM/H`.
- Panel 2 — mono `SYS.02 / LIGHT — SIGNATURE`, title `MONOLINE`, body `Front and rear lamps are one uninterrupted 2 mm light filament. Its pulse changes with charge state, so the car tells you how ready it is before you touch it.`, stat `2 mm` / `FILAMENT HEIGHT`.
- Panel 3 — mono `SYS.03 / STRUCTURE — CARBON`, title `EXOSKELETON`, body `A one-piece carbon tub with the battery as a stressed member. Torsional stiffness: 62,000 Nm per degree. Weight of the shell: 84 kg.`, stat `84 kg` / `MONOCOQUE MASS`.
- Panel 4 — mono `SYS.04 / WHEELS — AERO`, title `TURBINE WHEELS`, body `Forged 21-inch wheels with ducted spokes pull hot air from carbon-ceramic brakes and throw it into the body's wake.`, stat `21″ / 22″` / `FRONT / REAR`.

**Desktop:** section pinned; track of 5 panels, each `min(78vw, 1120px)` wide × `100vh` tall, 32px gaps; panel 0 is 50vw wide. Inside a feature panel: 2-column split — left 5/12 text (mono label, h2 title, body, stat at bottom with 1px top rule), right 7/12 visual in a `--c-panel` frame with 1px `--c-line` border and corner tick marks. Bottom of viewport: progress bar (1px line, cyan fill) + mono counter `01 / 04`.
**Mobile:** NO horizontal pin. Panels stack vertically as cards (full width, visual on top at 4:3, text below), 64px between. Progress bar hidden.
**Components:** `DesignFeatures`, `FeaturePanel`, `HorizontalPin`, `PanelProgress`, `MediaFrame`.
**Visuals (per panel, §4.4):** `AeroWingVisual`, `LightLineVisual`, `ExoskeletonVisual`, `WheelVisual`.

---

### 3.5 Interior / tech — `#interior`

**Purpose:** cockpit and software; HUD lines draw in with scroll.

**Copy**
- Mono label: `03 — INTERIOR`
- Title (h1): `THE CABIN IS AN INSTRUMENT.`
- Lead: `Two seats, one yoke, zero distraction. Information appears only when it matters — projected, not printed.`
- Callouts (`HudCallout` ×4, each anchored to a point on the wireframe):
  1. `A — YOKE` / `Magnesium yoke with haptic paddles. Regen and torque split at your fingertips.`
  2. `B — HORIZON HUD` / `A 54-inch augmented display on the windscreen. Racing line, apex speed, battery temperature.`
  3. `C — SEATS` / `Carbon shells moulded to the owner's scan. 7.2 kg each.`
  4. `D — VANTA OS` / `Over-the-air updates for chassis, motors and light signature. Your car on day 1,000 is quicker than on day one.`
- Live telemetry strip (mono, 4 values, decorative counters): `SOC 87%` · `BATT 31.4°C` · `TORQUE F/R 38:62` · `G-LAT 1.64`

**Desktop:** pinned for `120%`. Wireframe `InteriorWireframe` SVG occupies cols 2–11 (aspect 16:9), centred; callouts positioned absolutely at their anchor points with an elbow leader line (horizontal then 45°) ending in a 6px cyan dot. Callouts A, C left; B, D right. Title + lead above the wireframe (cols 1–6). Telemetry strip pinned at bottom of section, 4 equal columns.
**Mobile:** no pin. Title, lead, wireframe full width (aspect 4:3, cropped to dash centre). Callouts become a numbered list below the wireframe (letter badge + text); anchors on the wireframe show only the letter badges. Telemetry strip 2×2.
**Components:** `Interior`, `InteriorWireframe`, `HudCallout`, `HudLines`, `TelemetryStrip`.
**Visual:** interior wireframe + HUD overlay (§4.3).

---

### 3.6 Configurator — `#configure`

**Purpose:** interactive moment; choose paint, wheels, interior; see price.

**Copy**
- Mono label: `04 — CONFIGURE`
- Title (h1): `MAKE IT YOURS.`
- Groups (radio groups):
  - `Exterior` — Umbra Black (included), Lunar Silver (+ €18,000), Glacier White (+ €18,000), Abyss Blue (+ €24,000), Ember Bronze (+ €24,000)
  - `Wheels` — Turbine Forged (included), Turbine Gloss Carbon (+ €42,000)
  - `Interior` — Obsidian Alcantara (included), Stone Aniline (+ €12,000), Cyan Stitch Carbon (+ €16,000)
- Summary: `UMBRA` / `Base price €2,400,000` / selected options list / `Total €2,4xx,xxx` (computed) / mono `DEPOSIT €100,000 — FULLY REFUNDABLE UNTIL BUILD START`
- CTA: `Reserve this build` → scrolls to `#reserve` and pre-fills a hidden `config` field.
- Secondary: `Reset` (text button).
- Live region announcement: `Exterior set to Abyss Blue. Total €2,424,000.`

**Desktop:** background `--c-graphite`. Left cols 1–8: car stage — `CarSilhouette` (variant `"config"`, paint from state) on a floor reflection (the SVG mirrored, `scaleY(-1)`, 0.12 opacity, masked with linear gradient to transparent), name of selected paint large (h3) bottom-left of stage, mono `VIEW 01 / SIDE`. Right cols 9–12: sticky panel (top 96px) with option groups stacked, each: group label (mono), selected name (body 500), swatch row. Paint swatches 48px circles with 2px gap ring; wheel/interior options are 2-line text tiles (name + price) 100% width, 56px tall. Summary block at bottom with total and CTA (full width).
**Mobile:** stage on top (full width, aspect 16:10), paint name under it. Options below; paint swatches 44px in a single row (5 fit at 390: 5×44 + 4×16 = 284px). Summary card at bottom; CTA full width. A sticky bottom bar (56px) shows `Total €…` + `Reserve` once the configurator is in view.
**Components:** `Configurator`, `ConfigStage`, `OptionGroup`, `Swatch`, `OptionTile`, `PriceSummary`, `AnimatedNumber`.
**Visual:** `CarSilhouette` with `--paint` CSS vars; wheel variant toggles the rim graphic (§4.1).

---

### 3.7 Reserve CTA — `#reserve`

**Purpose:** conversion; scarcity.

**Copy**
- Mono label: `05 — RESERVE`
- Title (mega-ish, `--fs-h1`): `NINETY-NINE WILL BE BUILT.`
- Sub (h2, `--c-mute`): `One could carry your name.`
- Body: `Reservations open to the public on 14 March 2027. Leave your details and a VANTA client advisor will contact you within 48 hours with a private viewing invitation.`
- Counter (mono + stat): `063 / 099` `BUILD SLOTS REMAINING`
- Form fields (all with visible labels): `Full name` · `Email address` · `Market` (select: Europe, United Kingdom, Middle East, North America, Asia-Pacific) · checkbox `I agree to be contacted about UMBRA.`
- Submit: `Request a private viewing`
- Success state: title `REQUEST RECEIVED.` body `Thank you, {firstName}. Your advisor will be in touch within 48 hours.` + text button `Edit details`
- Errors: name `Enter your full name so your advisor knows who to ask for.` · email `That email looks incomplete — check for an @ and a domain.` · consent `Tick the box so we can contact you.`

**Desktop:** full-viewport section with a huge faint `99` (Michroma, 60vw, `-webkit-text-stroke: 1px var(--c-line)`, transparent) behind, right-aligned. Left cols 1–6: label, title, sub, body, counter. Right cols 8–12: form in a `--c-panel` card, 1px border, 40px padding.
**Mobile:** stacked: text then form card (24px padding). Background `99` scaled to 120vw, top-right, clipped.
**Components:** `Reserve`, `ReserveForm`, `TextField`, `SelectField`, `Checkbox`, `Button`, `SpecCounter` (reused for slots).
**Visual:** outline `99`, cyan underglow line under the form card.

---

### 3.8 Footer

**Copy**
- Giant wordmark: `VANTA` (`--fs-mega`, outline stroke `--c-line-strong`, fills with silver on scroll — see motion).
- Columns: `Model` (Performance, Design, Interior, Configure) · `Company` (Studio, Press, Careers) · `Contact` (`advisors@vanta.example`, `+41 22 000 00 00`) · `Follow` (Instagram, YouTube, LinkedIn — `#` placeholders).
- Bottom row (mono, `--c-mute`): `© 2026 VANTA AUTOMOBILI SA — CONCEPT` · `A fictional concept by Your Name` · `Back to top ↑`
- Legal line (small): `UMBRA is a design concept. All specifications, prices and dates are illustrative.`

**Desktop:** link columns across cols 1–12 (3 cols each), 96px below them the wordmark spans full container width, bottom row under it.
**Mobile:** columns 2×2, wordmark full width (fs-mega min 4.5rem = ~72px, fits "VANTA" at 390), bottom row stacked.
**Components:** `SiteFooter`, `Wordmark`.

---

## 4. Visual assets (all generated, no remote images)

Every visual sits inside `MediaFrame` (`src/components/media/MediaFrame.tsx`) with a `media` config entry in `src/content/media.ts`:

```ts
type MediaSlot = { kind: "svg" | "image" | "video"; component?: string; src?: string; alt: string; aspect: string };
```
If `kind` is `image`/`video` and `src` is set, MediaFrame renders `next/image` / `<video>`; otherwise it renders the named SVG component. Swapping to real photography = editing one file.

### 4.1 `CarSilhouette` — side profile SVG (nose facing right)

`viewBox="0 0 1600 560"`, `preserveAspectRatio="xMidYMax meet"`, `role="img"`, `aria-label="Side profile of the VANTA UMBRA"`. Ground line y = 512. Wheel centres (380, 420) and (1220, 420).

Layers in order (all inside one `<g id="car">`):

1. **Shadow** — `<ellipse cx="800" cy="514" rx="700" ry="18" fill="url(#shadow)">`, radial gradient black 0.9 → 0.
2. **Body** (`id="body"`):
   ```
   M 140 392
   L 150 330
   C 158 302 196 286 256 280
   L 520 262
   C 640 200 760 152 900 142
   C 1010 134 1092 160 1180 220
   C 1290 262 1420 298 1500 336
   C 1530 350 1542 372 1530 392
   L 1326 400
   A 108 108 0 0 0 1114 400
   L 486 400
   A 108 108 0 0 0 274 400
   Z
   ```
   Fill `url(#paint)`: vertical linear gradient `0% var(--paint-hi)` → `45% var(--paint-base)` → `100% #050608`. Defaults `--paint-hi: #2A2E35; --paint-base: #0E0F12`.
3. **Rim light** — same path, `fill="none" stroke="url(#rim)" stroke-width="1.5"`, where `#rim` is a horizontal gradient `#C3C9D2` at 0 → 0.9 opacity at 40–70% → 0. Also used as the draw-in path (`pathLength="1"`).
4. **Greenhouse (glass)** — `M 640 252 C 740 192 840 166 930 162 C 1010 160 1072 186 1128 228 L 640 252 Z`, fill linear `#1C2128 → #08090B`, stroke `#3A414C` 1px. A B-pillar cut: line from (905,163) to (880,246), stroke `#08090B` 6px.
5. **Character line** — `M 300 304 C 700 292 1100 300 1496 344`, stroke `#C3C9D2` 1px, opacity 0.35.
6. **Side intake** — `M 560 332 C 620 320 700 322 770 342 L 712 364 C 660 356 610 352 566 356 Z`, fill `#050608`, stroke `#2A3038`.
7. **Monoline lights** — front: `M 1446 318 L 1522 346` ; rear: `M 152 326 L 160 300`; stroke `var(--c-cyan)`, width 2.5, `filter: url(#glow)` (feGaussianBlur stdDeviation 4 merged with source).
8. **Underglow** — `<rect x="300" y="398" width="1000" height="3" fill="var(--c-cyan)" opacity="0.6" filter="url(#glow)">`.
9. **Wheels** (`<Wheel cx cy variant>`), each: tyre circle r 92 fill `#050608`, stroke `#1A1D22` 10; rim circle r 70 fill `#0B0C0F`, stroke `#3A414C` 1.5; 5 turbine spokes — each spoke a path from r 18 to r 66 curved 28° (quadratic bezier), stroke `#8B93A0` 3 (variant `forged`) or fill `#1A1D22` with `#5CE1FF` 1px edge (variant `carbon`); hub circle r 14 fill `#2A3038`; brake caliper arc at 10 o'clock, r 56, 40° sweep, stroke `#3A414C` 8. Spokes group `class="spokes"` for rotation.
10. **Wing** (for `AeroWingVisual`/hero hint) — `M 170 282 L 330 268 L 332 274 L 172 290 Z`, fill `#1A1D22`, initially hidden (`opacity 0`) in hero.

Props: `paint?: {base: string; hi: string}`, `wheel?: "forged" | "carbon"`, `variant?: "hero" | "config"`, `className`. Data hooks: `data-car-body`, `data-car-rim`, `data-car-lights`, `data-car-wheels`.

### 4.2 `LightSweep`

A `<mask id="sweepMask">` applied to a duplicate "lit" group of the car (same body path, fill `url(#litPaint)` — a lighter gradient `#5B626D → #1A1D22`). Mask content: `<rect id="sweepBar" x="-600" y="0" width="420" height="560" fill="url(#sweepGrad)" transform="skewX(-18)">`, `#sweepGrad` horizontal `white 0 → 0.0`, `0.5 → 1`, `1 → 0`. A second mask element `<rect id="revealRect" x="0" width="0" height="560" fill="white">` grows to full width to leave the car permanently lit at reduced intensity (lit group opacity 0.35 after reveal). Hook: `data-sweep-bar`, `data-reveal-rect`.

Also a CSS version for the headline: `UMBRA` filled copy uses `background: linear-gradient(100deg, transparent 0 40%, #EEF1F5 50%, transparent 60%)` with `background-clip: text` and `background-position` driven by `--sweep` (0% → 100%) — animate via `--sweep` custom property registered with `@property` (syntax `<percentage>`).

### 4.3 `InteriorWireframe` + `HudLines`

`viewBox="0 0 1600 900"`, strokes only, `fill="none"`, `stroke-linecap="round"`, `vector-effect="non-scaling-stroke"`.
- **Windscreen frame**: `M 120 120 C 520 60 1080 60 1480 120` (top), A-pillars `M 120 120 L 40 620` and `M 1480 120 L 1560 620`. Stroke `#3A414C` 1.
- **Dash**: `M 40 620 C 400 560 1200 560 1560 620` and a lower parallel `M 80 700 C 420 650 1180 650 1520 700`. Stroke `#3A414C`.
- **Instrument binnacle**: rounded rect `x=620 y=470 w=360 h=110 rx=12`, stroke `#8B93A0`.
- **Yoke**: rectangular-ish yoke path `M 560 640 Q 560 560 640 560 L 960 560 Q 1040 560 1040 640 L 1040 700 Q 1040 730 1010 730 L 900 730 L 860 690 L 740 690 L 700 730 L 590 730 Q 560 730 560 700 Z`, stroke `#C3C9D2` 1.5; hub circle cx 800 cy 650 r 34.
- **Seat bolsters** (partial, both sides): left `M 120 900 C 140 760 220 700 300 700 C 360 700 380 760 380 900`; right mirrored around x=800. Stroke `#2A3038`.
- **Centre tunnel**: `M 720 900 L 760 720 L 840 720 L 880 900`, with 3 short tick lines (toggle switches) at y 760/790/820.
- **Horizon HUD** (in windscreen, cyan, the animated layer `HudLines`): horizon line `M 300 300 L 1300 300`; racing line perspective path `M 700 560 C 760 440 860 360 1100 300` (dashed 6/8); speed tape left (`x=360`, 9 ticks every 22px from y 200–380) with value `248`; battery arc right (`cx=1240 cy=300 r=60`, 270° arc with 87% filled); reticle at (1100,300): circle r 10 + 4 tick lines. All stroke `#5CE1FF` 1.25, opacity 0.9, each `pathLength="1"` with `stroke-dasharray: 1; stroke-dashoffset: 1` initial for draw-in. Hook `data-hud-path`.
- **Callout anchors**: A (800,650) yoke hub, B (1100,300) reticle, C (250,760) seat, D (800,525) binnacle. Exported as a const in `src/content/interior.ts` as percentages of the viewBox so HTML callouts can be absolutely positioned.

### 4.4 Design-feature visuals (each `viewBox="0 0 800 600"`, frame bg `--c-panel`)

- `AeroWingVisual`: tail section of the car body (crop of 4.1 transformed `translate(-60,-80) scale(1.6)`), wing blade (4.1 item 10) on two struts; an airflow field of 9 horizontal streamlines (`M 0 y C 300 y 420 y-30 800 y-60` with y from 120 to 440 step 40) stroke `--c-line-strong`, dashed `2 10`, with `data-flow` for dash animation. Wing has `data-wing` for raise animation (rotate -8° around its left end, translateY -36).
- `LightLineVisual`: black field, one 2px cyan line spanning 80% width at y=300 with glow filter; under it a mono scale ruler (ticks every 20px, label `2.0 MM`); a "charge pulse" gradient segment (`<rect>` 120×2) travelling along the line (`data-pulse`).
- `ExoskeletonVisual`: isometric wireframe tub — 3 nested rounded hexagonal loops (outer `#3A414C`, mid `#8B93A0`, inner cyan) plus 12 rib lines between loops; battery as a grid of 6×3 small rects inside floor. `data-exo-path` on each loop (draw-in).
- `WheelVisual`: one large `Wheel` (r 220 scale) centred, with 4 curved airflow arrows exiting through spokes (`data-wheel-flow`), spokes group `data-spokes` (rotation).

### 4.5 `PowerCurve`

`viewBox="0 0 800 350"`. Axes: x (0–420 km/h, ticks every 60 with mono labels), y (0–1,500 kW, ticks every 500). Gridlines `#2A3038`. Curve: `M 40 310 C 120 200 220 70 340 48 L 600 46 C 680 46 720 60 760 84` (plateau = peak 1,470 kW from ~140 to ~300 km/h), stroke `#5CE1FF` 2, `pathLength="1"`. Under-curve area fill: same path closed to baseline, linear gradient `rgba(92,225,255,.18) → 0`. Peak marker: 6px dot at (470,46) + mono label `PEAK 1,470 kW`. Hooks: `data-curve`, `data-curve-area`, `data-curve-marker`.

### 4.6 Other generated assets
- `BlueprintGrid`: CSS `background-image: linear-gradient(var(--c-line) 1px, transparent 1px), linear-gradient(90deg, var(--c-line) 1px, transparent 1px); background-size: 80px 80px; opacity:.25; mask-image: radial-gradient(ellipse at 50% 60%, #000 30%, transparent 75%)`.
- `HudCorners`: 4 L-shaped 16×16 corner brackets, 1px `--c-steel`, placed at section/frame corners.
- Noise overlay (§2.5). Favicon: `/public/icon.svg` — cyan monoline slash on black square.
- OG image: `src/app/opengraph-image.tsx` (ImageResponse): black bg, `VANTA UMBRA` Michroma, cyan underline.

---

## 5. Motion storyboard

### 5.0 Page-level

- **Lenis** smooth scroll (`src/animations/LenisProvider.tsx`, client): `new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true, touchMultiplier: 1.4 })`. Drive with `gsap.ticker.add(t => lenis.raf(t * 1000))`, `gsap.ticker.lagSmoothing(0)`, `lenis.on('scroll', ScrollTrigger.update)`. All anchor links use `lenis.scrollTo(target, { offset: -72, duration: 1.6 })`. Disabled under reduced motion (native scroll).
- **GSAP registration** once in `src/animations/gsap.ts`: `gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)`; defaults `gsap.defaults({ ease: "expo.out", duration: 1.2 })`. Every component uses `useGSAP(() => …, { scope: ref })` and wraps scroll timelines in `gsap.matchMedia()` with conditions `{ desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)", mobile: "(max-width: 1023px) and (prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" }`.
- **Generic reveal** (`data-reveal`): `from { y: 32, opacity: 0 }`, `to { y: 0, opacity: 1 }`, 0.9s `expo.out`, ScrollTrigger `start: "top 85%"`, `once: true`; children with `data-reveal-stagger` stagger 0.08.
- **Headline split** (`data-split`): SplitText `type: "lines,chars"`, `mask: "lines"`; chars `from { yPercent: 110 }` → `0`, 1.2s `expo.out`, stagger 0.03, trigger `top 80%`, once. Revert split on unmount (`split.revert()`); set `aria-label` on the heading with original text and `aria-hidden` on split spans (SplitText `aria: "auto"`).
- **Mouse glow** (`CursorGlow`, Framer Motion): `useMotionValue` x/y on `pointermove` (window), `useSpring(x, { stiffness: 120, damping: 20, mass: 0.6 })`; element `translate3d(x-320, y-320, 0)`. Opacity 0 → 1 over 0.6s on first move. Inside `[data-glow-boost]` regions (hero, configurator stage) scale 1 → 1.4 and opacity 1 → 1.3× via variant. Also local glow on cards: `pointermove` sets `--gx/--gy` on `.glow-card`, CSS `radial-gradient(240px at var(--gx) var(--gy), rgba(92,225,255,.10), transparent 70%)` as `::before`. Off for `(hover: none)` and reduced motion.
- **Header**: hide on scroll down (`yPercent: -100`, 0.4s `power3.out`) after 400px, show on scroll up — via ScrollTrigger `onUpdate(self.direction)`. Active nav link from section ScrollTriggers (`start: "top center", end: "bottom center"`, toggles `aria-current="true"`); underline is a Framer Motion `layoutId="nav-underline"` element (springSnap).
- **Scroll rail**: `scaleY` 0 → 1 bound to page progress (ScrollTrigger on `body`, `scrub: 0.3`), `transform-origin: top`.

### 5.1 Hero

**Load timeline** (GSAP, starts after `document.fonts.ready`, total ≈ 2.4s; hero content is visible in DOM — initial hidden state set with `gsap.set` inside `useGSAP` before paint via `useLayoutEffect`-backed hook to avoid FOUC; the server HTML has no hidden styles so no-JS users see everything):
| t (s) | Target | From → To | Dur | Ease |
|---|---|---|---|---|
| 0.0 | Blueprint grid | opacity 0 → 0.25 | 1.2 | power3.out |
| 0.0 | Corner coords + HUD corners | opacity 0, x ±12 → 1, 0 | 0.8 | expo.out, stagger 0.06 |
| 0.2 | `data-car-rim` stroke | dashoffset 1 → 0 | 1.6 | power4.inOut |
| 0.6 | `data-car-lights` | opacity 0 → 1 (+ flicker: keyframes 0, .8, .2, 1 over 0.4s) | 0.4 | none |
| 0.9 | Floor glow | scaleX 0.4 → 1, opacity 0 → 1 | 1.2 | expo.out |
| 1.0 | `UMBRA` outline copy chars | yPercent 110 → 0 | 1.2 | expo.out, stagger 0.04 |
| 1.4 | Eyebrow, sub, CTAs, HUD meta | y 24 → 0, opacity 0 → 1 | 0.9 | expo.out, stagger 0.08 |
| 2.0 | Scroll cue line | scaleY 0 → 1, then loop: `transformOrigin` top→bottom yoyo pulse 1.6s `sine.inOut` | — | — |

**Scroll scrub (desktop)**: ScrollTrigger `trigger: hero, start: "top top", end: "+=150%", pin: true, scrub: 1, anticipatePin: 1`. Timeline (ease none, normalized 0→1):
- 0.00–0.55 `data-sweep-bar` `x: -600 → 1900` (light passes tail→nose across body).
- 0.10–0.60 `data-reveal-rect` `width: 0 → 1600` (body stays softly lit behind sweep).
- 0.00–0.50 `UMBRA` filled copy `--sweep: 0% → 100%` (light crosses the letters in sync).
- 0.20–0.70 wheels `.spokes` `rotation: 0 → 220` (`svgOrigin` at wheel centre).
- 0.30–0.80 car `scale 1 → 1.08`, `yPercent 0 → -4`; `UMBRA` text `yPercent 0 → -30`, `opacity 1 → 0.35` (parallax depth).
- 0.55–0.80 wing (`#wing`) `opacity 0 → 1, y 12 → 0` (hint of active aero).
- 0.70–1.00 text block `opacity 1 → 0, y 0 → -40`; HUD meta `opacity → 0`.
**Mobile**: same timeline, `end: "+=100%"`, skip car scale (keep 1) and wheel rotation 0 → 140.
**Hover**: primary CTA — see Button (5.9).
**Reduced motion**: no pin, no load sequence; car rendered fully lit (reveal rect full width, lit group opacity 0.35, rim stroke drawn, lights on), headline sweep static at 50%, text visible immediately. Only a 400ms opacity fade on the whole hero on load.

### 5.2 Manifesto

- Statement: split into words (SplitText `type: "words"`). ScrollTrigger `start: "top 75%", end: "bottom 45%", scrub: 0.6`; words `opacity 0.12 → 1` and `color #3A414C → #EEF1F5`, stagger spread evenly (`stagger: { each: 0.1 }` within scrub), ease none.
- Cyan rule next to label: `scaleX 0 → 1`, 0.9s expo.out, trigger `top 80%`, once.
- Body columns: generic reveal, stagger 0.12. Signature: opacity 0 → 1 delay 0.3.
- Reduced motion: all words at full opacity; no scrub.

### 5.3 Performance

- Title: headline split (5.0). Lead: reveal.
- **Counters** (`SpecCounter`, GSAP): on ScrollTrigger `start: "top 80%"`, once — tween a proxy object `{ v: 0 } → { v: value }`, 1.8s `expo.out`, stagger 0.12 across the four; `onUpdate` writes formatted text with `Intl.NumberFormat('en-GB', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })`. The element's final value is rendered server-side (for SEO/no-JS) and the counter uses fixed-width `tabular-nums` + `min-width` in ch so nothing shifts. Simultaneously the cell's top rule `scaleX 0 → 1` (0.9s power3.out) and unit + label `y 12 → 0, opacity 0 → 1` delay 0.4.
- Number "settle" detail: last 6% of the count, number `filter` is NOT animated (keep transform/opacity) — instead the unit label flashes cyan → mute over 0.6s once the count completes (`onComplete` toggles a class with CSS transition `color var(--d-l)`).
- **Power curve**: ScrollTrigger `start: "top 75%", end: "top 25%", scrub: 1`: `data-curve` dashoffset 1 → 0; `data-curve-area` `clip-path: inset(0 100% 0 0) → inset(0 0% 0 0)`; marker `scale 0 → 1` at 0.85 of timeline; axis tick labels fade in stagger 0.03.
- Secondary table rows: reveal, stagger 0.08; hairlines `scaleX 0 → 1` origin left.
- Reduced motion: numbers shown at final value, curve fully drawn, no transforms.

### 5.4 Design features (horizontal pin)

**Desktop only** (`matchMedia desktop`):
- ScrollTrigger `trigger: section, pin: true, scrub: 1, start: "top top", end: () => "+=" + (track.scrollWidth - innerWidth), invalidateOnRefresh: true`. Tween `track x: 0 → -(track.scrollWidth - innerWidth)`, ease none. Store as `containerAnimation` (`hTween`).
- Each panel (using `containerAnimation: hTween`, `start: "left 70%"`): mono label `opacity 0 → 1, x 24 → 0`; title chars `yPercent 110 → 0` stagger 0.03, 1s expo.out; body reveal; stat rule `scaleX 0 → 1`; stat value counts (reuse SpecCounter logic, 1.2s).
- Panel visuals (also `containerAnimation`, scrubbed `start: "left right", end: "right left"`): visual inner group `x: 60 → -60` (parallax inside frame).
  - Aero: `data-wing` rotate 0 → -8, y 0 → -36 between `left 60%` and `left 20%` (scrub); `data-flow` streamlines CSS `stroke-dashoffset` infinite loop 0 → -48, 1.2s linear (CSS keyframes, paused unless panel in view via `toggleClass`).
  - Light: `data-pulse` x 0 → 520 loop, 2.4s `power2.inOut`, repeat −1, repeatDelay 0.4 (GSAP, play/pause via ScrollTrigger `onToggle`).
  - Exoskeleton: `data-exo-path` dashoffset 1 → 0 stagger 0.2, scrubbed across the panel's entry.
  - Wheel: `data-spokes` rotation tied to scroll (`rotation: 0 → 540`, scrub across panel), flow arrows dashoffset loop.
- Progress bar `scaleX` = hTween progress; counter text `01 / 04` updated in `onUpdate` (only when value changes).
- Frame corner ticks on panel enter: 4 brackets `scale 0.6 → 1, opacity 0 → 1`, 0.6s expo.out, stagger 0.05.
**Mobile**: no pin. Each card: generic reveal; visuals' loops run when in view (`toggleActions: "play pause resume pause"`); exo draw-in once on enter.
**Reduced motion**: vertical stacked layout at all breakpoints (same as mobile), visuals static (wing raised, paths drawn, no loops).

### 5.5 Interior / HUD

**Desktop**: pin `start: "top top", end: "+=120%", scrub: 1`. Timeline:
- 0.00–0.35 wireframe structural paths (windscreen, dash, binnacle, yoke, seats, tunnel) dashoffset 1 → 0, stagger 0.04, ease none; stroke colour stays grey.
- 0.25–0.65 `data-hud-path` cyan HUD paths draw 1 → 0 stagger 0.05; horizon line first, then speed tape ticks (stagger 0.02), battery arc, racing line, reticle.
- 0.40–0.85 callouts A→D sequentially: leader line `scaleX 0 → 1` (origin at anchor), dot `scale 0 → 1` with `back.out(2)`, text block `opacity 0 → 1, y 12 → 0`. Each callout occupies 0.1 of timeline.
- 0.60–1.00 speed tape value counts 0 → 248 (proxy tween), battery arc dashoffset to 13% remaining; whole wireframe `scale 1 → 1.04` (subtle push in).
- Telemetry strip: on section enter (not scrubbed), values count from 0 over 1.4s expo.out, stagger 0.1; then every 2.5s each value jitters ±small amount (GSAP `delayedCall` loop, text-only change, paused when out of view).
**Mobile**: no pin; ScrollTrigger `start: "top 70%", end: "bottom 60%", scrub: 1` for the same draw sequence (callouts list items reveal normally with stagger 0.08).
**Reduced motion**: all paths drawn, callouts visible, telemetry static.

### 5.6 Configurator (Framer Motion)

- **Swatch active ring**: one `motion.span` with `layoutId="paint-ring"` rendered inside the selected swatch; moves between swatches with `springSnap`. Same pattern: `layoutId="wheel-indicator"` (2px cyan left bar inside selected tile) and `layoutId="interior-indicator"`.
- **Swatch hover/press**: `whileHover={{ scale: 1.08 }}`, `whileTap={{ scale: 0.94 }}`, springSoft.
- **Paint change on car**: body gradient stops transition via CSS `transition: stop-color 700ms var(--ease-in-out)` (on `<stop>` elements using `style={{ stopColor }}`); plus a one-shot light sweep (GSAP: `data-sweep-bar` x -600 → 1900 in 0.9s `power4.inOut`) triggered on every paint change to "re-light" the new colour.
- **Paint name**: `AnimatePresence mode="popLayout"` — exiting name `y 0 → -24, opacity 1 → 0` (0.3s `--ease-out`), entering `y 24 → 0, opacity 0 → 1` (0.5s, delay 0.05). Each char staggered 0.015 via variants.
- **Wheel change**: `AnimatePresence` on the spoke group — exit `rotate 0 → 90, opacity → 0` (0.35s), enter `rotate -90 → 0, opacity 0 → 1` (0.6s springSoft), `transformOrigin` at wheel centre (`style={{ transformBox: "fill-box", transformOrigin: "center" }}`).
- **Options list (summary)**: `motion.li` with `layout` + `AnimatePresence` — added option `height` handled with `layout` (no height animation), `opacity 0 → 1, x 12 → 0`; removed `opacity → 0`.
- **Total price**: `AnimatedNumber` — `useSpring(value, { stiffness: 90, damping: 20 })` → `useTransform` to formatted `€` string, `tabular-nums`. Total box flashes border `--c-line → --c-cyan → --c-line` over 0.6s on change.
- **Stage entrance** (GSAP ScrollTrigger once, `top 70%`): car `x: -80 → 0, opacity 0 → 1` 1.2s expo.out; reflection opacity 0 → 0.12 delay 0.3; option groups reveal stagger 0.1.
- **Mobile sticky bar**: Framer `AnimatePresence`, `y 100% → 0` springSnap when configurator intersects (IntersectionObserver via `useInView`, amount 0.2), exit reverse.
- **Reduced motion**: `MotionConfig reducedMotion="user"` at root (layout/transform animations become instant); colour transitions kept at 200ms (colour change is not motion); no sweep.

### 5.7 Reserve

- Background `99`: ScrollTrigger scrub `start: "top bottom", end: "bottom top"`: `yPercent 20 → -20`, `x 0 → -4vw`.
- Title: headline split. Sub + body reveal.
- Slots counter `099 → 063` counting DOWN (proxy tween 1.6s expo.out, zero-padded 3 digits) once at `top 75%`.
- Form card: `clip-path: inset(0 0 100% 0) → inset(0 0 0% 0)` 1s `power4.inOut`, then fields reveal stagger 0.06. Underglow line `scaleX 0 → 1` 1.2s expo.out.
- Field focus: border colour `--c-steel → --c-cyan` (200ms); labels stay static above fields; focus adds a 1px cyan bottom line `scaleX 0 → 1` (400ms `--ease-soft`).
- Submit: idle → loading (button text crossfades to `Sending…` with `AnimatePresence`, 3 dots opacity loop) → success: form `AnimatePresence mode="wait"` exit `opacity 0, y -12` (0.3s) / success panel enter `opacity 0 → 1, y 12 → 0` (0.5s), a cyan check path draws (0.6s). Simulated 900ms delay (no backend).
- Reduced motion: no parallax, counter shows 063, fades only (opacity ≤ 200ms).

### 5.8 Footer

- Wordmark fill: two layers — outline text and filled text (`--c-silver`) clipped with `clip-path: inset(100% 0 0 0)`; ScrollTrigger `start: "top bottom", end: "bottom bottom", scrub: 1` animates filled layer to `inset(0% 0 0 0)` (fills bottom-up like a charge bar). Tiny mono `CHARGING 0–100%` label next to it updates with progress.
- Link columns: reveal stagger 0.06.
- Link hover: underline `scaleX 0 → 1` origin left (200ms `--ease-soft`), out origin right.
- `Back to top`: `lenis.scrollTo(0, { duration: 2 })`.
- Reduced motion: wordmark fully filled; no scrub.

### 5.9 Shared micro-interactions

- **Button (primary)** — cyan pill, text `--c-void`. Hover: inner fill layer translates `yPercent 100 → 0` revealing `--c-white` fill (400ms `--ease-out`), label rolls: two stacked copies, `yPercent 0 → -100` (400ms, `--ease-out`); halo `box-shadow` opacity via pseudo-element opacity 0 → 1. Press: `scale 0.97` (120ms). Magnetic: on desktop, button translates toward pointer up to 8px within a 80px radius (Framer `useSpring`, springSoft), resets on leave.
- **Button (outline)** — 1px `--c-cyan` border, cyan text; hover fills cyan with same rolling label, text turns `--c-void`.
- **Text link with arrow** — arrow `x 0 → 4` + underline grow on hover.
- **Glow cards** — see 5.0.
- All hover effects under `@media (hover: hover)` only.

### 5.10 Reduced motion summary

`prefers-reduced-motion: reduce` ⇒ Lenis off; no pins; no scrubs; no SplitText (plain text); counters render final values; SVG paths drawn; loops stopped; Framer `MotionConfig reducedMotion="user"`; only opacity fades ≤ 200ms remain. Additionally, CSS: `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; scroll-behavior: auto !important; } }` with an exception class `.allow-color-transition` for colour fades.

---

## 6. Components & file structure

### 6.1 Component inventory (props)

| Component | Props |
|---|---|
| `SiteHeader` | `links: NavLink[]`, `cta: { label: string; href: string }` |
| `MobileMenu` | `open: boolean`, `onClose(): void`, `links: NavLink[]`, `cta` |
| `ScrollRail` | `sections: { id: string; label: string }[]` |
| `CursorGlow` | — |
| `NoiseOverlay` | `opacity?: number` |
| `SkipLink` | `targetId: string` |
| `SectionHeader` | `index: string` (e.g. "01"), `label: string`, `title: string`, `lead?: string`, `align?: "split" \| "stack"` |
| `MonoLabel` | `children`, `as?: "span" \| "p"`, `tone?: "mute" \| "cyan"` |
| `Button` | `variant: "primary" \| "outline" \| "text"`, `href?: string`, `type?: "button" \| "submit"`, `magnetic?: boolean`, `icon?: "arrow" \| "none"`, `children`, `onClick?` |
| `Hero` | `content: HeroContent` |
| `CarSilhouette` | `paint?: { base: string; hi: string }`, `wheel?: "forged" \| "carbon"`, `variant?: "hero" \| "config"`, `showWing?: boolean`, `className?` |
| `Wheel` | `cx: number`, `cy: number`, `r?: number`, `variant: "forged" \| "carbon"` |
| `LightSweep` | rendered inside CarSilhouette; `id: string` (unique mask id) |
| `BlueprintGrid` | `className?` |
| `HudCorners` | `inset?: number`, `tone?: "steel" \| "cyan"` |
| `Manifesto` | `content: ManifestoContent` |
| `ScrubText` | `text: string`, `as?: "h2" \| "p"` |
| `Performance` | `content: PerformanceContent` |
| `SpecCounter` | `value: number`, `decimals?: number`, `unit: string`, `label: string`, `from?: number`, `pad?: number` |
| `SpecTable` | `rows: { label: string; value: string }[]` |
| `PowerCurve` | `title: string` (for `<title>`), `caption: string` |
| `DesignFeatures` | `intro: FeatureIntro`, `features: Feature[]` |
| `HorizontalPin` | `children`, `className?` |
| `FeaturePanel` | `feature: Feature` (`{ id, code, title, body, stat: { value, unit, label }, media: MediaSlot }`), `index: number` |
| `PanelProgress` | `total: number` |
| `MediaFrame` | `media: MediaSlot`, `className?`, `corners?: boolean` |
| `Interior` | `content: InteriorContent` |
| `InteriorWireframe` | `title: string` |
| `HudCallout` | `letter: "A" \| "B" \| "C" \| "D"`, `title: string`, `body: string`, `anchor: { x: number; y: number }` (percent), `side: "left" \| "right"` |
| `TelemetryStrip` | `items: { label: string; value: number; unit: string; decimals?: number }[]` |
| `Configurator` | `options: ConfigOptions`, `basePrice: number`, `deposit: number` |
| `ConfigStage` | `paint: Paint`, `wheel: WheelOption` |
| `OptionGroup` | `legend: string`, `name: string`, `options: Option[]`, `value: string`, `onChange(id: string): void`, `kind: "swatch" \| "tile"`, `layoutId: string` |
| `Swatch` | `option: Paint`, `selected: boolean`, `layoutId: string` |
| `OptionTile` | `option: Option`, `selected: boolean`, `layoutId: string` |
| `PriceSummary` | `base: number`, `selected: Option[]`, `total: number`, `deposit: number`, `onReserve(): void`, `onReset(): void` |
| `AnimatedNumber` | `value: number`, `format: (n: number) => string` |
| `Reserve` | `content: ReserveContent`, `configSummary?: string` |
| `ReserveForm` | `markets: string[]`, `config?: string` |
| `TextField` / `SelectField` / `Checkbox` | `id`, `label`, `name`, `error?: string`, `required?: boolean`, field-specific (`type`, `options`, `autoComplete`) |
| `SiteFooter` | `content: FooterContent` |
| `Wordmark` | `text: string`, `fillOnScroll?: boolean` |

Configurator state: `useReducer` in `Configurator`; selection persisted to `sessionStorage` key `vanta-config` (wrapped in try/catch), passed to `Reserve` via a small context (`ConfigContext`) so `Reserve this build` pre-fills.

### 6.2 File structure

```
src/
  app/
    layout.tsx            // fonts, <html class> vars, LenisProvider, MotionConfig, NoiseOverlay, CursorGlow, SkipLink
    page.tsx              // composes sections in order
    globals.css           // @import "tailwindcss"; @theme tokens; base styles; reduced-motion block; @property --sweep
    opengraph-image.tsx
    icon.svg
  components/
    layout/   SiteHeader.tsx MobileMenu.tsx ScrollRail.tsx SiteFooter.tsx SkipLink.tsx
    ui/       Button.tsx MonoLabel.tsx SectionHeader.tsx TextField.tsx SelectField.tsx Checkbox.tsx AnimatedNumber.tsx
    fx/       CursorGlow.tsx NoiseOverlay.tsx BlueprintGrid.tsx HudCorners.tsx
    media/    MediaFrame.tsx
    visuals/  CarSilhouette.tsx Wheel.tsx LightSweep.tsx PowerCurve.tsx InteriorWireframe.tsx
              AeroWingVisual.tsx LightLineVisual.tsx ExoskeletonVisual.tsx WheelVisual.tsx
    sections/ Hero.tsx Manifesto.tsx Performance.tsx DesignFeatures.tsx Interior.tsx Configurator/ (index.tsx ConfigStage.tsx OptionGroup.tsx Swatch.tsx OptionTile.tsx PriceSummary.tsx) Reserve.tsx
    shared/   SpecCounter.tsx SpecTable.tsx FeaturePanel.tsx HudCallout.tsx TelemetryStrip.tsx ScrubText.tsx Wordmark.tsx
  animations/
    gsap.ts               // plugin registration, defaults, matchMedia conditions
    LenisProvider.tsx     // Lenis + ticker + context hook useLenis()
    useReducedMotion.ts
    useHeroTimeline.ts useSplitReveal.ts useReveal.ts useCounter.ts useHorizontalPin.ts useHudDraw.ts useMagnetic.ts
  content/
    site.ts               // nav, header CTA, footer
    hero.ts manifesto.ts performance.ts features.ts interior.ts configurator.ts reserve.ts
    media.ts              // MediaSlot registry (swap to real images here)
  lib/
    format.ts             // formatPrice (en-GB, EUR, no decimals), formatNumber
    config-context.tsx
  types/content.ts
```

Tailwind v4 `@theme` in `globals.css` maps tokens: `--color-void`, `--color-graphite`, `--color-panel`, `--color-line`, `--color-line-strong`, `--color-steel`, `--color-mute`, `--color-silver`, `--color-white`, `--color-cyan`, `--color-cyan-deep`; `--font-display/body/mono`; `--ease-out`, `--ease-in-out`, `--ease-soft`; breakpoints `--breakpoint-md: 48rem; --breakpoint-lg: 64rem; --breakpoint-xl: 90rem`.

Animation hooks for CODE agent to leave in markup: `data-reveal`, `data-reveal-stagger`, `data-split`, `data-scrub-text`, `data-counter`, `data-car-*`, `data-sweep-bar`, `data-reveal-rect`, `data-hud-path`, `data-wire-path`, `data-callout`, `data-track`, `data-panel`, `data-wing`, `data-flow`, `data-pulse`, `data-exo-path`, `data-spokes`, `data-curve*`, `data-wordmark-fill`, `data-glow-boost`.

---

## 7. Accessibility

**Contrast (WCAG 2.1, computed):**

| Foreground | on `#08090B` | on `#101216` | on `#171A1F` | Verdict |
|---|---|---|---|---|
| `#EEF1F5` white | 17.58 | 16.55 | 15.40 | AAA all text |
| `#C3C9D2` silver | 11.96 | 11.25 | 10.47 | AAA all text |
| `#8B93A0` mute | 6.43 | 6.05 | 5.63 | AA body text (AAA large) |
| `#6B7380` steel | 4.16 | 3.92 | 3.65 | Large text (≥24px / 19px bold) and UI borders (≥3:1) only — never body or mono labels |
| `#5CE1FF` cyan | 12.97 | 12.20 | 11.35 | AAA; usable for text and focus |
| `#08090B` on cyan button | 12.97 | — | — | AAA |
| `#2A3038` / `#3A414C` lines | 1.50 / 1.94 | — | — | Decorative only; never sole indicator of state |

Input borders use `--c-steel` (≥3.65:1, passes 1.4.11 non-text contrast). Mono labels use `--c-mute` minimum. The Manifesto scrub starts words at `#3A414C`; since that state is transient and the final state is `#EEF1F5`, the text is also exposed in full via the heading's accessible name; under reduced motion it is always full contrast.

**Focus:** global `:focus-visible { outline: 2px solid var(--c-cyan); outline-offset: 3px; border-radius: inherit; }`. On cyan buttons use `outline-color: var(--c-white)`. Never remove outlines; mouse clicks don't show it (`:focus-visible` only). Swatches show focus ring outside the selection ring (offset 5px).

**Semantics:**
- One `<h1>`: the hero `UMBRA` (with visually hidden suffix `— VANTA all-electric hypercar`). Section titles are `<h2>`, panel/callout titles `<h3>`.
- Landmarks: `<header>`, `<nav aria-label="Primary">`, `<main id="main">`, each section `<section aria-labelledby>`, `<footer>`.
- Decorative SVG (grid, corners, coordinates, flow lines, noise, glow) `aria-hidden="true"` + `focusable="false"`. Content SVGs (`CarSilhouette`, `PowerCurve`, `InteriorWireframe`, feature visuals) have `role="img"` + `<title>` (and `PowerCurve` a `<desc>` summarising: "Power rises to a peak of 1,470 kW at 140 km/h and holds until 300 km/h").
- Spec counters: final value in the DOM text; the animating value is in an `aria-hidden` span while a visually-hidden span holds the final value, so screen readers never hear intermediate numbers.
- SplitText: use `aria: "auto"` (aria-label on parent, aria-hidden children). ScrubText likewise.
- Horizontal pin is vertical-scroll-driven, so keyboard users reach every panel by Tab/Arrow/PageDown; panels contain no interactive content, so tab order is unaffected and all panel text stays in DOM order for screen readers.
- Configurator: each group is `<fieldset>` + `<legend>` with native `<input type="radio">` visually hidden inside `<label>` swatches (arrow keys work natively). Swatch label text = paint name + price (`Abyss Blue, plus €24,000`). Price changes announced via `aria-live="polite"` region (debounced 300ms).
- Form: visible `<label for>` on every field, `autocomplete` (`name`, `email`, `country-name`), errors on blur, linked with `aria-describedby`, `aria-invalid`; error text in `--c-silver` with a cyan `!` mono prefix (no red — colour isn't the only signal; the prefix + message carry it). Submit button stays enabled; on submit with errors, focus moves to the first invalid field.
- Mobile menu: `role="dialog"`, `aria-modal="true"`, focus trap, focus returns to `Menu` button on close, `Esc` closes, body scroll locked (Lenis `stop()`).
- Touch targets ≥ 44×44 (swatches 44px on mobile, nav buttons, form controls 48px tall).
- No auto-playing content longer than 5s without control: the telemetry jitter and feature loops pause out of view and are disabled under reduced motion; they are decorative and `aria-hidden`.
- Language `lang="en-GB"`; prices formatted with `Intl.NumberFormat('en-GB', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })`.
- No layout shift: fonts via next/font (size-adjust fallback), counters with fixed `min-width` in `ch`, SVGs with explicit `viewBox` and aspect-ratio boxes, pinned sections get `pinSpacing` reserved from first paint.

---

## Implementation notes (code agent)

Static build is done. Every section, visual and line of copy is in place. **The markup shows the reduced-motion end state**: car lit (reveal rect full width, lit layer at 35%), rim drawn, lights on, HUD paths drawn, counters at their final values, footer wordmark fully filled, `--sweep` at 50%. The animation agent should set initial states with `gsap.set` inside `useGSAP`/matchMedia. No `src/animations/*` files exist yet. Content lives in `src/content/*.ts`, media slots in `src/content/media.ts`, and types in `src/types/content.ts`.

### Animation hooks (selector → intended animation)
| Selector | Where | Intended animation |
|---|---|---|
| `[data-pin="hero"]` | Hero section | pin +150% (mobile +100%), scrub timeline §5.1 |
| `[data-hero-grid]`/`[data-blueprint]`, `[data-floor-glow]`, `[data-hero-corners] [data-corner]`, `[data-hero-coords]` | Hero | load timeline fades/slides |
| `[data-hero-outline][data-split]` | Hero h1 outline copy | SplitText chars yPercent 110 → 0 |
| `[data-hero-fill]` (`.sweep-text`) | Hero h1 filled copy | tween CSS var `--sweep` 0% → 100% (registered `@property`) |
| `[data-hero-car]`, `[data-hero-text] [data-hero-item]`, `[data-hero-meta]`, `[data-scroll-cue-line]` | Hero | parallax/scale, staggered intro, fade out, cue pulse |
| `[data-car-rim]` (pathLength=1) | CarSilhouette | stroke-dashoffset draw-in |
| `[data-car-lights]`, `[data-car-underglow]` | CarSilhouette | flicker on |
| `[data-sweep-bar]` (x=-600, inside `skewX(-18)` g), `[data-reveal-rect]` (width 1600, opacity .35), `[data-car-lit]` | LightSweep mask | bar x → 1900; reveal width 0 → 1600 |
| `[data-car-wheels] .spokes` / `[data-spokes]` | Wheel | rotation (`transform-box: fill-box; origin: center` already set, so the hub is the centre) |
| `[data-car-wing]`/`[data-wing]` (opacity 0 in hero) | CarSilhouette | opacity/y in at 0.55–0.80 |
| `[data-split]` | all section h2s + feature h3s | SplitText lines/chars reveal |
| `[data-reveal]`, `[data-reveal-stagger]` | leads, body copy, lists | generic reveal |
| `[data-scrub-text] [data-scrub-word]` | Manifesto statement | scrubbed opacity/colour per word |
| `[data-manifesto-rule]`, `[data-signature]` | Manifesto | scaleX, fade |
| `[data-counter]` (data-value/decimals/from/pad), `[data-counter-value]`, `[data-counter-unit]` (`.is-settled` → cyan), `[data-counter-rule]`, `[data-counter-label]` | SpecCounter (performance ×4, reserve slots 99→63) | proxy-tween count; the value overlays an invisible copy of the final value, so it never shifts layout |
| `[data-curve]` (pathLength=1), `[data-curve-area]`, `[data-curve-marker]`, `[data-curve-tick]` | PowerCurve | dash draw, clip-path inset, marker scale, tick fade |
| `[data-spec-row]`, `[data-spec-rule]` | SpecTable | reveal + scaleX |
| `[data-pin="design"]`, `[data-track-viewport]`, `[data-track]`, `[data-panel="0..4"]` | DesignFeatures | horizontal pin (`hTween` on `[data-track]` x). **Without JS, the viewport is a native `overflow-x:auto` scroller at ≥1024.** Set `data-pinned="true"` on the section when pinning; CSS then switches the viewport to `overflow:hidden`. |
| `[data-panel-label]`, `[data-panel-title]`, `[data-panel-body]`, `[data-stat-rule]`, `[data-stat-value]`, `[data-panel-visual]`, `[data-media-frame] [data-corner]` | FeaturePanel | containerAnimation reveals, corner brackets |
| `[data-panel-progress]` (scaleX 0), `[data-panel-counter]` | DesignFeatures | progress bar + "01 / 04" text |
| `[data-visual-inner]` | each feature visual | parallax x 60 → -60 |
| `[data-flow]` (`.hud-flow`, dasharray 2 10) | AeroWingVisual | dashoffset loop 0 → -48 |
| `[data-wing]` (raised pose is its SVG `transform` attr), `[data-wing-struts]` | AeroWingVisual | rotate/translate (static = raised) |
| `[data-pulse]` | LightLineVisual | x 0 → 520 loop |
| `[data-exo-path]` (pathLength=1), `[data-exo-rib]`, `[data-exo-cell]` | ExoskeletonVisual | draw-in |
| `[data-wheel-flow]` | WheelVisual | dash loop; spokes via `[data-spokes]` |
| `[data-pin="interior"]`, `[data-wire-stage]` | Interior | pin +120%, scale push-in |
| `[data-wire-path]`, `[data-hud-path]` (+ `data-hud-order` 0–4), `[data-hud-battery]`, `[data-hud-speed]`, `[data-hud-soc]` | InteriorWireframe | staged draw-in, speed 0 → 248 |
| `[data-callout="A–D"]`, `[data-callout-leader]` (origin at anchor side), `[data-callout-dot]`, `[data-callout-text]`, `[data-callout-badge]` | HudCallout | sequential leader/dot/text reveal |
| `[data-telemetry-value]` (data-value/decimals) | TelemetryStrip | count-in + jitter loop |
| `[data-config-car]`, `[data-config-reflection]`, `[data-option-group]` | Configurator | stage entrance |
| `[data-layout-id="paint-ring"|"wheel-indicator"|"interior-indicator"]` | Swatch / OptionTile | convert to `motion.span layoutId` |
| `[data-swatch]` | Swatch | whileHover/whileTap (a CSS hover scale is in place now) |
| `[data-paint-name]`, `[data-paint-name-mobile]` | ConfigStage | AnimatePresence popLayout chars |
| `[data-animated-number]` (data-value), `[data-total-box]` | PriceSummary | spring number + border flash |
| `[data-summary-option]` | PriceSummary | motion.li layout |
| `[data-sticky-bar][data-visible]` | Configurator (mobile) | currently a CSS translate toggled by IntersectionObserver; can become Framer AnimatePresence |
| `[data-reserve-99]`, `[data-form-card]`, `[data-form-underglow]`, `[data-field]`, `[data-form-state]`, `[data-success-check]` (pathLength=1) | Reserve | parallax, clip reveal, field stagger, success draw |
| `[data-wordmark-fill]` (clip-path inset 0%), `[data-wordmark-progress]` | Footer | clip-path inset(100%→0) scrub, "CHARGING n%" text |
| `[data-back-to-top]`, all `a[href^="#"]` | Footer / nav | `lenis.scrollTo` |
| `[data-site-header]` (`data-scrolled`), `[data-nav-link]` (aria-current set by IntersectionObserver) | SiteHeader | hide on scroll down / show on scroll up |
| `[data-rail-fill]`, `[data-rail-index]` | ScrollRail | currently set by a rAF scroll listener; can be replaced with a ScrollTrigger scrub |
| `[data-cursor-glow]` (opacity 0, 640px, top-left 0,0) | CursorGlow | Framer springs translate3d, opacity in; boost inside `[data-glow-boost]` (hero, config stage) |
| `.glow-card` | MediaFrame (features), OptionTile | set `--gx/--gy` on pointermove (CSS `::before` is in place) |
| `[data-magnetic]` | primary/outline Buttons | magnetic pull ≤ 8px |
| `[data-mobile-menu]`, `[data-menu-link]` | MobileMenu | staggered entrance; call `lenis.stop()` while open (the scroll lock currently uses `overflow:hidden` on html) |

The root layout does not yet include LenisProvider or `MotionConfig reducedMotion="user"`; a comment in `src/app/layout.tsx` marks where they go.

### Deviations
- `--fs-stat` / `text-stat` is reduced to `clamp(2.25rem, 1.2rem + 2.6vw, 3.5rem)`. Michroma "1,470" measures 4.19em, so the specced 6.25rem max overflowed the 3-column cells at 1440 and the 2×2 grid at 390. Units wrap under the number when space is tight.
- Hero `UMBRA` font size is `min(--fs-mega, container/5.7)`, because the word is 5.62em wide and the 72px minimum overflowed at 390. On mobile it sits at top 22vh (spec: 16vh) to close the gap above the car. On desktop the car's bottom is 27vh (spec: 14vh) so the bottom-left text block and CTAs don't collide with the rear wheel at 1440×900. The headline therefore overlaps the car roof slightly, which matches the "behind the car" intent.
- The footer wordmark is sized as `container/5.2` so it spans the full container width (spec: "spans full container width"), instead of a fixed `--fs-mega`.
- The design intro title on desktop uses `min(--fs-h1, 5.2vw)` so "FOLLOWING" fits inside the 50vw intro panel.
- Interior anchored callouts appear only at ≥1280px (they collide at 1024). Between 1024 and 1279 the wireframe shows letter badges, with a 2-column callout list below. B is placed on the left so its text doesn't cover the battery arc. Callout text has a translucent `--c-void` backing for legibility.
- PowerCurve stretches its SVG (`preserveAspectRatio="none"`, non-scaling strokes) to fill 16:7 on desktop and 4:3 on mobile. Tick labels and the peak marker are HTML positioned in %, so text never distorts.
- The InteriorWireframe uses `xMidYMid slice`, so the mobile 4:3 frame crops to x 200–1400. Badge x-positions are converted for that crop.
- `TextField`/`SelectField`/`Checkbox` live together in `src/components/ui/fields.tsx`. Shared SVG geometry is in `src/components/visuals/geometry.ts`. The active-section observer is in `src/lib/useActiveSection.ts`.
- The Configurator receives the whole `ConfiguratorContent` object instead of separate `options/basePrice/deposit` props. The last changed group is stored in reducer state, which drives the debounced live announcement.
- The OG image tries to fetch Michroma at request time and falls back to sans-serif if the fetch fails.

---

## Implementation notes (animation agent)

All motion lives in `src/animations/`. The static markup stays the reduced-motion / no-JS end state. Start states are only set inside `gsap.matchMedia` (`desktop` / `mobile`, both `prefers-reduced-motion: no-preference`), so reverting a context (unmount, breakpoint change, switching to reduced motion) restores the authored markup.

### Files
| File | Role |
|---|---|
| `gsap.ts` | The one place where plugins are registered (`ScrollTrigger`, `SplitText`, `useGSAP`). Also sets `gsap.defaults({ ease: "expo.out", duration: 1.2 })` and holds the shared `MQ` conditions. Every module imports gsap from here. |
| `LenisProvider.tsx` | Lenis (§5.0 settings) driven by `gsap.ticker` with `lagSmoothing(0)` and `lenis.on("scroll", ScrollTrigger.update)`. Not created under reduced motion, and it is created or destroyed live if the media query flips. Delegates every `a[href^="#"]` click to `scrollToTarget()` (Lenis when active, native otherwise). `[data-back-to-top]` uses a 2s duration. Exposes `useLenis()`, `getLenis()` and `scrollToTarget()`. |
| `MotionProvider.tsx` | `MotionConfig reducedMotion="user"`. |
| `SiteAnimations.tsx` | Renders nothing and is mounted once at the end of `page.tsx`. Inside one `useGSAP` it creates a scoped `gsap.matchMedia(sectionEl)` per section, in DOM order so pin spacing is measured top-down. It also wires the page chrome (header, rail) and calls `ScrollTrigger.refresh()` after `document.fonts.ready` and `load`. |
| `reveal.ts` | Shared helpers: `revealIn` (`[data-reveal]`, plus children of `[data-reveal-stagger]` staggered 0.08), `splitReveal` / `splitAll` (SplitText `lines,words,chars`, `mask: "lines"`, `aria: "auto"`, `autoSplit`, with `onSplit` returning the tween), `counter` (proxy tween; returns a cleanup that restores the final text) and `drawable` (dasharray/dashoffset 1). |
| `sections/*.ts` | `hero`, `manifesto`, `performance`, `design`, `interior`, `configurator` (stage entrance + `paintSweep`), `reserve`, `footer`, `chrome` (header hide/show, rail scrub). |
| `usePointerEffects.ts` | Fine pointer only. `.glow-card` gets `--gx/--gy`. `[data-magnetic]` pulls up to 8px within an 80px radius: `gsap.quickTo` writes the CSS `translate` property, so it composes with the CSS press `scale`. Handlers are delegated, so buttons rendered later also work. |
| `useCursorGlow.ts` | Framer `useMotionValue` → `useSpring(120/20/0.6)` → translate3d. Fades in on first move. `boost` variant (scale 1.4) inside `[data-glow-boost]`. Used by `components/fx/CursorGlow.tsx`, which is only mounted for `(pointer: fine)` with motion allowed. |
| `SpokesPresence.tsx`, `PaintName.tsx`, `motion.ts` | Configurator Framer pieces (wheel spoke swap, char-staggered `popLayout` paint name) and the `springSnap` / `springSoft` / ease tokens. |

### Behaviour by section
- **Hero:** inline head script adds `html.anim-pending` (motion allowed only). CSS hides the hero layers until GSAP has applied start states; a 3s CSS failsafe animation reveals them if JS never arrives. Load timeline follows §5.1 (fonts-ready, or at most 1.2s). If hydration took longer than 2.8s the intro is skipped instead of re-hiding visible content. The scroll scrub is pinned +150% (mobile +100%, no car scale). Wheel rotation tweens a `--spin` custom property consumed by CSS `rotate` on `.spokes`: GSAP's own SVG transform origin fought the `fill-box`/centre origin and threw the spokes off the hub.
- **Manifesto:** words scrub opacity 0.14 → 1 only. No colour tween, keeping to the transform/opacity rule; white at 14% reads like `#3A414C`.
- **Performance:** counters per §5.3 with the ghost copy keeping width, the `.is-settled` unit flash, rules and labels. The power curve line is **wiped with `clip-path`** in lockstep with the area instead of dashoffset: dash maths is unreliable on the stretched (`preserveAspectRatio="none"` + non-scaling-stroke) SVG.
- **Design:** desktop sets `data-pinned="true"`, pins, and tweens `[data-track]` x as `hTween`. Panels use `containerAnimation` for label/title split/body/stat rule/stat count/corner brackets and visual parallax. Wing lift is an attr tween between the lowered pose and the authored raised `transform`. Flow lines toggle `.is-flowing` (CSS dash loop); the pulse loop plays and pauses on toggle; the exo draw and spoke spin are scrubbed. Progress `scaleX` and the `01 / 04` counter update in `onUpdate`. Mobile: card reveals, in-view loops, exo draws once.
- **Interior:** the pin uses `trigger: [data-wire-stage]`, `start: "center center"`, `pin: section`, +120%, so the draw happens with the wireframe in view (the section is taller than the viewport). The dashed racing line fades in (it has no `pathLength`). Callouts A→D (≥1280) and letter badges (<1280) appear in sequence. Speed and SOC count up while the stage pushes in. Telemetry counts in, then jitters every 2.5s while in view; the non-numeric `38:62` is left static.
- **Configurator:** shared `layoutId` ring and indicators (`paint-ring`, `wheel-indicator`, `interior-indicator`, springSnap; tile `overflow-hidden` removed so the bar isn't clipped in transit). Swatches use whileHover/whileTap. A GSAP one-shot sweep runs on paint change. Wheel spokes swap via AnimatePresence. Summary `motion.li` uses `layout="position"` with presence. `AnimatedNumber` uses `useSpring(90/20)` and jumps under reduced motion. The total box border flashes (WAAPI). The mobile sticky bar is AnimatePresence `y 100% → 0`. "Reserve this build" uses `scrollToTarget`.
- **Reserve:** outline `99` parallax, split title, slots `099 → 063`, form card clip-path wipe, then field stagger and underglow. The form ↔ success swap is AnimatePresence `mode="wait"` with the check drawn via `pathLength`; the button label crossfades to "Sending" with 3 pulsing dots.
- **Footer:** wordmark `clip-path` fills bottom-up, scrubbed, with the `CHARGING n%` label updating. Columns reveal with stagger 0.06.
- **Chrome:** header hides (`yPercent -100`) on scroll down past 400px and shows on scroll up or keyboard focus. The nav active underline is a Framer `layoutId="nav-underline"`; a CSS override hides the static active underline. The rail is a ScrollTrigger scrub (0.3); under reduced motion the original scroll listener keeps it accurate. The mobile menu fades in with staggered links and calls `lenis.stop()` / `start()`.

### Deviations / fixes outside src/animations
- Anchor offset: Lenis honours the global `[id] { scroll-margin-top: 72px }`, so `scrollTo` uses offset 0. The spec'd `-72` doubled the gap to 144px.
- `Interior.tsx`: the callout list was still visible at ≥1280 (`lg:grid` beat `min-[1280px]:hidden` in CSS order). It now uses `min-[1280px]:hidden!`.
- Magnetic pull uses GSAP `quickTo` rather than Framer `useSpring`, which allows one delegated handler for all buttons.
- Under reduced motion the desktop design track stays the native horizontal scroller (keyboard reachable) rather than a vertical stack.
- Noticed, not changed: the price total is set in Michroma, whose `€` glyph reads almost like a `0` ("02,482,000").

### Verification
`npm run lint` and `npm run build` are clean. Playwright on the prod server (:3114) at 1440×900 and 390×844 (touch), plus `reducedMotion: "reduce"` at both sizes and a no-JS check: no console errors or warnings, no horizontal overflow, nothing left invisible in view once triggers have fired. The configurator total reaches €2,482,000 after selecting Abyss Blue, Gloss Carbon and Cyan Stitch. Menu and nav anchors land 72px below the top, and back-to-top returns to 0. Screenshots are `04-anim-*.png` in the session scratchpad.

---

## Implementation notes (QA agent)

- Price total: the `€` is set in Inter Tight (`formatAmount` + a separate symbol span in `PriceSummary`), because Michroma's `€` read as a `0`.
- Interior callouts: `HudCallout` now takes an optional `vertical: "down"`, which puts the text below the anchor. D sits on the binnacle's right edge (980, 525) and drops down, so it no longer covers B's reticle dot, B's text (at 1280) or the SOC gauge. A moved to the yoke's left grip (630, 660) so its text clears the binnacle outline.
- Hero: the car's bottom offset has a px floor (`max(30vh,270px)` / `lg:max(27vh,250px)`) and its desktop width is capped at `120svh`. The wheels now clear the eyebrow and CTA block on short viewports (1280×720, 1366×768, 1024×768, 375×667, 360×640). They used to overlap it by up to 57px.
- Headline fit: `.fit-h1` / `.fit-h2` cap the font size inside an `@container` (section headers, feature panel titles), so the longest word fits its column. Before, "EXOSKELETON", "MONOLINE" and "INSTRUMENT." overflowed, and SplitText broke them mid-word. The reserve title renders the halves of "NINETY-NINE" as separate spans plus `<wbr>`, so it breaks at the hyphen.
- Configurator mobile sticky bar: the IntersectionObserver uses `rootMargin: -20% 0px` instead of `threshold: 0.2`. The old setting never re-fired on exit, so the bar stayed over the Reserve section.
- Swatches: Motion gives `whileTap` targets `tabindex=0`. The aria-hidden swatch spans were therefore 5 extra tab stops, and they now have `tabIndex={-1}`.
- Removed the unused duplicate `public/icon.svg` (the app icon is `src/app/icon.svg`).

## Mobile reliability + performance pass
Tested on the prod build with Playwright (iPhone 13 / Pixel 7, `page.tap`, CPU ×4, CDP touch flicks, rAF frame log + long-task observer). The menu already worked in every scenario: it is a sibling of the transformed header, not a child. Scrolling was already fairly light. iPhone 13: frames over 33ms went from 51 to 28, and main-thread task time from 14.0s to 13.4s.
- **Hero scroll-cue pulse pauses off screen** (IntersectionObserver). It was the only endless loop running everywhere on the page, and it forced a style + paint + commit on every frame.
- **Lenis is skipped on touch devices** (`(hover: none) and (pointer: coarse)`). Without `syncTouch` it never smoothed touch; it only added non-passive touch listeners and `<html>` class churn. Without Lenis, `scrollToTarget` uses native smooth scroll, or an instant jump with reduced motion.
- **The noise overlay has no `mix-blend-mode` on touch devices** (plain alpha 0.025).
- **Manifesto scrub on mobile** now runs `top 88%` → `bottom 30%`, about 620px on a phone (was about 390px, which one flick crossed, so the 14 words appeared at once). **Footer charge bar** below desktop now runs to `max`, about 350px (was about 60px, so it jumped from 0 to 100% in one flick). Desktop is unchanged.
- **Mobile menu panel** gets `overflow-y-auto overscroll-contain` and `data-lenis-prevent`, so it scrolls on short landscape screens.
