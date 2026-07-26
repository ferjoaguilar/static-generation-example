import type { PageTranslation, RemoteContentPage, SupportedLocale } from "../domain/remote-page.types";

export interface RemotePageRepository {
  findAllPublished(): Promise<PageTranslation[]>;
  findByPageId(pageId: string): Promise<RemoteContentPage | null>;
  resolve(locale: SupportedLocale, pathname: string): Promise<PageTranslation | null>;
}
