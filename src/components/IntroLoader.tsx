import { useEffect, useState } from 'react';

interface IntroLoaderProps {
  initials: string;
  jerseyNumber: string;
  fullName: string;
  onComplete: () => void;
}

export function IntroLoader({ initials, jerseyNumber, fullName, onComplete }: IntroLoaderProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onComplete();
      return;
    }

    const exitTimer = window.setTimeout(() => setExiting(true), 920);
    const doneTimer = window.setTimeout(() => onComplete(), 1380);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060607] transition-opacity duration-500 ease-out ${
        exiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      aria-label="Loading portfolio"
    >
      <div className="flex flex-col items-center gap-5 px-6">
        <div className="flex items-baseline gap-3">
          <span
            className="font-display text-6xl font-extrabold tracking-tight text-[#F5F5F4] sm:text-7xl"
          >
            {initials}
          </span>
          <span className="font-mono text-lg font-medium text-[#FF5500] tabular-nums">
            #{jerseyNumber}
          </span>
        </div>

        <div className="h-[2px] w-44 overflow-hidden bg-white/10">
          <div className="animate-intro-progress h-full w-full bg-[#FF5500]" />
        </div>

        <p className="font-sans text-xs tracking-[0.22em] text-[#A1A1AA] uppercase">
          {fullName}
        </p>
      </div>
    </div>
  );
}
