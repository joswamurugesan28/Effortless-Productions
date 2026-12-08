import { useLayoutEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import gsap from 'gsap';
import { getAnnouncedProjects } from '../data/siteContent';
import { EditorialImage } from '../components/ui/EditorialImage';
import { HairlineRule } from '../components/ui/HairlineRule';
import { TransitionLink } from '../components/ui/TransitionLink';
import { NotFound } from './NotFound';
import './ProjectDetail.css';

export function ProjectDetail() {
  const { slug } = useParams();
  const pageRef = useRef(null);

  const projects = getAnnouncedProjects();
  const project = projects.find((item) => item.slug === slug) || null;

  useLayoutEffect(() => {
    const pageEl = pageRef.current;
    if (!pageEl || !project) return undefined;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const introEls = pageEl.querySelectorAll('[data-project-intro]');
        gsap.fromTo(
          introEls,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }, pageRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [slug, project]);

  if (!project) {
    return <NotFound />;
  }

  const themeVars = project.theme
    ? {
        '--project-bg': project.theme.bg,
        '--project-surface': project.theme.surface,
        '--project-accent': project.theme.accent,
        '--project-text': project.theme.text,
        '--project-muted': project.theme.muted,
        '--project-border': project.theme.border,
      }
    : undefined;

  const mediaList =
    Array.isArray(project.media) && project.media.length > 0
      ? project.media
      : [{ ...project.image, caption: project.title }];

  return (
    <article
      ref={pageRef}
      className="project-detail"
      style={themeVars}
      aria-labelledby="project-detail-title"
    >
      <div className="container">
        {/* 1. Custom Cinematic Introduction */}
        <header className="project-detail__intro">
          <div className="project-detail__nav-row" data-project-intro>
            <TransitionLink
              to="/games"
              className="editorial-link project-detail__back"
            >
              <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Games Archive</span>
            </TransitionLink>

            <TransitionLink to="/#games" className="editorial-link">
              <span>Homepage Showcase</span>
            </TransitionLink>
          </div>

          <HairlineRule data-project-intro />

          <div className="project-detail__heading-row" data-project-intro>
            <h1 id="project-detail-title" className="project-detail__title">
              {project.title}
            </h1>
            <span className="project-detail__badge">
              <span
                className="project-detail__badge-dot"
                aria-hidden="true"
              />
              {project.label}
            </span>
          </div>
        </header>

        <figure className="project-detail__hero-media" data-project-intro>
          <EditorialImage
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            aspectRatio="1672 / 941"
            variant="monolith"
            loading="eager"
          />
        </figure>

        {/* Structured Project Presentation Sections */}
        <div className="project-detail__sections">
          {/* 2. Project Overview */}
          <section className="project-detail__band" aria-label="Project overview">
            <h2 className="project-detail__band-label" data-reveal="up">
              <span className="project-detail__band-index">01</span>
              <span>Project Overview</span>
            </h2>
            <div className="project-detail__band-content" data-reveal="up">
              <p className="project-detail__lead">{project.shortDescription}</p>
              {project.overview && (
                <p className="project-detail__copy">{project.overview}</p>
              )}
            </div>
          </section>

          {/* 3. Genre */}
          <section className="project-detail__band" aria-label="Genre">
            <h2 className="project-detail__band-label" data-reveal="up">
              <span className="project-detail__band-index">02</span>
              <span>Genre</span>
            </h2>
            <div className="project-detail__band-content" data-reveal="up">
              {project.genre ? (
                <p className="project-detail__copy">{project.genre}</p>
              ) : (
                <p className="project-detail__tba">To be announced</p>
              )}
            </div>
          </section>

          {/* 4. Story and World */}
          <section className="project-detail__band" aria-label="Story and world">
            <h2 className="project-detail__band-label" data-reveal="up">
              <span className="project-detail__band-index">03</span>
              <span>Story &amp; World</span>
            </h2>
            <div className="project-detail__band-content" data-reveal="up">
              {project.storyAndWorld ? (
                <p className="project-detail__copy">{project.storyAndWorld}</p>
              ) : (
                <p className="project-detail__tba">
                  Story and world details will be shared in future announcements.
                </p>
              )}
            </div>
          </section>

          {/* 5. Gameplay */}
          <section className="project-detail__band" aria-label="Gameplay">
            <h2 className="project-detail__band-label" data-reveal="up">
              <span className="project-detail__band-index">04</span>
              <span>Gameplay</span>
            </h2>
            <div className="project-detail__band-content" data-reveal="up">
              {project.gameplay ? (
                <p className="project-detail__copy">{project.gameplay}</p>
              ) : (
                <p className="project-detail__tba">
                  Gameplay details will be revealed once formally announced.
                </p>
              )}
            </div>
          </section>

          {/* 6. Screenshots and Media */}
          <section
            className="project-detail__band"
            aria-label="Screenshots and media"
          >
            <h2 className="project-detail__band-label" data-reveal="up">
              <span className="project-detail__band-index">05</span>
              <span>Screenshots &amp; Media</span>
            </h2>
            <div className="project-detail__band-content">
              <div className="project-detail__gallery">
                {mediaList.map((item, idx) => (
                  <figure
                    key={`${project.slug}-media-${idx}`}
                    className="project-detail__figure"
                    data-reveal="image"
                  >
                    <EditorialImage
                      src={item.src}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      aspectRatio={`${item.width} / ${item.height}`}
                    />
                    {item.caption && (
                      <figcaption className="project-detail__caption">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </div>
          </section>

          {/* 7. Credits */}
          {Array.isArray(project.credits) && project.credits.length > 0 && (
            <section className="project-detail__band" aria-label="Credits">
              <h2 className="project-detail__band-label" data-reveal="up">
                <span className="project-detail__band-index">06</span>
                <span>Credits</span>
              </h2>
              <div className="project-detail__band-content" data-reveal="up">
                <ul className="project-detail__credits">
                  {project.credits.map((credit) => (
                    <li
                      key={`${credit.role}-${credit.value}`}
                      className="project-detail__credit-item"
                    >
                      <span className="project-detail__credit-role">
                        {credit.role}
                      </span>
                      <span className="project-detail__credit-val">
                        {credit.value}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}
