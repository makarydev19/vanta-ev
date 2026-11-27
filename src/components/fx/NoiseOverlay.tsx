/** Fixed full-page film grain (§2.5). Decorative. Touch devices drop the blend mode (`.noise-overlay`). */
export function NoiseOverlay({ opacity = 0.035 }: { opacity?: number }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className="noise-overlay pointer-events-none fixed inset-0 z-[60] h-full w-full mix-blend-overlay"
      style={{ opacity }}
    >
      <filter id="vanta-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#vanta-noise)" />
    </svg>
  );
}
