import type { ComponentPropsWithoutRef } from "react";

/** Link to another website, opened in a new tab and announced as such. */
export function ExternalLink({
  newTabLabel,
  children,
  ...props
}: ComponentPropsWithoutRef<"a"> & { newTabLabel: string }) {
  return (
    <a {...props} target="_blank" rel="noreferrer">
      {children}
      <span className="sr-only"> {newTabLabel}</span>
    </a>
  );
}
