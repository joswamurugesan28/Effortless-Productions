import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from '../components/navigation/Navbar';
import { Footer } from '../components/layout/Footer';
import { BrandWordmark } from '../components/ui/BrandWordmark';
import { useHeroAnimation } from '../animations/heroAnimation';
import { useScrollAnimations } from '../animations/scrollAnimations';

export function App() {
  const location = useLocation();
  const [menuOpenLocationKey, setMenuOpenLocationKey] = useState(null);
  const menuOpen = menuOpenLocationKey === location.key;
  const setMenuOpen = (next) => {
    setMenuOpenLocationKey((prev) => {
      const currentOpen = prev === location.key;
      const shouldOpen = typeof next === 'function' ? next(currentOpen) : next;
      return shouldOpen ? location.key : null;
    });
  };

  const isHome = location.pathname === '/';
  const hasPlayedIntroRef = useRef(false);

  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const navContainerRef = useRef(null);
  const headerBackdropRef = useRef(null);
  const navToggleRef = useRef(null);

  const skipIntroOnEntry = Boolean(
    isHome && location.hash && location.hash !== '#top'
  );

  useHeroAnimation({
    rootRef,
    heroRef,
    titleRef,
    navContainerRef,
    headerBackdropRef,
    navToggleRef,
    isHome,
    hasPlayedIntroRef,
    skipIntroOnEntry,
  });

  useScrollAnimations(rootRef, location.pathname);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = window.requestAnimationFrame(() => {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'auto' });
        }
        ScrollTrigger.refresh();
      });
      return () => window.cancelAnimationFrame(timer);
    }

    window.scrollTo({ top: 0, behavior: 'auto' });
    ScrollTrigger.refresh();
    return undefined;
  }, [location.pathname, location.hash]);

  return (
    <div ref={rootRef} className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <BrandWordmark
        titleRef={titleRef}
        onNavigateTop={() => setMenuOpen(false)}
      />

      <Navbar
        navContainerRef={navContainerRef}
        headerBackdropRef={headerBackdropRef}
        navToggleRef={navToggleRef}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main id="main-content">
        <Outlet context={{ heroRef }} />
      </main>

      <Footer />
    </div>
  );
}

export default App;
