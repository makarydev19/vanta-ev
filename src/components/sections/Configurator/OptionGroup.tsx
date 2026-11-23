import type { Option, Paint } from "@/types/content";
import { Swatch } from "./Swatch";
import { OptionTile } from "./OptionTile";

type Props = {
  legend: string;
  name: string;
  options: Option[];
  value: string;
  onChange(id: string): void;
  kind: "swatch" | "tile";
  layoutId: string;
};

/** Fieldset + legend radio group. Hook: [data-option-group] (reveal stagger). */
export function OptionGroup({ legend, name, options, value, onChange, kind, layoutId }: Props) {
  const selected = options.find((o) => o.id === value);
  return (
    <fieldset data-option-group={name} className="m-0 min-w-0 border-0 border-t border-line p-0 pt-6">
      <legend className="float-left w-full p-0">
        <span className="mono block text-mute">{legend}</span>
        <span className="mt-2 block text-body font-medium text-white" aria-hidden="true">
          {selected?.name}
        </span>
      </legend>
      <div className={`clear-both pt-4 ${kind === "swatch" ? "flex flex-wrap gap-4" : "flex flex-col gap-2"}`}>
        {options.map((o) =>
          kind === "swatch" ? (
            <Swatch
              key={o.id}
              option={o as Paint}
              selected={o.id === value}
              layoutId={layoutId}
              name={name}
              onChange={onChange}
            />
          ) : (
            <OptionTile
              key={o.id}
              option={o}
              selected={o.id === value}
              layoutId={layoutId}
              name={name}
              onChange={onChange}
            />
          ),
        )}
      </div>
    </fieldset>
  );
}
