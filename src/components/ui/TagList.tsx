import { cn } from "@/lib/cn";

const variants = {
  outline: "border border-line px-3.5 py-2 text-muted",
  filled: "bg-cream/6 px-3.5 py-2 text-muted",
  signal: "bg-signal/12 px-3.5 py-2 text-cream/85",
  large: "border border-line-strong px-4 py-3 text-sm text-cream",
};

interface TagListProps {
  items: readonly string[];
  variant?: keyof typeof variants;
  label?: string;
  className?: string;
}

export function TagList({ items, variant = "outline", label, className }: TagListProps) {
  return (
    <ul
      data-reveal-group
      aria-label={label}
      className={cn("flex flex-wrap gap-2", variant === "large" && "gap-3", className)}
    >
      {items.map((item) => (
        <li key={item} className={cn("font-display text-xs", variants[variant])}>
          {item}
        </li>
      ))}
    </ul>
  );
}
