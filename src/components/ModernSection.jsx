import { MODERN_DATA } from '../data/chuseokData';
import '../styles/ModernSection.css';

export default function ModernSection() {
  return (
    <section
      id="modern"
      className="section section--ivory modern-section"
      aria-labelledby="modern-heading"
    >
      <div className="container">
        <div className="section-header reveal">
          <div>
            <div className="section-header__kicker">
              <span className="eyebrow">{MODERN_DATA.eyebrow}</span>
              <span className="hangul-tag" lang="ko">
                {MODERN_DATA.hangul}
              </span>
            </div>
            <h2 id="modern-heading" className="section-header__title">
              {MODERN_DATA.heading}
            </h2>
          </div>

          <p className="section-header__subtitle">{MODERN_DATA.subtitle}</p>
        </div>

        {/* Traditional vs. Modern Editorial Comparison Ledger */}
        <div className="comparison-ledger reveal" role="region" aria-label="Traditional versus modern Chuseok">
          <div className="comparison-ledger__head" aria-hidden="true">
            <span>CULTURAL DIMENSION</span>
            <span>TRADITIONAL OBSERVANCE</span>
            <span>MODERN EVOLUTION</span>
          </div>

          <div className="comparison-ledger__rows">
            {MODERN_DATA.comparisons.map((row, idx) => (
              <div key={row.topic} className="comparison-row">
                <div className="comparison-row__topic">
                  <span className="comparison-row__num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3>{row.topic}</h3>
                </div>

                <div className="comparison-row__col">
                  <span className="comparison-row__mobile-label">Traditional</span>
                  <p>{row.traditional}</p>
                </div>

                <div className="comparison-row__col comparison-row__col--modern">
                  <span className="comparison-row__mobile-label">Modern</span>
                  <p>{row.modern}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gift-Giving Evolution Editorial Spread */}
        <div className="gifts-spread">
          <div className="gifts-spread__copy reveal">
            <span className="eyebrow">{MODERN_DATA.giftFeature.eyebrow}</span>
            <h3 className="gifts-spread__title">{MODERN_DATA.giftFeature.title}</h3>

            <div className="gifts-spread__paragraphs">
              {MODERN_DATA.giftFeature.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="gifts-givers">
              {MODERN_DATA.giftFeature.givers.map((item) => (
                <div key={item.label} className="gifts-giver">
                  <span className="gifts-giver__label">{item.label}</span>
                  <span className="gifts-giver__detail">{item.detail}</span>
                </div>
              ))}
            </div>
          </div>

          <figure className="gifts-spread__media reveal reveal-delay-1">
            <div className="media-frame gifts-spread__frame">
              <img
                src={MODERN_DATA.giftFeature.image}
                alt={MODERN_DATA.giftFeature.imageAlt}
                loading="lazy"
              />
            </div>
            <figcaption className="caption-meta">
              <span>{MODERN_DATA.giftFeature.caption}</span>
              <span lang="ko">추석 선물세트</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
