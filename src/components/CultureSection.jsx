import { CULTURE_DATA } from '../data/chuseokData';
import '../styles/CultureSection.css';

export default function CultureSection() {
  return (
    <section
      id="culture"
      className="section section--beige culture-section"
      aria-labelledby="culture-heading"
    >
      <div className="container">
        <div className="section-header reveal">
          <div>
            <div className="section-header__kicker">
              <span className="eyebrow">{CULTURE_DATA.eyebrow}</span>
              <span className="hangul-tag" lang="ko">
                {CULTURE_DATA.hangul}
              </span>
            </div>
            <h2 id="culture-heading" className="section-header__title">
              {CULTURE_DATA.heading}
            </h2>
          </div>

          <p className="section-header__subtitle">{CULTURE_DATA.subtitle}</p>
        </div>

        <div className="culture-chapters">
          {CULTURE_DATA.activities.map((activity, idx) => {
            const isFeatureFirst = idx === 0;
            const isReversed = idx % 2 === 1;

            return (
              <article
                key={activity.id}
                className={`culture-item reveal ${
                  isFeatureFirst ? 'culture-item--lead' : ''
                } ${!isFeatureFirst && isReversed ? 'culture-item--reversed' : ''}`}
              >
                <figure className="culture-item__media">
                  <div
                    className={`media-frame ${
                      isFeatureFirst
                        ? 'culture-item__frame-lead'
                        : 'culture-item__frame'
                    }`}
                  >
                    <img
                      src={activity.image}
                      alt={activity.imageAlt}
                      loading="lazy"
                    />
                  </div>
                  <figcaption className="caption-meta">
                    <span>{activity.caption}</span>
                    <span>{activity.region}</span>
                  </figcaption>
                </figure>

                <div className="culture-item__body">
                  <div className="culture-item__meta">
                    <span className="culture-item__index">{activity.index}</span>
                    <span className="culture-item__category">{activity.category}</span>
                  </div>

                  <div className="culture-item__heading-row">
                    <h3 className="culture-item__title">{activity.title}</h3>
                    <span className="culture-item__korean" lang="ko">
                      {activity.korean}
                    </span>
                  </div>

                  <div className="culture-item__paragraphs">
                    {activity.paragraphs.map((text, pIdx) => (
                      <p key={pIdx}>{text}</p>
                    ))}
                  </div>

                  {activity.instruments && (
                    <div className="instruments-panel">
                      <h4 className="instruments-panel__label">
                        FIVE TRADITIONAL INSTRUMENTS OF PUNGMULNORI
                      </h4>
                      <ul className="instruments-grid">
                        {activity.instruments.map((inst) => (
                          <li key={inst.name} className="instrument-entry">
                            <span className="instrument-entry__kr" lang="ko">
                              {inst.korean}
                            </span>
                            <span className="instrument-entry__name">{inst.name}</span>
                            <span className="instrument-entry__role">{inst.role}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
