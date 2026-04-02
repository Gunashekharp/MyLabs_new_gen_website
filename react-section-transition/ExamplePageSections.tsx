'use client';

import { useRef } from 'react';
import { SectionWaveDivider } from './SectionWaveDivider';
import {
  useProductsToDifferentiatorsBridge,
  type SectionBridgeRefs,
} from './useProductsToDifferentiatorsBridge';
import { brand } from './brand';

/**
 * Drop-in example: light “products” slab + wave + dark “differentiators” shell.
 * Wire your real tab UI inside productsMainRef’s subtree.
 */
export function ExamplePageSections() {
  const productsSectionRef = useRef<HTMLElement>(null);
  const productsMainRef = useRef<HTMLDivElement>(null);
  const diffSectionRef = useRef<HTMLElement>(null);
  const diffShellRef = useRef<HTMLDivElement>(null);
  const waveMorphRef = useRef<SVGGElement>(null);

  const refs: SectionBridgeRefs = {
    productsSection: productsSectionRef,
    productsMain: productsMainRef,
    differentiatorsSection: diffSectionRef,
    differentiatorsShell: diffShellRef,
    waveMorph: waveMorphRef,
  };

  useProductsToDifferentiatorsBridge({ refs });

  return (
    <>
      <section
        ref={productsSectionRef}
        id="products"
        style={{
          position: 'relative',
          zIndex: 1,
          overflow: 'hidden',
          color: brand.dark,
          padding: 'clamp(2.5rem,5vw,3.75rem) clamp(1.15rem,3vw,2rem) clamp(4.5rem,11vw,6.5rem)',
          background: `linear-gradient(180deg, color-mix(in srgb, ${brand.primary} 14%, white) 0%, color-mix(in srgb, ${brand.secondary} 10%, white) 45%, color-mix(in srgb, ${brand.dark} 4%, white) 100%)`,
        }}
      >
        <div ref={productsMainRef}>
          <h2 style={{ fontFamily: 'Sora, Inter, system-ui, sans-serif', fontWeight: 700 }}>
            Product and Solution
          </h2>
          <p style={{ maxWidth: '42rem', marginTop: '1rem' }}>
            Light section — dark text. Replace with your showcase content.
          </p>
        </div>

        <div
          aria-hidden
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 'clamp(68px, 11vw, 118px)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        >
          <SectionWaveDivider
            morphRef={waveMorphRef}
            fill={brand.canvasBg}
            style={{ display: 'block', width: '100%', height: '100%' }}
          />
        </div>
      </section>

      <section
        ref={diffSectionRef}
        id="differentiators"
        style={{
          marginTop: 'clamp(-3.25rem,-6vw,-2rem)',
          paddingTop: 'clamp(1.5rem,3vw,2.5rem)',
          background: brand.canvasBg,
          color: '#f0f4f8',
          position: 'relative',
          zIndex: 3,
        }}
      >
        <div ref={diffShellRef}>
          <header style={{ padding: '6rem 3rem 3rem', maxWidth: 1400, margin: '0 auto' }}>
            <span
              data-diff-enter
              style={{
                display: 'inline-block',
                fontFamily: 'Sora, Inter, system-ui, sans-serif',
                fontSize: '0.75rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: brand.primary,
                marginBottom: '1.5rem',
              }}
            >
              Why Choose Us
            </span>
            <h2
              data-diff-enter
              style={{
                fontFamily: 'Sora, Inter, system-ui, sans-serif',
                fontWeight: 700,
                fontSize: 'clamp(2.2rem,5vw,4rem)',
                lineHeight: 1.1,
              }}
            >
              Key
              <br />
              Differentiators
            </h2>
          </header>
          <p style={{ padding: '0 3rem', opacity: 0.75 }}>
            Add horizontal track / cards here; use{' '}
            <code>.horizontal__number</code>, <code>.horizontal__title</code>,{' '}
            <code>.horizontal__desc</code> for the same stagger selectors.
          </p>
        </div>
      </section>
    </>
  );
}
