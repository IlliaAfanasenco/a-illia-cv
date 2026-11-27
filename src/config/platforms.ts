import type { Platform } from "../types/publishing";
import { social } from "./social";

export const platformDetails: Record<Platform, { name: string; url: string | null }> = {
  instagram: { name: "Instagram", url: social.instagram },
  tiktok: { name: "TikTok", url: social.tiktok },
};
