import { describe, expect, it } from "vitest";
import { resolvePage } from "@/features/remote-pages/application/resolve-page";
import { InvalidLocaleError, RemoteUrlNotAllowedError } from "@/features/remote-pages/domain/remote-page.errors";
import { validateRemoteUrl } from "@/features/remote-pages/infrastructure/remote-html.client";
import { sanitizeRemoteHtml } from "@/lib/security/sanitize-remote-html";
import { sanitizeAndScopeRemoteCss } from "@/lib/security/sanitize-remote-css";
import { buildHreflangMap } from "@/lib/seo/build-hreflang-map";
import { getPageById } from "@/features/remote-pages/application/get-page-by-id";
import { getPublishedPages } from "@/features/remote-pages/application/get-published-pages";

describe("remote page routing", () => {
  for (const [locale, pathname, id] of [
    ["es", "licencias-turisticas/madrid", "license-madrid-es"],
    ["en", "tourist-licenses/madrid", "license-madrid-en"],
    ["es", "licencias-turisticas/torla-ordesa", "license-torla-ordesa-es"],
    ["en", "tourist-licenses/torla-ordesa", "license-torla-ordesa-en"],
  ] as const) it(`resolves ${id}`, async () => expect((await resolvePage({ locale, pathname }))?.id).toBe(id));
  it("returns null for unknown paths", async () => expect(await resolvePage({ locale: "es", pathname: "missing" })).toBeNull());
  it("rejects unsupported locales", async () => expect(resolvePage({ locale: "fr", pathname: "missing" })).rejects.toBeInstanceOf(InvalidLocaleError));
  it("creates all static params", async () => expect((await getPublishedPages()).map((p) => ({ locale: p.locale, segments: p.slugSegments }))).toHaveLength(4));
});

describe("security", () => {
  it("rejects unapproved hosts", () => expect(() => validateRemoteUrl("https://example.com/page")).toThrow(RemoteUrlNotAllowedError));
  it("removes scripts, event handlers and javascript URLs", () => {
    const result = sanitizeRemoteHtml('<script>alert(1)</script><a href="javascript:x" onclick="x()">Safe</a>');
    expect(result).not.toMatch(/script|onclick|javascript/i);
  });
  it("scopes CSS while preserving media rules", async () => {
    const css = await sanitizeAndScopeRemoteCss({ css: "h1,.hero{color:red}@media(min-width:1px){body{margin:0}}", scope: '[data-remote-page="x"]' });
    expect(css).toContain('[data-remote-page="x"] h1');
    expect(css).toContain("@media");
    expect(css).toContain('[data-remote-page="x"]{margin:0}');
  });
});

describe("SEO", () => {
  it("builds localized hreflang and x-default", async () => {
    const page = await getPageById("license-madrid");
    expect(page && buildHreflangMap(page.translations, page.defaultLocale)).toMatchObject({
      es: expect.stringContaining("/es/"), en: expect.stringContaining("/en/"), "x-default": expect.stringContaining("/es/"),
    });
  });
});
