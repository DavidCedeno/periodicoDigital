import { useEffect, useRef } from 'react';
import ArticleEditorForm from './ArticleEditorForm.jsx';

export default function ArticleEditorDialog({ isOpen, article, onClose, onSubmit }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  function closeDialog() {
    onClose();
  }

  return (
    <dialog
      className="article-editor-dialog"
      ref={dialogRef}
      aria-labelledby="article-editor-title"
      onCancel={(event) => {
        event.preventDefault();
        closeDialog();
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.preventDefault();
          closeDialog();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) closeDialog();
      }}
    >
      <div className="article-editor-dialog-heading">
        <h2 id="article-editor-title">
          {article ? 'Editar nota' : 'Nueva nota'}
        </h2>
        <button className="admin-dialog-close" type="button" onClick={closeDialog}>
          Cerrar
        </button>
      </div>
      {isOpen && (
        <ArticleEditorForm
          article={article}
          onCancel={closeDialog}
          onSubmit={onSubmit}
        />
      )}
    </dialog>
  );
}