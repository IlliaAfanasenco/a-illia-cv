import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-accent font-semibold text-canvas hover:bg-cream",
  outline: "border border-line-strong text-cream hover:border-cream",
};

const sizes = {
  small: "min-h-11 gap-2.5 px-5 text-sm",
  large: "min-h-12.5 gap-4 px-8 text-sm",
};

interface ButtonStyle {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
}

/** Class list shared by links and buttons that look like buttons. */
export function buttonClass({ variant = "primary", size = "large" }: ButtonStyle = {}) {
  return cn(
    "inline-flex items-center justify-center font-display transition-colors duration-300",
    "disabled:cursor-not-allowed disabled:opacity-40",
    variants[variant],
    sizes[size],
  );
}

export function Button({
  variant,
  size,
  className,
  ...props
}: ComponentPropsWithoutRef<"button"> & ButtonStyle) {
  return <button className={cn(buttonClass({ variant, size }), className)} {...props} />;
}
