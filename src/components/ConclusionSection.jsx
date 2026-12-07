import { ArrowUp } from 'lucide-react';
import { CONCLUSION_DATA } from '../data/chuseokData';
import '../styles/ConclusionSection.css';

export default function ConclusionSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section
      id="conclusion"
      className="conclusion-section"
      aria-labelledby="conclusion-heading"
    >
      <div className="conclusion-bg" aria-hidden="true">
        <img
          src={CONCLUSION_DATA.image}
          alt={CONCLUSION_DATA.imageAlt}
          loading="lazy"
        />
      </div>
      <div className="conclusion-scrim" aria-hidden="true" />

      <div className="container conclusion-inner">
        <div className="conclusion-content reveal">
          <div className="conclusion-kicker">
            <span className="eyebrow eyebrow--light">{CONCLUSION_DATA.eyebrow}</span>
            <span className="hangul-tag hangul-tag--light" lang="ko">
              {CONCLUSION_DATA.hangul}
            </span>
          </div>

          <h2 id="conclusion-heading" className="conclusion-heading">
            {CONCLUSION_DATA.heading}
          </h2>

          <p className="conclusion-statement">{CONCLUSION_DATA.statement}</p>

          <p className="conclusion-essay">{CONCLUSION_DATA.essayClosing}</p>

          <div className="conclusion-actions">
            <button
              type="button"
              className="btn btn--ghost-light conclusion-top-btn"
              onClick={scrollToTop}
            >
              <ArrowUp size={15} strokeWidth={1.8} />
              <span>BACK TO TOP</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
