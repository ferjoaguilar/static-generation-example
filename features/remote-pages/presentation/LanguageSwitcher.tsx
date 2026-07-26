import Link from "next/link";
import type { PageTranslation, SupportedLocale } from "../domain/remote-page.types";
import type { Dictionary } from "@/lib/i18n/dictionaries";

export function LanguageSwitcher({ currentLocale, translations, dictionary }: {
  currentLocale: SupportedLocale; translations: PageTranslation[]; dictionary: Dictionary;
}) {
  const names = { es: dictionary.languageSwitcher.spanish, en: dictionary.languageSwitcher.english };
  return (
    <nav className="language-switcher" aria-label={dictionary.languageSwitcher.label}>
      {translations.filter((item) => item.status === "published").map((item) => (
        <Link key={item.id} href={`/${item.locale}/${item.pathname}`} hrefLang={item.locale}
          aria-current={item.locale === currentLocale ? "page" : undefined}>
          {names[item.locale]}
        </Link>
      ))}
    </nav>
  );
}
