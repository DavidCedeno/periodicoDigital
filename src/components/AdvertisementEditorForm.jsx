import { useState } from 'react';
import { preparePhotos } from '../utils/photoUtils.js';
import { ARTICLE_CATEGORIES } from '../models/article.js';

export default function AdvertisementEditorForm({ advertisement, onCancel, onSubmit }) {
  const [values, setValues] = useState(() => ({
    heading: advertisement?.heading ?? '',
    subheading: advertisement?.subheading ?? '',
    content: advertisement?.content ?? '',
    author: advertisement?.author ?? '',
    date: advertisement?.date ?? new Date().toISOString().slice(0, 10),
    category: advertisement?.category ?? ARTICLE_CATEGORIES[0],
  }));

  const [photoError, setPhotoError] = useState('');
  const [photoPreviews, setPhotoPreviews] = useState(
    () => advertisement?.photos ?? [],
  );
  const [isPreparingPhotos, setIsPreparingPhotos] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handlePhotoSelection(event) {
    const files = Array.from(event.target.files ?? []);
    setPhotoError('');
    setIsPreparingPhotos(true);

    try {
      const result = await preparePhotos(files, photoPreviews);
      setPhotoPreviews(result.photos);
      if (result.errors.length > 0) setPhotoError(result.errors.join(' '));
    } catch {
      setPhotoError('No fue posible preparar las fotografías seleccionadas.');
    } finally {
      setIsPreparingPhotos(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      ...values,
      id: advertisement?.id,
      photos: photoPreviews,
    });
  }

  return (
    <form className="article-editor-form" onSubmit={handleSubmit}>
      <div className="article-editor-fields">
        <label className="editor-field editor-field-wide" htmlFor="ad-heading">
          Encabezado
          <input id="ad-heading" name="heading" value={values.heading} onChange={updateField} required />
        </label>
        <label className="editor-field editor-field-wide" htmlFor="ad-subheading">
          Sub-encabezado
          <input id="ad-subheading" name="subheading" value={values.subheading} onChange={updateField} required />
        </label>
        <label className="editor-field editor-field-wide" htmlFor="ad-content">
          Contenido del anuncio
          <textarea id="ad-content" name="content" rows="7" value={values.content} onChange={updateField} required />
        </label>
        <label className="editor-field" htmlFor="ad-author">
          Anunciante
          <input id="ad-author" name="author" value={values.author} onChange={updateField} required />
        </label>
        <label className="editor-field" htmlFor="ad-date">
          Fecha
          <input id="ad-date" name="date" type="date" value={values.date} onChange={updateField} required />
        </label>
        <label className="editor-field editor-field-wide" htmlFor="ad-photos">
          Fotografías
          <input
            id="ad-photos"
            name="photos"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            onChange={handlePhotoSelection}
          />
          <span className="editor-field-hint">
            Hasta 3 fotos, 1 MB por foto y 2 MB totales.
          </span>
          {photoError && <p className="photo-form-error" role="alert">{photoError}</p>}
          {photoPreviews.length > 0 && (
            <div className="photo-preview-list">
              {photoPreviews.map((photo) => (
                <img key={photo.id} src={photo.src} alt={photo.alt} />
              ))}
            </div>
          )}
        </label>
        <label className="editor-field" htmlFor="ad-category">
          Categoría
          <select id="ad-category" name="category" value={values.category} onChange={updateField} required>
            {ARTICLE_CATEGORIES.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="article-editor-actions">
        <button className="admin-dialog-close" type="button" onClick={onCancel}>Cancelar</button>
        <button className="admin-submit-button" type="submit" disabled={isPreparingPhotos}>
          {advertisement ? 'Guardar cambios' : 'Publicar anuncio'}
        </button>
      </div>
    </form>
  );
}
