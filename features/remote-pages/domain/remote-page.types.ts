export const SUPPORTED_LOCALES = ["es", "en"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];
export type PageStatus = "draft" | "published" | "archived";

export interface RemoteExtractionConfig {
  contentSelector?: string;
  removeSelectors?: string[];
  preserveSelectors?: string[];
}

export interface PageSeo {
  title: string;
  description: string;
  canonicalUrl: string;
  robots?: { index: boolean; follow: boolean };
  openGraph?: { title?: string; description?: string; image?: string };
}

export interface PageTranslation {
  id: string;
  pageId: string;
  locale: SupportedLocale;
  pathname: string;
  slugSegments: string[];
  htmlUrl: string;
  cssUrl: string;
  status: PageStatus;
  version: string;
  updatedAt: string;
  seo: PageSeo;
  extraction?: RemoteExtractionConfig;
}

export interface RemoteContentPage {
  id: string;
  contentKey: string;
  pageType: "tourism-license";
  defaultLocale: SupportedLocale;
  translations: PageTranslation[];
}

export interface NormalizedRemoteDocument {
  contentHtml: string;
  originalTitle?: string;
  detectedLanguage?: string;
  extractedStylesheets: string[];
}
