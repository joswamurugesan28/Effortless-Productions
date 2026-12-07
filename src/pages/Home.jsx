import { useOutletContext } from 'react-router-dom';
import { HeroSection } from '../components/sections/HeroSection';
import { StudioSection } from '../components/sections/StudioSection';
import { DisciplinesSection } from '../components/sections/DisciplinesSection';
import { SelectedWorkSection } from '../components/sections/SelectedWorkSection';
import { ContactSection } from '../components/sections/ContactSection';

export function Home() {
  const { heroRef } = useOutletContext();

  return (
    <>
      <HeroSection heroRef={heroRef} />
      <StudioSection />
      <DisciplinesSection />
      <SelectedWorkSection />
      <ContactSection />
    </>
  );
}
