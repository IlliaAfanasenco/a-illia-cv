export function ChapterTitle({ numeral, title }: { numeral: string; title: string }) {
  return (
    <div>
      <p aria-hidden="true" className="font-display text-sm text-accent">
        {numeral}
      </p>
      <h3 className="mt-5 text-heading hyphens-auto">{title}</h3>
    </div>
  );
}
