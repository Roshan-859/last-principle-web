import React from 'react';
import { siteContent } from '../data/siteContent';
import { PlaceholderBadge } from './PlaceholderBadge';

export const ContactSection: React.FC = () => {
  const { contact } = siteContent;

  return (
    <section id="contact" tabIndex={-1} className="section section--mist section--bordered-top">
      <div className="container contact-layout reveal-on-scroll">
        <div className="contact-lead">
          <span className="section-index">{contact.sectionIndex}</span>
          <h2 className="section-heading">{contact.heading}</h2>
          <p className="contact-closing">{contact.closingLine}</p>
        </div>

        <div className="contact-panel">
          {/* Email Slot */}
          <div className="contact-slot">
            <div className="contact-slot__head">
              <span className="field-label">{contact.email.label}</span>
              {!contact.email.address && (
                <PlaceholderBadge label="Editable email" tone="light" />
              )}
            </div>
            {contact.email.address ? (
              <a href={`mailto:${contact.email.address}`} className="contact-live-link">
                {contact.email.address}
              </a>
            ) : (
              <p className="is-placeholder-copy contact-placeholder-text">
                {contact.email.placeholderNote}
              </p>
            )}
          </div>

          {/* Social Links Slots */}
          <div className="contact-slot">
            <div className="contact-slot__head">
              <span className="field-label">Social &amp; Profile Links</span>
              {contact.socialLinks.every((l) => !l.url) && (
                <PlaceholderBadge label="Editable links" tone="light" />
              )}
            </div>
            <ul className="contact-social-list">
              {contact.socialLinks.map((social) => (
                <li key={social.label} className="contact-social-item">
                  <span className="contact-social-item__label">{social.label}</span>
                  {social.url ? (
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-live-link"
                    >
                      {social.url}
                    </a>
                  ) : (
                    <span className="is-placeholder-copy contact-placeholder-text">
                      {social.placeholderNote}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
