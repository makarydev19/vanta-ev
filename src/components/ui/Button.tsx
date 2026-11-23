import type { MouseEventHandler, ReactNode } from "react";

type Props = {
  variant: "primary" | "outline" | "text";
  href?: string;
  type?: "button" | "submit";
  /** Animation hook: magnetic pull toward pointer (data-magnetic) */
  magnetic?: boolean;
  icon?: "arrow" | "none";
  size?: "md" | "sm";
  fullWidth?: boolean;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLElement>;
  className?: string;
  ariaLabel?: string;
};

function Arrow() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 16 16"
      width="16"
      height="16"
      className="btn-arrow shrink-0 transition-transform duration-200 ease-soft"
      data-btn-arrow
    >
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Pill button / link. Primary + outline have a fill layer ([data-btn-fill]) and a
 * rolling two-copy label ([data-btn-label]) animated on hover with CSS only.
 */
export function Button({
  variant,
  href,
  type = "button",
  magnetic = false,
  icon = "none",
  size = "md",
  fullWidth = false,
  children,
  onClick,
  className = "",
  ariaLabel,
}: Props) {
  const isText = variant === "text";
  const height = size === "sm" ? "h-10 px-5 text-sm" : "h-12 px-7 text-[0.9375rem]";
  const base = isText
    ? "group/btn relative inline-flex min-h-11 items-center gap-2 font-medium text-white"
    : `group/btn relative isolate inline-flex ${height} items-center justify-center overflow-hidden rounded-pill font-medium tracking-[0.01em] transition-transform duration-[120ms] active:scale-[0.97]`;
  const tone =
    variant === "primary"
      ? "bg-cyan text-void focus-visible:outline-white"
      : variant === "outline"
        ? "border border-cyan text-cyan hover:text-void"
        : "";
  const cls = `${base} ${tone} ${fullWidth ? "w-full" : ""} ${className}`;

  const inner = isText ? (
    <>
      <span className="link-underline">{children}</span>
      {icon === "arrow" && <Arrow />}
    </>
  ) : (
    <>
      {/* fill layer: slides up on hover */}
      <span
        aria-hidden="true"
        data-btn-fill
        className={`absolute inset-0 -z-10 translate-y-full transition-transform duration-[400ms] ease-out group-hover/btn:translate-y-0 ${
          variant === "primary" ? "bg-white" : "bg-cyan"
        }`}
      />
      {/* halo */}
      {variant === "primary" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-20 rounded-pill opacity-0 shadow-[0_0_40px_6px_var(--c-cyan-glow)] transition-opacity duration-[400ms] group-hover/btn:opacity-100"
        />
      )}
      <span className="relative flex items-center gap-2">
        <span className="relative block overflow-hidden" data-btn-label>
          <span className="block transition-transform duration-[400ms] ease-out group-hover/btn:-translate-y-full">
            {children}
          </span>
          <span
            aria-hidden="true"
            className="absolute inset-0 block translate-y-full transition-transform duration-[400ms] ease-out group-hover/btn:translate-y-0"
          >
            {children}
          </span>
        </span>
        {icon === "arrow" && <Arrow />}
      </span>
    </>
  );

  const shared = {
    className: cls,
    onClick,
    "aria-label": ariaLabel,
    "data-magnetic": magnetic ? "" : undefined,
    "data-button": variant,
  };

  if (href) {
    return (
      <a href={href} {...shared}>
        {inner}
      </a>
    );
  }
  return (
    <button type={type} {...shared}>
      {inner}
    </button>
  );
}
