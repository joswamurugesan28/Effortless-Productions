import { siteContent } from '../../data/siteContent';
import './HeroSection.css';

export function HeroSection({ heroRef }) {
  const { image, scrollCue } = siteContent.hero;

  return (
    <section
      id="top"
      ref={heroRef}
      className="hero"
      aria-label="Effortless Productions opening"
    >
      <div className="hero__veil" aria-hidden="true" />

      <div className="hero__media">
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          fetchPriority="high"
          decoding="sync"
          className="hero__img"
        />
      </div>

      <div className="hero__scrim" aria-hidden="true" />

      <div className="container hero__content">
        <p className="hero__tagline">{siteContent.brand.heroTagline}</p>

        <a href={`#${siteContent.studio.id}`} className="hero__scroll">
          <span>{scrollCue}</span>
          <span className="hero__scroll-line" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
