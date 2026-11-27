export function Manifesto({
  muted,
  statement,
}: {
  muted: readonly string[];
  statement: string;
}) {
  return (
    <div data-reveal className="border-t border-line py-section">
      <p className="font-display text-title font-semibold wrap-break-word hyphens-auto text-subtle">
        {muted.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </p>
      <p className="mt-8 max-w-[28em] font-display text-lead">{statement}</p>
    </div>
  );
}
