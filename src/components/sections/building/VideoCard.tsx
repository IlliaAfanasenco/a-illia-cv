import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import { platformDetails } from "@/config/platforms";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { formatDate } from "@/lib/format";
import type { PlatformPost, Publication } from "@/types/publishing";
import { VideoMedia } from "./VideoMedia";

interface VideoCardProps {
  publication: Publication;
  post: PlatformPost;
  locale: Locale;
  t: Dictionary;
}

/** Vertical 9:16 preview with date and platform; links to the original when known. */
export function VideoCard({ publication, post, locale, t }: VideoCardProps) {
  const { name } = platformDetails[post.platform];
  const material = post.version ?? publication;
  const title = material.title?.[locale] ?? t.building.untitled;
  const content = (
    <>
      <div className="relative aspect-9/16 overflow-hidden border border-line bg-surface transition-colors duration-500 group-hover:border-accent">
        <VideoMedia
          material={material}
          platform={post.platform}
          title={title}
          pendingLabel={t.building.previewPending}
        />
        <span className="absolute top-3 left-3 flex items-center gap-2 bg-canvas/80 px-2.5 py-1.5 font-display text-xs">
          <Icon name={post.platform} />
          {name}
        </span>
        {post.url && (
          <span className="absolute right-3 bottom-3 flex size-9 items-center justify-center border border-line-strong bg-canvas/80 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-canvas">
            <Icon name="arrowUpRight" />
          </span>
        )}
      </div>
      <p className="mt-3 font-display text-sm">{title}</p>
      <p className="mt-1 text-xs text-subtle">
        <time dateTime={publication.date}>{formatDate(publication.date, locale)}</time>
        {!post.url && ` · ${t.building.videoPending}`}
      </p>
    </>
  );

  return post.url ? (
    <ExternalLink
      href={post.url}
      newTabLabel={t.common.opensInNewTab}
      className="group block"
    >
      {content}
    </ExternalLink>
  ) : (
    <div className="group">{content}</div>
  );
}
