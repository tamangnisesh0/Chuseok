import { FOOTER_LINKS, SITE_META } from '../data/chuseokData';
import '../styles/Footer.css';

export default function Footer() {
  const handleNavClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a
              href="#home"
              className="footer-brand__logo"
              onClick={(e) => handleNavClick(e, 'home')}
            >
              <span>{SITE_META.brand}</span>
              <span className="footer-brand__hangul" lang="ko">
                {SITE_META.hangul}
              </span>
            </a>
            <p className="footer-brand__subtitle">Korea&apos;s Harvest Festival.</p>
            <p className="footer-brand__note">
              A Celebration of Family, Tradition and Gratitude.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Footer navigation">
            <span className="footer-col-label">SECTIONS</span>
            <ul className="footer-nav__list">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-colophon">
            <span className="footer-col-label">{SITE_META.projectLabel}</span>
            <dl className="footer-student">
              <div>
                <dt>Student</dt>
                <dd>{SITE_META.studentName}</dd>
              </div>
              <div>
                <dt>Student ID</dt>
                <dd>{SITE_META.studentId}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            {SITE_META.brand} — {SITE_META.title}
          </span>
          <span>
            {SITE_META.projectLabel} · {SITE_META.studentName} ({SITE_META.studentId})
          </span>
        </div>
      </div>
    </footer>
  );
}
