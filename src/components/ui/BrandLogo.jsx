import { useRef } from 'react';
import logoImg from '../../assets/images/Logo.png';
import { useLogoAnimation } from '../../animations/logoAnimation';
import { siteContent } from '../../data/siteContent';
import './BrandLogo.css';

export function BrandLogo({
  variant = 'mark',
  height = 44,
  animated = false,
  triggerOnScroll = true,
  className = '',
  alt = 'Effortless Productions official logo',
  decorative = false,
}) {
  const frameRef = useRef(null);
  useLogoAnimation(frameRef, { enabled: animated, triggerOnScroll });

  const showWordmark = variant === 'lockup';
  const isWatermark = variant === 'watermark';

  return (
    <span
      className={`brand-logo-wrap ${
        isWatermark ? 'brand-logo-wrap--watermark' : ''
      } ${className}`.trim()}
    >
      <span
        ref={frameRef}
        className="brand-logo-frame"
        style={{ height: `${height}px` }}
      >
        <img
          src={logoImg}
          alt={decorative ? '' : alt}
          aria-hidden={decorative || undefined}
          width={1536}
          height={1024}
          decoding="async"
          className="brand-logo-img"
        />
      </span>

      {showWordmark && (
        <span className="brand-logo__wordmark">
          <span className="brand-logo__title">
            {siteContent.brand.shortLabel}
          </span>
          <span className="brand-logo__sub">
            {siteContent.brand.philosophyTag}
          </span>
        </span>
      )}
    </span>
  );
}
