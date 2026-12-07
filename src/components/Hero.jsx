import { ArrowDown, ArrowRight, Play } from 'lucide-react';
import { SITE_META } from '../data/chuseokData';
import '../styles/Hero.css';

export default function Hero({ onWatchDocumentary }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero" aria-label="Chuseok — Korea's Harvest Festival">
      <div className="hero__media" aria-hidden="true">
        <img
          src="/images/hero-chuseok-moon.jpg"
          alt=""
          className="hero__img"
        />
      </div>

      <div className="hero__scrim" aria-hidden="true" />

      <div className="container hero__content">
        <div className="hero__issue-bar">
          <span className="hero__issue-line" />
          <span>LAYER 01 · EXPERIENCE</span>
          <span className="hero__dot" aria-hidden="true">
            ·
          </span>
          <span lang="ko">추석 · 한가위</span>
        </div>

        <h1 className="hero__title">
          <span className="hero__title-main">{SITE_META.brand}</span>
          <span className="hero__title-sub">{SITE_META.title}</span>
        </h1>

        <p className="hero__subtitle">{SITE_META.subtitle}</p>
        <p className="hero__intro">{SITE_META.heroIntro}</p>

        <div className="hero__actions">
          <button
            type="button"
            className="btn btn--ivory"
            onClick={() => {
              scrollToSection('documentary');
              if (onWatchDocumentary) onWatchDocumentary();
            }}
          >
            <Play size={13} strokeWidth={2} fill="currentColor" />
            <span>WATCH DOCUMENTARY</span>
          </button>

          <button
            type="button"
            className="btn btn--ghost-light"
            onClick={() => scrollToSection('history')}
          >
            <span>EXPLORE THE TRADITION</span>
            <ArrowRight size={14} strokeWidth={1.7} />
          </button>
        </div>
      </div>

      <div className="hero__bottom-bar">
        <div className="container hero__bottom-inner">
          <span className="hero__lunar-note">15TH DAY OF THE 8TH LUNAR MONTH</span>

          <button
            type="button"
            className="hero__scroll-btn"
            onClick={() => scrollToSection('documentary')}
            aria-label="Scroll to Featured Documentary"
          >
            <span>Scroll to Experience</span>
            <ArrowDown size={13} strokeWidth={1.7} className="hero__scroll-arrow" />
          </button>

          <span className="hero__lunar-note hero__lunar-note--right">
            SOUTH KOREA · CULTURAL DOCUMENTARY
          </span>
        </div>
      </div>
    </section>
  );
}
