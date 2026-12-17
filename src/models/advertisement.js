import { createArticle } from './article.js';

export function createAdvertisement(values = {}) {
  return {
    ...createArticle(values),
    isImportant: false,
    isAdvertisement: true,
  };
}