import { GWISEONG_DATA } from '../data/chuseokData';
import '../styles/GwiseongSection.css';

export default function GwiseongSection() {
  return (
    <section
      id="gwiseong"
      className="section section--beige gwiseong-section"
      aria-labelledby="gwiseong-heading"
    >
      <div className="container">
        <div className="section-header reveal">
          <div>
            <div className="section-header__kicker">
              <span className="eyebrow">{GWISEONG_DATA.eyebrow}</span>
              <span className="hangul-tag" lang="ko">
                {GWISEONG_DATA.hangul}
              </span>
            </div>
            <h2 id="gwiseong-heading" className="section-header__title">
              {GWISEONG_DATA.heading}
            </h2>
          </div>

          <p className="section-header__subtitle">{GWISEONG_DATA.lead}</p>
        </div>

        {/* Full-Width Cinematic Highway Lead Photograph */}
        <figure className="gwiseong-hero-photo reveal reveal-delay-1">
          <div className="media-frame gwiseong-hero-photo__frame">
            <img
              src={GWISEONG_DATA.images.primary.src}
              alt={GWISEONG_DATA.images.primary.alt}
              loading="lazy"
            />
          </div>
          <figcaption className="caption-meta">
            <span>{GWISEONG_DATA.images.primary.caption}</span>
            <span lang="ko">{GWISEONG_DATA.images.primary.tag}</span>
          </figcaption>
        </figure>

        {/* Migration Metrics Band */}
        <div className="gwiseong-stats reveal" aria-label="Chuseok homecoming journey highlights">
          {GWISEONG_DATA.stats.map((stat) => (
            <div key={stat.label} className="gwiseong-stat">
              <span className="gwiseong-stat__value">{stat.value}</span>
              <span className="gwiseong-stat__label">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Asymmetrical Editorial Narrative & Rail/Expressway Diptych */}
        <div className="gwiseong-editorial">
          <div className="gwiseong-editorial__copy reveal">
            {GWISEONG_DATA.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}

            <blockquote className="editorial-quote">
              <p>{GWISEONG_DATA.quote}</p>
              <footer>GOGYANG (고향) · SPIRITUAL ROOTS &amp; HOMECOMING</footer>
            </blockquote>
          </div>

          <div className="gwiseong-diptych reveal reveal-delay-1">
            <figure className="gwiseong-diptych__main">
              <div className="media-frame gwiseong-diptych__frame-wide">
                <img
                  src={GWISEONG_DATA.images.secondary.src}
                  alt={GWISEONG_DATA.images.secondary.alt}
                  loading="lazy"
                />
              </div>
              <figcaption className="caption-meta">
                <span>{GWISEONG_DATA.images.secondary.caption}</span>
                <span lang="ko">{GWISEONG_DATA.images.secondary.tag}</span>
              </figcaption>
            </figure>

            <figure className="gwiseong-diptych__sub">
              <div className="media-frame gwiseong-diptych__frame-sub">
                <img
                  src={GWISEONG_DATA.images.tertiary.src}
                  alt={GWISEONG_DATA.images.tertiary.alt}
                  loading="lazy"
                />
              </div>
              <figcaption className="caption-meta">
                <span>{GWISEONG_DATA.images.tertiary.caption}</span>
                <span lang="ko">{GWISEONG_DATA.images.tertiary.tag}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
