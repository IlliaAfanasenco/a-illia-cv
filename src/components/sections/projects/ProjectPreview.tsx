import Image from "next/image";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { Icon } from "@/components/ui/Icon";
import { BrowserFrame, PhoneFrame } from "@/components/ui/DeviceFrame";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Resolved } from "@/i18n/localize";
import type { Project } from "@/types/content";

/** Composed stage: ambient backdrop, project number, desktop and mobile view. */
export function ProjectPreview({
  project,
  number,
  t,
}: {
  project: Resolved<Project>;
  number: string;
  t: Dictionary;
}) {
  const [desktop] = project.desktop;
  const [mobile] = project.mobile;
  if (!desktop || !mobile) return null;

  return (
    <div data-reveal className="group relative mb-8">
      <div className="relative aspect-4/3 overflow-hidden border border-line bg-canvas transition-colors duration-500 group-has-[a:hover]:border-accent sm:aspect-932/560">
        <Image
          src={desktop.src}
          alt=""
          fill
          sizes="30vw"
          className="scale-125 object-cover opacity-20 blur-2xl"
        />
        <div className="absolute inset-0 bg-linear-to-t from-canvas/80 to-transparent" />
        <BrowserFrame
          media={desktop}
          video={project.video}
          sizes="(min-width: 80rem) 50vw, 90vw"
          className="absolute top-[17%] left-[6%] w-[80%]"
        />
        <span
          aria-hidden="true"
          className="absolute top-2 left-4 font-display text-[length:clamp(3.5rem,6vw,6.5rem)] leading-none font-semibold text-cream/85 drop-shadow-lg"
        >
          {number}
        </span>
      </div>
      <PhoneFrame
        media={mobile}
        sizes="(min-width: 80rem) 12vw, 22vw"
        className="absolute right-[4%] -bottom-8 w-[21%] transition-transform duration-500 ease-expo group-has-[a:hover]:-translate-y-2 sm:w-[19%]"
      />
      {project.liveUrl && (
        // Covers the whole composition, so a click or tap anywhere opens the website.
        <ExternalLink
          href={project.liveUrl}
          newTabLabel={t.common.opensInNewTab}
          className="absolute inset-x-0 top-0 -bottom-8 flex items-start justify-end p-3"
        >
          <span className="sr-only">
            {t.projects.liveSite}: {project.name}
          </span>
          <span className="flex size-11 items-center justify-center border border-line-strong bg-canvas/80 transition-colors duration-300 group-has-[a:hover]:border-accent group-has-[a:hover]:bg-accent group-has-[a:hover]:text-canvas">
            <Icon name="arrowUpRight" className="size-5" />
          </span>
        </ExternalLink>
      )}
    </div>
  );
}
