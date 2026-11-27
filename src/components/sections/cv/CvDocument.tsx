import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/config/site";
import { social } from "@/config/social";
import { projects } from "@/content/projects";
import { languages, skillGroups } from "@/content/skills";
import { positions, storyChapters } from "@/content/story";
import { resolve } from "@/i18n/localize";
import type { SectionProps } from "../types";
import { CvBlock } from "./CvBlock";
import { PrintButton } from "./PrintButton";

/** A print-ready CV generated from the same content files as the website. */
export function CvDocument({ locale, t }: SectionProps) {
  // Short labels keep long profile addresses out of the printed page.
  const contacts = [
    { label: social.email, href: social.email && `mailto:${social.email}` },
    { label: "LinkedIn", href: social.linkedin },
    { label: social.github?.replace("https://", ""), href: social.github },
  ];

  return (
    <Container className="pt-28 pb-block print:p-0">
      <div className="mx-auto flex max-w-[56rem] flex-wrap justify-between gap-4 print:hidden">
        <Link
          href={`/${locale}`}
          className="flex min-h-11 items-center gap-3 font-display text-sm text-muted hover:text-cream"
        >
          <Icon name="arrowRight" className="rotate-180" />
          {t.cv.back}
        </Link>
        <PrintButton label={t.cv.print} />
      </div>

      <article className="mx-auto mt-6 max-w-[56rem] bg-cream p-6 text-canvas sm:p-12 print:mt-0 print:max-w-none print:bg-transparent print:p-0">
        <header className="pb-8">
          <h1 className="text-heading uppercase">{site.name}</h1>
          <p className="mt-2 font-display">{t.hero.tagline}</p>
          <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <span>{`${site.location.city}, ${site.location.countryCode}`}</span>
            {contacts.map(
              ({ label, href }) =>
                href && (
                  <a key={href} href={href} className="underline underline-offset-2">
                    {label}
                  </a>
                ),
            )}
          </p>
        </header>

        <CvBlock title={t.cv.profile}>
          <p>{t.hero.intro}</p>
        </CvBlock>

        <CvBlock title={t.cv.experience}>
          {resolve(positions, locale)
            .toReversed()
            .map((position) => (
              <p key={position.role}>
                <strong>{position.role}</strong>
                {[position.employer, position.period]
                  .filter(Boolean)
                  .map((detail) => ` · ${detail}`)}
              </p>
            ))}
        </CvBlock>

        <CvBlock title={t.cv.journey}>
          {resolve(storyChapters, locale).map((chapter) => (
            <div key={chapter.id} className="break-inside-avoid">
              <p>
                <strong>
                  {chapter.period} · {chapter.title}
                </strong>
              </p>
              <p>{chapter.body}</p>
            </div>
          ))}
        </CvBlock>

        <CvBlock title={t.cv.projects}>
          {resolve(projects, locale).map((project) => (
            <div key={project.slug} className="break-inside-avoid">
              <p>
                <strong>{project.name}</strong> · {project.context} · {project.status}
              </p>
              <p>{project.contribution}</p>
              <p>{project.stack.join(", ")}</p>
            </div>
          ))}
        </CvBlock>

        <CvBlock title={t.cv.skills}>
          {resolve(skillGroups, locale).map((group) => (
            <p key={group.id}>
              <strong>{group.label}:</strong> {group.skills.join(", ")}
            </p>
          ))}
        </CvBlock>

        <CvBlock title={t.cv.languages}>
          <p>
            {resolve(languages, locale)
              .map((language) => `${language.name} (${language.level})`)
              .join(" · ")}
          </p>
        </CvBlock>
      </article>
    </Container>
  );
}
