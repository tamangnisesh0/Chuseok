import { SONGPYEON_DATA } from '../data/chuseokData';
import '../styles/SongpyeonSection.css';

export default function SongpyeonSection() {
  return (
    <section
      id="songpyeon"
      className="section section--charcoal songpyeon-section"
      aria-labelledby="songpyeon-heading"
    >
      <div className="container">
        <div className="songpyeon-layout">
          <figure className="songpyeon-media reveal">
            <div className="media-frame songpyeon-media__frame">
              <img
                src={SONGPYEON_DATA.image}
                alt={SONGPYEON_DATA.imageAlt}
                loading="lazy"
              />
            </div>
            <figcaption className="caption-meta caption-meta--light">
              <span>{SONGPYEON_DATA.caption}</span>
              <span lang="ko">{SONGPYEON_DATA.hangul}</span>
            </figcaption>
          </figure>

          <div className="songpyeon-story reveal reveal-delay-1">
            <div className="section-header__kicker">
              <span className="eyebrow eyebrow--light">{SONGPYEON_DATA.eyebrow}</span>
              <span className="hangul-tag hangul-tag--light" lang="ko">
                {SONGPYEON_DATA.hangul}
              </span>
            </div>

            <h2 id="songpyeon-heading" className="section-header__title">
              {SONGPYEON_DATA.heading}
            </h2>

            <p className="songpyeon-story__lead">{SONGPYEON_DATA.lead}</p>

            <div className="songpyeon-story__paragraphs">
              {SONGPYEON_DATA.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <blockquote className="songpyeon-proverb">
              <p>{SONGPYEON_DATA.proverb}</p>
              <footer>{SONGPYEON_DATA.proverbNote}</footer>
            </blockquote>

            <dl className="songpyeon-specs">
              {SONGPYEON_DATA.details.map((item) => (
                <div key={item.label} className="songpyeon-spec">
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
