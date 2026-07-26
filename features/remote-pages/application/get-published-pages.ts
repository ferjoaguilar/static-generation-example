import { remotePageRepository } from "../infrastructure/mock-pages.repository";
export const getPublishedPages = () => remotePageRepository.findAllPublished();
