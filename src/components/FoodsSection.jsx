import { FOODS_DATA } from '../data/chuseokData';
import '../styles/FoodsSection.css';

export default function FoodsSection() {
  return (
    <section
      id="food"
      className="section section--beige foods-section"
      aria-labelledby="foods-heading"
    >
      <div className="container">
        <div className="section-header reveal">
          <div>
            <div className="section-header__kicker">
              <span className="eyebrow">{FOODS_DATA.eyebrow}</span>
              <span className="hangul-tag" lang="ko">
                {FOODS_DATA.hangul}
              </span>
            </div>
            <h2 id="foods-heading" className="section-header__title">
              {FOODS_DATA.heading}
            </h2>
          </div>

          <p className="section-header__subtitle">{FOODS_DATA.subtitle}</p>
        </div>

        <div className="foods-editorial-grid">
          {FOODS_DATA.categories.map((dish, idx) => (
            <article
              key={dish.english}
              className={`food-plate reveal ${idx % 2 === 1 ? 'reveal-delay-1' : ''}`}
            >
              <figure className="food-plate__figure">
                <div className="media-frame food-plate__frame">
                  <img src={dish.image} alt={dish.imageAlt} loading="lazy" />
                </div>
              </figure>

              <div className="food-plate__body">
                <div className="food-plate__header">
                  <span className="food-plate__index">{dish.index}</span>
                  <span className="food-plate__tagline">{dish.tagline}</span>
                </div>

                <div className="food-plate__names">
                  <h3 className="food-plate__english">{dish.english}</h3>
                  <span className="food-plate__korean" lang="ko">
                    {dish.korean}
                  </span>
                </div>

                <p className="food-plate__desc">{dish.description}</p>

                <div className="food-plate__varieties">
                  <h4 className="food-plate__varieties-label">{dish.varietiesLabel}</h4>
                  <ul className="food-variety-list">
                    {dish.varieties.map((v) => (
                      <li key={v.name} className="food-variety-item">
                        <span className="food-variety-item__name">{v.name}</span>
                        <span className="food-variety-item__note">{v.note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
