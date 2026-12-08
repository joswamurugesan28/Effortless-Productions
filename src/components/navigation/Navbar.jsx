import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { siteContent } from '../../data/siteContent';
import { handleAppNavigation, isRouteActive } from '../../app/navigation';
import { useRouteTransition } from '../../animations/transitionAnimations';
import { BrandLogo } from '../ui/BrandLogo';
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
  const { navigateWithTransition } = useRouteTransition();
  const baseUrl = import.meta.env.BASE_URL || '/';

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

  const onNavClick = (event, item) =>
    handleAppNavigation({
      event,
      to: item.to,
      location,
      navigate,
      navigateWithTransition,
      onBeforeNavigate: () => setMenuOpen(false),
    });

  const buildHref = (to) => {
    if (to === '/') return baseUrl;
    return `${baseUrl.replace(/\/$/, '')}${to}`;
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
          <a
            href={baseUrl}
            className="site-header__logo"
            aria-label={`${siteContent.brand.shortLabel} — Home`}
            onClick={(event) => onNavClick(event, { to: '/' })}
          >
            <BrandLogo
              height={28}
              className="site-header__logo-wrap"
              decorative
            />
          </a>

          <nav className="site-nav" aria-label="Primary navigation">
            {siteContent.navigation.map((item) => {
              const active = isRouteActive(location.pathname, item.to);
              return (
                <div key={item.label} className="site-nav__item">
                  <a
                    href={buildHref(item.to)}
                    data-magnetic
                    aria-current={active ? 'page' : undefined}
                    className={`site-nav__link ${
                      active ? 'site-nav__link--active' : ''
                    }`.trim()}
                    onClick={(event) => onNavClick(event, item)}
                  >
                    {item.label}
                  </a>
                </div>
              );
            })}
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
            {siteContent.navigation.map((item, idx) => {
              const active = isRouteActive(location.pathname, item.to);
              return (
                <li key={item.label}>
                  <a
                    ref={idx === 0 ? firstLinkRef : undefined}
                    href={buildHref(item.to)}
                    aria-current={active ? 'page' : undefined}
                    className={`mobile-drawer__link ${
                      active ? 'mobile-drawer__link--active' : ''
                    }`.trim()}
                    onClick={(event) => onNavClick(event, item)}
                  >
                    <span className="mobile-drawer__index">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mobile-drawer__footer">
            <p className="mobile-drawer__tagline">
              {siteContent.brand.philosophyTag}
            </p>
            <BrandLogo height={26} />
          </div>
        </div>
      )}
    </>
  );
}
