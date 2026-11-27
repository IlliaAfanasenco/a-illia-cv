import { buttonClass } from "@/components/ui/Button";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import { platformDetails } from "@/config/platforms";
import type { Dictionary } from "@/i18n/getDictionary";
import { platforms } from "@/types/publishing";

/** Instagram and TikTok presented as two directions of the personal brand. */
export function SocialChannels({ t }: { t: Dictionary }) {
  return (
    <div id="follow" className="scroll-mt-24">
      <h3 data-reveal className="text-title">
        {t.building.follow}
      </h3>
      <ul data-reveal-group className="mt-8 grid border-t border-line md:grid-cols-2">
        {platforms.map((platform) => {
          const { name, url } = platformDetails[platform];
          return (
            <li
              key={platform}
              className="flex flex-col items-start gap-5 border-b border-line py-10 md:odd:border-r md:odd:pr-10 md:even:pl-10"
            >
              <p className="flex items-center gap-4 font-display text-display font-semibold">
                <Icon name={platform} className="size-[0.7em] text-accent" />
                {name}
              </p>
              <p className="max-w-[28rem] text-muted">{t.building.platforms[platform]}</p>
              {url ? (
                <ExternalLink
                  href={url}
                  newTabLabel={t.common.opensInNewTab}
                  className={buttonClass({ variant: "outline" })}
                >
                  {name}
                  <Icon name="arrowUpRight" />
                </ExternalLink>
              ) : (
                <button
                  type="button"
                  disabled
                  className={buttonClass({ variant: "outline" })}
                >
                  {name} · {t.common.linkPending}
                </button>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
