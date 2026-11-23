import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  as?: "span" | "p";
  tone?: "mute" | "cyan";
  className?: string;
} & Record<`data-${string}`, string | boolean | undefined>;

export function MonoLabel({ children, as: Tag = "span", tone = "mute", className = "", ...rest }: Props) {
  return (
    <Tag className={`mono ${tone === "cyan" ? "text-cyan" : "text-mute"} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
