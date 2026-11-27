"use client";

import { useState } from "react";
import { platformDetails } from "@/config/platforms";
import { publishing } from "@/config/publishing";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/getDictionary";
import { cn } from "@/lib/cn";
import { type Platform, platforms, type Publication } from "@/types/publishing";
import { VideoCard } from "./VideoCard";
import { VideoPlaceholders } from "./VideoPlaceholders";

interface VideoGalleryProps {
  /** Newest first. */
  publications: Publication[];
  locale: Locale;
  t: Dictionary;
}

export function VideoGallery({ publications, locale, t }: VideoGalleryProps) {
  const [filter, setFilter] = useState<Platform | null>(null);
  const videos = publications
    .flatMap((publication) => {
      const post = publication.posts.find(
        (item) => filter === null || item.platform === filter,
      );
      return post ? [{ publication, post }] : [];
    })
    .slice(0, publishing.galleryLimit);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-5">
        <h3 className="text-heading">{t.building.gallery}</h3>
        <div role="group" aria-label={t.building.galleryFilter} className="flex gap-2">
          {[null, ...platforms].map((option) => (
            <button
              key={option ?? "all"}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
              className={cn(
                "min-h-11 border px-4 font-display text-sm transition-colors",
                filter === option
                  ? "border-cream bg-cream text-canvas"
                  : "border-line text-muted hover:text-cream",
              )}
            >
              {option ? platformDetails[option].name : t.building.all}
            </button>
          ))}
        </div>
      </div>

      {videos.length === 0 ? (
        <VideoPlaceholders filter={filter} message={t.building.galleryEmpty} />
      ) : (
        <ul className="relative mt-8 grid auto-cols-[60%] grid-flow-col gap-4 overflow-x-auto pb-3 sm:auto-cols-[32%] lg:grid-flow-row lg:grid-cols-6 lg:overflow-visible">
          {videos.map(({ publication, post }, index) => (
            <li
              key={`${publication.date}-${post.platform}-${index}`}
              // Alternating offsets give the row an editorial rhythm.
              className="lg:even:mt-12"
            >
              <VideoCard publication={publication} post={post} locale={locale} t={t} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
