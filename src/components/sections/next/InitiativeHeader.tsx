import { Badge } from "@/components/ui/Badge";

interface InitiativeHeaderProps {
  label: string;
  number: number;
  stage: string;
}

export function InitiativeHeader({ label, number, stage }: InitiativeHeaderProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <p className="font-display text-sm text-accent uppercase">
        {label} {String(number).padStart(2, "0")}
      </p>
      <Badge tone="signal">{stage}</Badge>
    </div>
  );
}
