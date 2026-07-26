import { NextRequest, NextResponse } from "next/server";
import { i18nConfig } from "@/lib/i18n/config";
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasLocale = i18nConfig.locales.some((locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`));
  if (hasLocale) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/${i18nConfig.defaultLocale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}
export const config = { matcher: ["/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.[^/]+$).*)"] };
