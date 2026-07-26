import { localeSchema } from "../domain/remote-page.schemas";
import { InvalidLocaleError } from "../domain/remote-page.errors";
import { remotePageRepository } from "../infrastructure/mock-pages.repository";
export async function resolvePage(input: { locale: string; pathname: string }) {
  const locale = localeSchema.safeParse(input.locale);
  if (!locale.success) throw new InvalidLocaleError();
  return remotePageRepository.resolve(locale.data, input.pathname);
}
