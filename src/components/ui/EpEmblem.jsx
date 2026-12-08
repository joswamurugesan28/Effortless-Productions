import { useRef } from 'react';
import { useLogoAnimation } from '../../animations/logoAnimation';
import { siteContent } from '../../data/siteContent';
import './EpEmblem.css';

export function EpEmblem({
  variant = 'emblem',
  tone = 'dark',
  size = 44,
  animated = false,
  triggerOnScroll = true,
  monochrome = false,
  className = '',
  label = 'Effortless Productions EP emblem',
}) {
  const svgRef = useRef(null);
  useLogoAnimation(svgRef, { enabled: animated, triggerOnScroll });

  const showOrbit = variant === 'monogram' || variant === 'lockup';
  const showWordmark = variant === 'lockup';

  const inkColor = 'var(--emblem-ink)';
  const accentColor = monochrome ? 'var(--emblem-ink)' : 'var(--emblem-accent)';
  const orbitColor = monochrome ? 'var(--emblem-ink)' : 'var(--emblem-orbit)';

  return (
    <span
      className={`ep-emblem-wrap ep-emblem-wrap--${tone} ${className}`.trim()}
    >
      <svg
        ref={svgRef}
        width={size}
        height={size}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="ep-emblem-svg"
        role="img"
        aria-label={label}
      >
        {/* Unclosed organic aperture — creativity without boundaries */}
        {showOrbit && (
          <path
            data-emblem-path
            d="M 16 58 C 7 45, 9 26, 22 16 C 35 6, 56 8, 66 21"
            stroke={orbitColor}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        )}

        {/* Organic E curve */}
        <path
          data-emblem-path
          d="M 38 19 C 22 19, 16 28, 16 40 C 16 52, 22 61, 38 61"
          stroke={inkColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Continuous bridge from E spine flowing into organic P portal */}
        <path
          data-emblem-path
          d="M 20 40 C 29 40, 36 39.5, 44 39.5 C 44 31, 44 23, 44 18.5 C 58 18.5, 65 23.5, 65 30.5 C 65 37.5, 56 41.5, 44 41 C 44 49, 44 58, 44 65"
          stroke={inkColor}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Subtle surreal focal point inside the P aperture */}
        <circle
          data-emblem-seed
          cx="53.5"
          cy="30"
          r="2.2"
          fill={accentColor}
        />
      </svg>

      {showWordmark && (
        <span className="ep-emblem__wordmark">
          <span className="ep-emblem__title">
            {siteContent.brand.shortLabel}
          </span>
          <span className="ep-emblem__sub">
            {siteContent.brand.philosophyTag}
          </span>
        </span>
      )}
    </span>
  );
}
