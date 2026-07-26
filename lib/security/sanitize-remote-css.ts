import postcss from "postcss";
import prefixSelector from "postcss-prefix-selector";
import { ALLOWED_REMOTE_HOSTS } from "@/features/remote-pages/infrastructure/remote-html.client";

function normalizeAndAssertCssUrls(css: string, baseUrl?: string) {
  if (/expression\s*\(|javascript\s*:|(?:^|[;{])\s*behavior\s*:|-moz-binding/i.test(css)) throw new Error("Unsafe CSS");
  return css.replace(/url\(\s*(['"]?)(.*?)\1\s*\)/gi, (_match, _quote: string, value: string) => {
    if (/^(data:|#)/i.test(value)) return `url("${value}")`;
    let url: URL;
    try { url = new URL(value, baseUrl); } catch { throw new Error("Invalid CSS URL"); }
    if (url.protocol !== "https:" || !ALLOWED_REMOTE_HOSTS.has(url.hostname)) throw new Error("CSS URL host is not allowed");
    return `url("${url.href}")`;
  });
}

export async function sanitizeAndScopeRemoteCss(input: { css: string; scope: string; baseUrl?: string }): Promise<string> {
  const parsed = postcss.parse(input.css);
  parsed.walkAtRules("import", (rule) => { rule.remove(); });
  const safeCss = normalizeAndAssertCssUrls(parsed.toString(), input.baseUrl);
  const processor = postcss([
    prefixSelector({
      prefix: input.scope,
      transform(prefix, selector, prefixedSelector) {
        if (/^(html|body|:root)(\b|$)/.test(selector.trim())) {
          return selector.replace(/^(html|body|:root)/, prefix);
        }
        return selector.startsWith(prefix) ? selector : prefixedSelector;
      },
    }),
  ]);
  return (await processor.process(safeCss, { from: undefined })).css;
}
