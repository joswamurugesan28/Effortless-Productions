import { useRef } from 'react';
import { siteContent } from '../data/siteContent';
import { usePageTransition } from '../animations/transitionAnimations';
import { Eyebrow } from '../components/ui/Eyebrow';
import { EpEmblem } from '../components/ui/EpEmblem';
import { StudioSection } from '../components/sections/StudioSection';
import { PhilosophySection } from '../components/sections/PhilosophySection';
import { DisciplinesSection } from '../components/sections/DisciplinesSection';
import { TeamSection } from '../components/sections/TeamSection';
import './SubPageHeader.css';

export function Studio() {
  const pageRef = useRef(null);
  usePageTransition(pageRef, 'studio');

  return (
    <div ref={pageRef}>
      <header className="page-hero">
        <div className="container page-hero__grid">
          <div className="page-hero__lead">
            <Eyebrow>Studio Dossier · {siteContent.brand.location}</Eyebrow>
            <h1 className="page-hero__title">
              Building worlds worth entering.
            </h1>
            <p className="page-hero__summary">
              {siteContent.brand.corePhilosophy}
            </p>
          </div>

          <div className="page-hero__aside">
            <EpEmblem
              variant="monogram"
              size={58}
              animated
              triggerOnScroll={false}
            />
            <span className="page-hero__meta">
              {siteContent.brand.organization}
            </span>
          </div>
        </div>
      </header>

      <StudioSection />
      <PhilosophySection />
      <DisciplinesSection />
      <TeamSection />
    </div>
  );
}
