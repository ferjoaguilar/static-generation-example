import { NextRequest, NextResponse } from "next/server";
import { getPublishedPages } from "@/features/remote-pages/application/get-published-pages";
import { localeSchema, pageStatusSchema } from "@/features/remote-pages/domain/remote-page.schemas";

export async function GET(request: NextRequest) {
  const localeValue = request.nextUrl.searchParams.get("locale");
  const statusValue = request.nextUrl.searchParams.get("status") ?? "published";
  const locale = localeValue ? localeSchema.safeParse(localeValue) : null;
  const status = pageStatusSchema.safeParse(statusValue);
  if ((locale && !locale.success) || !status.success) return NextResponse.json({ error: "Invalid filters" }, { status: 400 });
  const pages = status.data === "published" ? await getPublishedPages() : [];
  return NextResponse.json(locale?.success ? pages.filter((page) => page.locale === locale.data) : pages);
}
