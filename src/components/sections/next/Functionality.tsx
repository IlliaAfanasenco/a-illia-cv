import { TagList } from "@/components/ui/TagList";

export function Functionality({
  label,
  items,
}: {
  label: string;
  items: readonly string[];
}) {
  return (
    <div className="mt-7">
      <p className="font-display text-label text-subtle uppercase">{label}</p>
      <TagList items={items} variant="signal" className="mt-3" />
    </div>
  );
}
