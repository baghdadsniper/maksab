import React from 'react';

interface IconProps {
  className?: string;
}

/**
 * Custom sharp 45-degree geometric icons matching MAKSAB M angles (1.5px stroke).
 */
export const CropMarkCross: React.FC<IconProps> = ({ className = 'w-3.5 h-3.5' }) => (
  <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
    <path d="M8 1V15M1 8H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" />
  </svg>
);

export const SharpSlashArrow: React.FC<IconProps & { rtl?: boolean }> = ({
  className = 'w-4 h-4',
  rtl = false,
}) => (
  <svg
    viewBox="0 0 18 18"
    fill="none"
    className={`${className} ${rtl ? '-scale-x-100' : ''}`}
    aria-hidden="true"
  >
    <path
      d="M3.5 14.5L14 4M14 4H6.5M14 4V11.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

export const SharpRightArrow: React.FC<IconProps & { rtl?: boolean }> = ({
  className = 'w-4 h-4',
  rtl = false,
}) => (
  <svg
    viewBox="0 0 18 18"
    fill="none"
    className={`${className} ${rtl ? '-scale-x-100' : ''}`}
    aria-hidden="true"
  >
    <path
      d="M2.5 9H15M15 9L10.5 4.5M15 9L10.5 13.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

export const SharpDownArrow: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg viewBox="0 0 18 18" fill="none" className={className} aria-hidden="true">
    <path
      d="M9 2.5V15M9 15L4.5 10.5M9 15L13.5 10.5"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
  </svg>
);

/**
 * Clean monochrome horizontal brand lockup used dynamically over light #D9D8D4 / #EDEBE5 backgrounds
 * so zero white or yellow wordmark ink is placed on light paper areas.
 */
export const MaksabMonoBlackWordmark: React.FC<IconProps> = ({ className = 'w-40 h-9' }) => (
  <svg
    viewBox="0 0 212 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    direction="ltr"
    style={{ direction: 'ltr' }}
    className={className}
    role="img"
    aria-label="MAKSAB"
  >
    {/* Solid #000000 MAKSAB M glyph scaled crisply without stretch */}
    <g transform="translate(0, 1) scale(0.265)">
      <path
        d="M 10 112 L 42 112 Q 52 112 58 104 L 92 66 L 92 104 Q 92 112 100 112 L 116 112 Q 126 112 132 104 L 182 42 Q 190 32 180 24 L 166 24 Q 156 24 150 32 L 112 76 L 112 34 Q 112 24 102 24 L 84 24 Q 74 24 68 32 L 34 72 L 10 72 Q 4 72 4 78 L 4 104 Q 4 112 10 112 Z"
        fill="#000000"
      />
      <path
        d="M 152 84 L 152 104 Q 152 112 160 112 L 184 112 Q 194 112 194 102 L 194 74 Q 194 66 186 66 L 168 66 Q 162 66 158 72 L 152 84 Z"
        fill="#000000"
      />
    </g>
    {/* Heavy architectural condensed MAKSAB lettering matching horizontal lockup */}
    <text
      x="62"
      y="29"
      fill="#000000"
      textAnchor="start"
      direction="ltr"
      fontFamily="Anton, Impact, sans-serif"
      fontSize="28"
      letterSpacing="1.6"
    >
      MAKSAB
    </text>
  </svg>
);

export const MaksabColorWordmark: React.FC<IconProps> = ({ className = 'w-40 h-9' }) => (
  <svg
    viewBox="0 0 212 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    direction="ltr"
    style={{ direction: 'ltr' }}
    className={className}
    role="img"
    aria-label="MAKSAB"
  >
    {/* Solid #FFDD00 MAKSAB M glyph scaled crisply without stretch */}
    <g transform="translate(0, 1) scale(0.265)">
      <path
        d="M 10 112 L 42 112 Q 52 112 58 104 L 92 66 L 92 104 Q 92 112 100 112 L 116 112 Q 126 112 132 104 L 182 42 Q 190 32 180 24 L 166 24 Q 156 24 150 32 L 112 76 L 112 34 Q 112 24 102 24 L 84 24 Q 74 24 68 32 L 34 72 L 10 72 Q 4 72 4 78 L 4 104 Q 4 112 10 112 Z"
        fill="#FFDD00"
      />
      <path
        d="M 152 84 L 152 104 Q 152 112 160 112 L 184 112 Q 194 112 194 102 L 194 74 Q 194 66 186 66 L 168 66 Q 162 66 158 72 L 152 84 Z"
        fill="#FFDD00"
      />
    </g>
    {/* Heavy architectural condensed MAKSAB lettering in crisp #FFFFFF */}
    <text
      x="62"
      y="29"
      fill="#FFFFFF"
      textAnchor="start"
      direction="ltr"
      fontFamily="Anton, Impact, sans-serif"
      fontSize="28"
      letterSpacing="1.6"
    >
      MAKSAB
    </text>
  </svg>
);
