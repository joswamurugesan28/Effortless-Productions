import { useLocation, useNavigate } from 'react-router-dom';
import { siteContent } from '../../data/siteContent';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();
  const location = useLocation();
  const navigate = useNavigate();
  const socials = siteContent.contact.socials || [];

  const handleNavClick = (event, item) => {
    event.preventDefault();

    if (location.pathname === '/') {
      const targetEl = document.getElementById(item.sectionId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      if (item.sectionId === 'top') {
        window.history.replaceState(null, '', '/');
      } else {
        window.history.replaceState(null, '', `/#${item.sectionId}`);
      }
      return;
    }

    navigate(item.to);
  };

  const handleBackToTop = (event) => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__identity">
            <span className="site-footer__brand">
              {siteContent.brand.shortLabel}
            </span>
            <span className="site-footer__descriptor">
              {siteContent.footer.studioDescriptor}
            </span>
          </div>

          <nav className="site-footer__nav" aria-label="Footer navigation">
            {siteContent.navigation.map((item) => (
              <a
                key={item.label}
                href={item.to}
                className="site-footer__nav-link"
                onClick={(event) => handleNavClick(event, item)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © {year} {siteContent.brand.shortLabel}. All rights reserved.
          </p>

          <div className="site-footer__right">
            {socials.length > 0 && (
              <ul className="site-footer__socials" aria-label="Social links">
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

            <a
              href="#top"
              className="editorial-link"
              onClick={handleBackToTop}
            >
              {siteContent.footer.backToTopLabel} ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
