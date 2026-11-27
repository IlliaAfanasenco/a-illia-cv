import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import { platformDetails } from "@/config/platforms";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";
import type { CalendarDay } from "@/types/publishing";

interface ActivityReadoutProps {
  day: CalendarDay;
  dayNumber: number;
  length: number;
  locale: Locale;
  t: Dictionary;
}

/** Details of the hovered or selected day. Stays in place, so its links are reachable. */
export function ActivityReadout({
  day,
  dayNumber,
  length,
  locale,
  t,
}: ActivityReadoutProps) {
  const { building } = t;
  const posts = day.publications.flatMap((publication) => publication.posts);

  return (
    <div className="grid min-h-24 content-center gap-3 border-y border-line py-4 md:grid-cols-[1.2fr_1fr_1.4fr] md:items-center md:gap-8">
      <p>
        <span className="block font-display text-subtitle">
          {formatDate(day.date, locale, {
            weekday: "short",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
        <span className="font-display text-xs text-subtle uppercase">
          {building.stats.day} {dayNumber} {building.stats.of} {length}
        </span>
      </p>
      <p
        className={cn(
          "font-display text-sm",
          day.status === "published" ? "text-accent-soft" : "text-muted",
        )}
      >
        {building.status[day.status]}
      </p>
      <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
        {day.status === "published" && posts.length === 0 && (
          <li className="text-muted">{building.platformPending}</li>
        )}
        {posts.map((post, index) => {
          const { name } = platformDetails[post.platform];
          return (
            <li key={`${post.platform}-${index}`}>
              {post.url ? (
                <ExternalLink
                  href={post.url}
                  newTabLabel={t.common.opensInNewTab}
                  className="flex items-center gap-2 underline decoration-accent underline-offset-4"
                >
                  <Icon name={post.platform} />
                  {building.watch} {name}
                </ExternalLink>
              ) : (
                <span className="flex items-center gap-2 text-muted">
                  <Icon name={post.platform} />
                  {name} · {building.videoPending}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
