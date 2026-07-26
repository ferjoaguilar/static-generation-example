import { RemoteContentError, RemoteUrlNotAllowedError } from "../domain/remote-page.errors";

export const ALLOWED_REMOTE_HOSTS = new Set([
  "dygav-official.nyc3.cdn.digitaloceanspaces.com",
  "dygav-storage.nyc3.cdn.digitaloceanspaces.com",
]);
const LIMITS = { html: 2 * 1024 * 1024, css: 1024 * 1024 };

export function validateRemoteUrl(value: string): URL {
  let url: URL;
  try { url = new URL(value); } catch { throw new RemoteUrlNotAllowedError(); }
  if (url.protocol !== "https:" || url.username || url.password || !ALLOWED_REMOTE_HOSTS.has(url.hostname)) {
    throw new RemoteUrlNotAllowedError();
  }
  return url;
}

async function getRemoteText(urlValue: string, kind: "html" | "css", tags: string[]) {
  const requestedUrl = validateRemoteUrl(urlValue);
  const response = await fetch(requestedUrl, {
    redirect: "follow",
    signal: AbortSignal.timeout(12_000),
    next: { revalidate: 86_400, tags },
  });
  if (!response.ok) throw new RemoteContentError(kind === "html" ? "HTML_UNAVAILABLE" : "CSS_UNAVAILABLE");
  validateRemoteUrl(response.url);
  const contentType = response.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes(kind === "html" ? "text/html" : "text/css")) throw new RemoteContentError("INVALID_CONTENT_TYPE");
  const declaredLength = Number(response.headers.get("content-length") ?? 0);
  if (declaredLength > LIMITS[kind]) throw new RemoteContentError("DOCUMENT_TOO_LARGE");
  const text = await response.text();
  if (new TextEncoder().encode(text).byteLength > LIMITS[kind]) throw new RemoteContentError("DOCUMENT_TOO_LARGE");
  return text;
}

export const getRemoteHtml = (url: string, tags: string[] = []) => getRemoteText(url, "html", tags);
export const getRemoteCss = (url: string, tags: string[] = []) => getRemoteText(url, "css", tags);
