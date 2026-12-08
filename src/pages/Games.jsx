import { useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { getAnnouncedProjects, siteContent } from '../data/siteContent';
import { usePageTransition } from '../animations/transitionAnimations';
import { Eyebrow } from '../components/ui/Eyebrow';
import { EditorialImage } from '../components/ui/EditorialImage';
import { TransitionLink } from '../components/ui/TransitionLink';
import './SubPageHeader.css';
import './Games.css';

export function Games() {
  const pageRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('All Announced');
  usePageTransition(pageRef, 'games');

  const announcedProjects = getAnnouncedProjects();
  const filteredProjects =
    selectedCategory === 'All Announced'
      ? announcedProjects
      : announcedProjects.filter((project) =>
          (project.statusTags || []).includes(selectedCategory)
        );

  const { announcements, archiveCategories } = siteContent;

  return (
    <div ref={pageRef}>
      <header className="page-hero">
        <div className="container page-hero__grid">
          <div className="page-hero__lead">
            <Eyebrow>Games Archive · {siteContent.brand.shortLabel}</Eyebrow>
            <h1 className="page-hero__title">Worlds in motion.</h1>
            <p className="page-hero__summary">
              Publicly announced games and interactive projects created at{' '}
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

      <section className="games-archive" aria-label="Projects archive">
        <div className="container">
          <div
            className="games-archive__filters"
            role="group"
            aria-label="Filter projects by status"
          >
            {archiveCategories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={selectedCategory === category}
                className={`games-archive__filter ${
                  selectedCategory === category
                    ? 'games-archive__filter--active'
                    : ''
                }`.trim()}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredProjects.length > 0 ? (
            <div className="games-archive__list">
              {filteredProjects.map((project) => (
                <article key={project.slug} className="games-archive__item">
                  <TransitionLink
                    to={`/games/${project.slug}`}
                    className="games-archive__media"
                    aria-label={`Explore ${project.title}`}
                  >
                    <EditorialImage
                      src={project.image.src}
                      alt={project.image.alt}
                      width={project.image.width}
                      height={project.image.height}
                      aspectRatio="1672 / 941"
                      interactive
                    />
                  </TransitionLink>

                  <div className="games-archive__body">
                    <span className="games-archive__label">
                      {project.label}
                    </span>
                    <h2 className="games-archive__title">{project.title}</h2>
                    <p className="games-archive__copy">
                      {project.shortDescription}
                    </p>
                    <TransitionLink
                      to={`/games/${project.slug}`}
                      className="editorial-link"
                    >
                      <span>{siteContent.projectsSection.exploreLabel}</span>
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
          ) : (
            <p className="games-archive__empty">
              No announced projects currently fall under “{selectedCategory}”.
            </p>
          )}
        </div>
      </section>

      <section
        className="games-announcements"
        aria-labelledby="announcements-heading"
      >
        <div className="container games-announcements__grid">
          <div className="games-announcements__lead">
            <Eyebrow>{announcements.eyebrow}</Eyebrow>
            <h2
              id="announcements-heading"
              className="games-announcements__heading"
            >
              {announcements.heading}
            </h2>
          </div>

          <div className="games-announcements__content">
            {announcements.items.length > 0 ? (
              <ul className="games-announcements__list">
                {announcements.items.map((item) => (
                  <li key={item.id} className="games-announcements__card">
                    <h3>{item.title}</h3>
                    <p>{item.summary}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="games-announcements__empty">
                {announcements.emptyNote}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
