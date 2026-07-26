import { remoteContentPageSchema } from "../domain/remote-page.schemas";
import type { RemoteContentPage, SupportedLocale } from "../domain/remote-page.types";
import type { RemotePageRepository } from "./page.repository";

const CDN = "https://dygav-official.nyc3.cdn.digitaloceanspaces.com/public/testing-pages";
const baseExtraction = { contentSelector: "main", removeSelectors: ["header", "footer", "script", "noscript", "iframe", "object", "embed", ".mobile-menu", ".cookie-banner"] };

const rawPages: RemoteContentPage[] = [
  {
    id: "license-madrid", contentKey: "tourism-license:madrid", pageType: "tourism-license", defaultLocale: "es",
    translations: [
      {
        id: "license-madrid-es", pageId: "license-madrid", locale: "es", pathname: "licencias-turisticas/madrid",
        slugSegments: ["licencias-turisticas", "madrid"], htmlUrl: `${CDN}/madrid/madrid_es.html`, cssUrl: `${CDN}/madrid/style.css`,
        status: "published", version: "1.0.0", updatedAt: "2026-07-25T00:00:00.000Z", extraction: baseExtraction,
        seo: { title: "Licencia turística en Madrid | DYGAV", description: "Información, requisitos y estudio de viabilidad para viviendas de uso turístico en Madrid.", canonicalUrl: "https://www.dygav.es/es/licencias-turisticas/madrid" },
      },
      {
        id: "license-madrid-en", pageId: "license-madrid", locale: "en", pathname: "tourist-licenses/madrid",
        slugSegments: ["tourist-licenses", "madrid"], htmlUrl: `${CDN}/madrid/madrid_en.html`, cssUrl: `${CDN}/madrid/style.css`,
        status: "published", version: "1.0.0", updatedAt: "2026-07-25T00:00:00.000Z", extraction: baseExtraction,
        seo: { title: "Tourist licence in Madrid | DYGAV", description: "Information, requirements and feasibility assessment for tourist accommodation in Madrid.", canonicalUrl: "https://www.dygav.es/en/tourist-licenses/madrid" },
      },
    ],
  },
  {
    id: "license-torla-ordesa", contentKey: "tourism-license:torla-ordesa", pageType: "tourism-license", defaultLocale: "es",
    translations: [
      {
        id: "license-torla-ordesa-es", pageId: "license-torla-ordesa", locale: "es", pathname: "licencias-turisticas/torla-ordesa",
        slugSegments: ["licencias-turisticas", "torla-ordesa"], htmlUrl: `${CDN}/torla-ordesa/torla_ordesa_es.html`, cssUrl: `${CDN}/torla-ordesa/torla_ordesa.css`,
        status: "published", version: "1.0.0", updatedAt: "2026-07-25T00:00:00.000Z", extraction: baseExtraction,
        seo: { title: "Licencia turística en Torla-Ordesa | DYGAV", description: "Información y requisitos para viviendas de uso turístico en Torla-Ordesa.", canonicalUrl: "https://www.dygav.es/es/licencias-turisticas/torla-ordesa" },
      },
      {
        id: "license-torla-ordesa-en", pageId: "license-torla-ordesa", locale: "en", pathname: "tourist-licenses/torla-ordesa",
        slugSegments: ["tourist-licenses", "torla-ordesa"], htmlUrl: `${CDN}/torla-ordesa/torla_ordesa_en.html`, cssUrl: `${CDN}/torla-ordesa/torla_ordesa.css`,
        status: "published", version: "1.0.0", updatedAt: "2026-07-25T00:00:00.000Z", extraction: baseExtraction,
        seo: { title: "Tourist licence in Torla-Ordesa | DYGAV", description: "Information and requirements for tourist accommodation in Torla-Ordesa.", canonicalUrl: "https://www.dygav.es/en/tourist-licenses/torla-ordesa" },
      },
    ],
  },
];

export const MOCK_PAGES = rawPages.map((page) => remoteContentPageSchema.parse(page));

export class MockRemotePageRepository implements RemotePageRepository {
  async findAllPublished() { return MOCK_PAGES.flatMap((page) => page.translations).filter((item) => item.status === "published"); }
  async findByPageId(pageId: string) { return MOCK_PAGES.find((page) => page.id === pageId) ?? null; }
  async resolve(locale: SupportedLocale, pathname: string) {
    return (await this.findAllPublished()).find((item) => item.locale === locale && item.pathname === pathname.replace(/^\/+|\/+$/g, "")) ?? null;
  }
}

export const remotePageRepository: RemotePageRepository = new MockRemotePageRepository();
