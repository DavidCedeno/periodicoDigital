export default function ArticleDetail({
  article,
  onReturn,
  isAdmin = false,
  onEditArticle,
  onDeleteArticle,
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

  if (!article) {
    return (
      <section className="article-not-found" aria-labelledby="not-found-title">
        <h2 id="not-found-title">No encontramos esta nota</h2>
        <a className="detail-back" href="/" onClick={handleReturn}>
          Volver a la portada
        </a>
      </section>
    );
  }

  const paragraphs = article.content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <article className="article-detail">
      <a className="detail-back" href="/" onClick={handleReturn}>
        Volver a la portada
      </a>
      <header className="article-detail-heading">
        <p className="story-category">{article.category}</p>
        <h2>{article.heading}</h2>
        <p className="article-detail-subheading">{article.subheading}</p>
        <p className="article-detail-byline">
          {article.author} · <time dateTime={article.date}>{article.date}</time>
        </p>
        {isAdmin && (
          <div className="article-admin-actions">
            <button type="button" onClick={() => onEditArticle(article)}>
              Editar
            </button>
            <button
              className="article-admin-delete"
              type="button"
              onClick={() => onDeleteArticle(article)}
            >
              Eliminar
            </button>
          </div>
        )}
      </header>
      {article.photos.some((photo) => photo.src) && (
        <div className="article-detail-photos">
          {article.photos
            .filter((photo) => photo.src)
            .map((photo) => (
              <img key={photo.id} src={photo.src} alt={photo.alt} />
            ))}
        </div>
      )}
      <div className="article-detail-content">
        {paragraphs.length > 0 ? (
          paragraphs.map((paragraph, index) => (
            <p key={`${article.id}-paragraph-${index}`}>{paragraph}</p>
          ))
        ) : (
          <p>El contenido de esta nota aún no está disponible.</p>
        )}
      </div>
    </article>
  );
}