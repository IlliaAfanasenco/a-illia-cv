import { Icon } from "@/components/ui/Icon";
import { platformDetails } from "@/config/platforms";
import { cn } from "@/lib/cn";
import { type Platform, platforms } from "@/types/publishing";

const FRAMES = 6;

/** Empty 9:16 frames shown until videos are logged. No invented content. */
export function VideoPlaceholders({
  filter,
  message,
}: {
  filter: Platform | null;
  message: string;
}) {
  return (
    <div className="mt-8">
      <p className="text-sm text-muted">{message}</p>
      <ul
        aria-hidden="true"
        className="mt-6 grid grid-cols-3 gap-3 pb-12 sm:gap-4 lg:grid-cols-6"
      >
        {Array.from({ length: FRAMES }, (_, index) => {
          const platform = filter ?? platforms[index % platforms.length] ?? "instagram";
          return (
            <li
              key={index}
              className={cn(
                "flex aspect-9/16 flex-col items-center justify-center gap-3 border border-dashed border-line-strong text-subtle",
                index % 2 === 1 && "translate-y-12",
              )}
            >
              <Icon name={platform} className="size-6" />
              <span className="font-display text-xs">
                {platformDetails[platform].name}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
