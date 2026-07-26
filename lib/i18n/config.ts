import { SUPPORTED_LOCALES, type SupportedLocale } from "@/features/remote-pages/domain/remote-page.types";
export const i18nConfig = { locales: SUPPORTED_LOCALES, defaultLocale: "es" } as const;
export const isSupportedLocale = (value: string): value is SupportedLocale => SUPPORTED_LOCALES.some((locale) => locale === value);
