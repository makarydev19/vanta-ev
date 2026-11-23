import { MonoLabel } from "./MonoLabel";

type Props = {
  index: string;
  label: string;
  title: string;
  titleId: string;
  lead?: string;
  align?: "split" | "stack";
};

/**
 * Mono label + h2 title (+ optional lead).
 * Hooks: title has data-split (SplitText lines/chars), lead has data-reveal.
 */
export function SectionHeader({ index, label, title, titleId, lead, align = "stack" }: Props) {
  if (align === "split") {
    return (
      <div className="grid-v gap-y-6">
        <div className="@container col-span-full lg:col-span-7">
          <MonoLabel as="p" data-reveal="">
            {index} — {label}
          </MonoLabel>
          <h2 id={titleId} data-split="" className="fit-h1 mt-5 text-h1 lg:mt-6">
            {title}
          </h2>
        </div>
        {lead && (
          <p
            data-reveal=""
            className="col-span-full self-end text-lead font-light text-silver md:col-span-6 lg:col-span-4 lg:col-start-9"
          >
            {lead}
          </p>
        )}
      </div>
    );
  }
  return (
    <div className="@container">
      <MonoLabel as="p" data-reveal="">
        {index} — {label}
      </MonoLabel>
      <h2 id={titleId} data-split="" className="fit-h1 mt-5 text-h1 lg:mt-6">
        {title}
      </h2>
      {lead && (
        <p data-reveal="" className="measure mt-6 text-lead font-light text-silver">
          {lead}
        </p>
      )}
    </div>
  );
}
