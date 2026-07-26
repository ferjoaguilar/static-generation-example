import type { Metadata } from "next";
import type { PageTranslation, RemoteContentPage } from "@/features/remote-pages/domain/remote-page.types";
import { buildHreflangMap } from "./build-hreflang-map";

export function buildPageMetadata(page: PageTranslation, document: RemoteContentPage): Metadata {
  return {
    title: page.seo.title,
    description: page.seo.description,
    alternates: { canonical: page.seo.canonicalUrl, languages: buildHreflangMap(document.translations, document.defaultLocale) },
    robots: page.seo.robots ?? { index: true, follow: true },
    openGraph: {
      type: "website", locale: page.locale, url: page.seo.canonicalUrl,
      title: page.seo.openGraph?.title ?? page.seo.title,
      description: page.seo.openGraph?.description ?? page.seo.description,
      images: page.seo.openGraph?.image ? [page.seo.openGraph.image] : undefined,
    },
  };
}
