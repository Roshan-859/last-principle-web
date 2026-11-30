import React from 'react';

interface BrandMarkProps {
  className?: string;
  size?: number;
  decorative?: boolean;
  tone?: 'dark-surface' | 'light-surface';
}

/**
 * Abstract geometric "LP" acoustic signal mark:
 * Combines angular L + curved P letterform geometry with an acoustic baseline.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  size = 34,
  decorative = true,
  tone = 'dark-surface',
}) => {
  const strokePrimary = tone === 'dark-surface' ? '#F4F3EE' : '#101C2C';
  const strokeAccent = tone === 'dark-surface' ? '#FF765E' : '#B6351E';
  const strokeWave = tone === 'dark-surface' ? '#9EDBC5' : '#1A6752';

  return (
    <svg
      width={size}
      height={Math.round(size * 0.68)}
      viewBox="0 0 64 44"
      fill="none"
      className={className}
      aria-hidden={decorative ? 'true' : undefined}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : 'Last Principle monogram'}
    >
      {/* Subtle acoustic pulse baseline */}
      <path
        d="M3 22H11L15 14L19 30L23 22H61"
        stroke={strokeWave}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.72"
      />
      {/* Architectural L */}
      <path
        d="M14 9V35H29"
        stroke={strokePrimary}
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      {/* Architectural P */}
      <path
        d="M35 35V9H44.5C49.1944 9 53 12.8056 53 17.5C53 22.1944 49.1944 26 44.5 26H35"
        stroke={strokeAccent}
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
    </svg>
  );
};
