import { useOutletContext } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { siteContent } from '../data/siteContent';
import { PageMeta } from '../components/ui/PageMeta';
import { HeroSection } from '../components/sections/HeroSection';
import { CurrentProjectSection } from '../components/sections/CurrentProjectSection';
import { Eyebrow } from '../components/ui/Eyebrow';
import { EditorialImage } from '../components/ui/EditorialImage';
import { EpEmblem } from '../components/ui/EpEmblem';
import { HairlineRule } from '../components/ui/HairlineRule';
import { KineticText } from '../components/ui/KineticText';
import { TransitionLink } from '../components/ui/TransitionLink';
import './Home.css';

export function Home() {
  const { heroRef } = useOutletContext();
  const {
    studioPreview,
    philosophyPreview,
    foundersPreview,
    contactCta,
  } = siteContent.home;
  const { studio, team, contact } = siteContent;

  return (
    <>
      <PageMeta
        description="Effortless Productions (EP) — An independent creative studio focused on game development, imagination, unconventional ideas, and interactive experiences."
      />

      <HeroSection heroRef={heroRef} />

      {/* 02. Brief Studio Introduction */}
      <section
        id="studio"
        className="home-studio"
        aria-labelledby="home-studio-heading"
      >
        <div className="container home-studio__grid">
          <div className="home-studio__media" data-reveal="image" data-parallax-media>
            <EditorialImage
              src={studio.image.src}
              alt={studio.image.alt}
              width={studio.image.width}
              height={studio.image.height}
              aspectRatio="1122 / 1402"
              variant="monolith"
            />
          </div>

          <div className="home-studio__body">
            <Eyebrow data-reveal="up">{studioPreview.eyebrow}</Eyebrow>
            <KineticText
              as="h2"
              id="home-studio-heading"
              text={studioPreview.heading}
              mode="words"
              className="home-studio__heading"
            />
            <p className="home-studio__summary" data-reveal="up">
              {studioPreview.summary}
            </p>
            <TransitionLink
              to={studioPreview.ctaTo}
              className="editorial-link"
              data-magnetic
              data-reveal="up"
            >
              <span>{studioPreview.ctaLabel}</span>
              <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* 03. Brand Philosophy Preview */}
      <section
        className="home-philosophy"
        aria-labelledby="home-philosophy-heading"
      >
        <div className="home-philosophy__watermark" aria-hidden="true">
          <EpEmblem variant="monogram" size={240} monochrome label="" />
        </div>

        <div className="container home-philosophy__inner">
          <Eyebrow data-reveal="up">{philosophyPreview.eyebrow}</Eyebrow>
          <p className="home-philosophy__title" data-reveal="up">
            {philosophyPreview.title}
          </p>
          <KineticText
            as="h2"
            id="home-philosophy-heading"
            text={philosophyPreview.statement}
            mode="words"
            className="home-philosophy__statement"
          />
          <HairlineRule data-reveal="rule" />
          <div className="home-philosophy__bottom" data-reveal="up">
            <ul className="home-philosophy__pillars" aria-label="Core themes">
              {philosophyPreview.pillars.map((pillar, idx) => (
                <li key={pillar}>
                  {String(idx + 1).padStart(2, '0')} · {pillar}
                </li>
              ))}
            </ul>
            <TransitionLink
              to={philosophyPreview.ctaTo}
              className="editorial-link"
              data-magnetic
            >
              <span>{philosophyPreview.ctaLabel}</span>
              <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>
      </section>

      {/* 04. Featured Game Preview */}
      <CurrentProjectSection />

      {/* 05. Founders Preview */}
      <section
        className="home-founders"
        aria-labelledby="home-founders-heading"
      >
        <div className="container">
          <div className="home-founders__header">
            <div className="home-founders__heading-wrap">
              <Eyebrow data-reveal="up">{foundersPreview.eyebrow}</Eyebrow>
              <KineticText
                as="h2"
                id="home-founders-heading"
                text={foundersPreview.heading}
                mode="words"
                className="home-founders__heading"
              />
            </div>

            <TransitionLink
              to={foundersPreview.ctaTo}
              className="editorial-link"
              data-magnetic
              data-reveal="up"
            >
              <span>{foundersPreview.ctaLabel}</span>
              <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </TransitionLink>
          </div>

          <div className="home-founders__grid">
            {team.members.map((member) => (
              <article key={member.id} className="home-founder">
                <div data-reveal="image" data-parallax-media>
                  <EditorialImage
                    src={member.image.src}
                    alt={member.image.alt}
                    width={member.image.width}
                    height={member.image.height}
                    aspectRatio="4 / 5"
                    objectPosition={member.image.objectPosition}
                    variant="mat"
                    monochrome
                  />
                </div>
                <div className="home-founder__meta" data-team-stagger>
                  <h3 className="home-founder__name">{member.name}</h3>
                  <p className="home-founder__role">
                    {member.position} · {member.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06. Contact Call-to-Action */}
      <section
        className="home-contact-cta"
        aria-labelledby="home-contact-heading"
      >
        <div className="container home-contact-cta__grid">
          <div className="home-contact-cta__lead">
            <Eyebrow data-reveal="up">{contactCta.eyebrow}</Eyebrow>
            <KineticText
              as="h2"
              id="home-contact-heading"
              text={contactCta.heading}
              mode="words"
              className="home-contact-cta__heading"
            />
            <p className="home-contact-cta__summary" data-reveal="up">
              {contactCta.summary}
            </p>
          </div>

          <div className="home-contact-cta__actions" data-reveal="up">
            <TransitionLink
              to={contactCta.ctaTo}
              className="editorial-link"
              data-magnetic
            >
              <span>{contactCta.ctaLabel}</span>
              <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </TransitionLink>
            <a
              href={`mailto:${contact.email}`}
              className="home-contact-cta__email"
            >
              {contact.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
