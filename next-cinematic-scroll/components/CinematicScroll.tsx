'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useLayoutEffect, useRef } from 'react';
import { KeyDifferentiatorCard } from './KeyDifferentiatorCard';
import { SectionCurve } from './SectionCurve';

gsap.registerPlugin(ScrollTrigger);

const BRAND = {
  teal: '#00aea9',
  blue: '#1986c2',
  dark: '#303030',
  canvas: '#0e1215',
  lightFloor: '#e8e8ee',
  lavender: '#f4f3f9',
};

const PANEL_CURVE_FILL: string[] = [
  BRAND.lightFloor,
  BRAND.lavender,
  BRAND.canvas,
  '#121820',
];

export function CinematicScroll() {
  const rootRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const waveRefs = useRef<(SVGGElement | null)[]>([]);
  const ctxRef = useRef<gsap.Context | null>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const sticky = stickyRef.current;
    const panels = panelRefs.current.filter(Boolean) as HTMLDivElement[];
    const waves = waveRefs.current.filter(Boolean) as SVGGElement[];

    if (!root || !sticky || panels.length < 2) return;

    const n = panels.length;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    ctxRef.current?.revert();
    ctxRef.current = gsap.context(() => {
      if (reduce) {
        gsap.set(panels, { clearProps: 'all' });
        gsap.set(panels[0], { opacity: 1, yPercent: 0, scale: 1 });
        for (let i = 1; i < n; i++) {
          gsap.set(panels[i], { opacity: 1, yPercent: 0, scale: 1 });
        }
        return;
      }

      gsap.set(panels[0], { opacity: 1, scale: 1, yPercent: 0, transformOrigin: '50% 50%' });
      for (let i = 1; i < n; i++) {
        gsap.set(panels[i], {
          opacity: 0,
          scale: 1,
          yPercent: 100,
          transformOrigin: '50% 50%',
        });
      }
      waves.forEach((w) => {
        gsap.set(w, { transformOrigin: '50% 0%', y: 28, scaleY: 0.88 });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          pin: sticky,
          scrub: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      for (let i = 0; i < n - 1; i++) {
        const t = i;
        tl.to(
          panels[i],
          { scale: 0.9, opacity: 0.6, duration: 1, ease: 'none', force3D: true },
          t
        ).to(
          panels[i + 1],
          { yPercent: 0, opacity: 1, duration: 1, ease: 'none', force3D: true },
          t
        );
        if (waves[i]) {
          tl.to(
            waves[i],
            { y: -14, scaleY: 1.14, duration: 1, ease: 'none', force3D: true },
            t
          );
        }
      }
    }, root);

    return () => {
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
  }, []);

  const setPanelRef = (i: number) => (el: HTMLDivElement | null) => {
    panelRefs.current[i] = el;
  };
  const setWaveRef = (i: number) => (el: SVGGElement | null) => {
    waveRefs.current[i] = el;
  };

  const panelClass =
    'absolute inset-0 flex flex-col overflow-hidden will-change-transform';

  return (
    <main>
      {/* Spacer height drives pinned scroll length */}
      <div
        ref={rootRef}
        className="relative w-full"
        style={{ height: `${(5 - 1) * 125}vh` }}
      >
        <div
          ref={stickyRef}
          className="sticky top-0 h-screen w-full overflow-hidden"
          style={{ height: '100vh' }}
        >
          {/* Panel 0 — Hero */}
          <div
            ref={setPanelRef(0)}
            className={panelClass}
            style={{ zIndex: 0 }}
          >
            <div
              className="flex h-full flex-col justify-center px-8 md:px-16"
              style={{
                background: `linear-gradient(165deg, ${BRAND.canvas} 0%, color-mix(in srgb, ${BRAND.dark} 40%, ${BRAND.canvas}) 55%, color-mix(in srgb, ${BRAND.blue} 22%, ${BRAND.canvas}) 100%)`,
              }}
            >
              <p
                className="mb-4 text-sm font-semibold uppercase tracking-[0.2em]"
                style={{ color: BRAND.teal }}
              >
                Mylab Trivitron
              </p>
              <h1 className="max-w-3xl font-bold leading-[1.05] tracking-tight text-white md:text-6xl text-4xl">
                Diagnostics acceleration at national scale.
              </h1>
              <p className="mt-6 max-w-xl text-lg text-white/75">
                Cinematic scroll story — each full-screen moment hands off to the next with scale,
                fade, and curve.
              </p>
            </div>
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10">
              <SectionCurve fill={PANEL_CURVE_FILL[0]} morphRef={setWaveRef(0)} />
            </div>
          </div>

          {/* Panel 1 — Products */}
          <div
            ref={setPanelRef(1)}
            className={panelClass}
            style={{ zIndex: 1 }}
          >
            <div
              className="flex h-full flex-col justify-center px-8 md:px-16"
              style={{
                background: `linear-gradient(180deg, ${BRAND.lightFloor} 0%, color-mix(in srgb, ${BRAND.teal} 6%, white) 100%)`,
                color: BRAND.dark,
              }}
            >
              <p className="mb-3 text-xs font-bold uppercase tracking-widest" style={{ color: BRAND.blue }}>
                Products & solutions
              </p>
              <h2 className="max-w-2xl text-4xl font-bold leading-tight md:text-5xl">
                From screening to instrumentation — one portfolio.
              </h2>
              <p className="mt-5 max-w-lg text-base opacity-80">
                Placeholder for your product grid; this section is a full viewport beat in the scroll
                timeline.
              </p>
            </div>
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10">
              <SectionCurve fill={PANEL_CURVE_FILL[1]} morphRef={setWaveRef(1)} />
            </div>
          </div>

          {/* Panel 2 — Key differentiators (reference SaaS card) */}
          <div
            ref={setPanelRef(2)}
            className={panelClass}
            style={{ zIndex: 2, background: BRAND.lavender, color: BRAND.dark }}
          >
            <div className="flex min-h-0 flex-1 flex-col justify-center">
              <KeyDifferentiatorCard />
            </div>
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10">
              <SectionCurve fill={PANEL_CURVE_FILL[2]} morphRef={setWaveRef(2)} />
            </div>
          </div>

          {/* Panel 3 — Impact */}
          <div
            ref={setPanelRef(3)}
            className={panelClass}
            style={{ zIndex: 3 }}
          >
            <div
              className="flex h-full flex-col justify-center px-8 md:px-16"
              style={{
                background: `radial-gradient(ellipse 80% 50% at 20% 30%, color-mix(in srgb, ${BRAND.teal} 18%, transparent), transparent 55%), ${BRAND.canvas}`,
              }}
            >
              <h2 className="text-4xl font-bold text-white md:text-5xl">Impact you can measure</h2>
              <p className="mt-4 max-w-lg text-white/70">
                Programs, labs, and public health motions — instrumented end-to-end.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-10">
                {['Scale', 'Velocity', 'Trust', 'Reach'].map((label) => (
                  <div key={label}>
                    <div className="text-3xl font-extrabold text-white md:text-4xl">—</div>
                    <div className="mt-1 text-sm uppercase tracking-wider text-teal-300">{label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10">
              <SectionCurve fill={PANEL_CURVE_FILL[3]} morphRef={setWaveRef(3)} />
            </div>
          </div>

          {/* Panel 4 — CTA */}
          <div ref={setPanelRef(4)} className={panelClass} style={{ zIndex: 4 }}>
            <div
              className="flex h-full flex-col items-start justify-center px-8 md:px-16"
              style={{
                background: `linear-gradient(135deg, color-mix(in srgb, ${BRAND.blue} 35%, ${BRAND.canvas}) 0%, ${BRAND.canvas} 50%, color-mix(in srgb, ${BRAND.teal} 25%, ${BRAND.canvas}) 100%)`,
              }}
            >
              <h2 className="max-w-xl text-4xl font-bold text-white md:text-5xl">
                Ready to orchestrate the next chapter?
              </h2>
              <p className="mt-4 max-w-md text-white/75">
                Book a conversation — this panel ends the pinned sequence; content below scrolls
                normally.
              </p>
              <button
                type="button"
                className="mt-8 rounded-full px-8 py-3 text-sm font-bold uppercase tracking-wider text-white transition hover:opacity-95"
                style={{
                  background: `linear-gradient(90deg, ${BRAND.teal}, ${BRAND.blue})`,
                  boxShadow: `0 12px 36px color-mix(in srgb, ${BRAND.teal} 35%, transparent)`,
                }}
              >
                Contact
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Normal document flow continues */}
      <footer
        className="border-t border-white/10 px-8 py-16 md:px-16"
        style={{ background: BRAND.canvas }}
      >
        <p className="text-sm text-white/50">
          © {new Date().getFullYear()} Demo — swap footer for your site.
        </p>
      </footer>
    </main>
  );
}
