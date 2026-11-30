import React from 'react';
import { siteContent } from '../data/siteContent';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onReplayIntro: () => void;
  inert?: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onReplayIntro, inert = false }) => {
  return (
    <footer className="site-footer" inert={inert || undefined}>
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <div className="footer-brand-lockup">
            <BrandMark size={30} tone="dark-surface" />
            <span className="footer-wordmark">{siteContent.teamName}</span>
          </div>
          <p className="footer-context">{siteContent.footer.hackathonContext}</p>
          <p className="footer-note">{siteContent.footer.note}</p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <ul className="footer-links">
            {siteContent.navigation.map((item) => (
              <li key={item.id}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="footer-actions">
          <button type="button" className="footer-replay-btn" onClick={onReplayIntro}>
            Replay intro
          </button>
          <a href="#home" className="footer-top-link">
            <span>Back to top</span>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M8 13V3M8 3L4 7M8 3L12 7"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};
