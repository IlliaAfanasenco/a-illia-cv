import Link from "next/link";
import type { ReactNode } from "react";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon, type IconName } from "@/components/ui/Icon";
import { site } from "@/config/site";
import { social } from "@/config/social";
import type { SectionProps } from "../types";

const rowClass = "flex min-h-13 items-center gap-4 border-b border-line py-3";

function Row({
  icon,
  label,
  aside,
}: {
  icon: IconName;
  label: string;
  aside: ReactNode;
}) {
  return (
    <>
      <Icon name={icon} />
      <span className="flex-1">{label}</span>
      <span className="text-xs break-all text-subtle">{aside}</span>
    </>
  );
}

export function ContactLinks({ locale, t }: SectionProps) {
  const links: { icon: IconName; label: string; url: string | null }[] = [
    { icon: "mail", label: "Email", url: social.email && `mailto:${social.email}` },
    { icon: "linkedin", label: "LinkedIn", url: social.linkedin },
    { icon: "github", label: "GitHub", url: social.github },
    { icon: "instagram", label: "Instagram", url: social.instagram },
    { icon: "tiktok", label: "TikTok", url: social.tiktok },
    { icon: "globe", label: "Pixardia", url: social.pixardia },
  ];

  return (
    <ul className="border-t border-line">
      {links.map(({ icon, label, url }) => (
        <li key={label}>
          {url?.startsWith("mailto:") ? (
            <a href={url} className={`${rowClass} hover:text-accent-soft`}>
              <Row icon={icon} label={label} aside={url.replace("mailto:", "")} />
            </a>
          ) : url ? (
            <ExternalLink
              href={url}
              newTabLabel={t.common.opensInNewTab}
              className={`${rowClass} hover:text-accent-soft`}
            >
              <Row icon={icon} label={label} aside={<Icon name="arrowUpRight" />} />
            </ExternalLink>
          ) : (
            <p className={rowClass}>
              <Row icon={icon} label={label} aside={t.common.linkPending} />
            </p>
          )}
        </li>
      ))}
      <li>
        {site.cvFile ? (
          <a href={site.cvFile} download className={`${rowClass} hover:text-accent-soft`}>
            <Row
              icon="file"
              label={t.common.downloadCv}
              aside={<Icon name="download" />}
            />
          </a>
        ) : (
          <Link href={`/${locale}/cv`} className={`${rowClass} hover:text-accent-soft`}>
            <Row
              icon="file"
              label={t.common.downloadCv}
              aside={<Icon name="download" />}
            />
          </Link>
        )}
      </li>
    </ul>
  );
}
