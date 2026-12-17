import { ARTICLE_CATEGORIES } from '../models/article.js';

export default function SiteHeader({
  selectedCategory,
  onSelectCategory,
  isAdmin,
  onOpenAdmin,
  onLogout,
  hasArticleDraft,
  onOpenArticleEditor,
  hasAdvertisementDraft,
  onOpenAdvertisementEditor,
}) {
  return (
    <header className="site-header">
      <div className="masthead">
        <div>
          <h1 className="brand">
            Periódico <span>Digital</span>
          </h1>
        </div>
        <p className="masthead-note">Información para todos los días</p>
      </div>
      <nav className="category-nav" aria-label="Secciones del periódico">
        <ul>
          {ARTICLE_CATEGORIES.map((category) => (
            <li key={category}>
              <button
                type="button"
                aria-pressed={selectedCategory === category}
                onClick={() => onSelectCategory(category)}
              >
                {category}
              </button>
            </li>
          ))}
          <li className="category-admin">
            <details className="category-admin-menu">
              <summary>{isAdmin ? 'Administración activa' : 'Administración'}</summary>
              <div className="category-admin-dropdown">
                {isAdmin ? (
                  <>
                    <button type="button" onClick={onOpenArticleEditor}>
                      {hasArticleDraft ? 'Editar borrador' : 'Nueva nota'}
                    </button>
                    <button type="button" onClick={onOpenAdvertisementEditor}>
                      {hasAdvertisementDraft ? 'Editar borrador anuncio' : 'Nuevo anuncio'}
                    </button>
                    <button type="button" onClick={onLogout}>Cerrar sesión</button>
                  </>
                ) : (
                  <button type="button" onClick={onOpenAdmin}>Iniciar sesión</button>
                )}
              </div>
            </details>
          </li>
        </ul>
      </nav>
    </header>
  );
}