import { useRef } from 'react';
import { siteContent } from '../data/siteContent';
import { usePageTransition } from '../animations/transitionAnimations';
import { PageMeta } from '../components/ui/PageMeta';
import { Eyebrow } from '../components/ui/Eyebrow';
import { EpEmblem } from '../components/ui/EpEmblem';
import { TeamSection } from '../components/sections/TeamSection';
import './SubPageHeader.css';

export function Team() {
  const pageRef = useRef(null);
  usePageTransition(pageRef, 'team');

  return (
    <div ref={pageRef}>
      <PageMeta
        title="Team"
        description="Meet the founding team behind Effortless Productions: Joswa M (Founder, Game Developer & Designer) and Abdul Bausick Ali (Co-Founder, CEO & Technical Director)."
      />

      <header className="page-hero">
        <div className="container page-hero__grid">
          <div className="page-hero__lead">
            <Eyebrow>
              {siteContent.brand.abbreviation} · Founding Team
            </Eyebrow>
            <h1 className="page-hero__title">The people behind EP.</h1>
            <p className="page-hero__summary">{siteContent.team.intro}</p>
          </div>

          <div className="page-hero__aside">
            <EpEmblem
              variant="monogram"
              size={58}
              animated
              triggerOnScroll={false}
            />
            <span className="page-hero__meta">
              {siteContent.brand.philosophyTag}
            </span>
          </div>
        </div>
      </header>

      <TeamSection />
    </div>
  );
}
