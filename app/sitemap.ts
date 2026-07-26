import type { MetadataRoute } from "next";
import { getPublishedPages } from "@/features/remote-pages/application/get-published-pages";
import { getPageById } from "@/features/remote-pages/application/get-page-by-id";
import { buildHreflangMap } from "@/lib/seo/build-hreflang-map";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await getPublishedPages();
  return Promise.all(pages.map(async (page) => {
    const document = await getPageById(page.pageId);
    return {
      url: page.seo.canonicalUrl, lastModified: new Date(page.updatedAt),
      changeFrequency: "weekly" as const, priority: 0.8,
      alternates: document ? { languages: buildHreflangMap(document.translations, document.defaultLocale) } : undefined,
    };
  }));
}
