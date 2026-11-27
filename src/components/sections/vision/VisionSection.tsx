import { Container } from "@/components/layout/Container";
import type { SectionProps } from "../types";
import { DecadeChapter } from "./DecadeChapter";
import { IntelligenceChapter } from "./IntelligenceChapter";
import { Manifesto } from "./Manifesto";
import { Principles } from "./Principles";
import { TomorrowChapter } from "./TomorrowChapter";
import { VisionCover } from "./VisionCover";
import { WorkChapter } from "./WorkChapter";

export function VisionSection({ locale, t }: SectionProps) {
  return (
    <section id="vision" aria-labelledby="vision-title" className="bg-canvas">
      <VisionCover locale={locale} t={t} />
      <Container>
        <IntelligenceChapter locale={locale} />
        <DecadeChapter locale={locale} label={t.vision.timelineLabel} />
        <WorkChapter locale={locale} />
        <TomorrowChapter locale={locale} note={t.vision.rolesNote} />
        <Manifesto muted={t.vision.manifestoMuted} statement={t.vision.manifesto} />
      </Container>
      <Principles locale={locale} t={t} />
    </section>
  );
}
