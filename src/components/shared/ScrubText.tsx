type Props = { text: string; as?: "h2" | "p"; id?: string; className?: string };

/**
 * Statement split into word spans for the scroll-scrubbed colour/opacity
 * reveal. Hooks: [data-scrub-text] on the element, [data-scrub-word] per word.
 * Words render at full contrast by default.
 */
export function ScrubText({ text, as: Tag = "h2", id, className = "" }: Props) {
  const words = text.split(" ");
  return (
    <Tag id={id} data-scrub-text="" className={className}>
      {words.map((w, i) => (
        <span key={i}>
          <span data-scrub-word="" className="inline-block">
            {w}
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}
