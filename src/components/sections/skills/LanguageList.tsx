import type { Resolved } from "@/i18n/localize";
import { cn } from "@/lib/cn";
import type { Language } from "@/types/content";

export function LanguageList({
  languages,
  title,
  goal,
}: {
  languages: Resolved<Language>[];
  title: string;
  goal: string;
}) {
  return (
    <div>
      <h3 className="text-subtitle">{title}</h3>
      <dl data-reveal-group className="mt-6 border-t border-line">
        {languages.map((language) => (
          <div
            key={language.name}
            className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-line py-4.5"
          >
            <dt className="font-display text-subtitle">{language.name}</dt>
            <dd
              className={cn(
                "font-display text-xs tracking-widest wrap-break-word uppercase",
                language.learning ? "text-accent-soft" : "text-muted",
              )}
            >
              {language.level}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-sm text-subtle">{goal}</p>
    </div>
  );
}
