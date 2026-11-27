import { cn } from "@/lib/cn";

/** Numbered section label preceded by a short accent rule. */
export function Eyebrow({
  children,
  className,
}: {
  children: string;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-display text-label text-subtle uppercase",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-10 bg-accent" />
      {children}
    </p>
  );
}
