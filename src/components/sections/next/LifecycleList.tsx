export function LifecycleList({
  label,
  steps,
}: {
  label: string;
  steps: readonly string[];
}) {
  return (
    <div>
      <p className="font-display text-label text-subtle uppercase">{label}</p>
      <ol data-reveal-group className="mt-4">
        {steps.map((step, index) => (
          <li
            key={step}
            className="group relative flex items-center gap-5 py-2.5 before:absolute before:top-0 before:bottom-0 before:left-1.25 before:w-px before:bg-line"
          >
            <span
              aria-hidden="true"
              className="relative size-2.75 border border-line-strong bg-canvas transition-colors group-hover:border-signal group-hover:bg-signal"
            />
            <span className="w-5 font-display text-xs text-subtle">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="font-display text-sm">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
