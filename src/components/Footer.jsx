import { NAV_LINKS, PERSONAL_INFO } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
            {PERSONAL_INFO.fullName}
          </span>{' '}
          &bull; Java Developer &amp; B.Tech CSE Student &bull; &copy; {currentYear}
        </div>

        <div className="footer__links">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
          <a href={PERSONAL_INFO.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
