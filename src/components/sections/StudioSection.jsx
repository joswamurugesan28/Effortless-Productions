import { siteContent } from '../../data/siteContent';
import { Eyebrow } from '../ui/Eyebrow';
import { EditorialImage } from '../ui/EditorialImage';
import { EpEmblem } from '../ui/EpEmblem';
import { KineticText } from '../ui/KineticText';
import './StudioSection.css';

export function StudioSection({ asPage = false }) {
  const { id, eyebrow, heading, description, image } = siteContent.studio;
  const HeadingTag = asPage ? 'h1' : 'h2';

  return (
    <section id={id} className="studio" aria-labelledby="studio-heading">
      <div className="container studio__grid">
        <div className="studio__media" data-reveal="image" data-parallax-media>
          <EditorialImage
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            aspectRatio="1122 / 1402"
            variant="monolith"
          />
          <div className="studio__caption">
            <span>{siteContent.brand.organization}</span>
            <span>{siteContent.brand.discipline}</span>
          </div>
        </div>

        <div className="studio__body">
          <div className="studio__top-bar" data-reveal="up">
            <Eyebrow>{eyebrow}</Eyebrow>
            <EpEmblem variant="monogram" size={34} animated />
          </div>

          <KineticText
            as={HeadingTag}
            id="studio-heading"
            text={heading}
            mode="words"
            className="studio__heading"
          />

          <hr className="studio__divider" data-reveal="rule" />

          <p className="studio__description" data-reveal="up">
            {description}
          </p>

          <p className="studio__origin" data-reveal="up">
            {siteContent.brand.philosophyTag}
          </p>
        </div>
      </div>
    </section>
  );
}
