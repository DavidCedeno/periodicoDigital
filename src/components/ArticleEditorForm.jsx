import { useState } from 'react';
import { preparePhotos } from '../utils/photoUtils.js';
import { ARTICLE_CATEGORIES } from '../models/article.js';

export default function ArticleEditorForm({ article, onCancel, onSubmit }) {
  const [values, setValues] = useState(() => ({
    heading: article?.heading ?? '',
    subheading: article?.subheading ?? '',
    content: article?.content ?? '',
    author: article?.author ?? '',
    date: article?.date ?? new Date().toISOString().slice(0, 10),
    category: article?.category ?? ARTICLE_CATEGORIES[0],
    isImportant: article?.isImportant ?? false,
  }));
  const [photoError, setPhotoError] = useState('');
  const [photoPreviews, setPhotoPreviews] = useState(
    () => article?.photos ?? [],
  );
  const [isPreparingPhotos, setIsPreparingPhotos] = useState(false);

  function updateField(event) {
    const { name, value, checked, type } = event.target;
    setValues((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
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

  async function handleSubmit(event) {
    event.preventDefault();
    setIsPreparingPhotos(true);
    try {
      onSubmit({
        ...values,
        id: article?.id,
        photos: photoPreviews,
      });
    } finally {
      setIsPreparingPhotos(false);
    }
  }

  return (
    <form className="article-editor-form" onSubmit={handleSubmit}>
      <div className="article-editor-fields">
        <label className="editor-field editor-field-wide" htmlFor="article-heading">
          Encabezado
          <input
            id="article-heading"
            name="heading"
            value={values.heading}
            onChange={updateField}
            required
          />
        </label>
        <label className="editor-field editor-field-wide" htmlFor="article-subheading">
          Sub-encabezado
          <input
            id="article-subheading"
            name="subheading"
            value={values.subheading}
            onChange={updateField}
            required
          />
        </label>
        <label className="editor-field editor-field-wide" htmlFor="article-content">
          Contenido de la nota
          <textarea
            id="article-content"
            name="content"
            rows="7"
            value={values.content}
            onChange={updateField}
            required
          />
        </label>
        <label className="editor-field" htmlFor="article-author">
          Autor
          <input
            id="article-author"
            name="author"
            value={values.author}
            onChange={updateField}
            required
          />
        </label>
        <label className="editor-field" htmlFor="article-date">
          Fecha
          <input
            id="article-date"
            name="date"
            type="date"
            value={values.date}
            onChange={updateField}
            required
          />
        </label>
        <label className="editor-field" htmlFor="article-category">
          Categoría
          <select
            id="article-category"
            name="category"
            value={values.category}
            onChange={updateField}
            required
          >
            {ARTICLE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
        <label className="editor-field editor-field-wide editor-important-field" htmlFor="article-important">
          <input
            id="article-important"
            name="isImportant"
            type="checkbox"
            checked={values.isImportant}
            onChange={updateField}
          />
          Nota importante
        </label>
        <label className="editor-field editor-field-wide" htmlFor="article-photos">
          Fotografías
          <input
            id="article-photos"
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
      </div>
      <div className="article-editor-actions">
        <button className="admin-dialog-close" type="button" onClick={onCancel}>
          Cancelar
        </button>
        <button className="admin-submit-button" type="submit" disabled={isPreparingPhotos}>
          {article ? 'Guardar cambios' : 'Publicar nota'}
        </button>
      </div>
    </form>
  );
}