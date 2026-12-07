import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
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
  const location = useLocation();
  const navigate = useNavigate();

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

  const handleNavClick = (event, item) => {
    event.preventDefault();
    setMenuOpen(false);

    if (location.pathname === '/') {
      const targetEl = document.getElementById(item.sectionId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (item.sectionId === 'top') {
        window.history.replaceState(null, '', '/');
      } else {
        window.history.replaceState(null, '', `/#${item.sectionId}`);
      }
      return;
    }

    navigate(item.to);
  };

  const isNavActive = (item) => {
    if (location.pathname === '/') {
      if (item.sectionId === 'top' && !location.hash) return true;
      return location.hash === `#${item.sectionId}`;
    }
    if (item.sectionId === 'games' && location.pathname.startsWith('/games')) {
      return true;
    }
    return location.pathname === `/${item.sectionId}`;
  };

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
              <div key={item.label} className="site-nav__item">
                <a
                  href={item.to}
                  className={`site-nav__link ${
                    isNavActive(item) ? 'site-nav__link--active' : ''
                  }`.trim()}
                  onClick={(event) => handleNavClick(event, item)}
                >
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
              <li key={item.label}>
                <a
                  ref={idx === 0 ? firstLinkRef : undefined}
                  href={item.to}
                  className="mobile-drawer__link"
                  onClick={(event) => handleNavClick(event, item)}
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
