import { cn } from "@/lib/cn";

/** Short takeaway marked by a vertical accent rule. */
export function Quote({
  children,
  tone = "signal",
  className,
}: {
  children: string;
  tone?: "signal" | "accent";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "max-w-prose border-l-2 py-1 pl-4 font-display text-lg leading-relaxed text-cream",
        tone === "signal" ? "border-signal" : "border-accent",
        className,
      )}
    >
      {children}
    </p>
  );
}
