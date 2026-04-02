'use client';

import { forwardRef } from 'react';

type SectionCurveProps = {
  /** Fill matches the “next” section tone */
  fill: string;
  morphRef?: React.Ref<SVGGElement>;
  className?: string;
};

/** Bottom curve: dip center; animate <g ref> with scaleY / y only (transform). */
export const SectionCurve = forwardRef<SVGSVGElement, SectionCurveProps>(
  function SectionCurve({ fill, morphRef, className }, svgRef) {
    return (
      <svg
        ref={svgRef}
        className={className}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        style={{ display: 'block', width: '100%', height: 'clamp(72px, 12vw, 120px)' }}
      >
        <g ref={morphRef} style={{ transformOrigin: '50% 0%' }}>
          <path
            fill={fill}
            d="M0,32 Q360,100 720,78 T1440,32 L1440,240 L0,240 Z"
          />
        </g>
      </svg>
    );
  }
);
