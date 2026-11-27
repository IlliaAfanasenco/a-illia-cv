import { BrowserFrame, PhoneFrame } from "@/components/ui/DeviceFrame";
import type { Dictionary } from "@/i18n/getDictionary";
import type { Resolved } from "@/i18n/localize";
import { cn } from "@/lib/cn";
import type { Project } from "@/types/content";

export function CaseStudyGallery({
  project,
  t,
}: {
  project: Resolved<Project>;
  t: Dictionary["caseStudy"];
}) {
  return (
    <div className="flex flex-col gap-section">
      <section aria-labelledby="desktop-title">
        <h2 id="desktop-title" data-reveal className="text-title">
          {t.desktop}
        </h2>
        <div className="mt-block grid gap-6 lg:grid-cols-2">
          {project.desktop.map((media, index) => (
            <div
              key={media.src}
              data-reveal
              // The first screenshot spans the full width.
              className={cn(index === 0 && "lg:col-span-2")}
            >
              <BrowserFrame
                media={media}
                video={index === 0 ? project.video : null}
                sizes={index === 0 ? "100vw" : "(min-width: 64rem) 50vw, 100vw"}
              />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="mobile-title">
        <h2 id="mobile-title" data-reveal className="text-title">
          {t.mobile}
        </h2>
        <div
          data-reveal-group
          className="mt-block grid grid-cols-2 items-start gap-4 sm:grid-cols-3 sm:gap-10 lg:px-[10%]"
        >
          {project.mobile.map((media, index) => (
            <PhoneFrame
              key={media.src}
              media={media}
              sizes="(min-width: 40rem) 28vw, 48vw"
              className={cn(index === 1 && "sm:mt-16")}
            />
          ))}
        </div>
        <p className="mt-10 text-sm text-subtle">{t.captureNote}</p>
      </section>
    </div>
  );
}
