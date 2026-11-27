/** Shared timing so that motion feels the same everywhere. */
export const motion = {
  /** Media query under which decorative animation is allowed to run. */
  allowed: "(prefers-reduced-motion: no-preference)",
  duration: { quick: 0.5, base: 0.9, slow: 1.2 },
  ease: "expo.out",
  stagger: 0.08,
  revealDistance: 40,
  revealStart: "top 88%",
};
