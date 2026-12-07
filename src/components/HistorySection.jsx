import { HISTORY_DATA } from '../data/chuseokData';
import '../styles/HistorySection.css';

export default function HistorySection() {
  return (
    <section
      id="history"
      className="section section--ivory history-section"
      aria-labelledby="history-heading"
    >
      <div className="container">
        <div className="history-split">
          <div className="history-split__text reveal">
            <div className="section-header__kicker">
              <span className="eyebrow">{HISTORY_DATA.eyebrow}</span>
              <span className="hangul-tag" lang="ko">
                {HISTORY_DATA.hangul}
              </span>
            </div>

            <h2 id="history-heading" className="section-header__title">
              {HISTORY_DATA.heading}
            </h2>

            <p className="history-lead">{HISTORY_DATA.lead}</p>

            <div className="history-body">
              {HISTORY_DATA.paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            {/* Hangawi Pure Korean Etymology Callout */}
            <div className="etymology-block" aria-label="Etymology of Hangawi">
              <div className="etymology-block__label">
                ETYMOLOGY · HANGAWI (<span lang="ko">한가위</span>)
              </div>
              <div className="etymology-grid">
                {HISTORY_DATA.etymology.map((part) => (
                  <div key={part.roman} className="etymology-item">
                    <div className="etymology-item__word">
                      <span className="etymology-item__kr" lang="ko">
                        {part.hangul}
                      </span>
                      <span className="etymology-item__roman">{part.roman}</span>
                    </div>
                    <p className="etymology-item__meaning">{part.meaning}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <figure className="history-split__media reveal reveal-delay-1">
            <div className="media-frame history-photo-frame">
              <img
                src={HISTORY_DATA.image}
                alt={HISTORY_DATA.imageAlt}
                loading="lazy"
              />
            </div>
            <figcaption className="caption-meta">
              <span>{HISTORY_DATA.imageCaption}</span>
              <span>{HISTORY_DATA.imageCredit}</span>
            </figcaption>
          </figure>
        </div>

        {/* Horizontal Historical Timeline */}
        <div className="history-timeline reveal reveal-delay-2" aria-label="Historical timeline of Chuseok">
          <div className="history-timeline__header">
            <span className="eyebrow">HISTORICAL CHRONOLOGY</span>
            <span className="history-timeline__source">
              RECORDED IN SAMGUK SAGI (RECORDS OF THE THREE KINGDOMS)
            </span>
          </div>

          <ol className="timeline-track">
            {HISTORY_DATA.timeline.map((item, idx) => (
              <li key={item.title} className="timeline-node">
                <div className="timeline-node__marker">
                  <span className="timeline-node__num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="timeline-node__line" aria-hidden="true" />
                </div>
                <span className="timeline-node__era">{item.era}</span>
                <h3 className="timeline-node__title">{item.title}</h3>
                <p className="timeline-node__detail">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
