import React from 'react';

interface MaksabMarkSvgProps {
  className?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  animateStroke?: boolean;
  strokeProgress?: number; // 0 to 1
  tight?: boolean;
}

/**
 * Exact geometric silhouette of the MAKSAB M icon (matching image_32cca798.png):
 * Two diagonal stepped peaks + detached right column with rounded corners.
 */
export const MAKSAB_M_MAIN_PATH =
  'M 10 112 L 42 112 Q 52 112 58 104 L 92 66 L 92 104 Q 92 112 100 112 L 116 112 Q 126 112 132 104 L 182 42 Q 190 32 180 24 L 166 24 Q 156 24 150 32 L 112 76 L 112 34 Q 112 24 102 24 L 84 24 Q 74 24 68 32 L 34 72 L 10 72 Q 4 72 4 78 L 4 104 Q 4 112 10 112 Z';

export const MAKSAB_M_RIGHT_LEG_PATH =
  'M 152 84 L 152 104 Q 152 112 160 112 L 184 112 Q 194 112 194 102 L 194 74 Q 194 66 186 66 L 168 66 Q 162 66 158 72 L 152 84 Z';

export const MaksabMarkSvg: React.FC<MaksabMarkSvgProps> = ({
  className = 'w-12 h-12',
  fill = '#FFDD00',
  stroke = 'none',
  strokeWidth = 2,
  animateStroke = false,
  strokeProgress = 1,
  tight = false,
}) => {
  const dashLength = 720;
  const dashOffset = animateStroke ? dashLength * (1 - strokeProgress) : 0;

  return (
    <svg
      viewBox={tight ? '4 24 190 88' : '0 0 200 136'}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d={MAKSAB_M_MAIN_PATH}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
        style={
          animateStroke
            ? {
                strokeDasharray: dashLength,
                strokeDashoffset: dashOffset,
              }
            : undefined
        }
      />
      <path
        d={MAKSAB_M_RIGHT_LEG_PATH}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
        strokeLinecap="round"
        style={
          animateStroke
            ? {
                strokeDasharray: 260,
                strokeDashoffset: 260 * (1 - strokeProgress),
              }
            : undefined
        }
      />
    </svg>
  );
};
