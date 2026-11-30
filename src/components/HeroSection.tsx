import React from 'react';
import { siteContent } from '../data/siteContent';
import { PlaceholderBadge } from './PlaceholderBadge';
import { VoiceSignalField } from './VoiceSignalField';

interface HeroSectionProps {
  onReplayIntro: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onReplayIntro }) => {
  const { hero } = siteContent;

  return (
    <section id="home" tabIndex={-1} className="hero-section">
      <div className="hero-atmosphere" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-eyebrow-row">
            <span className="mono-eyebrow">{hero.eyebrow}</span>
            <button
              type="button"
              className="hero-replay-pill"
              onClick={onReplayIntro}
            >
              Replay intro
            </button>
          </div>

          <h1 className="hero-title">{hero.headline}</h1>

          <p className="hero-supporting">{hero.supportingLine}</p>

          <div className="hero-intro-block">
            <p className="hero-summary">{hero.introSummary.value}</p>
            {hero.introSummary.isPlaceholder && (
              <PlaceholderBadge label="Editable team intro" tone="dark" />
            )}
          </div>

          <div className="hero-actions">
            <a href={hero.primaryCta.href} className="btn btn--primary">
              <span>{hero.primaryCta.label}</span>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 8H13M13 8L9 4M13 8L9 12"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href={hero.secondaryCta.href} className="btn btn--secondary">
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <VoiceSignalField />
        </div>
      </div>
    </section>
  );
};
