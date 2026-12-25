import React from 'react';
import { useExperience } from '../../context/ExperienceContext';

interface NameFontStyle {
  id: string;
  fontFamily: string;
  fontWeight: number;
  fontStyle: 'normal' | 'italic';
  letterSpacing: string;
  fontScale: number;
}

const NAME_FONT_STYLES: readonly NameFontStyle[] = [
  {
    id: 'jakarta',
    fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
    fontWeight: 800,
    fontStyle: 'normal',
    letterSpacing: '-0.03em',
    fontScale: 1,
  },
  {
    id: 'instrument-serif',
    fontFamily: "'Instrument Serif', Georgia, serif",
    fontWeight: 400,
    fontStyle: 'italic',
    letterSpacing: '0.005em',
    fontScale: 1.09,
  },
  {
    id: 'space-grotesk',
    fontFamily: "'Space Grotesk', 'Inter', sans-serif",
    fontWeight: 700,
    fontStyle: 'normal',
    letterSpacing: '-0.04em',
    fontScale: 0.97,
  },
  {
    id: 'playfair',
    fontFamily: "'Playfair Display', Georgia, serif",
    fontWeight: 600,
    fontStyle: 'italic',
    letterSpacing: '-0.015em',
    fontScale: 0.96,
  },
  {
    id: 'jetbrains-mono',
    fontFamily: "'JetBrains Mono', ui-monospace, monospace",
    fontWeight: 500,
    fontStyle: 'normal',
    letterSpacing: '-0.04em',
    fontScale: 0.83,
  },
];

interface DynamicNameProps {
  text: string;
}

export const DynamicName: React.FC<DynamicNameProps> = ({ text }) => {
  const { nameFontIndex, nameFontSwapping, cycleNameFont } = useExperience();
  const current = NAME_FONT_STYLES[nameFontIndex % NAME_FONT_STYLES.length];

  return (
    <h1
      onClick={() => cycleNameFont(true)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          cycleNameFont(true);
        }
      }}
      title="Click to switch typeface"
      aria-label={text}
      className="min-h-[1.24em] flex items-center cursor-pointer select-none leading-[1.02] whitespace-nowrap overflow-visible focus-visible:rounded-md"
      style={{ fontSize: 'clamp(2.6rem, 6.8vw, 5.2rem)' }}
    >
      <span
        data-font-style={current.id}
        className="inline-block origin-left transition-[opacity,filter] duration-200 ease-out will-change-[opacity,filter]"
        style={{
          fontFamily: current.fontFamily,
          fontWeight: current.fontWeight,
          fontStyle: current.fontStyle,
          letterSpacing: current.letterSpacing,
          fontSize: `${current.fontScale}em`,
          opacity: nameFontSwapping ? 0 : 1,
          filter: nameFontSwapping ? 'blur(4px)' : 'blur(0px)',
        }}
      >
        {text}
      </span>
    </h1>
  );
};
