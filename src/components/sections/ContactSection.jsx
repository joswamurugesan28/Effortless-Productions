import { ArrowUpRight, Mail } from 'lucide-react';
import { getPublishedSocials, siteContent } from '../../data/siteContent';
import { Eyebrow } from '../ui/Eyebrow';
import './ContactSection.css';

export function ContactSection() {
  const {
    id,
    eyebrow,
    heading,
    note,
    generalNote,
    collaborationNote,
    email,
  } = siteContent.contact;

  const publishedSocials = getPublishedSocials();

  return (
    <section id={id} className="contact" aria-labelledby="contact-heading">
      <div className="container contact__grid">
        <div className="contact__lead">
          <Eyebrow data-reveal="up">{eyebrow}</Eyebrow>
          <h2
            id="contact-heading"
            className="contact__heading"
            data-reveal="clip"
          >
            {heading}
          </h2>
          <p className="contact__note" data-reveal="up">
            {note}
          </p>

          {email && (
            <div className="contact__direct" data-reveal="up">
              <span className="contact__direct-label">
                <Mail size={13} strokeWidth={1.5} aria-hidden="true" />
                <span>Business Email</span>
              </span>
              <a
                href={`mailto:${email}`}
                className="contact__email"
                data-magnetic
              >
                {email}
              </a>
            </div>
          )}
        </div>

        <div className="contact__channels" data-reveal="up">
          <div className="contact__enquiry-grid">
            <div className="contact__channel">
              <span className="contact__channel-label">General Enquiries</span>
              <p className="contact__channel-copy">{generalNote}</p>
              {email && (
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent(
                    'General Enquiry — Effortless Productions'
                  )}`}
                  className="editorial-link"
                  data-magnetic
                >
                  <span>Write to Studio</span>
                </a>
              )}
            </div>

            <div className="contact__channel">
              <span className="contact__channel-label">
                Collaboration Enquiries
              </span>
              <p className="contact__channel-copy">{collaborationNote}</p>
              {email && (
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent(
                    'Collaboration Enquiry — Effortless Productions'
                  )}`}
                  className="editorial-link"
                  data-magnetic
                >
                  <span>Propose Collaboration</span>
                </a>
              )}
            </div>
          </div>

          {publishedSocials.length > 0 && (
            <div className="contact__socials-wrap">
              <span className="contact__channel-label">Official Platforms</span>
              <ul
                className="contact__socials"
                aria-label="Official studio platforms"
              >
                {publishedSocials.map((item) => (
                  <li key={item.id} className="contact__social-slot">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link"
                      data-magnetic
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </a>
                    {item.handle && (
                      <span className="contact__social-handle">
                        {item.handle}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
