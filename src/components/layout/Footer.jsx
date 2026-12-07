import { siteContent } from '../../data/siteContent';
import './Footer.css';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container site-footer__inner">
        <div className="site-footer__identity">
          <span className="site-footer__brand">
            {siteContent.brand.shortLabel}
          </span>
          <span className="site-footer__meta">
            © {year} · {siteContent.footer.note}
          </span>
        </div>

        <div className="site-footer__actions">
          <a href="#top" className="editorial-link">
            {siteContent.footer.backToTopLabel} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
