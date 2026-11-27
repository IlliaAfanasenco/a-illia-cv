"use client";

import { usePathname } from "next/navigation";
import { gsap, useGSAP } from "@/animations/gsap";
import {
  driftBackdrop,
  parallaxMedia,
  revealBlocks,
  revealGroups,
  strikeWords,
} from "@/animations/reveals";
import { motion } from "@/animations/settings";

/**
 * Attaches scroll animations to `data-*` attributes, which lets the sections stay
 * Server Components. Everything is reverted on navigation and when the visitor
 * asks for reduced motion.
 */
export function ScrollAnimations() {
  const pathname = usePathname();

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(motion.allowed, () => {
        revealBlocks();
        revealGroups();
        parallaxMedia();
        driftBackdrop();
        strikeWords();
      });
      return () => media.revert();
    },
    { dependencies: [pathname], revertOnUpdate: true },
  );

  return null;
}
