'use client';

import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type SectionBridgeRefs = {
  productsSection: React.RefObject<HTMLElement | null>;
  productsMain: React.RefObject<HTMLElement | null>;
  differentiatorsSection: React.RefObject<HTMLElement | null>;
  differentiatorsShell: React.RefObject<HTMLElement | null>;
  waveMorph: React.RefObject<SVGGElement | null>;
};

type Options = {
  refs: SectionBridgeRefs;
  /** Set true to skip scrub (otherwise reads prefers-reduced-motion in the effect) */
  prefersReducedMotion?: boolean;
};

/**
 * ScrollTrigger bridge: products block scales down + fades slightly;
 * differentiators shell slides up (translateY) + fades in; wave morphs via transform.
 * Uses only transform + opacity on animated targets.
 */
export function useProductsToDifferentiatorsBridge({
  refs,
  prefersReducedMotion,
}: Options) {
  const ctxRef = useRef<gsap.Context | null>(null);

  useLayoutEffect(() => {
    const {
      productsSection,
      productsMain,
      differentiatorsSection,
      differentiatorsShell,
      waveMorph,
    } = refs;

    const p = productsSection.current;
    const pm = productsMain.current;
    const d = differentiatorsSection.current;
    const sh = differentiatorsShell.current;
    const wm = waveMorph.current;

    if (!p || !pm || !d || !sh) return;

    const headerEls = gsap.utils.toArray(d.querySelectorAll('[data-diff-enter]'));
    const lineEls = gsap.utils.toArray(
      d.querySelectorAll(
        '.horizontal__item .horizontal__number, .horizontal__item .horizontal__title, .horizontal__item .horizontal__desc'
      )
    );

    const reduceMotion =
      prefersReducedMotion === true ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    ctxRef.current?.revert();
    ctxRef.current = gsap.context(() => {
      if (reduceMotion) {
        gsap.set([pm, sh, ...headerEls, ...lineEls], {
          opacity: 1,
          scale: 1,
          y: 0,
          clearProps: 'transform',
        });
        if (wm) gsap.set(wm, { scaleY: 1, y: 0, clearProps: 'transform' });
        return;
      }

      gsap.set(pm, { transformOrigin: '50% 45%' });
      gsap.set(sh, { y: 52, opacity: 0.82 });
      gsap.set(headerEls, { y: 32, opacity: 0 });
      gsap.set(lineEls, { y: 40, opacity: 0 });
      if (wm) gsap.set(wm, { transformOrigin: '50% 0%', scaleY: 0.9, y: 22 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: p,
          start: 'bottom 90%',
          endTrigger: d,
          end: 'top 32%',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.to(pm, { opacity: 0.88, scale: 0.95, y: -20, ease: 'none' }, 0)
        .to(sh, { y: 0, opacity: 1, ease: 'none' }, 0)
        .to(headerEls, { y: 0, opacity: 1, stagger: 0.11, ease: 'none' }, 0)
        .to(lineEls, { y: 0, opacity: 1, stagger: 0.028, ease: 'none' }, 0.06);

      if (wm) {
        tl.to(wm, { scaleY: 1.08, y: -12, ease: 'none' }, 0);
      }
    }, p);

    return () => {
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
    // Ref objects are stable; re-query DOM each run via .current
  }, [
    refs.productsSection,
    refs.productsMain,
    refs.differentiatorsSection,
    refs.differentiatorsShell,
    refs.waveMorph,
    prefersReducedMotion ?? false,
  ]);
}
