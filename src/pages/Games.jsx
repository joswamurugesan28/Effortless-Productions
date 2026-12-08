import { useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { getAnnouncedProjects, siteContent } from '../data/siteContent';
import { usePageTransition } from '../animations/transitionAnimations';
import { PageMeta } from '../components/ui/PageMeta';
import { Eyebrow } from '../components/ui/Eyebrow';
import { EditorialImage } from '../components/ui/EditorialImage';
import { TransitionLink } from '../components/ui/TransitionLink';
import './SubPageHeader.css';
import './Games.css';

export function Games() {
  const pageRef = useRef(null);
  usePageTransition(pageRef, 'games');

  const announcedProjects = getAnnouncedProjects();

  return (
    <div ref={pageRef}>
      <PageMeta
        title="Games"
        description="Publicly announced games and interactive projects in development at Effortless Productions, including TRICKED!."
      />

      <header className="page-hero">
        <div className="container page-hero__grid">
          <div className="page-hero__lead">
            <Eyebrow>Games · {siteContent.brand.shortLabel}</Eyebrow>
            <h1 className="page-hero__title">Playable worlds.</h1>
            <p className="page-hero__summary">
              Publicly announced game projects created at{' '}
              {siteContent.brand.shortLabel}.
            </p>
          </div>

          <div className="page-hero__aside">
            <span className="page-hero__meta">
              {String(announcedProjects.length).padStart(2, '0')} Announced
              Project
            </span>
          </div>
        </div>
      </header>

      <section className="games-archive" aria-label="Announced games">
        <div className="container">
          <div className="games-archive__list">
            {announcedProjects.map((project) => (
              <article key={project.slug} className="games-archive__item">
                <TransitionLink
                  to={`/games/${project.slug}`}
                  className="games-archive__media"
                  aria-label={`Explore ${project.title}`}
                  data-cursor="project"
                  data-reveal="image"
                >
                  <EditorialImage
                    src={project.image.src}
                    alt={project.image.alt}
                    width={project.image.width}
                    height={project.image.height}
                    aspectRatio="1672 / 941"
                    variant="monolith"
                    interactive
                  />
                </TransitionLink>

                <div className="games-archive__body" data-reveal="up">
                  <div className="games-archive__badges">
                    <span className="games-archive__label">
                      {project.label}
                    </span>
                    {project.status && (
                      <span className="games-archive__status">
                        {project.status}
                      </span>
                    )}
                  </div>

                  <h2 className="games-archive__title">{project.title}</h2>
                  <p className="games-archive__copy">
                    {project.shortDescription}
                  </p>
                  <TransitionLink
                    to={`/games/${project.slug}`}
                    className="editorial-link"
                    data-magnetic
                  >
                    <span>Explore Project</span>
                    <ArrowRight
                      size={14}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </TransitionLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
