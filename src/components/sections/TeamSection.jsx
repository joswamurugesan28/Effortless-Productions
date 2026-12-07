import { siteContent } from '../../data/siteContent';
import { Eyebrow } from '../ui/Eyebrow';
import { EditorialImage } from '../ui/EditorialImage';
import './TeamSection.css';

export function TeamSection() {
  const {
    id,
    eyebrow,
    heading,
    members,
    emptyVisibility,
    placeholderTitle,
    placeholderNote,
  } = siteContent.team;

  const hasMembers = Array.isArray(members) && members.length > 0;

  if (!hasMembers && emptyVisibility === 'hidden') {
    return null;
  }

  return (
    <section id={id} className="team" aria-labelledby="team-heading">
      <div className="container">
        <div className="team__header">
          <div className="team__heading-wrap">
            <Eyebrow data-reveal="up">{eyebrow}</Eyebrow>
            <h2 id="team-heading" className="team__heading" data-reveal="up">
              {heading}
            </h2>
          </div>
        </div>

        {hasMembers ? (
          <div className="team__list">
            {members.map((member, index) => (
              <article
                key={member.id || member.name}
                className={`team-member ${
                  index % 2 === 1 ? 'team-member--reversed' : ''
                }`.trim()}
              >
                {member.image && (
                  <div className="team-member__media" data-reveal="image">
                    <EditorialImage
                      src={member.image.src}
                      alt={member.image.alt}
                      width={member.image.width}
                      height={member.image.height}
                      aspectRatio="4 / 5"
                    />
                  </div>
                )}

                <div className="team-member__body" data-reveal="up">
                  {member.role && (
                    <span className="team-member__role">{member.role}</span>
                  )}
                  <h3 className="team-member__name">{member.name}</h3>
                  {member.bio && <p className="team-member__bio">{member.bio}</p>}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="team__placeholder" data-reveal="up">
            <p className="team__placeholder-title">{placeholderTitle}</p>
            <p className="team__placeholder-note">{placeholderNote}</p>
          </div>
        )}
      </div>
    </section>
  );
}
