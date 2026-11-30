import React from 'react';
import { siteContent } from '../data/siteContent';
import { MemberPortrait } from './MemberPortrait';
import { PlaceholderBadge } from './PlaceholderBadge';

export const TeamSection: React.FC = () => {
  const { teamSection, members } = siteContent;

  return (
    <section id="team" tabIndex={-1} className="section section--mist section--bordered-top">
      <div className="container">
        <div className="section-header-row reveal-on-scroll">
          <div>
            <span className="section-index">{teamSection.sectionIndex}</span>
            <h2 className="section-heading">{teamSection.heading}</h2>
          </div>
          <p className="section-subheading">{teamSection.subheading}</p>
        </div>

        <div className="team-grid">
          {members.map((member) => (
            <article key={member.id} className="team-card reveal-on-scroll">
              <div className="team-card__media">
                <MemberPortrait member={member} variant="card" />
              </div>

              <div className="team-card__body">
                <div className="team-card__top">
                  <span className="team-card__index">{member.index}</span>
                  <h3 className="team-card__name">{member.name}</h3>
                </div>

                <div className="team-card__field">
                  <span className="field-label">Role</span>
                  <p className={`team-card__role ${member.role.isPlaceholder ? 'is-placeholder-copy' : ''}`}>
                    {member.role.value}
                  </p>
                  {member.role.isPlaceholder && (
                    <PlaceholderBadge label="Editable role" tone="light" />
                  )}
                </div>

                <div className="team-card__field">
                  <span className="field-label">Bio</span>
                  <p className={`team-card__bio ${member.bio.isPlaceholder ? 'is-placeholder-copy' : ''}`}>
                    {member.bio.value}
                  </p>
                  {member.bio.isPlaceholder && (
                    <PlaceholderBadge label="Editable bio" tone="light" />
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
