import { HANBOK_DATA } from '../data/chuseokData';
import '../styles/HanbokSection.css';

export default function HanbokSection() {
  return (
    <section
      id="hanbok"
      className="section section--ivory hanbok-section"
      aria-labelledby="hanbok-heading"
    >
      <div className="container">
        <div className="hanbok-grid">
          <figure className="hanbok-media reveal">
            <div className="media-frame hanbok-media__frame">
              <img
                src={HANBOK_DATA.image}
                alt={HANBOK_DATA.imageAlt}
                loading="lazy"
              />
            </div>
            <figcaption className="caption-meta">
              <span>{HANBOK_DATA.caption}</span>
              <span lang="ko">{HANBOK_DATA.hangul}</span>
            </figcaption>
          </figure>

          <div className="hanbok-content reveal reveal-delay-1">
            <div className="section-header__kicker">
              <span className="eyebrow">{HANBOK_DATA.eyebrow}</span>
              <span className="hangul-tag" lang="ko">
                {HANBOK_DATA.hangul}
              </span>
            </div>

            <h2 id="hanbok-heading" className="section-header__title">
              {HANBOK_DATA.heading}
            </h2>

            <p className="hanbok-lead">{HANBOK_DATA.lead}</p>

            <div className="hanbok-paragraphs">
              {HANBOK_DATA.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <blockquote className="editorial-quote">
              <p>{HANBOK_DATA.quote}</p>
              <footer>STRUCTURAL HERITAGE · THREE KINGDOMS PERIOD TO PRESENT</footer>
            </blockquote>

            {/* Garment Anatomy List */}
            <div className="hanbok-anatomy">
              <h3 className="hanbok-anatomy__heading">ELEMENTS OF TRADITIONAL HANBOK</h3>
              <dl className="hanbok-garments">
                {HANBOK_DATA.garments.map((item) => (
                  <div key={item.name} className="hanbok-garment">
                    <dt>
                      <span className="hanbok-garment__name">{item.name}</span>
                      <span className="hanbok-garment__kr" lang="ko">
                        {item.korean}
                      </span>
                      <span className="hanbok-garment__role">{item.role}</span>
                    </dt>
                    <dd>{item.detail}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Occasions Strip */}
            <div className="hanbok-occasions">
              <span className="hanbok-occasions__label">WORN ON IMPORTANT OCCASIONS</span>
              <ul className="hanbok-occasions__list">
                {HANBOK_DATA.occasions.map((occ) => (
                  <li key={occ}>{occ}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
