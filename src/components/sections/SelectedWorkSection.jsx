import { siteContent } from '../../data/siteContent';
import { Eyebrow } from '../ui/Eyebrow';
import { HairlineRule } from '../ui/HairlineRule';
import { EditorialImage } from '../ui/EditorialImage';
import './SelectedWorkSection.css';

export function SelectedWorkSection() {
  const { id, eyebrow, project } = siteContent.work;

  return (
    <section id={id} className="work" aria-labelledby="work-heading">
      <div className="container">
        <div className="work__header">
          <Eyebrow data-reveal="up">{eyebrow}</Eyebrow>
          <HairlineRule data-reveal="rule" />
          <div className="work__title-row" data-reveal="up">
            <h2 id="work-heading" className="work__title">
              {project.title}
            </h2>
            <div className="work__meta" aria-label="Project classification">
              <span className="work__meta-item">
                <span className="work__meta-dot" aria-hidden="true" />
                {project.status}
              </span>
              <span className="work__meta-item">{project.discipline}</span>
            </div>
          </div>
        </div>

        <figure className="work__artwork" data-reveal="up">
          <EditorialImage
            src={project.image.src}
            alt={project.image.alt}
            width={project.image.width}
            height={project.image.height}
            aspectRatio="1672 / 941"
            interactive
          />
        </figure>

        <div className="work__footer-row" data-reveal="up">
          <p className="work__caption-label">Active Production</p>
          <p className="work__summary">{project.summary}</p>
        </div>
      </div>
    </section>
  );
}
