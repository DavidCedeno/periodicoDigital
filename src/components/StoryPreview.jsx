import { useId, useState } from 'react';
import { getHalfParagraphPreview } from '../utils/contentPreview.js';

export default function StoryPreview({ article, onOpenArticle, onOpenAdvertisement }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const contentId = useId();
  const paragraphs = article.content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <div className="story-preview">
      <p className="story-excerpt">{getHalfParagraphPreview(article.content)}</p>
      {paragraphs.length > 0 && (
        <>
          {onOpenArticle || onOpenAdvertisement ? (
            <a
              className="story-more"
              href={`/${onOpenArticle ? 'notas' : 'anuncios'}/${encodeURIComponent(article.id)}`}
              onClick={(event) => {
                if (
                  event.button !== 0 ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                ) {
                  return;
                }
                event.preventDefault();
                (onOpenArticle ?? onOpenAdvertisement)(article);
              }}
            >
              Ver más
            </a>
          ) : (
            <>
              <button
                className="story-more"
                type="button"
                aria-expanded={isExpanded}
                aria-controls={contentId}
                onClick={() => setIsExpanded((expanded) => !expanded)}
              >
                {isExpanded ? 'Mostrar menos' : 'Ver más'}
              </button>
              {isExpanded && (
                <div className="story-full-content" id={contentId}>
                  {paragraphs.map((paragraph, index) => (
                    <p key={`${article.id}-paragraph-${index}`}>{paragraph}</p>
                  ))}
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}