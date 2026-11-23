/** 80px blueprint grid with radial fade (§4.6). Hook: [data-blueprint]. */
export function BlueprintGrid({ className = "" }: { className?: string }) {
  return <div aria-hidden="true" data-blueprint="" className={`blueprint-grid pointer-events-none absolute inset-0 ${className}`} />;
}
