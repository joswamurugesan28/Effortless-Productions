import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { usePageTransition } from '../animations/transitionAnimations';
import { PageMeta } from '../components/ui/PageMeta';
import { Eyebrow } from '../components/ui/Eyebrow';
import { EpEmblem } from '../components/ui/EpEmblem';
import { KineticText } from '../components/ui/KineticText';
import { TransitionLink } from '../components/ui/TransitionLink';
import { StudioSection } from '../components/sections/StudioSection';
import { PhilosophySection } from '../components/sections/PhilosophySection';
import './SubPageHeader.css';
import './Studio.css';

export function Studio() {
  const pageRef = useRef(null);
  const { exploration, direction, vision } = siteContent.studio;
  usePageTransition(pageRef, 'studio');

  return (
    <div ref={pageRef}>
      <PageMeta
        title="Studio"
        description="Effortless Productions (EP) — Studio identity, Creativity Without Boundaries philosophy, game development direction, and long-term vision."
      />

      <header className="page-hero">
        <div className="container page-hero__grid">
          <div className="page-hero__lead">
            <Eyebrow>
              {siteContent.brand.abbreviation} · {siteContent.brand.organization}
            </Eyebrow>
            <h1 className="page-hero__title">
              {siteContent.brand.philosophyTag}
            </h1>
            <p className="page-hero__summary">
              {siteContent.studio.description}
            </p>
          </div>

          <div className="page-hero__aside">
            <EpEmblem
              variant="monogram"
              size={60}
              animated
              triggerOnScroll={false}
            />
            <span className="page-hero__meta">
              {siteContent.brand.discipline}
            </span>
          </div>
        </div>
      </header>

      {/* 1. Studio Introduction */}
      <StudioSection />

      {/* 2. Studio Philosophy & Creativity Without Boundaries */}
      <PhilosophySection />

      {/* 3. Imagination and Exploration */}
      <section
        className="studio-band"
        aria-labelledby="studio-exploration-heading"
      >
        <div className="container studio-band__grid">
          <div className="studio-band__lead">
            <Eyebrow data-reveal="up">{exploration.eyebrow}</Eyebrow>
            <KineticText
              as="h2"
              id="studio-exploration-heading"
              text={exploration.heading}
              mode="words"
              className="studio-band__heading"
            />
          </div>

          <div className="studio-band__content">
            <p className="studio-band__copy" data-reveal="up">
              {exploration.copy}
            </p>
            <ul
              className="studio-band__list"
              aria-label="Studio core identity concepts"
            >
              {exploration.pillars.map((item, idx) => (
                <li
                  key={item}
                  className="studio-band__list-item"
                  data-reveal="up"
                >
                  <span className="studio-band__list-index">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Creative Direction (Game Development) */}
      <section
        className="studio-band studio-band--obsidian"
        aria-labelledby="studio-direction-heading"
      >
        <div className="container studio-band__grid">
          <div className="studio-band__lead">
            <Eyebrow data-reveal="up">{direction.eyebrow}</Eyebrow>
            <p className="studio-band__discipline" data-reveal="up">
              {direction.discipline}
            </p>
            <h2
              id="studio-direction-heading"
              className="studio-band__heading"
              data-reveal="clip"
            >
              {direction.heading}
            </h2>
          </div>

          <div className="studio-band__content">
            <p className="studio-band__copy" data-reveal="up">
              {direction.copy}
            </p>
            <ul
              className="studio-band__list"
              aria-label="Studio creative characteristics"
            >
              {direction.traits.map((trait, idx) => (
                <li
                  key={trait}
                  className="studio-band__list-item"
                  data-reveal="up"
                >
                  <span className="studio-band__list-index">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{trait}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Long-Term Vision */}
      <section
        className="studio-band studio-band--matte"
        aria-labelledby="studio-vision-heading"
      >
        <div className="container studio-band__grid">
          <div className="studio-band__lead">
            <Eyebrow data-reveal="up">{vision.eyebrow}</Eyebrow>
            <KineticText
              as="h2"
              id="studio-vision-heading"
              text={vision.heading}
              mode="words"
              className="studio-band__heading"
            />
          </div>

          <div className="studio-band__content" data-reveal="up">
            <p className="studio-band__copy">{vision.copy}</p>
            <div className="studio-band__actions">
              <TransitionLink
                to="/games"
                className="editorial-link"
                data-magnetic
              >
                <span>Explore Games</span>
                <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </TransitionLink>
              <TransitionLink
                to="/team"
                className="editorial-link"
                data-magnetic
              >
                <span>Meet the Founders</span>
                <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </TransitionLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
