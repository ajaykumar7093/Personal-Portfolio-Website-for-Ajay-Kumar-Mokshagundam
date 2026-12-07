import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PERSONAL_INFO, RESUME_CONFIG } from '../data/portfolioData';

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="brand-logo" aria-label={`${PERSONAL_INFO.fullName} Home`}>
          {PERSONAL_INFO.logo}
          <span className="brand-logo__dot">.</span>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_LINKS.map((link) => (
              <li key={link.href} className="nav-links__item">
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          {RESUME_CONFIG.isPlaceholder ? (
            <button
              type="button"
              className="btn btn--primary btn--sm nav-resume-desktop"
              onClick={onOpenResume}
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          ) : (
            <a
              href={RESUME_CONFIG.url}
              download={RESUME_CONFIG.fileName}
              className="btn btn--primary btn--sm nav-resume-desktop"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          )}

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation-drawer" className="mobile-drawer">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={handleLinkClick}>
              {link.label}
            </a>
          ))}
          {RESUME_CONFIG.isPlaceholder ? (
            <button
              type="button"
              className="btn btn--primary"
              style={{ marginTop: '0.75rem' }}
              onClick={() => {
                setMobileOpen(false);
                onOpenResume();
              }}
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </button>
          ) : (
            <a
              href={RESUME_CONFIG.url}
              download={RESUME_CONFIG.fileName}
              className="btn btn--primary"
              style={{ marginTop: '0.75rem' }}
              onClick={handleLinkClick}
            >
              <Download size={17} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          )}
        </div>
      )}
    </header>
  );
}
