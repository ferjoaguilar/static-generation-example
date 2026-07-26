import * as cheerio from "cheerio";
import type { NormalizedRemoteDocument, RemoteExtractionConfig } from "../domain/remote-page.types";
import { RemoteContentError } from "../domain/remote-page.errors";

export function normalizeRemoteDocument(html: string, documentUrl: string, config: RemoteExtractionConfig = {}): NormalizedRemoteDocument {
  try {
    const $ = cheerio.load(html);
    const extractedStylesheets = $('link[rel="stylesheet"]').map((_, node) => $(node).attr("href")).get()
      .map((href) => new URL(href, documentUrl).href);
    const originalTitle = $("title").first().text().trim() || undefined;
    const detectedLanguage = $("html").attr("lang");
    $("script, iframe, object, embed, base, meta[http-equiv='refresh']").remove();
    $("noscript").filter((_, node) => /analytics|tracking|pixel/i.test($(node).text())).remove();
    for (const selector of config.removeSelectors ?? []) $(selector).remove();
    const content = $(config.contentSelector ?? "main").first();
    const root = content.length ? content : $("body").first();
    root.find("*").each((_, node) => {
      const element = $(node);
      for (const attribute of Object.keys(node.attribs ?? {})) {
        if (/^on/i.test(attribute) || attribute.toLowerCase() === "srcdoc") element.removeAttr(attribute);
      }
      for (const attribute of ["href", "src", "poster"]) {
        const value = element.attr(attribute);
        if (!value) continue;
        if (/^(javascript|data):/i.test(value)) element.removeAttr(attribute);
        else {
          try { element.attr(attribute, new URL(value, documentUrl).href); } catch { element.removeAttr(attribute); }
        }
      }
      if (element.is("img") && !element.attr("loading")) element.attr("loading", "lazy");
    });
    return { contentHtml: root.html() ?? "", originalTitle, detectedLanguage, extractedStylesheets };
  } catch (error) {
    if (error instanceof RemoteContentError) throw error;
    throw new RemoteContentError("PARSING_ERROR");
  }
}
