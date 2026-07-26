import { z } from "zod";

export const localeSchema = z.enum(["es", "en"]);
export const pageStatusSchema = z.enum(["draft", "published", "archived"]);
const httpsUrl = z.string().url().refine((value) => new URL(value).protocol === "https:");

export const pageTranslationSchema = z.object({
  id: z.string().min(1),
  pageId: z.string().min(1),
  locale: localeSchema,
  pathname: z.string().min(1).refine((value) => !value.startsWith("/")),
  slugSegments: z.array(z.string().min(1)).min(1),
  htmlUrl: httpsUrl,
  cssUrl: httpsUrl,
  status: pageStatusSchema,
  version: z.string().min(1),
  updatedAt: z.string().datetime(),
  seo: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    canonicalUrl: z.string().url(),
    robots: z.object({ index: z.boolean(), follow: z.boolean() }).optional(),
    openGraph: z.object({
      title: z.string().optional(),
      description: z.string().optional(),
      image: z.string().url().optional(),
    }).optional(),
  }),
  extraction: z.object({
    contentSelector: z.string().optional(),
    removeSelectors: z.array(z.string()).optional(),
    preserveSelectors: z.array(z.string()).optional(),
  }).optional(),
});

export const remoteContentPageSchema = z.object({
  id: z.string().min(1),
  contentKey: z.string().min(1),
  pageType: z.literal("tourism-license"),
  defaultLocale: localeSchema,
  translations: z.array(pageTranslationSchema).min(1),
});
