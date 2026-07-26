import sanitizeHtml from "sanitize-html";
import { ALLOWED_REMOTE_HOSTS } from "@/features/remote-pages/infrastructure/remote-html.client";

const allowedTags = [
  "article", "section", "main", "aside", "nav", "div", "span", "h1", "h2", "h3", "h4", "h5", "h6",
  "p", "strong", "em", "small", "mark", "ul", "ol", "li", "a", "button", "img", "picture", "source",
  "figure", "figcaption", "table", "thead", "tbody", "tfoot", "tr", "th", "td", "blockquote", "details",
  "summary", "form", "label", "input", "textarea", "select", "option", "br", "hr",
];

function allowedAsset(value: string) {
  try { const url = new URL(value); return url.protocol === "https:" && ALLOWED_REMOTE_HOSTS.has(url.hostname); } catch { return false; }
}

export function sanitizeRemoteHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags,
    allowedAttributes: {
      "*": ["class", "id", "title", "aria-*", "data-*"],
      a: ["href", "target", "rel", "hreflang"],
      img: ["src", "alt", "width", "height", "loading", "decoding"],
      source: ["src", "srcset", "type", "media"],
      form: ["method"],
      input: ["type", "name", "value", "placeholder", "required", "checked"],
      textarea: ["name", "placeholder", "required", "rows", "cols"],
      select: ["name", "required"], option: ["value", "selected"],
      td: ["colspan", "rowspan"], th: ["colspan", "rowspan", "scope"],
      button: ["type", "name", "value"],
    },
    allowedSchemes: ["https", "mailto", "tel"],
    allowedSchemesByTag: { img: ["https"], source: ["https"], a: ["https", "mailto", "tel"] },
    transformTags: {
      a: (_tag, attrs) => {
        const href = attrs.href ?? "";
        if (href.startsWith("https:") && !allowedAsset(href) && attrs.target === "_blank") {
          attrs.rel = "noopener noreferrer";
        }
        return { tagName: "a", attribs: attrs };
      },
      form: (_tag, attrs) => {
        const safeAttributes = { ...attrs };
        delete safeAttributes.action;
        return { tagName: "form", attribs: safeAttributes };
      },
    },
    exclusiveFilter: (frame) => ["img", "source"].includes(frame.tag) && Boolean(frame.attribs.src && !allowedAsset(frame.attribs.src)),
    disallowedTagsMode: "discard",
  });
}
