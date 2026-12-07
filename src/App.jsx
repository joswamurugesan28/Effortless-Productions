import { useRef, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { BrandWordmark } from './components/ui/BrandWordmark';
import { HeroSection } from './components/sections/HeroSection';
import { StudioSection } from './components/sections/StudioSection';
import { SelectedWorkSection } from './components/sections/SelectedWorkSection';
import { ContactSection } from './components/sections/ContactSection';
import { useHeroChoreography } from './hooks/useHeroChoreography';
import { useSectionReveals } from './hooks/useSectionReveals';

export function App() {
  const [menuOpen, setMenuOpen] = useState(false);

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

  useSectionReveals(rootRef);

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
        <HeroSection heroRef={heroRef} />
        <StudioSection />
        <SelectedWorkSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
