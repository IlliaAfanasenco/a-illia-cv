"use client";

import { gsap } from "./gsap";
import { motion } from "./settings";

/** Fills the published days one after another when the calendar scrolls into view. */
export function fillCalendar(grid: HTMLElement) {
  const media = gsap.matchMedia();
  media.add(motion.allowed, () => {
    const published = grid.querySelectorAll('[data-status="published"]');
    if (published.length === 0) return;
    gsap.from(published, {
      scale: 0,
      opacity: 0,
      duration: motion.duration.quick,
      ease: "back.out(2)",
      stagger: { amount: 1.6 },
      scrollTrigger: { trigger: grid, start: "top 80%", once: true },
    });
  });
  return () => media.revert();
}
