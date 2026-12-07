import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getAnnouncedProjects, siteContent } from '../data/siteContent';
import { usePageTransition } from '../animations/transitionAnimations';
import { EditorialImage } from '../components/ui/EditorialImage';
import { HairlineRule } from '../components/ui/HairlineRule';
import './ProjectDetail.css';

export function ProjectDetail() {
  const { slug } = useParams();
  const pageRef = useRef(null);
  usePageTransition(pageRef, slug);

  const projects = getAnnouncedProjects();
  const project =
    projects.find((item) => item.slug === slug) || projects[0] || null;

  if (!project) {
    return (
      <section className="project-detail">
        <div className="container">
          <Link to="/" className="editorial-link">
            ← Return Home
          </Link>
        </div>
      </section>
    );
  }

  return (
    <article
      ref={pageRef}
      className="project-detail"
      aria-labelledby="project-detail-title"
    >
      <div className="container">
        <div className="project-detail__top">
          <Link to="/#games" className="editorial-link project-detail__back">
            ← Back to Games
          </Link>

          <HairlineRule />

          <div className="project-detail__heading-row">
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
        </div>

        <figure className="project-detail__media">
          <EditorialImage
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            aspectRatio="1672 / 941"
            loading="eager"
          />
        </figure>

        <div className="project-detail__dossier">
          <aside className="project-detail__meta" aria-label="Project overview">
            <div className="project-detail__meta-row">
              <span className="project-detail__meta-key">Classification</span>
              <span className="project-detail__meta-val">{project.label}</span>
            </div>
            <div className="project-detail__meta-row">
              <span className="project-detail__meta-key">Studio</span>
              <span className="project-detail__meta-val">
                {siteContent.brand.shortLabel}
              </span>
            </div>
          </aside>

          <div className="project-detail__narrative">
            <p className="project-detail__lead">{project.shortDescription}</p>
            <p className="project-detail__note">{project.presentationNote}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
