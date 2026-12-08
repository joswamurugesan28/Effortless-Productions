import { ArrowRight, Mail } from 'lucide-react';
import { siteContent } from '../../data/siteContent';
import { Eyebrow } from '../components/ui/Eyebrow';
import { EditorialImage } from '../components/ui/EditorialImage';
import { KineticText } from '../components/ui/KineticText';
import { TransitionLink } from '../components/ui/TransitionLink';
import './TeamSection.css';

export function TeamSection() {
  const { id, eyebrow, heading, members, recruitment } = siteContent.team;
  const { email } = siteContent.contact;

  return (
    <section id={id} className="team" aria-labelledby="team-heading">
      <div className="container">
        <div className="team__header">
          <div className="team__heading-wrap">
            <Eyebrow data-reveal="up">{eyebrow}</Eyebrow>
            <KineticText
              as="h2"
              id="team-heading"
              text={heading}
              mode="words"
              className="team__heading"
            />
          </div>
        </div>

        {Array.isArray(members) && members.length > 0 && (
          <div className="team__grid">
            {members.map((member) => (
              <article key={member.id || member.name} className="founder-card">
                <div className="founder-card__meta-top" data-reveal="up">
                  <span className="founder-card__index">{member.index}</span>
                  <span className="founder-card__position">
                    {member.position}
                  </span>
                </div>

                {member.image && (
                  <div data-reveal="image" data-parallax-media>
                    <EditorialImage
                      src={member.image.src}
                      alt={member.image.alt}
                      width={member.image.width}
                      height={member.image.height}
                      aspectRatio="4 / 5"
                      objectPosition={member.image.objectPosition || '50% 20%'}
                      variant="mat"
                      monochrome
                    />
                  </div>
                )}

                <div className="founder-card__body" data-team-stagger>
                  <h3 className="founder-card__name">{member.name}</h3>
                  <p className="founder-card__role">{member.role}</p>
                  <p className="founder-card__bio">{member.bio}</p>
                </div>
              </article>
            ))}
          </div>
        )}

        {recruitment && (
          <aside
            className="team__recruitment"
            aria-labelledby="recruitment-heading"
            data-reveal="up"
          >
            <div className="team__recruitment-lead">
              <Eyebrow>{recruitment.eyebrow}</Eyebrow>
              <h3
                id="recruitment-heading"
                className="team__recruitment-heading"
              >
                {recruitment.heading}
              </h3>
            </div>

            <div className="team__recruitment-body">
              <p className="team__recruitment-copy">
                {recruitment.description}
              </p>

              <div className="team__recruitment-actions">
                <TransitionLink
                  to="/contact"
                  className="editorial-link"
                  data-magnetic
                >
                  <span>{recruitment.ctaLabel}</span>
                  <ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" />
                </TransitionLink>

                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="editorial-link"
                    data-magnetic
                  >
                    <Mail size={13} strokeWidth={1.5} aria-hidden="true" />
                    <span>{email}</span>
                  </a>
                )}
              </div>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
