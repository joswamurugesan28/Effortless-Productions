import { useRef } from 'react';
import { siteContent } from '../data/siteContent';
import { usePageTransition } from '../animations/transitionAnimations';
import { Eyebrow } from '../components/ui/Eyebrow';
import { EpEmblem } from '../components/ui/EpEmblem';
import { ContactSection } from '../components/sections/ContactSection';
import './SubPageHeader.css';

export function Contact() {
  const pageRef = useRef(null);
  const { recruitment } = siteContent.team;
  usePageTransition(pageRef, 'contact');

  return (
    <div ref={pageRef}>
      <header className="page-hero">
        <div className="container page-hero__grid">
          <div className="page-hero__lead">
            <Eyebrow>Contact · {siteContent.brand.location}</Eyebrow>
            <h1 className="page-hero__title">Start a dialogue.</h1>
            <p className="page-hero__summary">
              {recruitment.description}
            </p>
          </div>

          <div className="page-hero__aside">
            <EpEmblem
              variant="monogram"
              size={54}
              animated
              triggerOnScroll={false}
            />
            <span className="page-hero__meta">
              {siteContent.brand.shortLabel}
            </span>
          </div>
        </div>
      </header>

      <ContactSection />
    </div>
  );
}
