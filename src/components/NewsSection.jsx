import StoryPreview from './StoryPreview.jsx';

export default function NewsSection({
  articles = [],
  onOpenArticle,
  isAdmin = false,
  onEditArticle,
  onDeleteArticle,
}) {
  return (
    <section className="news-section" aria-labelledby="news-title">
      <div className="section-heading">
        <p className="section-kicker">Actualidad</p>
        <h2 id="news-title">Noticias del día</h2>
      </div>
      {articles.length > 0 ? (
        <div className="story-list">
          {articles.map((article) => (
            <article className="story-item" key={article.id}>
              <p className="story-category">{article.category}</p>
              <h3>{article.heading}</h3>
              <StoryPreview article={article} onOpenArticle={onOpenArticle} />
              <p className="story-byline">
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
            </article>
          ))}
        </div>
      ) : (
        <p className="empty-state">Sin noticias para mostrar.</p>
      )}
    </section>
  );
}