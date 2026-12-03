import type { MetadataRoute } from "next";
import { LEGAL_PAGES, SITE_PAGES, SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...SITE_PAGES, ...LEGAL_PAGES].map((page) => ({
    url: `${SITE_URL}${page.href === "/" ? "" : page.href}`,
    changeFrequency: "monthly",
    priority: page.href === "/" ? 1 : SITE_PAGES.some((p) => p.href === page.href) ? 0.8 : 0.3,
  }));
}
