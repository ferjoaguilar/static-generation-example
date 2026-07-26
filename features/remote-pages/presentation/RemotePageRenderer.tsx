import type { PageTranslation } from "../domain/remote-page.types";
import { getRemoteCss, getRemoteHtml } from "../infrastructure/remote-html.client";
import { normalizeRemoteDocument } from "../application/get-remote-document";
import { sanitizeRemoteHtml } from "@/lib/security/sanitize-remote-html";
import { sanitizeAndScopeRemoteCss } from "@/lib/security/sanitize-remote-css";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { RemoteStyles } from "./RemoteStyles";

function jsonLd(value: unknown) { return JSON.stringify(value).replace(/</g, "\\u003c"); }

export async function RemotePageRenderer({ page, translations }: { page: PageTranslation; translations: PageTranslation[] }) {
  const tags = [`remote-page:${page.pageId}`, `remote-page:${page.id}`];
  const [rawHtml, rawCss, dictionary] = await Promise.all([
    getRemoteHtml(page.htmlUrl, tags), getRemoteCss(page.cssUrl, tags), getDictionary(page.locale),
  ]);
  const normalized = normalizeRemoteDocument(rawHtml, page.htmlUrl, page.extraction);
  const safeHtml = sanitizeRemoteHtml(normalized.contentHtml);
  const scope = `[data-remote-page="${page.pageId}"]`;
  const scopedCss = await sanitizeAndScopeRemoteCss({ css: rawCss, scope, baseUrl: page.cssUrl });
  const location = page.slugSegments.at(-1)?.replaceAll("-", " ") ?? "";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const structuredData = [
    { "@context": "https://schema.org", "@type": "WebPage", name: page.seo.title, description: page.seo.description, url: page.seo.canonicalUrl, inLanguage: page.locale },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: dictionary.navigation.home, item: `${siteUrl}/${page.locale}` },
      { "@type": "ListItem", position: 2, name: dictionary.navigation.licenses },
      { "@type": "ListItem", position: 3, name: location, item: page.seo.canonicalUrl },
    ] },
    { "@context": "https://schema.org", "@type": "Service", name: page.seo.title, areaServed: location, provider: { "@type": "Organization", name: "DYGAV", url: siteUrl } },
  ];
  return (
    <>
      <RemoteStyles css={scopedCss} />
      <LanguageSwitcher currentLocale={page.locale} translations={translations} dictionary={dictionary} />
      <div className="remote-license-page" data-remote-page={page.pageId} data-locale={page.locale}
        dangerouslySetInnerHTML={{ __html: safeHtml }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(structuredData) }} />
    </>
  );
}
