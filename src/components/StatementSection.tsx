import type { PlayerProfile } from '../types/player';
import { useInView } from '../hooks/useScrollReveal';
import { MediaImage } from './MediaImage';

interface StatementSectionProps {
  profile: PlayerProfile;
}

export function StatementSection({ profile }: StatementSectionProps) {
  const { ref, isInView } = useInView(0.2);

  return (
    <section
      className="relative flex min-h-[72vh] w-full items-center justify-center overflow-hidden border-t border-white/10 bg-[#060607] py-28"
      aria-label="Personal brand statement"
    >
      {/* Atmospheric Tunnel Backdrop */}
      <div className="absolute inset-0 z-0">
        <MediaImage
          src={profile.statementImage}
          alt="Player walking down arena tunnel toward the court lights"
          className="h-full w-full scale-105"
          objectPosition="center 40%"
          fallbackLabel="Arena tunnel"
        />
        {/* Heavy editorial scrim keeps bottom floor clean and centers attention on typography */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#060607]/90 via-[#060607]/68 to-[#060607]/96"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-radial from-transparent via-[#060607]/35 to-[#060607]/85"
          aria-hidden="true"
        />
      </div>

      <div
        ref={ref}
        className={`relative z-10 mx-auto max-w-5xl px-6 text-center transition-all duration-700 ease-out lg:px-10 ${
          isInView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        <p className="font-mono text-xs tracking-[0.22em] text-[#FF5500] uppercase">
          {profile.firstName} {profile.lastName} · #{profile.jerseyNumber}
        </p>

        <h2 className="mt-5 text-balance font-display text-[clamp(2.8rem,7vw,5.8rem)] leading-[0.94] font-extrabold tracking-[-0.02em] text-[#F5F5F4] uppercase">
          “{profile.statementHeadline}”
        </h2>

        <div className="mx-auto mt-7 h-[2px] w-16 bg-[#FF5500]" aria-hidden="true" />

        <p className="mx-auto mt-7 max-w-2xl text-[15px] leading-relaxed text-[#D4D4D8] sm:text-base">
          {profile.statementSubtext}
        </p>
      </div>
    </section>
  );
}
