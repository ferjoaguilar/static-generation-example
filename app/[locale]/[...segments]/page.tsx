import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedPages } from "@/features/remote-pages/application/get-published-pages";
import { getPageById } from "@/features/remote-pages/application/get-page-by-id";
import { resolvePage } from "@/features/remote-pages/application/resolve-page";
import { RemotePageRenderer } from "@/features/remote-pages/presentation/RemotePageRenderer";
import { buildPageMetadata } from "@/lib/seo/build-page-metadata";
import { InvalidLocaleError } from "@/features/remote-pages/domain/remote-page.errors";

type RouteParams = { locale: string; segments: string[] };
export const dynamicParams = false;
export const revalidate = 86400;

export async function generateStaticParams() {
  return (await getPublishedPages()).map(({ locale, slugSegments }) => ({ locale, segments: slugSegments }));
}

async function resolveRoute(params: Promise<RouteParams>) {
  const { locale, segments } = await params;
  try { return await resolvePage({ locale, pathname: segments.join("/") }); }
  catch (error) { if (error instanceof InvalidLocaleError) notFound(); throw error; }
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const page = await resolveRoute(params);
  if (!page) notFound();
  const document = await getPageById(page.pageId);
  if (!document) notFound();
  return buildPageMetadata(page, document);
}

export default async function RemotePage({ params }: { params: Promise<RouteParams> }) {
  const page = await resolveRoute(params);
  if (!page) notFound();
  const document = await getPageById(page.pageId);
  if (!document) notFound();
  return <RemotePageRenderer page={page} translations={document.translations} />;
}
