import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export const controlClass =
  "mt-1 w-full border-b border-line bg-transparent py-3 text-cream placeholder:text-subtle focus:border-accent disabled:cursor-not-allowed";

interface FormFieldProps {
  label: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

/** The label wraps its control, so no ids are needed to connect them. */
export function FormField({ label, required, className, children }: FormFieldProps) {
  return (
    <label className={cn("block", className)}>
      <span className="font-display text-label text-subtle uppercase">
        {label}
        {required && " *"}
      </span>
      {children}
    </label>
  );
}
