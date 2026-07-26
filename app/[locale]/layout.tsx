import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import { isSupportedLocale } from "@/lib/i18n/config";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
export const metadata: Metadata = { metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000") };

export function generateStaticParams() { return [{ locale: "es" }, { locale: "en" }]; }

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  return <html lang={locale} className={geist.variable}><body>{children}</body></html>;
}
