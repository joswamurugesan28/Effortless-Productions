import { ArrowUpRight, Mail } from 'lucide-react';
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
  const hasAnyConfigured =
    Boolean(generalEmail) ||
    Boolean(collaborationEmail) ||
    socials.some((item) => Boolean(item.url));

  return (
    <section id={id} className="contact" aria-labelledby="contact-heading">
      <div className="container contact__grid">
        <div className="contact__lead">
          <Eyebrow data-reveal="up">{eyebrow}</Eyebrow>
          <HeadingTag
            id="contact-heading"
            className="contact__heading"
            data-reveal="clip"
          >
            {heading}
          </HeadingTag>
          <p className="contact__note" data-reveal="up">
            {note}
          </p>
          <p className="contact__location" data-reveal="up">
            {siteContent.brand.location}
          </p>
        </div>

        <div className="contact__channels" data-reveal="up">
          <div className="contact__enquiry-grid">
            <div className="contact__channel">
              <span className="contact__channel-label">
                <Mail size={13} strokeWidth={1.5} aria-hidden="true" />
                <span>General Enquiries</span>
              </span>
              {generalEmail ? (
                <a href={`mailto:${generalEmail}`} className="contact__email">
                  {generalEmail}
                </a>
              ) : (
                <span className="contact__pending">Configurable email</span>
              )}
            </div>

            <div className="contact__channel">
              <span className="contact__channel-label">
                <Mail size={13} strokeWidth={1.5} aria-hidden="true" />
                <span>Collaboration Enquiries</span>
              </span>
              {collaborationEmail ? (
                <a
                  href={`mailto:${collaborationEmail}`}
                  className="contact__email"
                >
                  {collaborationEmail}
                </a>
              ) : (
                <span className="contact__pending">Configurable email</span>
              )}
            </div>
          </div>

          <div className="contact__socials-wrap">
            <span className="contact__channel-label">Official Platforms</span>
            <ul className="contact__socials" aria-label="Studio social platforms">
              {socials.map((item) => (
                <li key={item.id} className="contact__social-slot">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <>
                      <span className="contact__social-name">{item.label}</span>
                      <span className="contact__social-status">
                        Link forthcoming
                      </span>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {!hasAnyConfigured && (
            <p className="contact__notice">{unconfiguredNotice}</p>
          )}
        </div>
      </div>
    </section>
  );
}
