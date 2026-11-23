export function SkipLink({ targetId }: { targetId: string }) {
  return (
    <a
      href={`#${targetId}`}
      className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-pill bg-cyan px-5 py-3 text-sm font-medium text-void transition-transform focus-visible:translate-y-0 focus-visible:outline-white"
    >
      Skip to content
    </a>
  );
}
