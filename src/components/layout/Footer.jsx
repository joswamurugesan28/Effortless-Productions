import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { getPublishedSocials, siteContent } from '../../data/siteContent';
import { handleAppNavigation, isRouteActive } from '../../app/navigation';
import { useRouteTransition } from '../../animations/transitionAnimations';
import { BrandLogo } from '../ui/BrandLogo';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();
  const { navigateWithTransition } = useRouteTransition();
  const publishedSocials = getPublishedSocials();
  const baseUrl = import.meta.env.BASE_URL || '/';

  const handleBackToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const buildHref = (to) => {
    if (to === '/') return baseUrl;
    return `${baseUrl.replace(/\/$/, '')}${to}`;
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__identity">
            <BrandLogo variant="lockup" height={42} animated />
          </div>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            {siteContent.navigation.map((item) => {
              const active = isRouteActive(location.pathname, item.to);
              return (
                <a
                  key={item.label}
                  href={buildHref(item.to)}
                  data-magnetic
                  aria-current={active ? 'page' : undefined}
                  className={`site-footer__nav-link ${
                    active ? 'site-footer__nav-link--active' : ''
                  }`.trim()}
                  onClick={(event) =>
                    handleAppNavigation({
                      event,
                      to: item.to,
                      location,
                      navigate,
                      navigateWithTransition,
                    })
                  }
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © {year} {siteContent.brand.shortLabel} · {siteContent.footer.studioDescriptor}
          </p>

          <div className="site-footer__right">
            {publishedSocials.length > 0 && (
              <ul className="site-footer__socials" aria-label="Social links">
                {publishedSocials.map((item) => (
                  <li key={item.id}>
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
                  </li>
                ))}
              </ul>
            )}

            <a
              href="#top"
              data-magnetic
              className="editorial-link"
              onClick={handleBackToTop}
            >
              <span>{siteContent.footer.backToTopLabel}</span>
              <ArrowUp size={13} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
