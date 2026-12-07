import { siteContent } from '../../data/siteContent';
import { Eyebrow } from '../ui/Eyebrow';
import { EditorialImage } from '../ui/EditorialImage';
import './StudioSection.css';

export function StudioSection({ asPage = false }) {
  const { id, eyebrow, heading, description, philosophy, image } =
    siteContent.studio;
  const HeadingTag = asPage ? 'h1' : 'h2';

  return (
    <section id={id} className="studio" aria-labelledby="studio-heading">
      <div className="container studio__grid">
        <div className="studio__media" data-reveal="image">
          <EditorialImage
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            aspectRatio="1122 / 1402"
          />
        </div>

        <div className="studio__body">
          <Eyebrow data-reveal="up">{eyebrow}</Eyebrow>

          <HeadingTag id="studio-heading" className="studio__heading" data-reveal="up">
            {heading}
          </HeadingTag>

          <p className="studio__description" data-reveal="up">
            {description}
          </p>

          <blockquote className="studio__philosophy" data-reveal="up">
            {philosophy}
          </blockquote>
        </div>
      </div>
    </section>
  );
}
