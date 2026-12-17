import { useEffect, useState } from 'react';
import StoryPreview from './StoryPreview.jsx';

export default function FeaturedSection({
  articles = [],
  onOpenArticle,
  isAdmin = false,
  onEditArticle,
  onDeleteArticle,
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [articles]);

  useEffect(() => {
    if (articles.length === 0) {
      setActiveIndex(0);
      return;
    }

    if (activeIndex >= articles.length) setActiveIndex(0);
  }, [activeIndex, articles.length]);

  const activePosition = articles.length ? activeIndex % articles.length : 0;

  function showPrevious() {
    if (articles.length < 2) return;
    setActiveIndex((index) => (index - 1 + articles.length) % articles.length);
  }

  function showNext() {
    if (articles.length < 2) return;
    setActiveIndex((index) => (index + 1) % articles.length);
  }

  return (
    <section className="featured-section" aria-labelledby="featured-title">
      {articles.length > 0 ? (
        <div className="featured-carousel" role="group" aria-label="Notas importantes de la categoría">
          {articles.length > 1 && (
            <div className="featured-carousel-controls">
              <button
                type="button"
                className="featured-carousel-control"
                aria-label="Nota destacada anterior"
                title="Nota destacada anterior"
                onClick={showPrevious}
              >
                ←
              </button>
              <button
                type="button"
                className="featured-carousel-control"
                aria-label="Nota destacada siguiente"
                title="Nota destacada siguiente"
                onClick={showNext}
              >
                →
              </button>
            </div>
          )}
          <span
            className="featured-carousel-position"
            aria-live="polite"
            aria-label={`Nota destacada ${activePosition + 1} de ${articles.length}`}
          >
            {activePosition + 1} de {articles.length}
          </span>
          <article
            className="featured-story featured-story-primary"
            key={articles[activePosition].id}
          >
            <div className="featured-story-content">
              <p className="story-category">{articles[activePosition].category}</p>
              <h3>{articles[activePosition].heading}</h3>
              <StoryPreview article={articles[activePosition]} onOpenArticle={onOpenArticle} />
              {isAdmin && (
                <div className="article-admin-actions featured-admin-actions">
                  <button type="button" onClick={() => onEditArticle(articles[activePosition])}>
                    Editar
                  </button>
                  <button
                    className="article-admin-delete"
                    type="button"
                    onClick={() => onDeleteArticle(articles[activePosition])}
                  >
                    Eliminar
                  </button>
                </div>
              )}
            </div>
            <div className="featured-story-meta">
              <p>Nota principal</p>
              <time dateTime={articles[activePosition].date}>{articles[activePosition].date}</time>
            </div>
          </article>
        </div>
      ) : (
        <p className="featured-placeholder">Sin notas importantes para mostrar.</p>
      )}
    </section>
  );
}