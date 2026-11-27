import {
  platforms,
  type Platform,
  type Publication,
  type VideoMaterial,
} from "../../types/publishing.ts";
import { isDateKey } from "./dates.ts";

function fail(index: number, reason: string): never {
  throw new Error(`publications.json, entry ${index + 1}: ${reason}`);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPlatform(value: unknown): value is Platform {
  return platforms.some((platform) => platform === value);
}

function optionalString(value: unknown, index: number, field: string): string | null {
  if (value === undefined || value === null) return null;
  if (typeof value !== "string") fail(index, `"${field}" must be text`);
  return value;
}

/**
 * Media must be a file in /public. Social network CDN addresses expire, so remote
 * links are rejected.
 */
function localFile(value: unknown, index: number, field: string): string | null {
  const path = optionalString(value, index, field);
  if (path !== null && (!path.startsWith("/") || path.startsWith("//"))) {
    fail(index, `"${field}" must be a file path inside /public, starting with /`);
  }
  return path;
}

function parseTitle(value: unknown, index: number): Publication["title"] {
  if (value === undefined || value === null) return null;
  if (isRecord(value) && typeof value.en === "string" && typeof value.de === "string") {
    return { en: value.en, de: value.de };
  }
  return fail(index, '"title" needs both "en" and "de"');
}

/** Title and media, as written on a publication or on one platform's version. */
function parseMaterial(entry: Record<string, unknown>, index: number): VideoMaterial {
  const cover = localFile(entry.cover, index, "cover");
  const video = localFile(entry.video, index, "video");
  if (video && !cover) fail(index, '"video" needs a "cover" image as its poster');
  return { title: parseTitle(entry.title, index), cover, video };
}

function parseVersion(value: unknown, index: number): VideoMaterial | null {
  if (value === undefined || value === null) return null;
  if (!isRecord(value)) fail(index, '"version" must be an object');
  return parseMaterial(value, index);
}

function parsePosts(value: unknown, index: number): Publication["posts"] {
  // An empty list confirms the day without knowing platform or link yet.
  if (!Array.isArray(value)) fail(index, '"posts" must be a list');
  return value.map((post: unknown) => {
    if (!isRecord(post) || !isPlatform(post.platform)) {
      fail(index, `"platform" must be one of: ${platforms.join(", ")}`);
    }
    const url = optionalString(post.url, index, "url");
    if (url !== null && !url.startsWith("https://")) {
      fail(index, '"url" must start with https://');
    }
    const version = parseVersion(post.version, index);
    return { platform: post.platform, url, version };
  });
}

/**
 * Validates the hand-edited publication log. A typo stops the build with a
 * readable message instead of silently changing the statistics.
 */
export function parsePublications(input: unknown): Publication[] {
  if (!Array.isArray(input)) throw new Error("publications.json must contain a list");
  return input.map((entry: unknown, index) => {
    if (!isRecord(entry)) fail(index, "must be an object");
    const { date } = entry;
    if (typeof date !== "string" || !isDateKey(date)) {
      fail(index, '"date" must be a real day written as YYYY-MM-DD');
    }
    return {
      date,
      ...parseMaterial(entry, index),
      posts: parsePosts(entry.posts, index),
    };
  });
}
