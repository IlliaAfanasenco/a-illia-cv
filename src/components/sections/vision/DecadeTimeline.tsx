import { cn } from "@/lib/cn";

export function DecadeTimeline({
  items,
  label,
}: {
  items: { year: string; label: string }[];
  label: string;
}) {
  return (
    <ol data-reveal-group aria-label={label} className="grid md:grid-cols-5">
      {items.map((item, index) => {
        const isFuture = index === items.length - 1;
        return (
          <li key={item.year} className="relative border-t border-line pt-9 pb-6">
            <span
              aria-hidden="true"
              className={cn(
                "absolute -top-1 left-0 size-2.5",
                isFuture ? "bg-signal" : "bg-cream",
              )}
            />
            <p
              className={cn(
                "font-display text-heading font-semibold",
                isFuture && "text-signal",
              )}
            >
              {item.year}
            </p>
            <p className="mt-2 text-sm text-muted">{item.label}</p>
          </li>
        );
      })}
    </ol>
  );
}
