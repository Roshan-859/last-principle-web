import React from 'react';

interface PlaceholderBadgeProps {
  label?: string;
  tone?: 'dark' | 'light';
}

export const PlaceholderBadge: React.FC<PlaceholderBadgeProps> = ({
  label = 'Editable placeholder',
  tone = 'light',
}) => (
  <span className={`placeholder-badge placeholder-badge--${tone}`}>{label}</span>
);
