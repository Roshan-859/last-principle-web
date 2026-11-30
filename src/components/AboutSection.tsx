import React from 'react';
import { siteContent } from '../data/siteContent';
import { PlaceholderBadge } from './PlaceholderBadge';

export const AboutSection: React.FC = () => {
  const { about } = siteContent;

  return (
    <section id="about" tabIndex={-1} className="section section--mist">
      <div className="container about-grid reveal-on-scroll">
        <div className="about-lead">
          <span className="section-index">{about.sectionIndex}</span>
          <h2 className="section-heading">{about.heading}</h2>

          {/* Voice-first editorial signal detail */}
          <div className="about-voice-detail">
            <svg
              viewBox="0 0 280 42"
              fill="none"
              className="about-voice-wave"
              aria-hidden="true"
            >
              <line x1="0" y1="21" x2="280" y2="21" stroke="#61758A" strokeOpacity="0.45" strokeWidth="1" />
              <path
                d="M0 21H42C56 21 64 7 78 7C92 7 100 35 114 35C128 35 138 11 152 11C166 11 174 31 188 31C202 31 210 21 224 21H280"
                stroke="#B6351E"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="78" cy="7" r="3" fill="#B6351E" />
              <circle cx="152" cy="11" r="2.75" fill="#1A6752" />
            </svg>
            <dl className="about-context-meta">
              <dt>{about.voiceContextNote.label}</dt>
              <dd>{about.voiceContextNote.value}</dd>
            </dl>
          </div>
        </div>

        <div className="about-body">
          {about.paragraphs.map((item, idx) => (
            <div key={idx} className="about-paragraph-wrap">
              <p className={`body-prose ${item.isPlaceholder ? 'is-placeholder-copy' : ''}`}>
                {item.value}
              </p>
              {item.isPlaceholder && <PlaceholderBadge label="Editable team note" tone="light" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
