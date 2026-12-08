import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { getPublishedSocials, siteContent } from '../../data/siteContent';
import { handleSectionNavigation } from '../../app/navigation';
import { useRouteTransition } from '../../animations/transitionAnimations';
import { EpEmblem } from '../ui/EpEmblem';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();
  const { navigateWithTransition } = useRouteTransition();
  const publishedSocials = getPublishedSocials();

  const handleBackToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__identity">
            <EpEmblem variant="lockup" size={44} animated />
          </div>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            {siteContent.navigation.map((item) => (
              <a
                key={item.label}
                href={item.to}
                data-magnetic
                className="site-footer__nav-link"
                onClick={(event) =>
                  handleSectionNavigation({
                    event,
                    item,
                    location,
                    navigate,
                    navigateWithTransition,
                  })
                }
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © {year} {siteContent.brand.shortLabel} · {siteContent.brand.organization}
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
