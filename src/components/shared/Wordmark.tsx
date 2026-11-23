type Props = { text: string; fillOnScroll?: boolean; className?: string };

/**
 * Giant outline wordmark with a silver fill layer (§3.8).
 * Static = fully filled (reduced-motion state). Hooks: [data-wordmark],
 * [data-wordmark-fill] (clip-path inset(100% 0 0 0) → inset(0)),
 * [data-wordmark-progress] (CHARGING n% label).
 */
export function Wordmark({ text, fillOnScroll = true, className = "" }: Props) {
  return (
    <div className={`relative ${className}`} data-wordmark="">
      <p
        aria-hidden="true"
        className="display text-outline m-0 whitespace-nowrap text-center text-[length:var(--wordmark-size)] leading-[0.86]"
        style={{ WebkitTextStroke: "1px var(--c-line-strong)" }}
      >
        {text}
      </p>
      {fillOnScroll && (
        <p
          aria-hidden="true"
          data-wordmark-fill=""
          className="display absolute inset-0 m-0 whitespace-nowrap text-center text-[length:var(--wordmark-size)] leading-[0.86] text-silver"
          style={{ clipPath: "inset(0% 0 0 0)" }}
        >
          {text}
        </p>
      )}
      <span className="sr-only">{text}</span>
    </div>
  );
}
