'use client';

/**
 * Reference SaaS layout: dark rounded card on light band — diagnostics copy.
 */
export function KeyDifferentiatorCard() {
  const pills = [
    { label: 'Integrated transformation platform', k: 'a' },
    { label: 'Innovation + delivery architecture', k: 'b' },
    { label: 'Ecosystem ownership', k: 'c' },
    { label: 'National public health scale', k: 'd' },
  ];

  return (
    <div className="relative z-[1] mx-auto flex h-full w-full max-w-6xl flex-col px-6 py-10 md:px-10 md:py-12">
      <div
        className="pointer-events-none absolute inset-0 opacity-85"
        style={{
          background:
            'radial-gradient(ellipse 42% 38% at 8% 25%, rgba(196,181,253,0.35), transparent 62%), radial-gradient(ellipse 48% 42% at 92% 18%, rgba(0,174,169,0.16), transparent 58%), radial-gradient(ellipse 55% 40% at 72% 88%, rgba(25,134,194,0.12), transparent 55%)',
        }}
      />
      <div
        className="relative z-[2] rounded-[clamp(22px,3vw,36px)] p-[clamp(1.5rem,4vw,2.75rem)]"
        style={{
          background:
            'linear-gradient(152deg, color-mix(in srgb, #1986c2 38%, #2a1f4e) 0%, #2a1f4e 42%, color-mix(in srgb, #303030 82%, #1a1528) 100%)',
          boxShadow:
            '0 28px 80px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.08), inset 0 1px 0 rgba(255,255,255,0.1)',
        }}
      >
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-10">
          <div>
            <p className="mb-3 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-teal-300" style={{ fontFamily: 'var(--font-sora), Sora, sans-serif' }}>
              Why choose us
            </p>
            <h2
              className="mb-4 text-[clamp(1.6rem,3.5vw,2.5rem)] font-bold leading-tight tracking-tight text-white"
              style={{ fontFamily: 'var(--font-sora), Sora, sans-serif' }}
            >
              Build enterprise-grade diagnostic programs at national scale.
            </h2>
            <p className="max-w-prose text-[0.98rem] leading-relaxed text-slate-200/95">
              Design, validate, and roll out screening and lab workflows with one integrated platform —
              connecting innovation engines to delivery without the usual fragmentation.
            </p>
          </div>
          <div
            className="relative flex min-h-[280px] items-center justify-center rounded-[22px] p-4 md:min-h-[320px]"
            style={{
              background: 'rgba(122, 134, 168, 0.22)',
              border: '1px solid rgba(255,255,255,0.14)',
            }}
          >
            <div
              className="absolute inset-[-12%] opacity-40"
              style={{
                background:
                  'radial-gradient(circle at 30% 40%, rgba(0,174,169,0.25), transparent 50%), radial-gradient(circle at 70% 60%, rgba(25,134,194,0.2), transparent 45%)',
                filter: 'blur(18px)',
              }}
            />
            <div
              className="relative z-[1] w-full max-w-[300px] rounded-2xl bg-white p-4 shadow-2xl"
              style={{
                boxShadow:
                  '0 22px 48px rgba(0,0,0,0.25), 0 4px 12px rgba(25,134,194,0.15)',
              }}
            >
              <div className="mb-3 flex items-center gap-3 border-b border-black/10 pb-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white"
                  style={{
                    background:
                      'linear-gradient(135deg, color-mix(in srgb, #00aea9 85%, white), color-mix(in srgb, #1986c2 75%, white))',
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path
                      d="M12 2L4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <span className="text-sm font-bold text-[#303030]" style={{ fontFamily: 'var(--font-sora), Sora, sans-serif' }}>
                    Program cockpit
                  </span>
                  <span className="block text-[0.7rem] text-[#303030]/60">Diagnostics platform</span>
                </div>
              </div>
              <ul className="flex flex-col gap-2">
                {pills.map((p) => (
                  <li
                    key={p.k}
                    className="flex items-center gap-2 rounded-xl border border-black/[0.06] bg-slate-50 px-2.5 py-2"
                  >
                    <span className="flex shrink-0 text-[#1986c2]">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    </span>
                    <span className="flex-1 text-[0.78rem] font-semibold text-[#303030]">{p.label}</span>
                    <span className="text-[#00aea9]" aria-hidden>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path
                          d="M20 6L9 17l-5-5"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
