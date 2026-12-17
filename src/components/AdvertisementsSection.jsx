import { useEffect, useState } from 'react';
import StoryPreview from './StoryPreview.jsx';

export default function AdvertisementsSection({
  advertisements = [],
  onOpenAdvertisement,
  isAdmin = false,
  onEditAdvertisement,
  onDeleteAdvertisement,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState('next');
  const [isPaused, setIsPaused] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  const [isPointerOver, setIsPointerOver] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const activePosition = advertisements.length ? activeIndex % advertisements.length : 0;
  const activeAdvertisement = advertisements[activePosition];
  const shouldPause = isPaused || isPointerOver || hasFocus;

  useEffect(() => {
    if (advertisements.length < 2 || shouldPause) return undefined;

    const timerId = window.setInterval(() => {
      setDirection('next');
      setActiveIndex((index) => (index + 1) % advertisements.length);
    }, 6000);

    return () => window.clearInterval(timerId);
  }, [advertisements.length, shouldPause]);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pauseForReducedMotion = (event) => {
      if (event.matches) setIsPaused(true);
    };

    motionPreference.addEventListener('change', pauseForReducedMotion);
    return () => motionPreference.removeEventListener('change', pauseForReducedMotion);
  }, []);

  function showPrevious() {
    setDirection('previous');
    setActiveIndex((index) => (index - 1 + advertisements.length) % advertisements.length);
  }

  function showNext() {
    setDirection('next');
    setActiveIndex((index) => (index + 1) % advertisements.length);
  }

  function toggleRotation() {
    if (isPaused) {
      setIsPaused(false);
      setHasFocus(false);
    } else {
      setIsPaused(true);
    }
  }

  function handleBlur(event) {
    if (!event.currentTarget.contains(event.relatedTarget)) setHasFocus(false);
  }

  return (
    <aside
      className="advertisements-section"
      aria-labelledby="advertisements-title"
      onPointerEnter={() => setIsPointerOver(true)}
      onPointerLeave={() => setIsPointerOver(false)}
      onFocusCapture={() => setHasFocus(true)}
      onBlurCapture={handleBlur}
    >
      <div className="section-heading">
        <p className="section-kicker">Espacio comercial</p>
        <h2 id="advertisements-title">Anuncios</h2>
      </div>
      {activeAdvertisement ? (
        <div className="advertisement-carousel" aria-roledescription="carrusel vertical">
          {advertisements.length > 1 && (
            <div className="advertisement-carousel-toolbar">
              <span
                className="advertisement-carousel-position"
                aria-live={shouldPause ? 'polite' : 'off'}
              >
                {activePosition + 1} / {advertisements.length}
              </span>
              <div className="advertisement-carousel-controls">
                <button
                  className="carousel-control"
                  type="button"
                  title="Anuncio anterior"
                  aria-label="Anuncio anterior"
                  onClick={showPrevious}
                >
                  ↑
                </button>
                <button
                  className="carousel-control"
                  type="button"
                  title={isPaused ? 'Reanudar carrusel' : 'Pausar carrusel'}
                  aria-label={isPaused ? 'Reanudar carrusel' : 'Pausar carrusel'}
                  aria-pressed={isPaused}
                  onClick={toggleRotation}
                >
                  {isPaused ? '▶' : 'Ⅱ'}
                </button>
                <button
                  className="carousel-control"
                  type="button"
                  title="Siguiente anuncio"
                  aria-label="Siguiente anuncio"
                  onClick={showNext}
                >
                  ↓
                </button>
              </div>
            </div>
          )}
          <article
            className={`advertisement-card advertisement-card-${direction}`}
            key={`${activeAdvertisement.id}-${activePosition}`}
            role="group"
            aria-roledescription="diapositiva"
            aria-label={`Anuncio ${activePosition + 1} de ${advertisements.length}`}
          >
            <p className="story-category">Anuncio</p>
            <h3>{activeAdvertisement.heading}</h3>
            <p className="advertisement-subheading">{activeAdvertisement.subheading}</p>
            <StoryPreview
              article={activeAdvertisement}
              onOpenAdvertisement={onOpenAdvertisement}
            />
            {isAdmin && (
              <div className="article-admin-actions advertisement-admin-actions">
                <button type="button" onClick={() => onEditAdvertisement(activeAdvertisement)}>
                  Editar
                </button>
                <button
                  className="article-admin-delete"
                  type="button"
                  onClick={() => onDeleteAdvertisement(activeAdvertisement)}
                >
                  Eliminar
                </button>
              </div>
            )}
          </article>
        </div>
      ) : (
        <div className="advertisement-slot">
          <p>Sin anuncios para mostrar.</p>
        </div>
      )}
    </aside>
  );
}