import { siteContent } from '../../data/siteContent';
import './BrandWordmark.css';

export function BrandWordmark({ titleRef, onNavigateTop }) {
  const characters = Array.from(siteContent.brand.name);

  return (
    <h1 ref={titleRef} className="brand-wordmark">
      <a
        href="#top"
        className="brand-wordmark__link"
        aria-label={`${siteContent.brand.shortLabel} — Return to top`}
        onClick={onNavigateTop}
      >
        <span className="sr-only">{siteContent.brand.shortLabel}</span>
        <span className="brand-wordmark__visual" aria-hidden="true">
          {characters.map((char, index) => (
            <span
              key={`${char}-${index}`}
              className={`brand-wordmark__char ${
                char === ' ' ? 'brand-wordmark__char--space' : ''
              }`.trim()}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </span>
      </a>
    </h1>
  );
}
