import { siteContent } from '../../data/siteContent';
import { Eyebrow } from '../ui/Eyebrow';
import './ContactSection.css';

export function ContactSection() {
  const { id, eyebrow, heading, note, email, socials, unconfiguredLabel } =
    siteContent.contact;

  const hasChannels = Boolean(email) || (Array.isArray(socials) && socials.length > 0);

  return (
    <section id={id} className="contact" aria-labelledby="contact-heading">
      <div className="container contact__grid">
        <div className="contact__lead">
          <Eyebrow data-reveal="up">{eyebrow}</Eyebrow>
          <h2 id="contact-heading" className="contact__heading" data-reveal="up">
            {heading}
          </h2>
          <p className="contact__note" data-reveal="up">
            {note}
          </p>
        </div>

        <div className="contact__channels" data-reveal="up">
          {hasChannels ? (
            <>
              {email && (
                <a href={`mailto:${email}`} className="contact__email">
                  {email}
                </a>
              )}
              {socials.length > 0 && (
                <ul className="contact__socials" aria-label="Official channels">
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
              )}
            </>
          ) : (
            <p className="contact__notice">{unconfiguredLabel}</p>
          )}
        </div>
      </div>
    </section>
  );
}
