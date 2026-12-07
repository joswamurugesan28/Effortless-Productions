import { useEffect, useRef } from 'react';
import { siteContent } from '../../data/siteContent';
import './Navbar.css';

export function Navbar({
  navContainerRef,
  headerBackdropRef,
  navToggleRef,
  menuOpen,
  setMenuOpen,
}) {
  const firstLinkRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      firstLinkRef.current?.focus();

      const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
          setMenuOpen(false);
        }
      };

      const handleResize = () => {
        if (window.innerWidth >= 768) {
          setMenuOpen(false);
        }
      };

      const previousOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
      window.addEventListener('resize', handleResize);

      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener('keydown', handleKeyDown);
        window.removeEventListener('resize', handleResize);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      navToggleRef.current?.focus();
    }

    return undefined;
  }, [menuOpen, navToggleRef, setMenuOpen]);

  const handleClose = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header" role="banner">
        <div
          ref={headerBackdropRef}
          className="site-header__backdrop"
          aria-hidden="true"
        />
        <div ref={navContainerRef} className="container site-header__inner">
          <nav className="site-nav" aria-label="Primary navigation">
            {siteContent.navigation.map((item) => (
              <div key={item.href} className="site-nav__item">
                <a href={item.href} className="site-nav__link">
                  {item.label}
                </a>
              </div>
            ))}
          </nav>

          <button
            ref={navToggleRef}
            type="button"
            className="site-nav__toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <ul className="mobile-drawer__list">
            {siteContent.navigation.map((item, idx) => (
              <li key={item.href}>
                <a
                  ref={idx === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  className="mobile-drawer__link"
                  onClick={handleClose}
                >
                  <span className="mobile-drawer__index">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <p className="mobile-drawer__tagline">
            {siteContent.brand.heroTagline}
          </p>
        </div>
      )}
    </>
  );
}
