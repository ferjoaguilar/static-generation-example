import { NextRequest, NextResponse } from "next/server";
import { resolvePage } from "@/features/remote-pages/application/resolve-page";
import { RemotePageError } from "@/features/remote-pages/domain/remote-page.errors";

export async function GET(request: NextRequest) {
  const locale = request.nextUrl.searchParams.get("locale");
  const pathname = request.nextUrl.searchParams.get("pathname");
  if (!locale || !pathname) return NextResponse.json({ error: "locale and pathname are required" }, { status: 400 });
  try {
    const page = await resolvePage({ locale, pathname });
    return page ? NextResponse.json(page) : NextResponse.json({ error: "Page not found" }, { status: 404 });
  } catch (error) {
    if (error instanceof RemotePageError) return NextResponse.json({ error: error.code }, { status: error.status });
    throw error;
  }
}
