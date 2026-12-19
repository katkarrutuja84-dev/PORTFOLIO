import { ArrowDownRight, Play } from 'lucide-react';
import type { PlayerProfile } from '../types/player';
import { MediaImage } from './MediaImage';

interface HeroSectionProps {
  profile: PlayerProfile;
  onExploreJourney: () => void;
  onWatchHighlights: () => void;
}

export function HeroSection({
  profile,
  onExploreJourney,
  onWatchHighlights,
}: HeroSectionProps) {
  const current = profile.stats.current;

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#060607] pt-20"
    >
      {/* Full-bleed Cinematic Background Photo */}
      <div className="absolute inset-0 z-0">
        <MediaImage
          src={profile.heroImage}
          alt={`${profile.firstName} ${profile.lastName} on the hardwood court`}
          className="h-full w-full scale-[1.01]"
          objectPosition="72% 18%"
          loading="eager"
          fallbackLabel={`${profile.firstName} ${profile.lastName}`}
        />
        {/* Measured contrast scrims ensuring crisp typography legibility on the left and bottom */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#060607] via-[#060607]/82 to-[#060607]/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#060607] via-transparent to-[#060607]/45"
          aria-hidden="true"
        />
      </div>

      {/* Subtle Architectural Basketball Court Hairline Geometry */}
      <svg
        className="pointer-events-none absolute right-[-6%] bottom-16 z-[1] hidden h-[520px] w-[520px] opacity-[0.09] lg:block"
        viewBox="0 0 400 400"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="170" stroke="#FF5500" strokeWidth="1" />
        <circle cx="200" cy="200" r="68" stroke="#FFFFFF" strokeWidth="1" />
        <line x1="0" y1="200" x2="400" y2="200" stroke="#FFFFFF" strokeWidth="1" />
      </svg>

      {/* Main Hero Lockup */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center px-6 py-12 lg:px-10 lg:py-16">
        <div className="max-w-3xl">
          {/* Unboxed Role & Team Metadata */}
          <div className="mb-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium tracking-[0.14em] text-[#D4D4D8] uppercase sm:text-[13px]">
            <span className="text-[#FF5500]">#{profile.jerseyNumber}</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span>{profile.position}</span>
            <span aria-hidden="true" className="text-white/25">
              /
            </span>
            <span>{profile.team}</span>
          </div>

          {/* Monumental Player Name + Prominent Jersey Number Lockup */}
          <div className="flex items-end gap-4 sm:gap-7">
            <h1 className="font-display text-[clamp(4.2rem,11vw,8.8rem)] leading-[0.88] font-extrabold tracking-[-0.02em] text-[#F5F5F4] uppercase">
              <span className="block">{profile.firstName}</span>
              <span className="block">{profile.lastName}</span>
            </h1>

            <div className="hidden shrink-0 flex-col items-start border-l border-white/15 pl-6 pb-2 sm:flex">
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#A1A1AA] uppercase">
                Jersey
              </span>
              <span className="font-display text-6xl leading-none font-extrabold text-[#FF5500] tabular-nums md:text-7xl">
                {profile.jerseyNumber}
              </span>
            </div>
          </div>

          {/* Tagline */}
          <p className="mt-6 max-w-2xl text-balance font-display text-2xl font-bold tracking-wide text-[#F5F5F4]/95 uppercase sm:text-3xl">
            {profile.tagline}
          </p>

          <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#D4D4D8] sm:text-base">
            {profile.heroSummary}
          </p>

          {/* Two Primary Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onExploreJourney}
              className="group inline-flex min-h-[48px] items-center gap-2.5 bg-[#FF5500] px-7 py-3 text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-[#FF6E24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
            >
              <span className="whitespace-nowrap">Explore My Journey</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onWatchHighlights}
              className="group inline-flex min-h-[48px] items-center gap-2.5 border border-white/25 bg-black/35 px-7 py-3 text-sm font-semibold tracking-wide text-[#F5F5F4] backdrop-blur-sm transition-colors duration-200 hover:border-[#FF5500] hover:text-[#FF5500] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF5500]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span className="whitespace-nowrap">Watch Highlights</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Season Snapshot Strip Below the Hero Lockup */}
      <div className="relative z-10 border-t border-white/10 bg-[#060607]/75 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1360px] grid-cols-2 divide-x divide-white/10 sm:grid-cols-4">
          <div className="px-6 py-5 lg:px-10">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#A1A1AA] uppercase">
              Points / Game
            </p>
            <p className="mt-1 font-display text-3xl font-bold text-[#F5F5F4] tabular-nums sm:text-4xl">
              {current.ppg.toFixed(1)}
            </p>
          </div>
          <div className="px-6 py-5 lg:px-10">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#A1A1AA] uppercase">
              Assists / Game
            </p>
            <p className="mt-1 font-display text-3xl font-bold text-[#F5F5F4] tabular-nums sm:text-4xl">
              {current.apg.toFixed(1)}
            </p>
          </div>
          <div className="border-t border-white/10 px-6 py-5 sm:border-t-0 lg:px-10">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#A1A1AA] uppercase">
              Field Goal %
            </p>
            <p className="mt-1 font-display text-3xl font-bold text-[#F5F5F4] tabular-nums sm:text-4xl">
              {current.fgPct.toFixed(1)}%
            </p>
          </div>
          <div className="border-t border-white/10 px-6 py-5 sm:border-t-0 lg:px-10">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#A1A1AA] uppercase">
              3-Point %
            </p>
            <p className="mt-1 font-display text-3xl font-bold text-[#FF5500] tabular-nums sm:text-4xl">
              {current.threePct.toFixed(1)}%
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
