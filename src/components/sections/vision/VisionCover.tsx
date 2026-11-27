import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { visionImages } from "@/content/vision";
import type { SectionProps } from "../types";

export function VisionCover({ locale, t }: SectionProps) {
  const { cover } = visionImages;

  return (
    <div className="relative isolate flex min-h-[min(54rem,100svh)] items-end overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Image
          src={cover.src}
          alt={cover.alt[locale]}
          fill
          quality={90}
          sizes="(min-width: 64rem) 100vw, 220vw"
          className="object-cover object-[28%_top]"
        />
        <div className="absolute inset-0 texture-grid" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-t from-canvas/90 to-transparent" />
      </div>
      <Container className="pt-section pb-block">
        <SectionHeading
          id="vision-title"
          eyebrow={t.vision.eyebrow}
          title={t.vision.title}
          size="display"
        >
          <p className="mt-9">
            <Badge>{t.vision.badge}</Badge>
          </p>
        </SectionHeading>
      </Container>
    </div>
  );
}
