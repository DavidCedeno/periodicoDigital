import { useEffect, useRef, useState } from 'react';
import {
  DEMO_ADMIN_CREDENTIALS,
  matchesDemoCredentials,
} from '../auth/demoCredentials.js';

export default function AdminAccessDialog({ isOpen, onClose, onLogin }) {
  const dialogRef = useRef(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  function closeDialog() {
    setPassword('');
    setError('');
    onClose();
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!matchesDemoCredentials(email, password)) {
      setError('El correo o la contraseña no coinciden con la cuenta de demostración.');
      return;
    }

    setError('');
    onLogin(email.trim());
    setEmail('');
    setPassword('');
  }

  return (
    <dialog
      className="admin-access-dialog"
      ref={dialogRef}
      aria-labelledby="admin-dialog-title"
      aria-describedby="admin-dialog-description"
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
      <div className="admin-dialog-heading">
        <div>
          <h2 id="admin-dialog-title">Acceso de administración</h2>
          <p id="admin-dialog-description">
            Acceso simulado de demostración; no utiliza autenticación de servidor.
          </p>
        </div>
        <button className="admin-dialog-close" type="button" onClick={closeDialog}>
          Cerrar
        </button>
      </div>
      <div className="demo-credentials">
        <p className="demo-credentials-title">Credenciales de demostración</p>
        <p>
          <span>Correo</span>
          <code>{DEMO_ADMIN_CREDENTIALS.email}</code>
        </p>
        <p>
          <span>Contraseña</span>
          <code>{DEMO_ADMIN_CREDENTIALS.password}</code>
        </p>
      </div>
      <form className="admin-access-form" onSubmit={handleSubmit}>
        <label htmlFor="admin-email">Correo electrónico</label>
        <input
          id="admin-email"
          name="email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />
        <label htmlFor="admin-password">Contraseña</label>
        <input
          id="admin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        {error && <p className="admin-login-error" role="alert">{error}</p>}
        <button className="admin-submit-button" type="submit">
          Entrar
        </button>
      </form>
    </dialog>
  );
}