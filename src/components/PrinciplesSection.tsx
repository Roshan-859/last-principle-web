import React from 'react';
import { siteContent } from '../data/siteContent';

export const PrinciplesSection: React.FC = () => {
  const { principlesSection } = siteContent;

  return (
    <section id="principles" tabIndex={-1} className="section section--mist">
      <div className="container">
        <div className="section-header-row reveal-on-scroll">
          <div>
            <span className="section-index">{principlesSection.sectionIndex}</span>
            <h2 className="section-heading">{principlesSection.heading}</h2>
          </div>
          <p className="section-subheading">{principlesSection.note}</p>
        </div>

        <ol className="principles-grid">
          {principlesSection.items.map((item) => (
            <li key={item.index} className="principle-card reveal-on-scroll">
              <div className="principle-card__top">
                <span className="principle-card__index">{item.index}</span>
                <span className="principle-card__bar" aria-hidden="true" />
              </div>
              <h3 className="principle-card__title">{item.title}</h3>
              <p className="principle-card__desc">{item.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
