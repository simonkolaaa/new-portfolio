import React from 'react';
import { Code2, Database, Sparkles } from 'lucide-react';
import { BRAND_ICONS } from '../../data/techIcons';
import type { TechIconKey } from '../../data/site-data';

interface TechIconProps {
  iconKey: TechIconKey;
  className?: string;
  colored?: boolean;
}

const DARK_NEUTRAL_HEX = new Set(['000000', '181717', '191919', '003B57']);

export const TechIcon: React.FC<TechIconProps> = ({
  iconKey,
  className = 'w-6 h-6',
  colored = true,
}) => {
  if (iconKey === 'vscode') {
    return (
      <Code2
        className={className}
        style={{ color: colored ? 'var(--color-accent)' : 'currentColor' }}
        aria-hidden="true"
      />
    );
  }
  if (iconKey === 'sql') {
    return (
      <Database
        className={className}
        style={{ color: colored ? '#3B82F6' : 'currentColor' }}
        aria-hidden="true"
      />
    );
  }
  if (iconKey === 'antigravity') {
    return (
      <Sparkles
        className={className}
        style={{ color: colored ? 'var(--color-accent)' : 'currentColor' }}
        aria-hidden="true"
      />
    );
  }

  const icon = BRAND_ICONS[iconKey];
  if (!icon) {
    return <Code2 className={className} aria-hidden="true" />;
  }

  const isDarkNeutral = DARK_NEUTRAL_HEX.has(icon.hex.toUpperCase());
  const fill = !colored || isDarkNeutral ? 'currentColor' : `#${icon.hex}`;

  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill={fill}
      aria-hidden="true"
      focusable="false"
    >
      <path d={icon.path} />
    </svg>
  );
};
