import { siteContent } from '../../data/siteContent';
import { Eyebrow } from '../ui/Eyebrow';
import './ContactSection.css';

export function ContactSection({ asPage = false }) {
  const {
    id,
    eyebrow,
    heading,
    note,
    generalEmail,
    collaborationEmail,
    socials,
    unconfiguredNotice,
  } = siteContent.contact;

  const HeadingTag = asPage ? 'h1' : 'h2';
  const hasSocials = Array.isArray(socials) && socials.length > 0;
  const hasAnyConfigured =
    Boolean(generalEmail) || Boolean(collaborationEmail) || hasSocials;

  return (
    <section id={id} className="contact" aria-labelledby="contact-heading">
      <div className="container contact__grid">
        <div className="contact__lead">
          <Eyebrow data-reveal="up">{eyebrow}</Eyebrow>
          <HeadingTag
            id="contact-heading"
            className="contact__heading"
            data-reveal="up"
          >
            {heading}
          </HeadingTag>
          <p className="contact__note" data-reveal="up">
            {note}
          </p>
        </div>

        <div className="contact__channels" data-reveal="up">
          <div className="contact__enquiry-grid">
            <div className="contact__channel">
              <span className="contact__channel-label">General Enquiries</span>
              {generalEmail ? (
                <a href={`mailto:${generalEmail}`} className="contact__email">
                  {generalEmail}
                </a>
              ) : (
                <span className="contact__pending">Configurable channel</span>
              )}
            </div>

            <div className="contact__channel">
              <span className="contact__channel-label">
                Collaboration Enquiries
              </span>
              {collaborationEmail ? (
                <a
                  href={`mailto:${collaborationEmail}`}
                  className="contact__email"
                >
                  {collaborationEmail}
                </a>
              ) : (
                <span className="contact__pending">Configurable channel</span>
              )}
            </div>
          </div>

          {hasSocials && (
            <div className="contact__socials-wrap">
              <span className="contact__channel-label">Official Channels</span>
              <ul className="contact__socials" aria-label="Social links">
                {socials.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {!hasAnyConfigured && (
            <p className="contact__notice">{unconfiguredNotice}</p>
          )}
        </div>
      </div>
    </section>
  );
}
