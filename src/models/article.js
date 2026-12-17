export const ARTICLE_CATEGORIES = Object.freeze([
  'Política',
  'Policiaca',
  'Economía',
  'Cultura',
  'Deporte',
]);

export function createArticle(values = {}) {
  return {
    id: values.id ?? globalThis.crypto.randomUUID(),
    category: values.category ?? ARTICLE_CATEGORIES[0],
    heading: values.heading ?? '',
    subheading: values.subheading ?? '',
    content: values.content ?? '',
    author: values.author ?? '',
    date: values.date ?? new Date().toISOString().slice(0, 10),
    photos: (values.photos ?? []).map((photo) => ({
      id: photo.id ?? globalThis.crypto.randomUUID(),
      src: photo.src ?? '',
      alt: photo.alt ?? '',
    })),
    isImportant: values.isImportant ?? false,
  };
}