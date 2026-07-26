import Link from "next/link";
import { notFound } from "next/navigation";
import { isSupportedLocale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default async function LocaleHome({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();
  const dictionary = await getDictionary(locale);
  const prefix = locale === "es" ? "licencias-turisticas" : "tourist-licenses";
  return <main className="home-page"><h1>{dictionary.navigation.licenses}</h1>
    <Link href={`/${locale}/${prefix}/madrid`}>Madrid</Link>
    <Link href={`/${locale}/${prefix}/torla-ordesa`}>Torla-Ordesa</Link>
  </main>;
}
