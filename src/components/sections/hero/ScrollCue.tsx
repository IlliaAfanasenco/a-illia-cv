export function ScrollCue({ label }: { label: string }) {
  return (
    <div
      aria-hidden="true"
      className="absolute right-gutter bottom-6 hidden flex-col items-center gap-5 lg:flex [@media(max-height:50rem)]:hidden"
    >
      <span className="font-display text-label text-subtle uppercase">{label}</span>
      <span className="relative h-12 w-px overflow-hidden bg-line">
        <span className="absolute inset-0 animate-scroll-cue bg-cream/60" />
      </span>
    </div>
  );
}
