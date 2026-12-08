import { useOutletContext } from 'react-router-dom';
import { HeroSection } from '../components/sections/HeroSection';
import { StudioSection } from '../components/sections/StudioSection';
import { PhilosophySection } from '../components/sections/PhilosophySection';
import { DisciplinesSection } from '../components/sections/DisciplinesSection';
import { CurrentProjectSection } from '../components/sections/CurrentProjectSection';
import { TeamSection } from '../components/sections/TeamSection';
import { ContactSection } from '../components/sections/ContactSection';

export function Home() {
  const { heroRef } = useOutletContext();

  return (
    <>
      <HeroSection heroRef={heroRef} />
      <StudioSection />
      <PhilosophySection />
      <DisciplinesSection />
      <CurrentProjectSection />
      <TeamSection />
      <ContactSection />
    </>
  );
}
