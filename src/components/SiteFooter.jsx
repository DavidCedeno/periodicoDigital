const contactEmail = 'contacto@periodicodigital.example';

const socialNetworks = [
  { name: 'Instagram', href: 'https://www.instagram.com/' },
  { name: 'Facebook', href: 'https://www.facebook.com/' },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <p className="footer-title">Periódico Digital</p>
          <p>
            <a className="footer-link" href={`mailto:${contactEmail}`}>
              {contactEmail}
            </a>
          </p>
        </div>
        <div>
          <p className="footer-label">Redes sociales</p>
          <ul className="footer-socials">
            {socialNetworks.map((network) => (
              <li key={network.name}>
                <a
                  className="footer-link"
                  href={network.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${network.name} (enlace de ejemplo)`}
                >
                  {network.name} <span>(enlace de ejemplo)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}