import { Container } from "@/components/layout/Container";
import type { Resolved } from "@/i18n/localize";
import { cn } from "@/lib/cn";
import type { Position, StoryChapter } from "@/types/content";
import { ChapterMedia } from "./ChapterMedia";
import { ChapterText } from "./ChapterText";
import { PositionLedger } from "./PositionLedger";

interface ChapterProps {
  anchor: string;
  chapter: Resolved<StoryChapter>;
  index: number;
  positions: Resolved<Position>[];
  labels: { chapter: string; positions: string; illustrative: string };
}

/** One step of the journey. Image and text swap sides on every other chapter. */
export function Chapter({ anchor, chapter, index, positions, labels }: ChapterProps) {
  const isMirrored = index % 2 === 1;

  return (
    <article id={anchor} className="scroll-mt-32 border-b border-line">
      <Container className="grid items-center gap-10 py-block lg:grid-cols-2">
        <div className={cn(isMirrored && "lg:order-2")}>
          {chapter.image ? (
            <ChapterMedia
              media={chapter.image}
              label={`${labels.chapter} ${String(index + 1).padStart(2, "0")}`}
              note={labels.illustrative}
            />
          ) : (
            <PositionLedger positions={positions} label={labels.positions} />
          )}
        </div>
        <ChapterText chapter={chapter} />
      </Container>
    </article>
  );
}
