import { buttonClass } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import type { Dictionary } from "@/i18n/getDictionary";

export function ProjectLinkLive({ url, t }: { url: string | null; t: Dictionary }) {
  if (!url) {
    return (
      <p className="flex items-center gap-2 text-sm text-subtle">
        <Icon name="link" />
        {t.common.linkPending}
      </p>
    );
  }
  return (
    <div>
      <ExternalLink
        href={url}
        newTabLabel={t.common.opensInNewTab}
        className={buttonClass()}
      >
        {t.projects.liveSite}
        <Icon name="arrowUpRight" />
      </ExternalLink>
    </div>
  );
}
