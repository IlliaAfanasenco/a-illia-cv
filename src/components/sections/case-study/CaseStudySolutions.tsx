import type { Resolved } from "@/i18n/localize";
import type { Project } from "@/types/content";

export function CaseStudySolutions({
  solutions,
  title,
}: {
  solutions: Resolved<Project>["solutions"];
  title: string;
}) {
  return (
    <div>
      <h2 data-reveal className="text-title">
        {title}
      </h2>
      <ol data-reveal-group className="mt-block grid gap-x-10 lg:grid-cols-2">
        {solutions.map((solution, index) => (
          <li key={solution.title} className="border-t border-line py-8">
            <p className="font-display text-xs text-accent-soft">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 text-subtitle">{solution.title}</h3>
            <p className="mt-3 max-w-prose leading-relaxed text-muted">{solution.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
