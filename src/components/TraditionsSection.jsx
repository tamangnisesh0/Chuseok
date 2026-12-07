import { TRADITIONS_DATA } from '../data/chuseokData';
import '../styles/TraditionsSection.css';

export default function TraditionsSection() {
  return (
    <section
      id="traditions"
      className="section section--ivory traditions-section"
      aria-labelledby="traditions-heading"
    >
      <div className="container">
        <div className="section-header reveal">
          <div>
            <div className="section-header__kicker">
              <span className="eyebrow">{TRADITIONS_DATA.eyebrow}</span>
              <span className="hangul-tag" lang="ko">
                {TRADITIONS_DATA.hangul}
              </span>
            </div>
            <h2 id="traditions-heading" className="section-header__title">
              {TRADITIONS_DATA.heading}
            </h2>
          </div>

          <p className="section-header__subtitle">{TRADITIONS_DATA.subtitle}</p>
        </div>

        <div className="traditions-list">
          {TRADITIONS_DATA.items.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={item.id}
                className={`tradition-spread reveal ${
                  isReversed ? 'tradition-spread--reversed' : ''
                }`}
              >
                <figure className="tradition-spread__media">
                  <div className="media-frame tradition-spread__frame">
                    <img src={item.image} alt={item.imageAlt} loading="lazy" />
                  </div>
                  <figcaption className="caption-meta">
                    <span>{item.caption}</span>
                    <span lang="ko">{item.hangul}</span>
                  </figcaption>
                </figure>

                <div className="tradition-spread__content">
                  <div className="tradition-spread__meta">
                    <span className="tradition-spread__index">{item.index}</span>
                    <span className="tradition-spread__hangul" lang="ko">
                      {item.hangul}
                    </span>
                  </div>

                  <h3 className="tradition-spread__title">{item.title}</h3>
                  <p className="tradition-spread__lead">{item.lead}</p>

                  <div className="tradition-spread__paragraphs">
                    {item.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>

                  <ul className="tradition-spread__highlights">
                    {item.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
