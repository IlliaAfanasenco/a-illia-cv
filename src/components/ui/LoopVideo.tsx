"use client";

import { useEffect, useRef } from "react";
import { motion } from "@/animations/settings";
import { cn } from "@/lib/cn";

/**
 * Muted background loop. Nothing is downloaded until it scrolls into view, and
 * visitors who prefer reduced motion only ever see the poster.
 */
export function LoopVideo({
  src,
  poster,
  label,
  className,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !window.matchMedia(motion.allowed).matches) return;
    const observer = new IntersectionObserver((entries) => {
      // Fast scrolling can queue several records; only the latest one is current.
      const entry = entries.at(-1);
      // play() rejects when the browser blocks autoplay; the poster then stays.
      if (entry?.isIntersecting) video.play().catch(() => undefined);
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      aria-label={label}
      muted
      loop
      playsInline
      preload="none"
      className={cn("absolute inset-0 size-full object-cover", className)}
    />
  );
}
