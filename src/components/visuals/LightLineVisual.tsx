const TICKS = Array.from({ length: 33 }, (_, i) => 80 + i * 20);

/**
 * The 2 mm Monoline filament (§4.4).
 * Hooks: data-visual-inner (parallax), data-pulse (x 0 → 520 loop),
 * data-light-line.
 */
export function LightLineVisual({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 800 600" className="block h-full w-full" role="img" aria-labelledby="vis-light-title">
      <title id="vis-light-title">{title}</title>
      <defs>
        <filter id="light-glow" filterUnits="userSpaceOnUse" x="0" y="200" width="800" height="200">
          <feGaussianBlur stdDeviation="5" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="pulse-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#EEF1F5" stopOpacity="0" />
          <stop offset="0.7" stopColor="#EEF1F5" stopOpacity="1" />
          <stop offset="1" stopColor="#EEF1F5" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill="#08090B" />
      <g data-visual-inner="">
        <rect data-light-line="" x="80" y="299" width="640" height="2" fill="var(--c-cyan)" filter="url(#light-glow)" />
        <rect data-pulse="" x="80" y="299" width="120" height="2" fill="url(#pulse-grad)" filter="url(#light-glow)" />
        {/* height dimension */}
        <g stroke="#6B7380" strokeWidth="1" aria-hidden="true">
          <line x1="732" y1="299" x2="760" y2="299" />
          <line x1="732" y1="301" x2="760" y2="301" />
          <line x1="752" y1="270" x2="752" y2="296" />
          <line x1="752" y1="304" x2="752" y2="330" />
        </g>
        {/* ruler */}
        <g stroke="#3A414C" strokeWidth="1" aria-hidden="true">
          <line x1="80" y1="380" x2="720" y2="380" />
          {TICKS.map((x, i) => (
            <line key={x} x1={x} y1="380" x2={x} y2={i % 5 === 0 ? 400 : 390} stroke={i % 5 === 0 ? "#6B7380" : "#3A414C"} />
          ))}
        </g>
        <text x="80" y="432" fill="#8B93A0" fontFamily="var(--font-mono)" fontSize="16" letterSpacing="3">
          2.0 MM
        </text>
        <text x="720" y="432" fill="#8B93A0" fontFamily="var(--font-mono)" fontSize="16" letterSpacing="3" textAnchor="end">
          FILAMENT / FRONT → REAR
        </text>
      </g>
    </svg>
  );
}
