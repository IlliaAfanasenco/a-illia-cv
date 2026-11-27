import { cn } from "@/lib/cn";

const tones = {
  neutral: "border-line-strong text-muted",
  accent: "border-accent/60 text-accent-soft",
  signal: "border-signal/50 text-signal",
};

/** Small framed status line with a square marker. */
export function Badge({
  children,
  tone = "neutral",
}: {
  children: string;
  tone?: keyof typeof tones;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 border px-3 py-1.5 font-display text-label uppercase",
        tones[tone],
      )}
    >
      <span aria-hidden="true" className="size-1.5 shrink-0 bg-current" />
      {children}
    </span>
  );
}
