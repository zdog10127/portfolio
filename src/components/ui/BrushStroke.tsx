import React from 'react';

/**
 * Small hand-drawn ink swipe accent, echoing the torn-paper / brush-stroke
 * marks used throughout Persona 5's calling-card UI. Pure inline SVG, no
 * external assets.
 */
const BrushStroke: React.FC<{ className?: string; color?: string }> = ({
  className = 'w-12 h-3',
  color = '#e0111a',
}) => (
  <svg viewBox="0 0 120 16" className={className} preserveAspectRatio="none" aria-hidden="true">
    <path
      d="M2 9 C 14 3, 26 13, 40 7 C 54 2, 68 12, 84 6 C 96 2, 108 9, 118 5"
      stroke={color}
      strokeWidth="5"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);

export default BrushStroke;
