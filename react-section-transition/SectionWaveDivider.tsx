'use client';

import type { SVGProps } from 'react';
import { brand } from './brand';

type SectionWaveDividerProps = SVGProps<SVGSVGElement> & {
  morphRef?: React.Ref<SVGGElement>;
  /** Wave path uses this fill (typically next section background) */
  fill?: string;
};

/**
 * Bottom-aligned wave: dips at center, rises at edges.
 * Animate the group (scaleY, translateY) with GSAP — transform-only for perf.
 */
export function SectionWaveDivider({
  morphRef,
  fill = brand.canvasBg,
  className,
  ...rest
}: SectionWaveDividerProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 120"
      preserveAspectRatio="none"
      width="1440"
      height="120"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      {...rest}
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
