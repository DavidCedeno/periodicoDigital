export const DEMO_ADMIN_CREDENTIALS = Object.freeze({
  email: 'editor@periodicodigital.example',
  password: 'redaccion-demo',
});

export function matchesDemoCredentials(email, password) {
  return (
    typeof email === 'string' &&
    typeof password === 'string' &&
    email.trim().toLowerCase() === DEMO_ADMIN_CREDENTIALS.email &&
    password === DEMO_ADMIN_CREDENTIALS.password
  );
}