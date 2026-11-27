"use client";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function PrintButton({ label }: { label: string }) {
  return (
    <Button size="small" onClick={() => window.print()}>
      <Icon name="download" />
      {label}
    </Button>
  );
}
