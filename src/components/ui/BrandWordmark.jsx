import { useLocation, useNavigate } from 'react-router-dom';
import { siteContent } from '../../data/siteContent';
import { useRouteTransition } from '../../animations/transitionAnimations';
import './BrandWordmark.css';

export function BrandWordmark({ titleRef, onNavigateTop }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { navigateWithTransition } = useRouteTransition();
  const isHome = location.pathname === '/';
  const Tag = isHome ? 'h1' : 'div';
  const characters = Array.from(siteContent.brand.name);
  const baseUrl = import.meta.env.BASE_URL || '/';

  const handleClick = (event) => {
    event.preventDefault();
    if (onNavigateTop) onNavigateTop();

    if (isHome) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (location.hash) {
        window.history.replaceState(null, '', baseUrl);
      }
      return;
    }

    if (navigateWithTransition) {
      navigateWithTransition('/');
    } else {
      navigate('/');
    }
  };

  return (
    <Tag ref={titleRef} className="brand-wordmark">
      <a
        href={baseUrl}
        className="brand-wordmark__link"
        aria-label={`${siteContent.brand.shortLabel} — Return to home`}
        onClick={handleClick}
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
    </Tag>
  );
}
