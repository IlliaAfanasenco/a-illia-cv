import { Container } from "@/components/layout/Container";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { publishing } from "@/config/publishing";
import { toDateKey } from "@/lib/publishing/dates";
import { createDemoLog } from "@/lib/publishing/demo";
import { getPublications } from "@/lib/publishing/source";
import type { SectionProps } from "../types";
import { ActivityBoard } from "./ActivityBoard";
import { SocialChannels } from "./SocialChannels";
import { VideoGallery } from "./VideoGallery";

export async function BuildingSection({ locale, t }: SectionProps) {
  const today = toDateKey(new Date(), publishing.timeZone);
  const { startDate, publications } = publishing.demo
    ? createDemoLog(today)
    : { startDate: publishing.startDate, publications: await getPublications() };
  const newestFirst = publications
    .filter((publication) => publication.date <= today)
    .toSorted((a, b) => b.date.localeCompare(a.date));
  const { building } = t;

  return (
    <section
      id="building"
      aria-labelledby="building-title"
      className="border-t border-line bg-canvas"
    >
      <Container className="py-section">
        <div className="grid items-end gap-10 lg:grid-cols-[932fr_655fr]">
          <SectionHeading
            id="building-title"
            eyebrow={building.eyebrow}
            title={building.title}
            size="display"
          />
          <div data-reveal className="flex flex-col gap-4 leading-normal text-muted">
            {building.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <a href="#follow" className={`mt-4 self-start ${buttonClass()}`}>
              {building.follow}
              <Icon name="arrowRight" />
            </a>
          </div>
        </div>

        <div className="mt-section">
          <div
            data-reveal
            className="mb-8 flex flex-wrap items-end justify-between gap-5"
          >
            <h3 className="text-title">{building.challenge}</h3>
            <p className="max-w-[28rem] text-sm text-muted">{building.challengeNote}</p>
          </div>
          {publishing.demo && (
            <p className="mb-4 border border-signal/50 px-4 py-3 text-sm text-signal">
              {building.demo}
            </p>
          )}
          {startDate === null && (
            <p className="mb-4 border-l-2 border-accent pl-4 text-sm text-muted">
              {building.startPending}
            </p>
          )}
          <ActivityBoard
            publications={publications}
            startDate={startDate}
            serverToday={today}
            locale={locale}
            t={t}
          />
        </div>

        <div className="mt-section">
          <VideoGallery publications={newestFirst} locale={locale} t={t} />
        </div>

        <div className="mt-section">
          <SocialChannels t={t} />
        </div>
      </Container>
    </section>
  );
}
