import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META } from '../data/chuseokData';
import '../styles/Navbar.css';

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <div
        className="reading-progress"
        style={{ width: `${progress}%` }}
        aria-hidden="true"
      />

      <header className={`navbar ${scrolled ? 'navbar--scrolled' : 'navbar--over-hero'}`}>
        <div className="container navbar__inner">
          <a
            href="#home"
            className="navbar__brand"
            onClick={(e) => handleNavClick(e, 'home')}
            aria-label="CHUSEOK — Return to top"
          >
            <span className="navbar__logo">
              {SITE_META.brand}
              <span className="navbar__hangul" lang="ko">
                {SITE_META.hangul}
              </span>
            </span>
            <span className="navbar__tagline">Korea&apos;s Harvest Festival</span>
          </a>

          <nav className="navbar__nav" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`navbar__link ${
                  activeSection === item.id ? 'navbar__link--active' : ''
                }`}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="navbar__menu-toggle"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} strokeWidth={1.6} /> : <Menu size={22} strokeWidth={1.6} />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="mobile-drawer__header">
            <div className="navbar__brand">
              <span className="navbar__logo">
                {SITE_META.brand}
                <span className="navbar__hangul" lang="ko">
                  {SITE_META.hangul}
                </span>
              </span>
              <span className="navbar__tagline">Korea&apos;s Harvest Festival</span>
            </div>
            <button
              type="button"
              className="mobile-drawer__close"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
            >
              <X size={24} strokeWidth={1.6} />
            </button>
          </div>

          <nav className="mobile-drawer__links" aria-label="Mobile chapters">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-drawer__link ${
                  activeSection === item.id ? 'mobile-drawer__link--active' : ''
                }`}
                onClick={(e) => handleNavClick(e, item.id)}
              >
                <span>{item.label}</span>
                <span className="mobile-drawer__index">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </a>
            ))}
          </nav>

          <div className="mobile-drawer__footer">
            <span>{SITE_META.projectLabel}</span>
            <span>{SITE_META.studentName}</span>
          </div>
        </div>
      )}
    </>
  );
}
