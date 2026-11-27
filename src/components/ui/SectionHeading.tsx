import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  size?: "title" | "display";
  className?: string;
  children?: ReactNode;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  size = "title",
  className,
  children,
}: SectionHeadingProps) {
  return (
    <header data-reveal className={className}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2
        id={id}
        className={cn(
          "mt-6 hyphens-auto",
          size === "title" ? "max-w-[16em] text-title" : "max-w-[12em] text-display",
        )}
      >
        {title}
      </h2>
      {children}
    </header>
  );
}
