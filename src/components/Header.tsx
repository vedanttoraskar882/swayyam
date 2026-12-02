import { useEffect, useState } from 'react';
import { NAV_LINKS } from '../data/content';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={isScrolled ? 'site-header is-scrolled' : 'site-header'}>
      <div className="container header-inner">
        <a href="#home" className="wordmark" aria-label="Swayyam home">
          <span className="wordmark-text">Swayyam</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#request-a-pilot" className="btn btn-primary btn-sm">
            Request a Pilot
          </a>
        </nav>

        <button
          type="button"
          className={
            menuOpen ? 'mobile-menu-toggle is-open' : 'mobile-menu-toggle'
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span className="hamburger-line" aria-hidden="true" />
          <span className="hamburger-line" aria-hidden="true" />
          <span className="hamburger-line" aria-hidden="true" />
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={menuOpen ? 'mobile-nav is-open' : 'mobile-nav'}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-nav-collapse">
          <div className="container mobile-nav-inner">
            <ul className="mobile-nav-list">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="mobile-nav-link"
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#request-a-pilot"
              className="btn btn-primary mobile-nav-cta"
              tabIndex={menuOpen ? 0 : -1}
              onClick={closeMenu}
            >
              Request a Pilot
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
