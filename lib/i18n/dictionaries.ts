import "server-only";
import type { SupportedLocale } from "@/features/remote-pages/domain/remote-page.types";
import es from "./dictionaries/es.json";
import en from "./dictionaries/en.json";
const dictionaries = { es, en };
export type Dictionary = typeof es;
export const getDictionary = async (locale: SupportedLocale): Promise<Dictionary> => dictionaries[locale];
