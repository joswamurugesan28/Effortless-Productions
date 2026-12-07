import { useRef } from 'react';
import { Navbar } from './components/layout/Navbar';
import { BrandWordmark } from './components/ui/BrandWordmark';
import { HeroSection } from './components/sections/HeroSection';
import { useHeroChoreography } from './hooks/useHeroChoreography';

export function App() {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const navContainerRef = useRef(null);
  const headerBackdropRef = useRef(null);
  const navToggleRef = useRef(null);

  useHeroChoreography({
    rootRef,
    heroRef,
    titleRef,
    navContainerRef,
    headerBackdropRef,
    navToggleRef,
  });

  return (
    <div ref={rootRef} className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <BrandWordmark titleRef={titleRef} />

      <Navbar
        navContainerRef={navContainerRef}
        headerBackdropRef={headerBackdropRef}
        navToggleRef={navToggleRef}
      />

      <main id="main-content">
        <HeroSection heroRef={heroRef} />
      </main>
    </div>
  );
}

export default App;
