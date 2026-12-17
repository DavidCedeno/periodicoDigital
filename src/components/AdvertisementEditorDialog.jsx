import { useEffect, useRef } from 'react';
import AdvertisementEditorForm from './AdvertisementEditorForm.jsx';

export default function AdvertisementEditorDialog({ isOpen, advertisement, onClose, onSubmit }) {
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
      aria-labelledby="advertisement-editor-title"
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
        <h2 id="advertisement-editor-title">
          {advertisement ? 'Editar anuncio' : 'Nuevo anuncio'}
        </h2>
        <button className="admin-dialog-close" type="button" onClick={closeDialog}>Cerrar</button>
      </div>
      {isOpen && (
        <AdvertisementEditorForm
          advertisement={advertisement}
          onCancel={closeDialog}
          onSubmit={onSubmit}
        />
      )}
    </dialog>
  );
}
