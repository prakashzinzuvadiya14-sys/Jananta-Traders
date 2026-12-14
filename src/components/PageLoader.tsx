import { useEffect, useState } from 'react';

export function PageLoader() {
  const [phase, setPhase] = useState<'visible' | 'exiting' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1' || params.get('noloader') === '1') {
      return 'done';
    }
    return 'visible';
  });

  useEffect(() => {
    if (phase === 'done') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const holdMs = prefersReduced ? 220 : 980;
    const exitDurationMs = prefersReduced ? 120 : 420;

    const exitTimer = window.setTimeout(() => {
      setPhase('exiting');
    }, holdMs);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
    }, holdMs + exitDurationMs);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      data-testid="page-loader"
      data-phase={phase}
      role="status"
      aria-live="polite"
      aria-label="Loading Jananta Traders export showcase"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#141413] text-[#F5F5F2] px-6 transition-all duration-400 ease-out ${
        phase === 'exiting'
          ? 'opacity-0 -translate-y-4 pointer-events-none'
          : 'opacity-100 translate-y-0'
      }`}
    >
      {/* Top hairline gold-crimson architectural accent */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#7F1515] via-[#C28B2E] to-[#9F1D1D]"
      />

      <div className="flex flex-col items-center text-center max-w-sm w-full">
        {/* Custom Brand Emblem */}
        <svg
          viewBox="0 0 56 56"
          className="w-14 h-14 mb-5"
          aria-hidden="true"
        >
          <rect
            x="2"
            y="2"
            width="52"
            height="52"
            rx="12"
            fill="#1D1C1A"
            stroke="#C28B2E"
            strokeWidth="1.25"
            strokeOpacity="0.65"
          />
          <circle
            cx="28"
            cy="28"
            r="16"
            fill="none"
            stroke="#9F1D1D"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />
          <path
            d="M34.5 16.5C32.5 19.5 31 24 27 29.5C23.5 34.5 19 37 16.5 38.5C21.5 39.5 29 37 33.5 31.5C37.5 26.5 37.5 20.5 34.5 16.5Z"
            fill="#C6281C"
          />
          <path
            d="M34.5 16.5C36 14.5 38 14 39.5 14.5"
            fill="none"
            stroke="#C28B2E"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-white">
          Jananta Traders
        </p>
        <p className="mt-1.5 font-mono text-xs text-[#C6C6BE] tracking-wide">
          Pan-India Sourcing · Direct UAE Exports
        </p>

        {/* Smooth Compositor Sweep Progress Bar */}
        <div className="mt-7 w-52 sm:w-64 h-[2px] bg-[#2D2D29] rounded-full overflow-hidden">
          <div className="h-full w-full bg-gradient-to-r from-[#9F1D1D] via-[#D94A38] to-[#C28B2E] loader-bar-fill" />
        </div>
      </div>
    </div>
  );
}
