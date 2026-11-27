"use client";

import { gsap } from "./gsap";
import { motion } from "./settings";

/** Elements already on screen are left alone, so nothing flashes after hydration. */
function belowTheFold(selector: string) {
  return gsap.utils
    .toArray<HTMLElement>(selector)
    .filter((element) => element.getBoundingClientRect().top > window.innerHeight);
}

function once(element: Element) {
  return { trigger: element, start: motion.revealStart, once: true };
}

/**
 * `data-reveal`: the element rises into place. Only opacity and position change, so
 * hidden content stays reachable for keyboards and screen readers.
 */
export function revealBlocks() {
  belowTheFold("[data-reveal]").forEach((element) => {
    gsap.from(element, {
      opacity: 0,
      y: motion.revealDistance,
      duration: motion.duration.base,
      ease: motion.ease,
      scrollTrigger: once(element),
    });
  });
}

/** `data-reveal-group`: direct children enter one after another. */
export function revealGroups() {
  belowTheFold("[data-reveal-group]").forEach((group) => {
    gsap.from(group.children, {
      opacity: 0,
      y: motion.revealDistance / 2,
      duration: motion.duration.base,
      ease: motion.ease,
      stagger: motion.stagger,
      scrollTrigger: once(group),
    });
  });
}

/** `data-parallax`: media drifts slightly against the scroll direction. */
export function parallaxMedia() {
  gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((element) => {
    gsap.fromTo(
      element,
      { yPercent: -5, scale: 1.12 },
      {
        yPercent: 5,
        scale: 1.12,
        ease: "none",
        scrollTrigger: {
          trigger: element.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });
}

/** `data-drift`: the hero backdrop moves slower than the page. */
export function driftBackdrop() {
  gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((element) => {
    gsap.to(element, {
      yPercent: 12,
      ease: "none",
      scrollTrigger: {
        trigger: element.parentElement,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  });
}

/** `data-strike`: draws the line through a rejected value. */
export function strikeWords() {
  gsap.utils.toArray<HTMLElement>("[data-strike]").forEach((line) => {
    gsap.from(line, {
      scaleX: 0,
      duration: motion.duration.slow,
      ease: motion.ease,
      delay: 0.25,
      scrollTrigger: once(line),
    });
  });
}
