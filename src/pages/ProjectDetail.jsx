import { useLayoutEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { getAnnouncedProjects } from '../data/siteContent';
import { PageMeta } from '../components/ui/PageMeta';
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
      : project.image
        ? [{ ...project.image, caption: project.title }]
        : [];

  const bands = [
    (project.shortDescription || project.overview) && {
      key: 'overview',
      title: 'Project Overview',
      ariaLabel: 'Project overview',
      content: (
        <div className="project-detail__band-content" data-reveal="up">
          {project.shortDescription && (
            <p className="project-detail__lead">{project.shortDescription}</p>
          )}
          {project.overview && (
            <p className="project-detail__copy">{project.overview}</p>
          )}
        </div>
      ),
    },
    project.genre && {
      key: 'genre',
      title: 'Genre',
      ariaLabel: 'Genre',
      content: (
        <div className="project-detail__band-content" data-reveal="up">
          <p className="project-detail__copy">{project.genre}</p>
        </div>
      ),
    },
    project.storyAndWorld && {
      key: 'story',
      title: 'Story & World',
      ariaLabel: 'Story and world',
      content: (
        <div className="project-detail__band-content" data-reveal="up">
          <p className="project-detail__copy">{project.storyAndWorld}</p>
        </div>
      ),
    },
    project.gameplay && {
      key: 'gameplay',
      title: 'Gameplay',
      ariaLabel: 'Gameplay',
      content: (
        <div className="project-detail__band-content" data-reveal="up">
          <p className="project-detail__copy">{project.gameplay}</p>
        </div>
      ),
    },
    mediaList.length > 0 && {
      key: 'media',
      title: 'Screenshots & Media',
      ariaLabel: 'Screenshots and media',
      content: (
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
      ),
    },
    Array.isArray(project.credits) &&
      project.credits.length > 0 && {
        key: 'credits',
        title: 'Credits',
        ariaLabel: 'Credits',
        content: (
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
        ),
      },
    Array.isArray(project.externalLinks) &&
      project.externalLinks.length > 0 && {
        key: 'links',
        title: 'Official Links',
        ariaLabel: 'Official external links',
        content: (
          <div className="project-detail__band-content" data-reveal="up">
            <ul className="project-detail__credits">
              {project.externalLinks.map((link) => (
                <li key={link.url} className="project-detail__credit-item">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight
                      size={13}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ),
      },
  ].filter(Boolean);

  return (
    <article
      ref={pageRef}
      className="project-detail"
      style={themeVars}
      aria-labelledby="project-detail-title"
    >
      <PageMeta
        title={project.title}
        description={project.overview || project.shortDescription}
      />

      <div className="container">
        {/* Custom Cinematic Introduction */}
        <header className="project-detail__intro">
          <div className="project-detail__nav-row" data-project-intro>
            <TransitionLink
              to="/games"
              className="editorial-link project-detail__back"
              data-magnetic
            >
              <ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />
              <span>Games</span>
            </TransitionLink>

            <TransitionLink to="/" className="editorial-link" data-magnetic>
              <span>Home</span>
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

        {project.image && (
          <figure className="project-detail__hero-media" data-project-intro>
            <EditorialImage
              src={project.image.src}
              alt={project.image.alt}
              width={project.image.width}
              height={project.image.height}
              aspectRatio={`${project.image.width} / ${project.image.height}`}
              variant="monolith"
              loading="eager"
            />
          </figure>
        )}

        {/* Only render sections that have confirmed content */}
        <div className="project-detail__sections">
          {bands.map((band, index) => (
            <section
              key={band.key}
              className="project-detail__band"
              aria-label={band.ariaLabel}
            >
              <h2 className="project-detail__band-label" data-reveal="up">
                <span className="project-detail__band-index">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{band.title}</span>
              </h2>
              {band.content}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
