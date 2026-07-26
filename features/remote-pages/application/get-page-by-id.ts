import { remotePageRepository } from "../infrastructure/mock-pages.repository";
export const getPageById = (pageId: string) => remotePageRepository.findByPageId(pageId);
