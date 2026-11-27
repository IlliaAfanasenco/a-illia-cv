import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { projects } from "@/content/projects";
import { locales } from "@/i18n/config";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  const paths = ["", "/cv", ...projects.map((project) => `/projects/${project.slug}`)];
  return locales.flatMap((locale) =>
    paths.map((path) => ({ url: `${site.url}/${locale}${path}` })),
  );
}
