import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** The one horizontal measure shared by the header, footer and every section. */
export function Container({ className, ...props }: ComponentPropsWithoutRef<"div">) {
  return (
    <div className={cn("mx-auto w-full max-w-site px-gutter", className)} {...props} />
  );
}
