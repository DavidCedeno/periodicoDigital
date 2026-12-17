import {
  placeholderAdvertisements,
  placeholderArticles,
} from './placeholderData.js';
import { ARTICLE_CATEGORIES } from '../models/article.js';

export const NEWSPAPER_STORAGE_KEYS = Object.freeze({
  articles: 'periodico-digital:articles:v1',
  advertisements: 'periodico-digital:advertisements:v1',
});

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isPhoto(value) {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    value.id.length > 0 &&
    typeof value.src === 'string' &&
    typeof value.alt === 'string'
  );
}

function isArticle(value) {
  return (
    isRecord(value) &&
    typeof value.id === 'string' &&
    value.id.length > 0 &&
    ARTICLE_CATEGORIES.includes(value.category) &&
    typeof value.heading === 'string' &&
    typeof value.subheading === 'string' &&
    typeof value.content === 'string' &&
    typeof value.author === 'string' &&
    typeof value.date === 'string' &&
    Array.isArray(value.photos) &&
    value.photos.every(isPhoto) &&
    typeof value.isImportant === 'boolean'
  );
}

function isAdvertisement(value) {
  return isArticle(value) && value.isAdvertisement === true && !value.isImportant;
}

function isValidCollection(value, validateItem) {
  return (
    Array.isArray(value) &&
    value.every(validateItem) &&
    new Set(value.map((item) => item.id)).size === value.length
  );
}

function readCollection(storage, key, initialValue, validateItem) {
  try {
    const storedValue = storage.getItem(key);
    if (storedValue === null) return initialValue;

    const parsedValue = JSON.parse(storedValue);
    return isValidCollection(parsedValue, validateItem) ? parsedValue : initialValue;
  } catch {
    return initialValue;
  }
}

export function loadNewspaperData(storage = globalThis.localStorage) {
  return {
    articles: readCollection(
      storage,
      NEWSPAPER_STORAGE_KEYS.articles,
      placeholderArticles,
      isArticle,
    ),
    advertisements: readCollection(
      storage,
      NEWSPAPER_STORAGE_KEYS.advertisements,
      placeholderAdvertisements,
      isAdvertisement,
    ),
  };
}

export function saveNewspaperData(data, storage = globalThis.localStorage) {
  try {
    storage.setItem(
      NEWSPAPER_STORAGE_KEYS.articles,
      JSON.stringify(data.articles),
    );
    storage.setItem(
      NEWSPAPER_STORAGE_KEYS.advertisements,
      JSON.stringify(data.advertisements),
    );
    return true;
  } catch {
    return false;
  }
}