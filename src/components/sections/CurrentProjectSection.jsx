import { ArrowRight } from 'lucide-react';
import { getAnnouncedProjects, siteContent } from '../../data/siteContent';
import { Eyebrow } from '../ui/Eyebrow';
import { HairlineRule } from '../ui/HairlineRule';
import { EditorialImage } from '../ui/EditorialImage';
import { KineticText } from '../ui/KineticText';
import { TransitionLink } from '../ui/TransitionLink';
import './CurrentProjectSection.css';

export function CurrentProjectSection({ asPage = false }) {
  const { id, eyebrow, exploreLabel } = siteContent.projectsSection;
  const projects = getAnnouncedProjects();

  if (projects.length === 0) return null;

  const HeadingTag = asPage ? 'h1' : 'h2';

  return (
    <section
      id={id}
      className="current-project"
      aria-labelledby="current-project-heading"
    >
      <div className="container">
        {projects.map((project, index) => (
          <article
            key={project.slug}
            className="current-project__entry"
            style={index > 0 ? { marginTop: 'var(--section-space)' } : undefined}
          >
            <div className="current-project__header">
              <Eyebrow data-reveal="up">{eyebrow}</Eyebrow>
              <HairlineRule data-reveal="rule" />
              <div className="current-project__title-row">
                <KineticText
                  as={HeadingTag}
                  id={index === 0 ? 'current-project-heading' : undefined}
                  text={project.title}
                  mode="chars"
                  className="current-project__title"
                />

                <span className="current-project__label" data-reveal="up">
                  <span
                    className="current-project__label-dot"
                    aria-hidden="true"
                  />
                  {project.label}
                </span>
              </div>
            </div>

            <div className="current-project__stage" data-project-expand>
              <TransitionLink
                to={`/games/${project.slug}`}
                className="current-project__artwork-link"
                aria-label={`${exploreLabel}: ${project.title}`}
                data-cursor="project"
                data-parallax-media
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
            </div>

            <div className="current-project__footer" data-reveal="up">
              <p className="current-project__description">
                {project.shortDescription}
              </p>

              <div className="current-project__action">
                <TransitionLink
                  to={`/games/${project.slug}`}
                  className="current-project__explore"
                  data-magnetic
                >
                  <span>{exploreLabel}</span>
                  <ArrowRight
                    size={15}
                    strokeWidth={1.5}
                    className="current-project__explore-arrow"
                    aria-hidden="true"
                  />
                </TransitionLink>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
