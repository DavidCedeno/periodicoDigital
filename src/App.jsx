import { useEffect, useState } from 'react';
import AdvertisementsSection from './components/AdvertisementsSection.jsx';
import AdvertisementDetail from './components/AdvertisementDetail.jsx';
import AdminAccessDialog from './components/AdminAccessDialog.jsx';
import AdvertisementEditorDialog from './components/AdvertisementEditorDialog.jsx';
import ArticleEditorDialog from './components/ArticleEditorDialog.jsx';
import ArticleDetail from './components/ArticleDetail.jsx';
import FeaturedSection from './components/FeaturedSection.jsx';
import NewsSection from './components/NewsSection.jsx';
import SiteFooter from './components/SiteFooter.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import { loadNewspaperData, saveNewspaperData } from './data/storage.js';
import { ARTICLE_CATEGORIES, createArticle } from './models/article.js';
import { createAdvertisement } from './models/advertisement.js';

function getRouteFromPath(pathname) {
  const match = pathname.match(/^\/(notas|anuncios)\/(.+)$/);
  if (!match) return null;

  try {
    return { type: match[1], id: decodeURIComponent(match[2]) };
  } catch {
    return { type: match[1], id: null };
  }
}

export default function App() {
  const [newspaperData, setNewspaperData] = useState(loadNewspaperData);
  const [selectedCategory, setSelectedCategory] = useState(ARTICLE_CATEGORIES[0]);
  const [currentPath, setCurrentPath] = useState(() => window.location.pathname);
  const [adminEmail, setAdminEmail] = useState(null);
  const [isAdminAccessOpen, setIsAdminAccessOpen] = useState(false);
  const [isArticleEditorOpen, setIsArticleEditorOpen] = useState(false);
  const [articleDraft, setArticleDraft] = useState(null);
  const [isAdvertisementEditorOpen, setIsAdvertisementEditorOpen] = useState(false);
  const [advertisementDraft, setAdvertisementDraft] = useState(null);

  useEffect(() => {
    saveNewspaperData(newspaperData);
  }, [newspaperData]);

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function openArticle(article) {
    navigateTo(`/notas/${encodeURIComponent(article.id)}`);
  }

  function openAdvertisement(advertisement) {
    navigateTo(`/anuncios/${encodeURIComponent(advertisement.id)}`);
  }

  function navigateTo(path) {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  }

  function returnToFrontPage() {
    window.history.pushState({}, '', '/');
    setCurrentPath('/');
    window.scrollTo(0, 0);
  }

  function openNewArticle() {
    setArticleDraft(null);
    setIsArticleEditorOpen(true);
  }

  function openArticleEditor(article) {
    setArticleDraft(article);
    setIsArticleEditorOpen(true);
  }

  function saveArticle(draft) {
    const existingArticle = newspaperData.articles.find(
      (article) => article.id === draft.id,
    );
    const normalizedArticle = createArticle({
      ...draft,
      id: draft.id,
      photos: draft.photos ?? existingArticle?.photos ?? [],
      isImportant: draft.isImportant ?? existingArticle?.isImportant ?? false,
    });

    const existingIndex = newspaperData.articles.findIndex(
      (article) => article.id === normalizedArticle.id,
    );
    const nextArticles = existingIndex >= 0
      ? newspaperData.articles.map((article, index) =>
          index === existingIndex ? normalizedArticle : article,
        )
      : [...newspaperData.articles, normalizedArticle];
    const nextData = { ...newspaperData, articles: nextArticles };

    setNewspaperData(nextData);
    saveNewspaperData(nextData);
    setArticleDraft(normalizedArticle);
  }

  function openNewAdvertisement() {
    setAdvertisementDraft(null);
    setIsAdvertisementEditorOpen(true);
  }

  function openAdvertisementEditor(advertisement) {
    setAdvertisementDraft(advertisement);
    setIsAdvertisementEditorOpen(true);
  }

  function saveAdvertisement(draft) {
    const existingAdvertisement = newspaperData.advertisements.find(
      (advertisement) => advertisement.id === draft.id,
    );
    const normalizedAdvertisement = createAdvertisement({
      ...draft,
      id: draft.id,
      photos: draft.photos ?? existingAdvertisement?.photos ?? [],
    });

    const existingIndex = newspaperData.advertisements.findIndex(
      (advertisement) => advertisement.id === normalizedAdvertisement.id,
    );
    const nextAdvertisements = existingIndex >= 0
      ? newspaperData.advertisements.map((advertisement, index) =>
          index === existingIndex ? normalizedAdvertisement : advertisement,
        )
      : [...newspaperData.advertisements, normalizedAdvertisement];
    const nextData = { ...newspaperData, advertisements: nextAdvertisements };

    setNewspaperData(nextData);
    saveNewspaperData(nextData);
    setAdvertisementDraft(normalizedAdvertisement);
  }

  function deleteAdvertisement(advertisement) {
    if (!window.confirm(`¿Eliminar el anuncio "${advertisement.heading}"?`)) return;

    const nextAdvertisements = newspaperData.advertisements.filter(
      (item) => item.id !== advertisement.id,
    );
    const nextData = { ...newspaperData, advertisements: nextAdvertisements };

    setNewspaperData(nextData);
    saveNewspaperData(nextData);
    if (advertisementDraft?.id === advertisement.id) setAdvertisementDraft(null);
    if (activeRoute?.type === 'anuncios' && activeRoute.id === advertisement.id) {
      returnToFrontPage();
    }
  }

  function deleteArticle(article) {
    if (!window.confirm(`¿Eliminar la nota "${article.heading}"?`)) return;

    const nextArticles = newspaperData.articles.filter(
      (item) => item.id !== article.id,
    );
    const nextData = { ...newspaperData, articles: nextArticles };

    setNewspaperData(nextData);
    saveNewspaperData(nextData);
    if (articleDraft?.id === article.id) setArticleDraft(null);
    if (activeRoute?.type === 'notas' && activeRoute.id === article.id) {
      returnToFrontPage();
    }
  }

  const activeRoute = getRouteFromPath(currentPath);
  const activeArticle = activeRoute?.type === 'notas'
    ? newspaperData.articles.find((article) => article.id === activeRoute.id)
    : null;
  const activeAdvertisement = activeRoute?.type === 'anuncios'
    ? newspaperData.advertisements.find(
        (advertisement) => advertisement.id === activeRoute.id,
      )
    : null;
  const isAdvertisementPage = activeRoute?.type === 'anuncios';
  const dailyArticles = newspaperData.articles.filter(
    (article) => article.category === selectedCategory,
  );
  const importantArticles = newspaperData.articles.filter(
    (article) =>
      article.category === selectedCategory && article.isImportant,
  );

  return (
    <div className={`app-shell${isAdvertisementPage ? ' app-shell-advertisement' : ''}`}>
      {!isAdvertisementPage && (
        <SiteHeader
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          isAdmin={adminEmail !== null}
          onOpenAdmin={() => setIsAdminAccessOpen(true)}
          onLogout={() => setAdminEmail(null)}
          hasArticleDraft={articleDraft !== null}
          onOpenArticleEditor={openNewArticle}
          hasAdvertisementDraft={advertisementDraft !== null}
          onOpenAdvertisementEditor={openNewAdvertisement}
        />
      )}
      <main className={isAdvertisementPage ? 'advertisement-page-shell' : 'page-shell'}>
        {isAdvertisementPage ? (
          <AdvertisementDetail
            advertisement={activeAdvertisement}
            onReturn={returnToFrontPage}
            isAdmin={adminEmail !== null}
            onEditAdvertisement={openAdvertisementEditor}
            onDeleteAdvertisement={deleteAdvertisement}
          />
        ) : activeRoute?.type === 'notas' ? (
          <div className="content-grid article-detail-layout">
            <ArticleDetail
              article={activeArticle}
              onReturn={returnToFrontPage}
              isAdmin={adminEmail !== null}
              onEditArticle={openArticleEditor}
              onDeleteArticle={deleteArticle}
            />
            <AdvertisementsSection
              advertisements={newspaperData.advertisements}
              onOpenAdvertisement={openAdvertisement}
              isAdmin={adminEmail !== null}
              onEditAdvertisement={openAdvertisementEditor}
              onDeleteAdvertisement={deleteAdvertisement}
            />
          </div>
        ) : (
          <>
            {adminEmail !== null && (
              <p className="article-draft-status" role="status">
                Administración activa: las notas se guardan en este navegador.
              </p>
            )}
            <FeaturedSection
              key={selectedCategory}
              articles={importantArticles}
              onOpenArticle={openArticle}
              isAdmin={adminEmail !== null}
              onEditArticle={openArticleEditor}
              onDeleteArticle={deleteArticle}
            />
            <div className="content-grid">
              <NewsSection
                articles={dailyArticles}
                onOpenArticle={openArticle}
                isAdmin={adminEmail !== null}
                onEditArticle={openArticleEditor}
                onDeleteArticle={deleteArticle}
              />
              <AdvertisementsSection
                advertisements={newspaperData.advertisements}
                onOpenAdvertisement={openAdvertisement}
                isAdmin={adminEmail !== null}
                onEditAdvertisement={openAdvertisementEditor}
                onDeleteAdvertisement={deleteAdvertisement}
              />
            </div>
          </>
        )}
      </main>
      {!isAdvertisementPage && <SiteFooter />}
      <AdminAccessDialog
        isOpen={isAdminAccessOpen}
        onClose={() => setIsAdminAccessOpen(false)}
        onLogin={(email) => {
          setAdminEmail(email);
          setIsAdminAccessOpen(false);
        }}
      />
      <AdvertisementEditorDialog
        isOpen={isAdvertisementEditorOpen}
        advertisement={advertisementDraft}
        onClose={() => setIsAdvertisementEditorOpen(false)}
        onSubmit={(draft) => {
          saveAdvertisement(draft);
          setIsAdvertisementEditorOpen(false);
        }}
      />
      <ArticleEditorDialog
        isOpen={isArticleEditorOpen}
        article={articleDraft}
        onClose={() => setIsArticleEditorOpen(false)}
        onSubmit={(draft) => {
          saveArticle(draft);
          setIsArticleEditorOpen(false);
        }}
      />
    </div>
  );
}