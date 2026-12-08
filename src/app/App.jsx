import { useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from '../components/navigation/Navbar';
import { Footer } from '../components/layout/Footer';
import { RouteCurtain } from '../components/layout/RouteCurtain';
import { BrandWordmark } from '../components/ui/BrandWordmark';
import { CustomCursor } from '../components/ui/CustomCursor';
import { useHeroAnimation } from '../animations/heroAnimation';
import { useScrollAnimations } from '../animations/scrollAnimations';
import { useMagneticElements } from '../animations/interactiveAnimations';
import {
  RouteTransitionContext,
  playCurtainEnter,
  playCurtainExit,
} from '../animations/transitionAnimations';

export function App() {
  const location = useLocation();
  const navigate = useNavigate();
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
  const isMountedRef = useRef(false);
  const pendingTransitionRef = useRef(false);
  const isTransitioningRef = useRef(false);

  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const navContainerRef = useRef(null);
  const headerBackdropRef = useRef(null);
  const navToggleRef = useRef(null);
  const curtainRef = useRef(null);

  const skipIntroOnEntry = Boolean(
    isHome && location.hash && location.hash !== '#top'
  );

  const navigateWithTransition = useCallback(
    (to) => {
      if (isTransitioningRef.current) return;
      const currentFull = `${location.pathname}${location.hash}`;
      if (to === currentFull) return;

      isTransitioningRef.current = true;
      pendingTransitionRef.current = true;

      playCurtainEnter(curtainRef.current, () => {
        navigate(to);
      });
    },
    [location.hash, location.pathname, navigate]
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
  useMagneticElements(rootRef, location.pathname);

  useEffect(() => {
    let timer = null;

    if (location.hash) {
      const targetId = location.hash.slice(1);
      timer = window.requestAnimationFrame(() => {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'auto' });
        }
        ScrollTrigger.refresh();
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
      ScrollTrigger.refresh();
    }

    if (!isMountedRef.current) {
      isMountedRef.current = true;
    } else if (pendingTransitionRef.current) {
      pendingTransitionRef.current = false;
      isTransitioningRef.current = false;
      playCurtainExit(curtainRef.current, { fromPopstate: false });
    } else {
      isTransitioningRef.current = false;
      playCurtainExit(curtainRef.current, { fromPopstate: true });
    }

    return () => {
      if (timer) window.cancelAnimationFrame(timer);
    };
  }, [location.pathname, location.hash, location.key]);

  return (
    <RouteTransitionContext.Provider value={{ navigateWithTransition }}>
      <div ref={rootRef} className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>

        <RouteCurtain curtainRef={curtainRef} />
        <CustomCursor />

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
    </RouteTransitionContext.Provider>
  );
}

export default App;
