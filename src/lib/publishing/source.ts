import log from "@/content/publishing/publications.json";
import type { Publication } from "@/types/publishing";
import { parsePublications } from "./parse.ts";

/**
 * The only place that knows where publications come from. To connect a CMS, an
 * admin panel or the Instagram/TikTok APIs, replace the body of this function and
 * keep the return type: the calendar, statistics and gallery stay unchanged.
 */
export async function getPublications(): Promise<Publication[]> {
  return parsePublications(log);
}
