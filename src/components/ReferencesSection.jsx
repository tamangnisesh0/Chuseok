import { ArrowUpRight } from 'lucide-react';
import { REFERENCES_DATA } from '../data/chuseokData';
import '../styles/ReferencesSection.css';

export default function ReferencesSection() {
  return (
    <section
      id="references"
      className="section section--beige references-section"
      aria-labelledby="references-heading"
    >
      <div className="container container--reading">
        <div className="section-header reveal">
          <div>
            <div className="section-header__kicker">
              <span className="eyebrow">{REFERENCES_DATA.eyebrow}</span>
            </div>
            <h2 id="references-heading" className="section-header__title">
              {REFERENCES_DATA.heading}
            </h2>
          </div>

          <p className="section-header__subtitle">{REFERENCES_DATA.subtitle}</p>
        </div>

        <ol className="references-list reveal reveal-delay-1">
          {REFERENCES_DATA.items.map((ref) => (
            <li key={ref.index} className="reference-item">
              <span className="reference-item__num">{ref.index}</span>

              <div className="reference-item__content">
                <div className="reference-item__source-row">
                  <span className="reference-item__source">{ref.source}</span>
                  <span className="reference-item__meta">{ref.meta}</span>
                </div>

                <h3 className="reference-item__title">{ref.title}</h3>

                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="reference-item__url"
                >
                  <span>{ref.url}</span>
                  <ArrowUpRight size={14} strokeWidth={1.7} />
                </a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
