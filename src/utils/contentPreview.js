export function getHalfParagraphPreview(content) {
  const firstParagraph =
    typeof content === 'string'
      ? content.trim().split(/\n\s*\n/)[0].trim()
      : '';

  if (!firstParagraph) return 'Contenido no disponible.';

  const words = firstParagraph.split(/\s+/);
  const previewWordCount = Math.ceil(words.length / 2);
  const preview = words.slice(0, previewWordCount).join(' ');

  return previewWordCount < words.length ? `${preview}…` : preview;
}