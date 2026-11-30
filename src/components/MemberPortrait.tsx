import React, { useState } from 'react';
import type { TeamMember } from '../data/siteContent';

interface MemberPortraitProps {
  member: TeamMember;
  variant?: 'card' | 'intro-solo' | 'intro-duo';
  priority?: 'high' | 'normal';
  eager?: boolean;
  className?: string;
}

/**
 * Displays a team member's actual uploaded portrait with calibrated framing,
 * consistent aspect ratio, and a clean architectural fallback if loading fails.
 */
export const MemberPortrait: React.FC<MemberPortraitProps> = ({
  member,
  variant = 'card',
  priority = 'normal',
  eager = false,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`portrait-frame portrait-frame--${variant} ${className}`.trim()}>
      {!hasError ? (
        <img
          src={member.photoSrc}
          alt={member.photoAlt}
          width={member.photoWidth}
          height={member.photoHeight}
          loading={eager ? 'eager' : 'lazy'}
          decoding={eager ? 'sync' : 'async'}
          {...(priority === 'high' ? { fetchPriority: 'high' as const } : {})}
          style={{ objectPosition: member.objectPosition }}
          className="portrait-img"
          onError={() => setHasError(true)}
        />
      ) : (
        <div
          className="portrait-fallback"
          role="img"
          aria-label={`${member.photoAlt} (image unavailable)`}
        >
          <span className="portrait-fallback-index">{member.index}</span>
          <span className="portrait-fallback-initials" aria-hidden="true">
            {member.initials}
          </span>
          <span className="portrait-fallback-label">{member.name}</span>
        </div>
      )}
      <span className="portrait-rim" aria-hidden="true" />
    </div>
  );
};
