import type { PageTranslation, SupportedLocale } from "@/features/remote-pages/domain/remote-page.types";

export function buildHreflangMap(translations: PageTranslation[], defaultLocale: SupportedLocale) {
  const languages: Record<string, string> = {};
  for (const translation of translations.filter((item) => item.status === "published")) languages[translation.locale] = translation.seo.canonicalUrl;
  const fallback = translations.find((item) => item.locale === defaultLocale && item.status === "published");
  if (fallback) languages["x-default"] = fallback.seo.canonicalUrl;
  return languages;
}
