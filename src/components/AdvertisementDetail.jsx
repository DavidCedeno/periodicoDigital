export default function AdvertisementDetail({
  advertisement,
  onReturn,
  isAdmin = false,
  onEditAdvertisement,
  onDeleteAdvertisement,
}) {
  function handleReturn(event) {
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
    onReturn();
  }

  if (!advertisement) {
    return (
      <div className="advertisement-detail-page">
        <header className="advertisement-detail-toolbar">
          <a className="detail-back" href="/" onClick={handleReturn}>
            Volver al periódico
          </a>
        </header>
        <section className="advertisement-not-found">
          <h1>No encontramos este anuncio</h1>
        </section>
      </div>
    );
  }

  const paragraphs = advertisement.content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const photos = advertisement.photos.filter((photo) => photo.src);

  return (
    <div className="advertisement-detail-page">
      <header className="advertisement-detail-toolbar">
        <a className="detail-back" href="/" onClick={handleReturn}>
          Volver al periódico
        </a>
        <p>Anuncio · Periódico Digital</p>
      </header>
      <article className="advertisement-detail-content">
        <div className="advertisement-detail-copy">
          <p className="story-category">Anuncio · {advertisement.category}</p>
          <h1>{advertisement.heading}</h1>
          <p className="advertisement-detail-subheading">{advertisement.subheading}</p>
          {isAdmin && (
            <div className="article-admin-actions">
              <button type="button" onClick={() => onEditAdvertisement(advertisement)}>
                Editar
              </button>
              <button
                className="article-admin-delete"
                type="button"
                onClick={() => onDeleteAdvertisement(advertisement)}
              >
                Eliminar
              </button>
            </div>
          )}
          <div className="advertisement-detail-body">
            {paragraphs.length > 0 ? (
              paragraphs.map((paragraph, index) => (
                <p key={`${advertisement.id}-paragraph-${index}`}>{paragraph}</p>
              ))
            ) : (
              <p>La información de este anuncio aún no está disponible.</p>
            )}
          </div>
        </div>
        <aside className="advertisement-detail-rail" aria-label="Datos del anunciante">
          {photos.length > 0 ? (
            <div className="advertisement-detail-photos">
              {photos.map((photo) => (
                <img key={photo.id} src={photo.src} alt={photo.alt} />
              ))}
            </div>
          ) : (
            <p className="advertisement-detail-placeholder">Espacio publicitario</p>
          )}
          <div className="advertisement-detail-metadata">
            <p>Anunciante</p>
            <strong>{advertisement.author}</strong>
            <time dateTime={advertisement.date}>{advertisement.date}</time>
          </div>
        </aside>
      </article>
    </div>
  );
}