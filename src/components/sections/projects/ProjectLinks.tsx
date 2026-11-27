import Link from "next/link";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Locale } from "@/i18n/config";

interface ProjectLinksProps {
  locale: Locale;
  slug: string;
  name: string;
  liveUrl: string | null;
  t: Dictionary;
}

export function ProjectLinks({ locale, slug, name, liveUrl, t }: ProjectLinksProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-3 font-display text-sm">
      <Link
        href={`/${locale}/projects/${slug}`}
        className="flex min-h-11 items-center gap-3 border-b border-accent font-semibold hover:text-accent-soft"
      >
        {t.projects.caseStudy}
        <span className="sr-only">: {name}</span>
        <Icon name="arrowRight" />
      </Link>
      {liveUrl ? (
        <ExternalLink
          href={liveUrl}
          newTabLabel={t.common.opensInNewTab}
          className="flex min-h-11 items-center gap-2 text-muted hover:text-cream"
        >
          {t.projects.liveSite}
          <Icon name="arrowUpRight" />
        </ExternalLink>
      ) : (
        <span className="flex items-center gap-2 text-subtle">
          <Icon name="link" />
          {t.common.linkPending}
        </span>
      )}
    </div>
  );
}
